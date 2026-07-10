"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { gsap, useGSAP, isRTL } from "@/lib/gsap";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { useParallax } from "@/hooks/useParallax";
import quoteImg from "../../../public/craft/aging.webp";

export function QuoteBand() {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useParallax<HTMLDivElement>(10, -10);

  const t = useTranslations("quote");

  useGSAP(
    () => {
      const author = ref.current?.querySelector<HTMLElement>("[data-author]");
      if (!author) return;
      const full = author.textContent ?? "";
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(author, { opacity: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (isRTL()) {
          gsap.from(author, {
            opacity: 0,
            y: 16,
            duration: 0.8,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
          });
        } else {
          gsap.set(author, { opacity: 1 });
          gsap.to(author, {
            duration: 1.4,
            ease: "none",
            scrambleText: {
              text: full,
              chars: "upperCase",
              speed: 0.4,
              revealDelay: 0.3,
            },
            scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
          });
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-[78vh] items-center justify-center overflow-hidden"
    >
      <div ref={bgRef} className="absolute inset-x-0 -top-[15%] -z-10 h-[130%]">
        <Image
          src={quoteImg}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          quality={65}
          className="object-cover"
          style={{ filter: "saturate(0.8)" }}
        />
        <div className="absolute inset-0 bg-ink/72" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 120% at 50% 50%, transparent 40%, #0D0A08 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[26ch] px-6 text-center">
        <SplitReveal
          as="blockquote"
          text={t("line")}
          className="text-h2"
          start="top 78%"
        />
        <span data-author className="eyebrow mt-8 block text-amber">
          {t("author")}
        </span>
      </div>
    </section>
  );
}
