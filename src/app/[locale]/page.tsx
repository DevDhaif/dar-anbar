import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Manifesto } from "@/components/sections/Manifesto";
import { Collections } from "@/components/sections/Collections";
import { Gallery } from "@/components/sections/Gallery";
import { Notes } from "@/components/sections/Notes";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { Craft } from "@/components/sections/Craft";
import { Heritage } from "@/components/sections/Heritage";
import { Featured } from "@/components/sections/Featured";
import { Footer } from "@/components/sections/Footer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <Collections />
      <Gallery />
      <Notes />
      <QuoteBand />
      <Craft />
      <Heritage />
      <Featured />
      <Footer />
    </>
  );
}
