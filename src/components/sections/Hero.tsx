"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Wordmark } from "@/components/ui/Wordmark";
import { Embers } from "@/components/ui/Embers";
import { HeroSmoke } from "./HeroSmoke";
import { useHeroMotion } from "@/hooks/useHeroMotion";
import { useHeroCanvas } from "@/hooks/useHeroCanvas";
import heroBottle from "../../../public/products/hero-bottle1.webp";

export function Hero() {
  const t = useTranslations("hero");
  const rootRef = useRef<HTMLElement>(null);
  const condense = useRef(0);
  const showCanvas = useHeroCanvas();
  useHeroMotion(rootRef, condense);

  return (
    <section ref={rootRef} id="hero" className="relative h-dvh overflow-hidden">
      <HeroSmoke showCanvas={showCanvas} condense={condense} />

      <div
        data-hero="bottle"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center"
      >
        <div data-hero="bottle-in" className="flex justify-center">
          <div className="bottle-float flex justify-center">
            <Image
              src={heroBottle}
              alt=""
              priority
              placeholder="blur"
              quality={75}
              sizes="(min-width: 768px) 70vw, 155vw"
              className="h-auto w-[155vw] max-w-none object-contain md:h-[64vh] md:w-auto"
              style={{ filter: "saturate(0.9)" }}
            />
          </div>
        </div>
      </div>

      <Embers className="inset-x-0 top-[42%] bottom-[6vh] z-[1] mx-auto max-w-[46vw]" />

      <div
        data-hero="parallax"
        className="absolute inset-x-0 top-[13%] z-10 flex justify-center px-6 md:top-[15%]"
      >
        <div data-hero="content" className="flex flex-col items-center gap-6">
          <Wordmark variant="hero" />
          <p className="max-w-[32ch] text-center text-[var(--fs-body)] text-smoke">
            {t("tagline")}
          </p>
        </div>
      </div>
    </section>
  );
}
