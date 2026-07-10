export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://daranbar.com").replace(
    /\/+$/,
    "",
  ),
  name: "Dar Anbar",
  nameAr: "دار عنبر",
  ogImage: "/products/hero-bottle1.png",
} as const;
