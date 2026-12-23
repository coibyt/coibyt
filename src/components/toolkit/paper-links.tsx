import { Download, FileText } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TOOLKIT_COUNTRIES } from "@/lib/toolkit/calc";
import { FORMS_PATHS, FORMS_STRINGS, TRADES, contractPath, type Trade } from "@/lib/toolkit/forms";
import type { ToolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

const chip = "inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary-50 px-4 text-[15px] font-bold text-primary-700 ring-1 ring-primary-100 transition hover:bg-primary-100";

/** One button per trade, each opening that trade's papers. */
export function TradeLinks({ lang, except }: { lang: ToolkitLang; except?: Trade }) {
  const f = FORMS_STRINGS[lang];
  return (
    <ul className="flex flex-wrap gap-2">
      {TRADES.filter((t) => t !== except).map((t) => (
        <li key={t}><Link href={FORMS_PATHS[t]} className={chip}>{f.trades[t]}</Link></li>
      ))}
    </ul>
  );
}

/** One button per country, each opening that country's contracts. */
export function ContractCountries({ lang }: { lang: ToolkitLang }) {
  const s = toolkitStrings(lang);
  return (
    <ul className="flex flex-wrap gap-2">
      {TOOLKIT_COUNTRIES.map((c) => (
        <li key={c}><Link href={contractPath(c)} aria-label={FORMS_STRINGS[lang].contractName(s.countries[c])} className={chip}>{s.countries[c]}</Link></li>
      ))}
    </ul>
  );
}

/** A document with one download button per language version. */
export function PaperRow({ title, inside, files }: { title: string; inside: string; files: { href: string; label: string; lang?: string }[] }) {
  return (
    <li className="p-5 sm:p-6">
      <div className="flex gap-4">
        <FileText className="mt-0.5 h-6 w-6 shrink-0 text-[#b08a3e]" strokeWidth={1.6} aria-hidden />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold leading-snug text-ink-900">{title}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{inside}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {files.map((f) => (
              <li key={f.href}>
                <a href={f.href} download lang={f.lang} aria-label={`${title}: ${f.label} (Word)`} className={chip}>
                  <Download className="h-4 w-4 shrink-0" aria-hidden /> {f.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function SourceList({ title, sources }: { title: string; sources: { name: string; url: string }[] }) {
  if (!sources.length) return null;
  return (
    <section className="mt-10 text-[15px]">
      <h2 className="font-extrabold text-ink-900">{title}</h2>
      <ul className="mt-2 space-y-1.5">
        {sources.map((x) => (
          <li key={x.url}>
            <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary-600 underline decoration-[#c9a25a] underline-offset-[3px] hover:text-primary-800">{x.name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
