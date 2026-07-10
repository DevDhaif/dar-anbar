"use client";

import { type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function useHeroMotion(
  rootRef: RefObject<HTMLElement | null>,
  condense: RefObject<number>,
) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const content = q("[data-hero='content']");
      const parallax = q("[data-hero='parallax']");
      const bottleIn = q("[data-hero='bottle-in']");
      const bottle = q("[data-hero='bottle']");
      const smoke = q("[data-hero='smoke']");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([content, bottleIn], { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const firstVisit =
          !document.documentElement.classList.contains("da-preloaded");
        if (firstVisit) {
          gsap.set(content, { opacity: 0, y: 22 });
          gsap.set(bottleIn, { opacity: 0, y: 30 });
          gsap
            .timeline()
            .to(content, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" }, 0.1)
            .to(bottleIn, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out" }, 0.35);
        } else {
          gsap.set([content, bottleIn], { opacity: 1, y: 0 });
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          })
          .to(condense, { current: 1, ease: "none" }, 0)
          .fromTo(smoke, { opacity: 1 }, { opacity: 0.12, ease: "none" }, 0)
          .to(parallax, { yPercent: -22, ease: "none" }, 0)
          .to(bottle, { yPercent: -8, scale: 1.06, ease: "none" }, 0);
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const xContent = gsap.quickTo(content, "x", { duration: 0.9, ease: "power3" });
          const xBottle = gsap.quickTo(bottleIn, "x", { duration: 1.1, ease: "power3" });
          const xSmoke = gsap.quickTo(smoke, "x", { duration: 1.4, ease: "power3" });
          const onMove = (e: MouseEvent) => {
            const px = e.clientX / window.innerWidth - 0.5;
            xContent(px * -30);
            xBottle(px * 42);
            xSmoke(px * 64);
          };
          window.addEventListener("mousemove", onMove);
          return () => window.removeEventListener("mousemove", onMove);
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );
}
