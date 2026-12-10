import type { Metadata } from "next";
import { ArrowRight, Check, Crown, MonitorPlay } from "lucide-react";
import { manageStrings } from "@/lib/estate/manage-strings";
import { ESTATE_PRICES, staffUrl } from "@/lib/estate/plan";
import { fullMoney } from "@/lib/estate/money";
import { MARLOWE_SLUG } from "@/lib/estate/marlowe";
import { estateLocale, estateStrings } from "@/lib/estate/strings";
import { EstateLogo, LangSwitch } from "@/components/estate/estate-chrome";

type Props = { searchParams: Promise<{ locale?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const s = estateStrings(estateLocale((await searchParams).locale));
  return { title: `${s.productTitle} · ${s.featuresTitle}`, description: s.productText };
}

/** estate.varaaai.com home: what the product does, and the sample project. */
export default async function EstateHome({ searchParams }: Props) {
  const locale = estateLocale((await searchParams).locale);
  const s = estateStrings(locale);
  const demo = `/estate/${MARLOWE_SLUG}?locale=${locale}`;
  const m = manageStrings(locale);
  const start = staffUrl(`/estate/dashboard?locale=${locale}`);
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#1d1a24] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/estate/marlowe/hero.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d1a24] via-[#1d1a24]/60 to-transparent" />
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <EstateLogo dark />
          <span className="flex items-center gap-2">
            <a href={start} className="hidden rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold sm:inline-block">
              {m.myProjects}
            </a>
            <LangSwitch locale={locale} path="/estate" dark />
          </span>
        </header>
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
          <h1 className="max-w-3xl font-serif text-5xl font-bold leading-tight sm:text-6xl">{s.featuresTitle}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{s.productText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={start} className="inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-6 py-3.5 font-bold text-ink-900">
              {m.trialCta} <ArrowRight className="h-4 w-4" />
            </a>
            <a href={demo} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-ink-900">
              {s.tryDemo}
            </a>
            <a href={`/estate/${MARLOWE_SLUG}/live?locale=${locale}`} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold">
              <MonitorPlay className="h-4 w-4" /> {s.liveScreen}
            </a>
            <a href={`/estate/agency/an-cu-realty${locale === "vi" ? "" : `?locale=${locale}`}`} className="inline-flex items-center gap-2 rounded-full border border-[#e8d3a6]/60 px-6 py-3.5 font-bold text-[#e8d3a6]">
              {locale === "vi" ? "Mẫu công ty môi giới" : locale === "fi" ? "Välitystoimiston malli" : "Brokerage sample"}
            </a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.features.map(([t, d], i) => (
            <div key={t} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
              <span className="font-serif text-3xl font-bold text-[#b08a3e]">0{i + 1}</span>
              <h2 className="mt-2 font-bold text-ink-900">{t}</h2>
              <p className="mt-1 text-sm text-ink-600">{d}</p>
            </div>
          ))}
        </div>
        <h2 id="pricing" className="mt-16 scroll-mt-4 font-serif text-4xl font-bold text-ink-900">{m.pricingTitle}</h2>
        <p className="mt-2 max-w-2xl text-ink-600">{m.pricingText}</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{m.free}</p>
            <p className="mt-1 font-serif text-3xl font-bold">{fullMoney(0)}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              {m.features.free.map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-ink-900 p-6 text-white shadow-xl ring-2 ring-[#e8d3a6]">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e8d3a6]">
              <Crown className="h-4 w-4" /> {m.pro}
            </p>
            <p className="mt-1 font-serif text-3xl font-bold">
              {fullMoney(ESTATE_PRICES.month)}
              <span className="text-base font-normal text-white/60">{m.perMonth}</span>
            </p>
            <p className="text-sm text-white/70">
              {fullMoney(ESTATE_PRICES.year)}
              {m.perYear}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {m.features.pro.map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8d3a6]" /> {x}
                </li>
              ))}
            </ul>
            <a href={start} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#e8d3a6] px-5 py-3 text-sm font-bold text-ink-900">
              {m.trialCta} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
              <h3 className="font-bold text-ink-900">{m.eventPack}</h3>
              <p className="mt-1 text-2xl font-bold text-[#8a6a2b]">{fullMoney(ESTATE_PRICES.event)}</p>
              <p className="mt-1 text-sm text-ink-600">{m.eventPackText}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
              <h3 className="font-bold text-ink-900">{m.setup}</h3>
              <p className="mt-1 text-2xl font-bold text-[#8a6a2b]">
                {m.from} {fullMoney(ESTATE_PRICES.setupFrom)}
              </p>
              <p className="mt-1 text-sm text-ink-600">{m.setupText}</p>
            </div>
          </div>
        </div>
        <a href={`https://varaaai.com${locale === "vi" ? "" : `/${locale}`}/support`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 font-bold text-white">
          {s.contactUs} <ArrowRight className="h-4 w-4" />
        </a>
      </section>
    </main>
  );
}
