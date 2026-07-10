import { useTranslations } from "next-intl";

export function FooterColumn({
  ns,
  keys,
}: {
  ns: "shop" | "house";
  keys: string[];
}) {
  const t = useTranslations(`footer.columns.${ns}`);
  return (
    <div data-foot-reveal className="flex flex-col gap-4">
      <span className="eyebrow text-smoke/60">{t("heading")}</span>
      <ul className="flex flex-col gap-3">
        {keys.map((k) => (
          <li key={k}>
            <a
              href={`#${k}`}
              className="text-smoke transition-colors duration-300 hover:text-bone"
            >
              {t(`links.${k}`)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
