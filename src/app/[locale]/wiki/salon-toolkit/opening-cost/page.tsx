import type { Metadata } from "next";
import { CostCalculator } from "@/components/toolkit/cost-calculator";
import { NextCard, ToolkitFaq, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { SITE, localizedUrl } from "@/lib/seo";
import { COST_PATH, TEMPLATES_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const s = toolkitStrings(toolkitLang(locale)).cost;
  return toolkitMetadata(locale, COST_PATH, s.metaTitle, s.meta);
}

export default async function OpeningCostPage({ params }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const c = s.cost;
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: c.name,
    description: c.meta,
    url: localizedUrl(lang, COST_PATH),
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: lang,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: "VaraaAi", url: SITE },
  };
  return (
    <ToolkitShell locale={locale} path={COST_PATH} name={c.name} title={c.title} lead={c.lead} wide ld={ld}>
      <CostCalculator lang={lang} />
      <section className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-ink-100 print:hidden">
        <h2 className="text-lg font-extrabold text-ink-900">{c.howTitle}</h2>
        <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-700">
          {c.how.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>
      <ToolkitFaq title={s.faq} faqs={c.faqs} />
      <NextCard {...c.next} href="/business/apply" gold />
      <NextCard title={s.templates.name} body={s.templates.blurb} button={s.open} href={TEMPLATES_PATH} />
    </ToolkitShell>
  );
}
