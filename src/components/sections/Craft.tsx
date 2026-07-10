import { useTranslations } from "next-intl";
import { type StaticImageData } from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { CraftCard, type StepKey } from "@/components/sections/CraftCard";
import sourcingImg from "../../../public/craft/sourcing.webp";
import agingImg from "../../../public/craft/aging.webp";
import distillingImg from "../../../public/craft/distilling.webp";

const STEPS: { key: StepKey; src: StaticImageData }[] = [
  { key: "sourcing", src: sourcingImg },
  { key: "aging", src: agingImg },
  { key: "distilling", src: distillingImg },
];

export function Craft() {
  const t = useTranslations("craft");

  return (
    <section
      id="craft"
      className="mx-auto max-w-[1400px] px-6 md:px-10"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <header className="mb-12 flex flex-col items-center gap-3 text-center md:mb-16">
        <span className="eyebrow">{t("eyebrow")}</span>
        <SplitReveal text={t("heading")} className="text-h2 max-w-[22ch]" />
      </header>

      <Reveal stagger className="grid gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map(({ key, src }) => (
          <CraftCard key={key} stepKey={key} src={src} />
        ))}
      </Reveal>
    </section>
  );
}
