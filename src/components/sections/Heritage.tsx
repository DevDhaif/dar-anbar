"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

const STATS = [
  { key: "years", value: 40 },
  { key: "hours", value: 72 },
  { key: "bottles", value: 100 },
  { key: "collections", value: 3 },
] as const;

export function Heritage() {
  const t = useTranslations("heritage");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-stat]", root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        items.forEach((el) => {
          const num = el.querySelector<HTMLElement>("[data-num]");
          if (num) num.textContent = el.dataset.value ?? "";
        });
        gsap.set(items, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
        items.forEach((el) => {
          const num = el.querySelector<HTMLElement>("[data-num]");
          const value = Number(el.dataset.value ?? 0);
          if (!num) return;
          const counter = { v: 0 };
          gsap.to(counter, {
            v: value,
            duration: 1.8,
            ease: "power2.out",
            snap: { v: 1 },
            onUpdate: () => {
              num.textContent = String(Math.round(counter.v));
            },
            scrollTrigger: { trigger: root, start: "top 82%", once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="heritage"
      className="relative overflow-hidden border-y border-amber-soft/15"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <AmbientGlow className="left-1/2 top-1/2 h-[50vh] w-[90vw] -translate-x-1/2 -translate-y-1/2" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <span className="mb-10 block text-center">
          <span className="eyebrow">{t("eyebrow")}</span>
        </span>
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.key}
              data-stat
              data-value={s.value}
              className="flex flex-col items-center gap-2 text-center"
            >
              <span
                data-num
                className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-bone"
              >
                0
              </span>
              <span className="eyebrow max-w-[16ch] text-smoke/60">
                {t(`stats.${s.key}`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
