import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SERIF } from "@/components/wiki/parts";
import { ChecklistCountries } from "@/components/toolkit/country-links";
import { COST_PATH, SUPPLIERS_PATH, TEMPLATES_PATH, TOOLKIT_FOR_LESSON, TOOLKIT_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";
import { marketStrings } from "@/lib/market/strings";

/** The toolkit on the wiki front page. */
export function ToolkitCard({ locale }: { locale: string }) {
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const links = [
    { href: COST_PATH, label: s.cost.name },
    { href: TEMPLATES_PATH, label: s.templates.name },
    { href: SUPPLIERS_PATH, label: s.suppliers.name },
  ];
  return (
    <section className="container pt-14 sm:pt-16">
      <div className="grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-[#e8d3a6] sm:p-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <h2 className={`${SERIF} text-2xl font-bold text-ink-900 sm:text-[2rem] sm:leading-tight`}>
            <Link href={TOOLKIT_PATH} className="hover:text-primary-600">{s.hub.name}</Link>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-700">{s.hub.card}</p>
        </div>
        <ul className="divide-y divide-ink-100">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex items-center justify-between gap-3 py-3.5 font-bold text-ink-900 hover:text-primary-600">
                {l.label} <ArrowRight className="h-4 w-4 shrink-0 text-primary-500" aria-hidden />
              </Link>
            </li>
          ))}
          <li className="pt-3.5">
            <p className="mb-3 font-bold text-ink-900">{s.check.title}</p>
            <ChecklistCountries lang={lang} />
          </li>
        </ul>
      </div>
    </section>
  );
}

const MARKET_FOR_LESSON: Record<string, "JOB" | "SHOP"> = { "sang-lai-tiem-cu": "SHOP", "dang-tin-tuyen-tho-nail": "JOB" };

/** The tool, template or ad section that belongs with an article. */
export function LessonTools({ lesson, lang }: { lesson?: string | null; lang: string }) {
  if (!lesson) return null;
  const l = toolkitLang(lang);
  const s = toolkitStrings(l);
  const tool = TOOLKIT_FOR_LESSON[lesson];
  const cards: { href: string; title: string; body: string }[] = [];
  if (tool === "cost") cards.push({ href: COST_PATH, title: s.cost.name, body: s.cost.blurb });
  if (tool === "templates") cards.push({ href: TEMPLATES_PATH, title: s.templates.name, body: s.templates.blurb });
  const kind = MARKET_FOR_LESSON[lesson];
  if (kind) {
    const m = marketStrings(l);
    cards.push({ href: `/market?kind=${kind}`, title: `Salon Market: ${m.kinds[kind]}`, body: m.kindBlurb[kind] });
  }
  if (!cards.length && tool !== "checklists") return null;
  return (
    <ul className="mt-10 space-y-3 print:hidden">
      {tool === "checklists" && (
        <li className="rounded-2xl bg-white p-5 ring-1 ring-[#e8d3a6]">
          <p className="text-base font-extrabold leading-snug text-ink-900 sm:text-[17px]">{s.check.title}</p>
          <p className="mb-3 mt-1 text-[15px] leading-relaxed text-ink-700">{s.check.blurb}</p>
          <ChecklistCountries lang={l} />
        </li>
      )}
      {cards.map((c) => (
        <li key={c.href}>
          <Link href={c.href} className="group flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-[#e8d3a6] transition hover:shadow-card">
            <span className="min-w-0 flex-1">
              <span className="block text-base font-extrabold leading-snug text-ink-900 group-hover:text-primary-600 sm:text-[17px]">{c.title}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-ink-700">{c.body}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-primary-500" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
