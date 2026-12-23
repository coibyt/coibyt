import type { Metadata } from "next";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { OfficialDocs } from "@/components/toolkit/official-docs";
import { ContractCountries, TradeLinks } from "@/components/toolkit/paper-links";
import { NextCard, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { FILES } from "@/lib/toolkit/files";
import { FORMS_STRINGS } from "@/lib/toolkit/forms";
import { COST_PATH, TEMPLATES_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const s = toolkitStrings(toolkitLang(locale)).templates;
  return toolkitMetadata(locale, TEMPLATES_PATH, s.metaTitle, s.meta);
}

export default async function TemplatesPage({ params }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const t = s.templates;
  const f = FORMS_STRINGS[lang];
  const list = (type: "xlsx" | "docx") => (
    <ul className="mt-4 divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
      {FILES.filter((f) => f.type === type).map((f) => {
        const Icon = type === "xlsx" ? FileSpreadsheet : FileText;
        return (
          <li key={f.slug} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
            <div className="flex min-w-0 flex-1 gap-4">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#b08a3e]" strokeWidth={1.6} aria-hidden />
              <div>
                <h3 className="text-lg font-extrabold leading-snug text-ink-900">{f.text[lang].title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{f.text[lang].inside}</p>
              </div>
            </div>
            <a href={`/salon-files/${f.slug}-${lang}.${type}`} download aria-label={`${t.download}: ${f.text[lang].title}`} className="btn-outline min-h-12 shrink-0 justify-center">
              <Download className="h-4 w-4" aria-hidden /> {t.download}
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <ToolkitShell locale={locale} path={TEMPLATES_PATH} name={t.name} title={t.title} lead={t.lead}>
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 ring-1 ring-[#e8d3a6]">
          <h2 className="text-lg font-extrabold text-ink-900">{f.tradeTitle}</h2>
          <p className="mb-4 mt-1 text-[15px] leading-relaxed text-ink-700">{f.tradeBlurb}</p>
          <TradeLinks lang={lang} />
        </section>
        <section className="rounded-3xl bg-white p-6 ring-1 ring-[#e8d3a6]">
          <h2 className="text-lg font-extrabold text-ink-900">{f.contractTitle}</h2>
          <p className="mb-4 mt-1 text-[15px] leading-relaxed text-ink-700">{f.contractBlurb}</p>
          <ContractCountries lang={lang} />
        </section>
      </div>
      <h2 className="text-xl font-extrabold text-ink-900">{t.excel}</h2>
      {list("xlsx")}
      <h2 className="mt-10 text-xl font-extrabold text-ink-900">{t.word}</h2>
      <p className="mt-3 rounded-2xl bg-[#fdf6e6] p-5 text-[15px] leading-relaxed text-ink-900">{t.law}</p>
      {list("docx")}
      <OfficialDocs lang={lang} />
      <NextCard title={s.cost.name} body={s.cost.blurb} button={s.open} href={COST_PATH} />
      <NextCard {...s.cost.next} href="/business/apply" gold />
    </ToolkitShell>
  );
}
