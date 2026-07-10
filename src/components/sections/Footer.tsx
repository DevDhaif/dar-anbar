"use client";

import { useRef, type ComponentType } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { Wordmark } from "@/components/ui/Wordmark";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons/social";
import { FooterColumn } from "@/components/sections/FooterColumn";

const SOCIALS: {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
}[] = [
  { label: "GitHub", href: "https://github.com/devdhaif", Icon: GitHubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devdhaif",
    Icon: LinkedInIcon,
  },
];

export function Footer() {
  const t = useTranslations("footer");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-foot-reveal]", { opacity: 1, y: 0 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-foot-reveal]", {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });

        gsap.fromTo(
          "[data-foot-word]",
          { yPercent: 28 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden border-t border-amber-soft/20 bg-ink pt-24 md:pt-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div data-foot-reveal className="flex flex-col gap-5">
            <h3 className="text-h3">{t("newsletter.heading")}</h3>
            <p className="max-w-[32ch] text-smoke">{t("newsletter.note")}</p>
            <form
              className="mt-2 flex items-center gap-3 border-b border-amber-soft/40 pb-2 transition-colors duration-300 focus-within:border-amber"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder={t("newsletter.placeholder")}
                aria-label={t("newsletter.placeholder")}
                className="min-w-0 flex-1 bg-transparent text-bone outline-none placeholder:text-smoke/50 focus:outline-none focus-visible:outline-none"
              />
              <button
                type="submit"
                className="eyebrow shrink-0 text-amber transition-opacity duration-300 hover:opacity-70"
              >
                {t("newsletter.cta")}
              </button>
            </form>
          </div>

          <FooterColumn ns="shop" keys={["oud", "amber", "taif", "gifts"]} />
          <FooterColumn
            ns="house"
            keys={["story", "craft", "boutiques", "contact"]}
          />
        </div>

        <div
          data-foot-reveal
          className="mt-20 flex flex-col-reverse items-start justify-between gap-6 border-t border-amber-soft/15 py-8 md:flex-row md:items-center"
        >
          <p className="text-[0.8rem] text-smoke/60">{t("rights")}</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-smoke transition-colors duration-300 hover:text-amber"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <LocaleSwitcher />
          </div>
        </div>
      </div>

      <div
        data-foot-word
        aria-hidden="true"
        className="pointer-events-none relative mt-10 flex select-none justify-center pb-[clamp(1rem,3vw,3rem)] opacity-90"
      >
        <Wordmark variant="footer" />
      </div>
    </footer>
  );
}
