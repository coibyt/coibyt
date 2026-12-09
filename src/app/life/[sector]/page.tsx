import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Check, ChevronDown, Sparkles } from "lucide-react";
import { LIFE_SECTORS, lifeStrings } from "@/lib/life/strings";
import { SECTOR_SLUG, sectorForSlug, sectorPage } from "@/lib/life/sectors";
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

type Props = { params: Promise<{ sector: string }>; searchParams: Promise<{ locale?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const key = sectorForSlug((await params).sector);
  if (!key) return {};
  const p = sectorPage(await resolveLifeLocale(searchParams), key);
  const path = `/${SECTOR_SLUG[key]}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: lifeAlternates(path),
    openGraph: { title: p.metaTitle, description: p.metaDescription, url: `https://life.varaaai.com${path}`, siteName: "VaraaAi Life" },
  };
}

export default async function LifeSectorPage({ params, searchParams }: Props) {
  const key = sectorForSlug((await params).sector);
  if (!key) notFound();
  const locale = await resolveLifeLocale(searchParams);
  const s = lifeStrings(locale);
  const p = sectorPage(locale, key);
  const Icon = SECTOR_ICON[key];
  const places = await lifePlaces(locale, SECTOR_VERTICAL[key]);
  const apply = `${mainSite(locale)}/business/apply`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <LifeHeader locale={locale} />

      <section className="relative overflow-hidden border-b border-ink-100">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[#e8d3a6]/40 blur-3xl" />
        <div className="container relative py-16 md:py-24">
          <a href={lifeHref("/", locale)} className="text-sm font-medium text-ink-400 hover:text-ink-900">
            ← {s.ui.home}
          </a>
          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${SECTOR_TINT[key]}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[#f6efe1] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#8a6a2c]">{s.soon}</span>
              </div>
              <h1 className="mt-6 font-serif text-[2.5rem] font-semibold leading-[1.1] sm:text-6xl">
                {p.title}
                <br />
                <span className="italic text-[#b08a3e]">{p.accent}</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-400">{p.intro}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={apply} className="inline-flex items-center gap-2 rounded-full bg-primary-800 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                <CalendarCheck className="h-4 w-4" />
                {s.businessCta}
              </a>
              <a href={lifeHref("/guide", locale)} className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white px-7 py-3.5 text-sm font-semibold text-ink-700 transition hover:text-ink-900">
                {s.nav.guide}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="places" className="container scroll-mt-20 pt-16 md:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">
          {locale === "vi" ? "Đặt ngay" : locale === "fi" ? "Varaa nyt" : "Book now"}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold">
          {locale === "vi" ? `${s.sectors[key].name} trên VaraaAi` : locale === "fi" ? `${s.sectors[key].name} VaraaAi:ssa` : `${s.sectors[key].name} on VaraaAi`}
        </h2>
        <div className="mt-8">
          <LifePlaces places={places} locale={locale} />
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">{s.ui.bookTitle}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {p.book.map(([title, text]) => (
            <article key={title} className="rounded-3xl border border-ink-100 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(31,24,45,0.35)]">
              <Sparkles className="h-5 w-5 text-[#b08a3e]" />
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 leading-relaxed text-ink-400">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-100 bg-white py-16 md:py-20">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">{s.ui.stepsTitle}</p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {p.steps.map(([title, text], i) => (
              <li key={title} className="rounded-3xl bg-[#faf8f5] p-7">
                <span className="font-serif text-4xl font-semibold text-primary-300">0{i + 1}</span>
                <p className="mt-4 text-lg font-semibold">{title}</p>
                <p className="mt-2 text-ink-400">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <div className="grid gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-800 to-primary-900 p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8d3a6]">{s.ui.bizTitle}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight">{s.ui.earlyTitle}</h2>
            <p className="mt-4 text-white/70">{s.ui.earlyText}</p>
            <a href={apply} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8d3a6] px-7 py-3.5 text-sm font-semibold text-primary-900 transition hover:-translate-y-0.5">
              <CalendarCheck className="h-4 w-4" />
              {s.businessCta}
            </a>
          </div>
          <ul className="space-y-3">
            {p.biz.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8d3a6] text-primary-900">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-white/85">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container pb-16 md:pb-20">
        <h2 className="font-serif text-3xl font-semibold">{s.ui.faqTitle}</h2>
        <div className="mt-8 divide-y divide-ink-100 rounded-3xl border border-ink-100 bg-white">
          {p.faq.map(([q, a]) => (
            <details key={q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {q}
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-400">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-100 bg-white py-14">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b08a3e]">{s.ui.otherSectors}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {LIFE_SECTORS.filter((k) => k !== key).map((k) => {
              const Other = SECTOR_ICON[k];
              return (
                <a
                  key={k}
                  href={lifeHref(`/${SECTOR_SLUG[k]}`, locale)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-ink-100 bg-[#faf8f5] py-2 pl-2 pr-5 text-sm font-semibold text-ink-700 transition hover:border-primary-300 hover:text-ink-900"
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${SECTOR_TINT[k]}`}>
                    <Other className="h-4 w-4" />
                  </span>
                  {s.sectors[k].name}
                  <ArrowRight className="h-4 w-4 text-ink-400" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <LifeFooter locale={locale} />
    </>
  );
}
