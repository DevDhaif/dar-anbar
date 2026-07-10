"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function Embers({
  count = 16,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const dots = gsap.utils.toArray<HTMLElement>(".ember", ref.current);
      const r = gsap.utils.random;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        dots.forEach((d, i) => {
          const rise = r(160, 400);
          const dur = r(5, 9);
          const startX = r(-70, 70);
          gsap
            .timeline({ repeat: -1, delay: i * 0.55 })
            .set(d, { x: startX, y: 0, scale: r(0.4, 1.1), opacity: 0 })
            .to(d, { opacity: r(0.35, 0.75), duration: 1 }, 0)
            .to(d, { y: -rise, duration: dur, ease: "none" }, 0)
            .to(
              d,
              { x: startX + r(-40, 40), duration: dur, ease: "sine.inOut" },
              0,
            )
            .to(d, { opacity: 0, duration: 1.4 }, dur - 1.4);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="ember absolute bottom-0 left-1/2 h-[3px] w-[3px] rounded-full bg-amber blur-[0.5px]"
        />
      ))}
    </div>
  );
}
