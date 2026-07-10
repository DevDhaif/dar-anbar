"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { RiyalMark } from "@/components/ui/RiyalMark";
import agedOud from "../../../public/products/aged-oud2.webp";

export function Featured() {
  const t = useTranslations("featured");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const bottle = section.querySelector<HTMLElement>("[data-bottle]");
      const copy = gsap.utils.toArray<HTMLElement>("[data-reveal]", section);
      if (!bottle) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(copy, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: "top 82%", once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(copy, { opacity: 1, y: 0 });
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(bottle, {
            transformPerspective: 900,
            transformOrigin: "center center",
          });
          const rotateTo = gsap.quickTo(bottle, "rotationY", {
            duration: 0.7,
            ease: "power3",
          });
          const onMove = (e: MouseEvent) => {
            const rect = section.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            rotateTo(px * 24);
          };
          const onLeave = () => rotateTo(0);
          section.addEventListener("mousemove", onMove);
          section.addEventListener("mouseleave", onLeave);
          return () => {
            section.removeEventListener("mousemove", onMove);
            section.removeEventListener("mouseleave", onLeave);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="featured"
      className="mx-auto flex max-w-[1000px] flex-col items-center px-6 text-center"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <span data-reveal className="eyebrow mb-8">
        {t("eyebrow")}
      </span>

      <div
        data-bottle
        className="relative flex justify-center [transform-style:preserve-3d]"
      >
        <Image
          src={agedOud}
          alt={t("name")}
          placeholder="blur"
          quality={72}
          sizes="(min-width: 768px) 520px, 90vw"
          className="h-auto w-[90vw] max-w-[520px] md:h-[46vh] md:w-auto md:max-w-none"
          style={{ filter: "saturate(0.85)" }}
        />
      </div>

      <SplitReveal text={t("name")} className="text-h2 mt-10" />
      <p data-reveal className="mt-4 max-w-[40ch] text-smoke">
        {t("note")}
      </p>

      <div
        data-reveal
        className="mt-10 flex flex-col items-center gap-6 sm:flex-row"
      >
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl text-bone">{t("price")}</span>
          <RiyalMark className="h-5 w-auto text-bone" />
        </div>

        <Magnetic>
          <button
            type="button"
            className="group rounded-box relative overflow-hidden border border-amber px-8 py-3"
          >
            <span className="origin-start absolute inset-0 scale-x-0 bg-amber transition-transform duration-500 ease-heavy group-hover:scale-x-100" />
            <span className="eyebrow relative z-10 text-amber transition-colors duration-500 group-hover:text-ink">
              {t("addToBag")}
            </span>
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
