"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export type RevealOptions = {
  y?: number;
  stagger?: number | boolean;
  start?: string;
  duration?: number;
};

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  opts: RevealOptions = {},
) {
  const { y = 24, stagger = false, start = "top 88%", duration = 0.8 } = opts;
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const targets =
        stagger !== false ? Array.from(el.children) : (el as Element);
      const staggerSeconds =
        stagger === false ? 0 : stagger === true ? 0.07 : stagger;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(targets, {
          opacity: 0,
          y,
          duration,
          ease: "expo.out",
          stagger: staggerSeconds,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}
