import type { Metadata } from "next";
import { ArrowRight, MonitorPlay } from "lucide-react";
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
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#1d1a24] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/estate/marlowe/hero.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d1a24] via-[#1d1a24]/60 to-transparent" />
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <EstateLogo dark />
          <LangSwitch locale={locale} path="/estate" dark />
        </header>
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
          <h1 className="max-w-3xl font-serif text-5xl font-bold leading-tight sm:text-6xl">{s.featuresTitle}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{s.productText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={demo} className="inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-6 py-3.5 font-bold text-ink-900">
              {s.tryDemo} <ArrowRight className="h-4 w-4" />
            </a>
            <a href={`/estate/${MARLOWE_SLUG}/live?locale=${locale}`} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-bold">
              <MonitorPlay className="h-4 w-4" /> {s.liveScreen}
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
        <a href={`https://varaaai.com${locale === "vi" ? "" : `/${locale}`}/support`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 font-bold text-white">
          {s.contactUs} <ArrowRight className="h-4 w-4" />
        </a>
      </section>
    </main>
  );
}
