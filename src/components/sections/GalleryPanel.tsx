import { type StaticImageData } from "next/image";
import { AppImage } from "@/components/ui/AppImage";

export function GalleryPanel({
  src,
  caption,
}: {
  src: StaticImageData;
  caption: string;
}) {
  return (
    <figure
      data-panel
      className="relative h-[68vh] w-[82vw] shrink-0 md:h-[62vh] md:w-[40vw]"
    >
      <div className="rounded-box relative h-full w-full overflow-hidden bg-ink-2">
        <AppImage
          src={src}
          alt={caption}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          quality={70}
          className="object-cover"
          style={{ filter: "saturate(0.85)" }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(13,10,8,0.8), transparent 55%)",
          }}
        />
      </div>
      <figcaption
        data-cap
        className="absolute bottom-6 start-6 flex items-center gap-3"
      >
        <span className="h-px w-8 bg-amber" />
        <span className="text-h3 text-bone">{caption}</span>
      </figcaption>
    </figure>
  );
}
