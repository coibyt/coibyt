import { ChecklistSteps } from "@/components/toolkit/checklist";
import { OfficialDocs } from "@/components/toolkit/official-docs";
import { NextCard, ToolkitFaq, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { FORMS_STRINGS, contractPath } from "@/lib/toolkit/forms";
import type { Country } from "@/lib/toolkit/calc";
import { CHECKLISTS, CHECK_SOURCES } from "@/lib/toolkit/checklists";
import { CHECKLIST_PATHS, COST_PATH, SUPPLIERS_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

export function checklistMetadata(locale: string, country: Country) {
  const c = CHECKLISTS[country][toolkitLang(locale)];
  return toolkitMetadata(locale, CHECKLIST_PATHS[country], c.metaTitle, c.meta);
}

export function ChecklistPage({ locale, country }: { locale: string; country: Country }) {
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const c = CHECKLISTS[country][lang];
  return (
    <ToolkitShell locale={locale} path={CHECKLIST_PATHS[country]} name={s.check.name[country]} title={c.title} lead={c.lead} date>
      <ChecklistSteps id={country} steps={c.steps} lang={lang} />
      <p className="mt-6 rounded-2xl bg-[#fdf6e6] p-5 text-[15px] leading-relaxed text-ink-900">{s.check.note}</p>
      <OfficialDocs country={country} lang={lang} />
      <ToolkitFaq title={s.faq} faqs={c.faqs} />
      <section className="mt-10 text-[15px]">
        <h2 className="font-extrabold text-ink-900">{s.sources}</h2>
        <ul className="mt-2 space-y-1.5">
          {CHECK_SOURCES[country].map((x) => (
            <li key={x.url}>
              <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary-600 underline decoration-[#c9a25a] underline-offset-[3px] hover:text-primary-800">{x.name}</a>
            </li>
          ))}
        </ul>
      </section>
      <NextCard title={FORMS_STRINGS[lang].contractName(s.countries[country])} body={FORMS_STRINGS[lang].contractBlurb} button={s.open} href={contractPath(country)} />
      <NextCard title={s.cost.name} body={s.cost.blurb} button={s.open} href={`${COST_PATH}?country=${country}`} />
      <NextCard title={s.suppliers.name} body={s.suppliers.blurb} button={s.open} href={`${SUPPLIERS_PATH}?country=${country}`} />
      <NextCard {...s.cost.next} href="/business/apply" gold />
    </ToolkitShell>
  );
}
