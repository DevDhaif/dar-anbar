"use client";

import { useRef } from "react";
import { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { AppImage } from "@/components/ui/AppImage";
import { Arrow } from "@/components/ui/Arrow";
import { useParallax } from "@/hooks/useParallax";
import { useCollectionRowMotion } from "@/hooks/useCollectionRowMotion";

export type CollectionMeta = {
  key: "oud" | "amber" | "taif";
  src: StaticImageData;

  pageTint?: string;
};

export function CollectionRow({
  meta,
  index,
}: {
  meta: CollectionMeta;
  index: number;
}) {
  const t = useTranslations("collections");
  const reverse = index % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useParallax<HTMLDivElement>(6, -6);
  useCollectionRowMotion(ref, meta.pageTint);

  return (
    <div
      ref={ref}
      className="group grid items-center gap-8 md:grid-cols-2 md:gap-16"
    >
      <div className={reverse ? "md:order-2" : ""}>
        <div
          data-frame
          className="rounded-box relative aspect-video overflow-hidden bg-ink-2"
          style={{ clipPath: "inset(0 0 0 0)" }}
        >
          <div ref={imgRef} className="absolute inset-x-0 -top-[10%] h-[120%]">
            <AppImage
              src={meta.src}
              alt={t(`items.${meta.key}.name`)}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              quality={70}
              className="object-cover group-hover:scale-[1.04]"
              style={{ filter: "saturate(0.85)" }}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 120% at 50% 50%, transparent 55%, #0D0A08 100%)",
            }}
          />
        </div>
      </div>

      <div
        className={`flex flex-col items-start gap-5 ${reverse ? "md:order-1" : ""}`}
      >
        <h3 data-copy className="text-h2">
          <span className="relative inline-block pb-2">
            {t(`items.${meta.key}.name`)}
            <span className="origin-start absolute inset-x-0 bottom-0 h-px scale-x-0 bg-amber transition-transform duration-[900ms] ease-heavy group-hover:scale-x-100" />
          </span>
        </h3>
        <p data-copy className="max-w-[34ch] text-smoke">
          {t(`items.${meta.key}.note`)}
        </p>
        <a
          data-copy
          href={`#${meta.key}`}
          className="group/cta mt-2 inline-flex items-center gap-2 text-bone transition-colors duration-300 hover:text-amber"
        >
          <span className="eyebrow !text-inherit">
            {t(`items.${meta.key}.cta`)}
          </span>
          <span className="transition-transform duration-500 ease-heavy ltr:group-hover/cta:translate-x-1 rtl:group-hover/cta:-translate-x-1">
            <Arrow />
          </span>
        </a>
      </div>
    </div>
  );
}
