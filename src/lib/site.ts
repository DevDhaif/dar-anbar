export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dar-anbar.vercel.app").replace(
    /\/+$/,
    "",
  ),
  name: "Dar Anbar",
  nameAr: "دار عنبر",
  ogImage: "/products/hero-bottle1.png",
} as const;
