"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { type StaticImageData } from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { AppImage } from "@/components/ui/AppImage";
import { useParallax } from "@/hooks/useParallax";

export type StepKey = "sourcing" | "aging" | "distilling";

export function CraftCard({
  stepKey,
  src,
}: {
  stepKey: StepKey;
  src: StaticImageData;
}) {
  const t = useTranslations("craft");
  const imgRef = useParallax<HTMLDivElement>(7, -7);
  const numRef = useRef<HTMLSpanElement>(null);

  const duration = t(`steps.${stepKey}.duration`);
  const match = duration.match(/^(\d+)([\s\S]*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const rest = match ? match[2] : "";

  useGSAP(
    () => {
      const el = numRef.current;
      if (!el || !match) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.textContent = String(target);
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const c = { v: 0 };
        gsap.to(c, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          snap: { v: 1 },
          onUpdate: () => {
            el.textContent = String(Math.round(c.v));
          },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: numRef },
  );

  return (
    <article className="flex flex-col gap-5">
      <div className="rounded-box relative aspect-[4/3] overflow-hidden bg-ink-2">
        <div ref={imgRef} className="absolute inset-x-0 -top-[10%] h-[120%]">
          <AppImage
            src={src}
            alt={t(`steps.${stepKey}.name`)}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            quality={70}
            className="object-cover"
            style={{ filter: "saturate(0.85)" }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(13,10,8,0.55), transparent 45%)",
          }}
        />
      </div>

      <div className="flex flex-col gap-1">
        <span className="eyebrow">{t(`steps.${stepKey}.name`)}</span>
        <p className="font-display text-[clamp(2.25rem,3.4vw,3.25rem)] leading-tight text-bone">
          {match ? (
            <>
              <span ref={numRef}>0</span>
              {rest}
            </>
          ) : (
            duration
          )}
        </p>
        <p className="mt-1 text-smoke">{t(`steps.${stepKey}.note`)}</p>
      </div>
    </article>
  );
}
