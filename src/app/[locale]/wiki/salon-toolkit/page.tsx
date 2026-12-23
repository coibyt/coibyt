import type { Metadata } from "next";
import { ArrowRight, Calculator, ClipboardCheck, FileSignature, FileSpreadsheet, HeartHandshake, Store, Truck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { ChecklistCountries } from "@/components/toolkit/country-links";
import { ContractCountries, TradeLinks } from "@/components/toolkit/paper-links";
import { FORMS_STRINGS } from "@/lib/toolkit/forms";
import { COST_PATH, SUPPLIERS_PATH, TEMPLATES_PATH, TOOLKIT_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const s = toolkitStrings(toolkitLang(locale)).hub;
  return toolkitMetadata(locale, TOOLKIT_PATH, s.metaTitle, s.lead);
}

export default async function ToolkitPage({ params }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const f = FORMS_STRINGS[lang];
  const groups = [
    { icon: ClipboardCheck, title: s.check.title, body: s.check.blurb, links: <ChecklistCountries lang={lang} /> },
    { icon: FileSignature, title: f.contractTitle, body: f.contractBlurb, links: <ContractCountries lang={lang} /> },
    { icon: HeartHandshake, title: f.tradeTitle, body: f.tradeBlurb, links: <TradeLinks lang={lang} /> },
  ];
  const cards = [
    { href: COST_PATH, icon: Calculator, title: s.cost.name, body: s.cost.blurb },
    { href: TEMPLATES_PATH, icon: FileSpreadsheet, title: s.templates.name, body: s.templates.blurb },
    { href: SUPPLIERS_PATH, icon: Truck, title: s.suppliers.name, body: s.suppliers.blurb },
    { href: "/market", icon: Store, title: "Salon Market", body: s.adsCta.body },
  ];
  return (
    <ToolkitShell locale={locale} path={TOOLKIT_PATH} name={s.hub.name} title={s.hub.title} lead={s.hub.lead}>
      <ul className="divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
        {groups.map((g) => (
          <li key={g.title} className="flex items-start gap-4 p-5 sm:gap-6 sm:p-7">
            <g.icon className="h-7 w-7 shrink-0 text-[#b08a3e]" strokeWidth={1.6} aria-hidden />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-extrabold leading-snug text-ink-900">{g.title}</h2>
              <p className="mb-4 mt-1 text-[15px] leading-relaxed text-ink-700">{g.body}</p>
              {g.links}
            </div>
          </li>
        ))}
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group flex items-center gap-4 p-5 transition hover:bg-primary-50/50 sm:gap-6 sm:p-7">
              <c.icon className="h-7 w-7 shrink-0 text-[#b08a3e]" strokeWidth={1.6} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-ink-900 group-hover:text-primary-600">{c.title}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink-700">{c.body}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary-500" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </ToolkitShell>
  );
}
