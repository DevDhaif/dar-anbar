import localFont from "next/font/local";

export const arefRuqaa = localFont({
  src: "./fonts/aref-ruqaa-400.woff2",
  weight: "400",
  variable: "--font-aref",
  display: "block",
  preload: true,
});

export const marcellus = localFont({
  src: "./fonts/marcellus-400.woff2",
  weight: "400",
  variable: "--font-marcellus",
  display: "block",
  preload: true,
});

export const plexArabic = localFont({
  src: [
    { path: "./fonts/plex-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-arabic-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-ar",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const plexLatin = localFont({
  src: [
    { path: "./fonts/plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-sans-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const fontVariables = [
  arefRuqaa.variable,
  marcellus.variable,
  plexArabic.variable,
  plexLatin.variable,
].join(" ");
