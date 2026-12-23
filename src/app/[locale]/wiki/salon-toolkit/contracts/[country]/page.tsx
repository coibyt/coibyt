import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfficialDocs } from "@/components/toolkit/official-docs";
import { ContractCountries, PaperRow, SourceList } from "@/components/toolkit/paper-links";
import { NextCard, ToolkitFaq, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { TOOLKIT_COUNTRIES, type Country } from "@/lib/toolkit/calc";
import { CONTRACT_SLUGS, CONTRACT_SOURCES, CONTRACT_TEXT, FORMS_STRINGS, contractPath } from "@/lib/toolkit/forms";
import { CHECKLIST_PATHS, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

type Props = { params: Promise<{ locale: string; country: string }> };
const find = (slug: string): Country => TOOLKIT_COUNTRIES.find((c) => CONTRACT_SLUGS[c] === slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, country } = await params;
  const c = find(country);
  const x = CONTRACT_TEXT[c][toolkitLang(locale)];
  return toolkitMetadata(locale, contractPath(c), x.metaTitle, x.meta);
}

export default async function ContractsPage({ params }: Props) {
  const { locale, country } = await params;
  const c = find(country);
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const f = FORMS_STRINGS[lang];
  const x = CONTRACT_TEXT[c][lang];
  const vi = { code: "vi", label: c === "VN" ? f.onlyVi : f.withVi };
  const en = { code: "en", label: c === "GB" ? f.onlyEn : f.withEn };
  const versions = lang === "vi" ? [vi, en] : [en, vi];
  const files = (base: string) => versions.map((v) => ({ href: `/salon-files/${base}-${CONTRACT_SLUGS[c]}-${v.code}.docx`, label: v.label }));
  return (
    <ToolkitShell locale={locale} path={contractPath(c)} name={f.contractName(s.countries[c])} title={x.title} lead={x.lead} date>
      <ul className="divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
        <PaperRow title={f.chair} inside={f.chairInside} files={files("chair-rental")} />
        <PaperRow title={f.job} inside={f.jobInside} files={files("employment-contract")} />
      </ul>
      <p className="mt-6 rounded-2xl bg-[#fdf6e6] p-5 text-[15px] leading-relaxed text-ink-900">{f.draft}</p>
      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-ink-900">{f.which}</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl bg-white ring-1 ring-ink-100">
          <table className="w-full text-left text-[15px] leading-relaxed text-ink-700">
            <thead className="bg-primary-50 text-ink-900">
              <tr><td className="p-4" />{f.compareHead.map((h) => <th key={h} scope="col" className="p-4 font-extrabold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {f.compare.map(([q, a, b]) => (
                <tr key={q} className="align-top"><th scope="row" className="p-4 font-bold text-ink-900">{q}</th><td className="p-4">{a}</td><td className="p-4">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-ink-900">{f.facts}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-700 marker:text-[#b08a3e]">
          {x.facts.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>
      <OfficialDocs country={c} lang={lang} />
      <ToolkitFaq title={s.faq} faqs={x.faqs} />
      <SourceList title={s.sources} sources={CONTRACT_SOURCES[c]} />
      <section className="mt-10">
        <h2 className="mb-3 text-lg font-extrabold text-ink-900">{f.contractTitle}</h2>
        <ContractCountries lang={lang} />
      </section>
      <NextCard title={s.check.name[c]} body={s.check.blurb} button={s.open} href={CHECKLIST_PATHS[c]} />
      <NextCard {...s.cost.next} href="/business/apply" gold />
    </ToolkitShell>
  );
}
