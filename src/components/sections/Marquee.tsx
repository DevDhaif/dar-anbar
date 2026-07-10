"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

function MarqueeGroup({ words }: { words: string[] }) {
  return (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-none text-bone/70">
            {w}
          </span>
          <span
            className="mx-[clamp(1.5rem,4vw,3.5rem)] inline-block h-2 w-2 rounded-full bg-amber"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  const t = useTranslations("marquee");
  const words = t.raw("words") as string[];
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = ref.current?.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rtl = document.documentElement.dir === "rtl";
        gsap.set(track, { xPercent: rtl ? -50 : 0 });
        const loop = gsap.to(track, {
          xPercent: rtl ? 0 : -50,
          duration: 14,
          ease: "none",
          repeat: -1,
        });

        let skewTimer: ReturnType<typeof setTimeout> | undefined;
        const st = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const v = self.getVelocity();
            const ts = gsap.utils.clamp(0.3, 6, 1 + Math.abs(v) / 400);
            loop.timeScale(ts * (self.direction === 1 ? 1 : -1));
            gsap.to(track, {
              skewX: gsap.utils.clamp(-14, 14, -v / 160),
              duration: 0.3,
              ease: "power2.out",
              overwrite: "auto",
            });
            clearTimeout(skewTimer);
            skewTimer = setTimeout(() => {
              gsap.to(track, { skewX: 0, duration: 0.5, ease: "power2.out" });
            }, 120);
          },
        });

        return () => {
          st.kill();
          loop.kill();
          clearTimeout(skewTimer);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      dir="ltr"
      className="relative flex overflow-hidden border-y border-amber-soft/15 py-8 select-none"
      style={{ paddingBlock: "clamp(28px, 4vw, 56px)" }}
      aria-hidden="true"
    >
      <div data-track className="flex w-max flex-nowrap">
        {Array.from({ length: 6 }).map((_, i) => (
          <MarqueeGroup key={i} words={words} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
