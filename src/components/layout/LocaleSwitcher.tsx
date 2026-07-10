"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const target: Locale = locale === "ar" ? "en" : "ar";
  const label = target === "ar" ? "العربية" : "English";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: target })}
      className={`group relative text-[0.8rem] text-smoke transition-colors duration-300 hover:text-bone ${
        target === "ar" ? "font-plex-ar" : "font-plex-latin"
      }`}
      lang={target}
    >
      {label}
      <span className="origin-start absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-amber transition-transform duration-500 ease-heavy group-hover:scale-x-100" />
    </button>
  );
}
