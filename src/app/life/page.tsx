import type { Metadata } from "next";
import { ArrowRight, CalendarCheck, Check, MapPin, Sparkles } from "lucide-react";
import { LIFE_SECTORS, lifeStrings } from "@/lib/life/strings";
import { SECTOR_SLUG } from "@/lib/life/sectors";
import {
  LifeFooter,
  LifeHeader,
  SECTOR_ICON,
  SECTOR_TINT,
  lifeAlternates,
  lifeHref,
  mainSite,
  resolveLifeLocale,
} from "@/components/life/life-chrome";
import { LifePlaces } from "@/components/life/life-places";
import { SECTOR_VERTICAL, lifePlaces } from "@/lib/life/places";
import type { LifeSectorKey } from "@/lib/life/strings";

type Props = { searchParams: Promise<{ locale?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const s = lifeStrings(await resolveLifeLocale(searchParams));
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: lifeAlternates("/"),
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: "https://life.varaaai.com", siteName: "VaraaAi Life" },
  };
}

export default async function LifeHome({ searchParams }: Props) {
  const locale = await resolveLifeLocale(searchParams);
  const s = lifeStrings(locale);
  const main = mainSite(locale);
  const places = await lifePlaces(locale, undefined, 9);
  const sectorOf = (v: string) => (Object.keys(SECTOR_VERTICAL) as LifeSectorKey[]).find((k) => SECTOR_VERTICAL[k] === v);

  return (
    <>
      <LifeHeader locale={locale} />

      <section className="relative overflow-hidden bg-primary-900 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#b08a3e]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-primary-500/40 blur-3xl" />
        <div className="container relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8d3a6]">
              <Sparkles className="h-3.5 w-3.5" />
              {s.hero.eyebrow}
            </p>
            <h1 className="mt-6 font-serif text-[2.6rem] font-semibold leading-[1.1] sm:text-6xl">
              {s.hero.title}
              <br />
              <span className="italic text-[#e8d3a6]">{s.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{s.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#sectors" className="inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-7 py-3.5 text-sm font-semibold text-primary-900 transition hover:-translate-y-0.5">
                {s.hero.explore}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={`${main}/business/apply`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                {s.hero.forBusiness}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {LIFE_SECTORS.slice(0, 4).map((k, i) => {
              const Icon = SECTOR_ICON[k];
              return (
                <a
                  key={k}
                  href={lifeHref(`/${SECTOR_SLUG[k]}`, locale)}
                  className={`rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition hover:bg-white/[0.1] ${i % 2 === 1 ? "translate-y-6" : ""}`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8d3a6]/15 text-[#e8d3a6]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-semibold leading-snug">{s.sectors[k].name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">{s.sectors[k].examples}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="sectors" className="container scroll-mt-20 py-20 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">{s.sectorsKicker}</p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">{s.sectorsTitle}</h2>
        <p className="mt-3 max-w-2xl text-ink-400">{s.sectorsText}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIFE_SECTORS.map((k) => {
            const Icon = SECTOR_ICON[k];
            return (
              <a key={k} href={lifeHref(`/${SECTOR_SLUG[k]}`, locale)} className="group rounded-3xl border border-ink-100 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(31,24,45,0.35)] transition hover:-translate-y-1">
                <div className="flex items-start justify-between gap-4">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${SECTOR_TINT[k]}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-[#f6efe1] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#8a6a2c]">{s.soon}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{s.sectors[k].name}</h3>
                <p className="mt-2 leading-relaxed text-ink-400">{s.sectors[k].text}</p>
                <p className="mt-5 border-t border-ink-100 pt-4 text-sm text-ink-700">{s.sectors[k].examples}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                  {s.ui.learnMore}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            );
          })}
          <article className="flex flex-col justify-between rounded-3xl bg-primary-800 p-7 text-white">
            <div>
              <MapPin className="h-6 w-6 text-[#e8d3a6]" />
              <p className="mt-5 text-lg font-semibold leading-snug">{s.accountNote}</p>
            </div>
            <a href={main} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e8d3a6] hover:underline">
              {s.beautyLink}
              <ArrowRight className="h-4 w-4" />
            </a>
          </article>
        </div>
      </section>

      {places.length > 0 && (
        <section id="places" className="container scroll-mt-20 pb-20 md:pb-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">
            {locale === "vi" ? "Đặt ngay" : locale === "fi" ? "Varaa nyt" : "Book now"}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            {locale === "vi" ? "Địa điểm trên VaraaAi Life" : locale === "fi" ? "Paikat VaraaAi Lifessa" : "Places on VaraaAi Life"}
          </h2>
          <div className="mt-8">
            <LifePlaces
              places={places}
              locale={locale}
              sectorName={(p) => {
                const k = sectorOf(p.vertical);
                return k ? s.sectors[k].name : "";
              }}
            />
          </div>
        </section>
      )}

      <section id="how" className="scroll-mt-20 border-y border-ink-100 bg-white py-20 md:py-24">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">{s.howKicker}</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">{s.howTitle}</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {s.steps.map(([title, text], i) => (
              <li key={title} className="rounded-3xl bg-[#faf8f5] p-7">
                <span className="font-serif text-4xl font-semibold text-primary-300">0{i + 1}</span>
                <p className="mt-4 text-lg font-semibold">{title}</p>
                <p className="mt-2 text-ink-400">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="business" className="container scroll-mt-20 py-20 md:py-24">
        <div className="grid gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-800 to-primary-900 p-8 text-white sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8d3a6]">{s.businessKicker}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">{s.businessTitle}</h2>
            <p className="mt-4 text-white/70">{s.businessText}</p>
            <a href={`${main}/business/apply`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-7 py-3.5 text-sm font-semibold text-primary-900 transition hover:-translate-y-0.5">
              <CalendarCheck className="h-4 w-4" />
              {s.businessCta}
            </a>
          </div>
          <ul className="space-y-3">
            {s.businessPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8d3a6] text-primary-900">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-white/85">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LifeFooter locale={locale} />
    </>
  );
}
