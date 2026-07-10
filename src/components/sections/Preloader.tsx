"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SmokeMark } from "@/components/ui/SmokeMark";

const FLAG = "da-preloaded";

export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      if (document.documentElement.classList.contains(FLAG)) {
        setDone(true);
        return;
      }
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const finish = () => {
        try {
          sessionStorage.setItem(FLAG, "1");
        } catch {
        }
        document.documentElement.classList.add(FLAG);
        setDone(true);
      };

      if (reduce) {
        finish();
        return;
      }

      const path = root.querySelector<SVGPathElement>(".smoke-mark-path");
      const tl = gsap.timeline({ onComplete: finish });

      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(path, {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: "power2.inOut",
        });
      }

      tl.to(
        root,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          ease: "expo.inOut",
        },
        "+=0.1",
      );
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div
      id="preloader"
      ref={ref}
      className="fixed inset-0 z-100 flex items-center justify-center bg-ink"
      style={{ clipPath: "inset(0 0 0 0)" }}
      aria-hidden="true"
    >
      <SmokeMark className="h-16 w-auto text-amber" />
    </div>
  );
}
