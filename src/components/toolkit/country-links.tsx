import { Link } from "@/i18n/navigation";
import { TOOLKIT_COUNTRIES } from "@/lib/toolkit/calc";
import { CHECKLIST_PATHS, type ToolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

/** One small button per country, each opening that country's checklist. */
export function ChecklistCountries({ lang }: { lang: ToolkitLang }) {
  const s = toolkitStrings(lang);
  return (
    <ul className="flex flex-wrap gap-2">
      {TOOLKIT_COUNTRIES.map((c) => (
        <li key={c}>
          <Link href={CHECKLIST_PATHS[c]} aria-label={s.check.name[c]} className="inline-flex min-h-11 items-center rounded-xl bg-primary-50 px-4 text-[15px] font-bold text-primary-700 ring-1 ring-primary-100 transition hover:bg-primary-100">
            {s.countries[c]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
