"use client";

import { type RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const INK = "#0D0A08";

export function useCollectionRowMotion(
  ref: RefObject<HTMLDivElement | null>,
  pageTint?: string,
) {
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const frame = q("[data-frame]");
      const copy = q("[data-copy]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([frame, copy], { opacity: 1, x: 0, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {

        const desktop = window.matchMedia("(min-width: 768px)").matches;
        let frameX = 0;
        let copyX = 0;
        if (desktop && frame[0]) {
          const fr = frame[0].getBoundingClientRect();
          const rr = root.getBoundingClientRect();
          const frameOnLeft = fr.left + fr.width / 2 < rr.left + rr.width / 2;
          frameX = frameOnLeft ? -120 : 120;
          copyX = -frameX;
        }

        gsap.from(frame, {
          x: frameX,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
        gsap.from(copy, {
          x: copyX,
          y: desktop ? 0 : 24,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
      });

      if (pageTint) {
        const to = (backgroundColor: string) => () =>
          gsap.to(document.body, {
            backgroundColor,
            duration: 1.2,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        const warm = to(pageTint);
        const cool = to(INK);
        ScrollTrigger.create({
          trigger: root,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: warm,
          onEnterBack: warm,
          onLeave: cool,
          onLeaveBack: cool,
        });
      }

      return () => mm.revert();
    },
    { scope: ref },
  );
}
