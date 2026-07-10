import { useTranslations } from "next-intl";
import { SplitReveal } from "@/components/ui/SplitReveal";
import {
  CollectionRow,
  type CollectionMeta,
} from "@/components/sections/CollectionRow";
import oudImg from "../../../public/collections/oud.webp";
import amberImg from "../../../public/collections/amber.webp";
import taifImg from "../../../public/collections/taif-rose.webp";

const COLLECTIONS: CollectionMeta[] = [
  { key: "oud", src: oudImg },
  { key: "amber", src: amberImg },
  { key: "taif", src: taifImg, pageTint: "#140A0F" },
];

export function Collections() {
  const t = useTranslations("collections");
  return (
    <section
      id="collections"
      className="mx-auto max-w-[1400px] px-6 md:px-10"
      style={{ paddingBlock: "var(--section-pad)" }}
    >
      <header className="mb-12 flex flex-col items-center gap-3 text-center md:mb-16">
        <span className="eyebrow">{t("eyebrow")}</span>
        <SplitReveal text={t("heading")} className="text-h2 max-w-[24ch]" />
      </header>

      <div className="flex flex-col gap-20 md:gap-28">
        {COLLECTIONS.map((meta, i) => (
          <CollectionRow key={meta.key} meta={meta} index={i} />
        ))}
      </div>
    </section>
  );
}
