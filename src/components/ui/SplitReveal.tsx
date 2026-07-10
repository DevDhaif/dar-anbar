"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, SplitText, isRTL } from "@/lib/gsap";

export function SplitReveal({
  text,
  as: Tag = "h2",
  className = "",
  start = "top 85%",
}: {
  text: string;
  as?: ElementType;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rtl = isRTL();
        const split = rtl
          ? SplitText.create(el, { type: "words", aria: "auto" })
          : SplitText.create(el, { type: "chars,words", mask: "chars", aria: "auto" });

        const anim = rtl
          ? gsap.from(split.words, {
              opacity: 0,
              yPercent: 60,
              duration: 0.7,
              ease: "expo.out",
              stagger: 0.06,
              scrollTrigger: { trigger: el, start, once: true },
            })
          : gsap.from(split.chars, {
              yPercent: 120,
              opacity: 0,
              duration: 0.6,
              ease: "expo.out",
              stagger: 0.018,
              scrollTrigger: { trigger: el, start, once: true },
            });

        return () => {
          anim.scrollTrigger?.kill();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const Component = Tag as ElementType;
  return (
    <Component ref={ref} className={className}>
      {text}
    </Component>
  );
}
