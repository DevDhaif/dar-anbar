"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  Vector2,
  Color,
} from "three";
import { vertexShader, fragmentShader } from "./smokeShaders";

export function SmokeCanvas({
  condense,
  className,
}: {
  condense: RefObject<number>;
  className?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const probe = document.createElement("canvas");
    const hasWebGL = !!(
      probe.getContext("webgl2") || probe.getContext("webgl")
    );
    if (!hasWebGL) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return;
    }
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new PlaneGeometry(2, 2);

    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uCondense: { value: 0 },
        uResolution: { value: new Vector2(1, 1) },
        uColor: { value: new Color(0xa99e93) },
        uMouth: { value: new Vector2(0.5, 0.6) },
        uIntensity: { value: 0.5 },
      },
    });

    const mesh = new Mesh(geometry, material);
    scene.add(mesh);
    mount.appendChild(renderer.domElement);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h, false);
      material.uniforms.uResolution.value.set(w * dpr, h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      material.uniforms.uTime.value += dt;
      const target = condense.current ?? 0;
      const cur = material.uniforms.uCondense.value as number;
      material.uniforms.uCondense.value = cur + (target - cur) * 0.1;
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [condense]);

  return (
    <div
      ref={mountRef}
      className={className}
      aria-hidden="true"
      style={{ contain: "strict" }}
    />
  );
}
