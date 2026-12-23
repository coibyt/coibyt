import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperRow, SourceList, TradeLinks } from "@/components/toolkit/paper-links";
import { NextCard, ToolkitFaq, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { FORMS_PATHS, FORMS_STRINGS, PAPER_LANGS, SHARED_PAPERS, TRADES, TRADE_PAPERS, TRADE_SOURCES, TRADE_TEXT, type Trade } from "@/lib/toolkit/forms";
import { TEMPLATES_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

type Props = { params: Promise<{ locale: string; trade: string }> };
const find = (slug: string): Trade => TRADES.find((t) => t === slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, trade } = await params;
  const t = find(trade);
  const x = TRADE_TEXT[t][toolkitLang(locale)];
  return toolkitMetadata(locale, FORMS_PATHS[t], x.metaTitle, x.meta);
}

export default async function TradeFormsPage({ params }: Props) {
  const { locale, trade } = await params;
  const t = find(trade);
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const f = FORMS_STRINGS[lang];
  const x = TRADE_TEXT[t][lang];
  // The reader's own language first.
  const langs = [...PAPER_LANGS].sort((a, b) => Number(b[0] === locale) - Number(a[0] === locale));
  const row = (title: string, inside: string, base: string) => (
    <PaperRow key={base} title={title} inside={inside} files={langs.map(([code, label]) => ({ href: `/salon-files/${base}-${code}.docx`, label, lang: code }))} />
  );
  const box = "mt-4 divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100";
  return (
    <ToolkitShell locale={locale} path={FORMS_PATHS[t]} name={x.name} title={x.title} lead={x.lead}>
      <h2 className="text-xl font-extrabold text-ink-900">{f.trades[t]}</h2>
      <ul className={box}>{TRADE_PAPERS.map((p) => row(p.title[lang], p.inside[lang], `${p.slug}-${t}`))}</ul>
      <h2 className="mt-10 text-xl font-extrabold text-ink-900">{f.shared}</h2>
      <ul className={box}>{SHARED_PAPERS.map((p) => row(p.title[lang], p.inside[lang], p.slug))}</ul>
      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-ink-900">{f.points}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-700 marker:text-[#b08a3e]">
          {x.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>
      <p className="mt-6 rounded-2xl bg-[#fdf6e6] p-5 text-[15px] leading-relaxed text-ink-900">{f.health}</p>
      <ToolkitFaq title={s.faq} faqs={x.faqs} />
      <SourceList title={s.sources} sources={TRADE_SOURCES[t]} />
      <section className="mt-10">
        <h2 className="mb-3 text-lg font-extrabold text-ink-900">{f.other}</h2>
        <TradeLinks lang={lang} except={t} />
      </section>
      <NextCard title={s.templates.name} body={s.templates.blurb} button={s.open} href={TEMPLATES_PATH} />
      <NextCard {...s.cost.next} href="/business/apply" gold />
    </ToolkitShell>
  );
}
