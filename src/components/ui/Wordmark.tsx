const NAME_AR = "دار عنبر";
const NAME_EN = "DAR ANBAR";

type Variant = "hero" | "header" | "footer";

const AR_SIZE: Record<Variant, string> = {
  hero: "text-[clamp(3.25rem,11vw,9rem)]",
  header: "text-[1.35rem]",
  footer: "text-[12vw]",
};

const EN_SIZE: Record<Variant, string> = {
  hero: "text-[clamp(0.7rem,1.4vw,1rem)]",
  header: "text-[0.55rem]",
  footer: "text-[clamp(0.8rem,1.6vw,1.25rem)]",
};

const GAP: Record<Variant, string> = {
  hero: "gap-3",
  header: "gap-1",
  footer: "gap-4",
};

export function Wordmark({
  variant = "hero",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex flex-col items-center ${GAP[variant]} ${className}`}
      aria-label={`${NAME_EN}, ${NAME_AR}`}
    >
      <span
        lang="ar"
        dir="rtl"
        aria-hidden="true"
        className={`font-aref leading-none text-bone ${AR_SIZE[variant]}`}
      >
        {NAME_AR}
      </span>
      <span
        lang="en"
        aria-hidden="true"
        className={`font-marcellus leading-none text-smoke tracking-[0.2em] ${EN_SIZE[variant]}`}
      >
        {NAME_EN}
      </span>
    </span>
  );
}
