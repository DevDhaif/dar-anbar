import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing, localeDirection } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/sections/Preloader";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const OG_LOCALE: Record<string, string> = { ar: "ar_SA", en: "en_US" };

export const viewport: Viewport = {
  themeColor: "#0d0a08",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  const path = `/${locale}`;

  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s | ${SITE.name}` },
    description,
    applicationName: SITE.name,
    keywords:
      locale === "ar"
        ? ["دار عنبر", "عود", "عطر", "عنبر", "ورد الطائف", "عطور سعودية"]
        : ["Dar Anbar", "oud", "perfume", "amber", "Taif rose", "Saudi oud"],
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    publisher: SITE.name,
    alternates: {
      canonical: path,
      languages: { ar: "/ar", en: "/en", "x-default": "/ar" },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      url: path,
      title,
      description,
      images: [{ url: SITE.ogImage, width: 1936, height: 1056, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    category: "shopping",
  };
}

const NO_FLASH = `try{if(sessionStorage.getItem('da-preloaded'))document.documentElement.classList.add('da-preloaded')}catch(e){}`;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    alternateName: SITE.nameAr,
    url: `${SITE.url}/${locale}`,
    logo: `${SITE.url}${SITE.ogImage}`,
    description: t("description"),
  };

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${fontVariables} grain`}
      suppressHydrationWarning
    >
      <body>
        <Script id="da-no-flash" strategy="beforeInteractive">
          {NO_FLASH}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <SmoothScrollProvider>
            <Preloader />
            <ScrollProgress />
            <Header />
            <main>{children}</main>
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
