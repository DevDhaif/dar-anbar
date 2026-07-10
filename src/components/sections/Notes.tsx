"use client";

import { useRef, type ComponentType } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Droplet, Rose, OudChip } from "@/components/ui/icons";

type Tier = {
  key: "top" | "heart" | "base";
  Icon: ComponentType<{ className?: string }>;
};

const TIERS: Tier[] = [
  { key: "top", Icon: Droplet },
  { key: "heart", Icon: Rose },
  { key: "base", Icon: OudChip },
];

export function Notes() {
  const t = useTranslations("notes");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const line = q("[data-line]");
      const tiers = q("[data-tier]");
      const icons = q(".tier-icon");
      const rings = q(".ring-draw circle");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(line, { scaleY: 1 });
        gsap.set(tiers, { opacity: 1, y: 0 });
        gsap.set(icons, { scale: 1, rotate: 0 });
        gsap.set(rings, { drawSVG: "0% 100%" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(line, {
          scaleY: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
        gsap.from(rings, {
          drawSVG: 0,
          duration: 0.9,
          ease: "power2.inOut",
          stagger: 0.15,
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
        gsap.from(tiers, {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
        gsap.from(icons, {
          scale: 0,
          rotate: -40,
          transformOrigin: "center",
          duration: 0.7,
          ease: "back.out(1.7)",
          stagger: 0.15,
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="notes"
      className="relative mx-auto max-w-[1400px] overflow-hidden px-6 md:px-10"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <header className="mb-12 flex flex-col items-center gap-3 text-center md:mb-16">
        <span className="eyebrow">{t("eyebrow")}</span>
        <SplitReveal text={t("heading")} className="text-h2 max-w-[20ch]" />
      </header>

      <div className="relative mx-auto max-w-xl">
        <span
          data-line
          className="absolute start-[1.4rem] top-6 bottom-6 w-px origin-top bg-gradient-to-b from-amber via-amber-soft to-transparent"
          aria-hidden="true"
        />
        {TIERS.map(({ key, Icon }) => (
          <div
            key={key}
            data-tier
            className="relative flex items-start gap-6 py-7"
          >
            <span className="tier-icon relative z-10 grid h-[2.8rem] w-[2.8rem] shrink-0 place-items-center rounded-full bg-ink text-amber-soft">
              <svg
                className="ring-draw absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 44 44"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <Icon className="h-6 w-6 text-amber" />
            </span>
            <div className="pt-1">
              <span className="eyebrow text-smoke/70">
                {t(`tiers.${key}.title`)}
              </span>
              <p className="text-h3">{t(`tiers.${key}.notes`)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
