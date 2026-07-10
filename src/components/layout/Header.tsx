"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { Wordmark } from "@/components/ui/Wordmark";
import { LocaleSwitcher } from "./LocaleSwitcher";

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="group relative text-[0.8rem] text-smoke transition-colors duration-300 hover:text-bone"
    >
      {children}
      <span className="origin-start absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-amber transition-transform duration-500 ease-heavy group-hover:scale-x-100" />
    </a>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const anim = gsap
          .from(el, { yPercent: -100, paused: true, duration: 0.4, ease: "power2.out" })
          .progress(1);
        const st = ScrollTrigger.create({
          start: "top top",
          end: "max",
          onUpdate: (self) => {
            if (self.scroll() < 80) anim.play();
            else if (self.direction === 1) anim.reverse();
            else anim.play();
          },
        });
        return () => {
          st.kill();
          anim.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 will-change-transform transition-colors duration-500 ease-heavy ${
        scrolled
          ? "border-b border-amber-soft/20 bg-ink/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <Link href="/" aria-label="Dar Anbar" className="shrink-0">
          <Wordmark variant="header" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink href="#collections">{t("collections")}</NavLink>
          <NavLink href="#craft">{t("craft")}</NavLink>
          <NavLink href="#featured">{t("story")}</NavLink>
        </nav>

        <div className="flex items-center gap-5 md:gap-6">
          <LocaleSwitcher />
          <button
            type="button"
            className="group relative text-[0.8rem] text-smoke transition-colors duration-300 hover:text-bone"
          >
            {t("bag")}
            <span className="ms-1 text-amber">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
