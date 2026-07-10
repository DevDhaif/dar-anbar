"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { type StaticImageData } from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { GalleryPanel } from "@/components/sections/GalleryPanel";
import sourcingImg from "../../../public/craft/sourcing.webp";
import oudImg from "../../../public/collections/oud.webp";
import agingImg from "../../../public/craft/aging.webp";
import amberImg from "../../../public/collections/amber.webp";
import distillingImg from "../../../public/craft/distilling.webp";
import taifImg from "../../../public/collections/taif-rose.webp";

const PANELS: { key: string; src: StaticImageData }[] = [
  { key: "sourcing", src: sourcingImg },
  { key: "oud", src: oudImg },
  { key: "aging", src: agingImg },
  { key: "amber", src: amberImg },
  { key: "distilling", src: distillingImg },
  { key: "taif", src: taifImg },
];

export function Gallery() {
  const t = useTranslations("gallery");
  const rtl = useLocale() === "ar";
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const viewport = section.querySelector<HTMLElement>("[data-viewport]");
      const track = section.querySelector<HTMLElement>("[data-track]");
      if (!viewport || !track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const distance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.fromTo(
          track,
          { x: () => (rtl ? -distance() : 0) },
          { x: () => (rtl ? 0 : -distance()), ease: "none" },
        );
        const st = ScrollTrigger.create({
          animation: tween,
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => "+=" + distance(),
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        const captions = gsap.utils.toArray<HTMLElement>("[data-cap]", track);
        captions.forEach((cap) => {
          gsap.from(cap, {
            y: 20,
            duration: 0.6,
            ease: "expo.out",
            scrollTrigger: {
              containerAnimation: tween,
              trigger: cap,
              start: rtl ? "right 95%" : "left 80%",
              toggleActions: "play none none none",
            },
          });
        });

        return () => {
          st.kill();
          tween.kill();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        viewport.style.overflowX = "auto";
        if (rtl) viewport.scrollLeft = viewport.scrollWidth;
        return () => {
          viewport.style.overflowX = "";
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [rtl] },
  );

  return (
    <section ref={ref} id="gallery" className="relative bg-ink">
      <div
        data-viewport
        dir="ltr"
        className="hide-scrollbar flex h-dvh items-center overflow-hidden"
      >
        <div
          data-track
          dir="ltr"
          className={`flex h-full items-center gap-[6vw] px-[8vw] will-change-transform md:gap-[5vw] ${
            rtl ? "flex-row-reverse" : "flex-row"
          }`}
        >
          <div className="flex w-[74vw] shrink-0 flex-col justify-center gap-4 md:w-[32vw]">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h2 className="text-h2">{t("heading")}</h2>
          </div>

          {PANELS.map(({ key, src }) => (
            <GalleryPanel key={key} src={src} caption={t(`captions.${key}`)} />
          ))}
        </div>
      </div>
    </section>
  );
}
