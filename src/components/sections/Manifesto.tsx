"use client";

import { Fragment, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { SmokeMark } from "@/components/ui/SmokeMark";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

export function Manifesto() {
  const t = useTranslations("manifesto");
  const words = t("line").split(" ");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const spans = gsap.utils.toArray<HTMLElement>("[data-word]", ref.current);
      const mm = gsap.matchMedia();

      const wisp = ref.current?.querySelector<SVGPathElement>(
        ".smoke-mark-path",
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(spans, { opacity: 1 });
        if (wisp) gsap.set(wisp, { drawSVG: "0% 100%" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (wisp) {
          gsap.from(wisp, {
            drawSVG: 0,
            duration: 1.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
          });
        }
        gsap.set(spans, { opacity: 0.14 });
        gsap.to(spans, {
          opacity: 1,
          ease: "power2.out",
          duration: 0.5,
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative flex flex-col items-center overflow-hidden px-6"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <AmbientGlow className="left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2" />
      <SmokeMark className="mb-8 h-14 w-auto text-amber" />
      <p className="text-h2 max-w-[20ch] text-center text-balance">
        {words.map((word, i) => (
          <Fragment key={i}>
            <span data-word className="inline-block">
              {word}
            </span>
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
