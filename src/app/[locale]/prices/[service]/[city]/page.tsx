// What a service costs in a city: /prices/<service>/<city>
// (e.g. /fi/prices/geelikynnet/helsinki). Worked out from the prices the salons
// publish themselves; a city without enough of them has no page.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { faqJsonLd, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { ogImage } from "@/lib/og-image";
import { LISTING_STRINGS, directorySeo, kindOf, fmtDate, fmtMoney, isDirectoryLocale, langOf, pagePath, placeName, profilePath, serviceName } from "@/lib/listings";
import { relatedGuides } from "@/lib/listings/guides";
import { EXTRAS_NOTE, cityPrices, otherCityPrices, priceMarket, pricePath, priceWords } from "@/lib/listings/prices";

export const revalidate = 86400;

type Params = Promise<{ locale: string; service: string; city: string }>;
/** The table stays readable on a phone; the directory page has every salon. */
const MAX_ROWS = 40;

async function load(params: Params) {
  const { locale, service, city } = await params;
  if (!isDirectoryLocale(locale)) return null;
  const m = priceMarket(service, city);
  const prices = m && cityPrices(m, service);
  if (!m || !prices) return null;
  const lang = langOf(locale);
  const rows = prices.salons.slice(0, MAX_ROWS);
  const words = priceWords(m, service, lang, prices, { from: fmtDate(prices.checkedFrom, lang), to: fmtDate(prices.checkedTo, lang) }, rows.length);
  return { locale, service, m, prices, lang, rows, words };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const d = await load(params);
  if (!d) return {};
  const path = pricePath(d.m, d.service);
  const description = metaDescription(`${d.words.lead} ${d.words.faq[0][1]}`);
  return {
    title: { absolute: d.words.title },
    description,
    ...directorySeo(d.m, path, d.locale),
    openGraph: { title: d.words.title, description, url: localizedUrl(d.locale, path), siteName: "VaraaAi", type: "article", images: [ogImage(d.locale)] },
  };
}

const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-500";
const td = "px-4 py-3 align-top text-sm text-ink-800";

export default async function Page({ params }: { params: Params }) {
  const d = await load(params);
  if (!d) notFound();
  const { locale, service, m, prices, lang, rows, words } = d;
  const money = (n: number) => fmtMoney(n, m.currency, lang);
  const others = otherCityPrices(m, service);
  const listPath = pagePath(m, service, m.city);
  const sName = serviceName(m, service, lang);
  const guides = relatedGuides(kindOf(m, service), locale);
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VaraaAi", item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: `${sName}, ${placeName(m, m.city, lang)}`, item: localizedUrl(locale, listPath) },
        { "@type": "ListItem", position: 3, name: words.h1, item: localizedUrl(locale, pricePath(m, service)) },
      ],
    },
    faqJsonLd(words.faq),
  ];
  const cards = [
    { label: words.cards.start, value: money(prices.start) },
    { label: words.cards.middle, value: `${money(prices.q1)} – ${money(prices.q3)}` },
    { label: words.cards.span, value: `${money(prices.min)} – ${money(prices.max)}` },
    { label: words.cards.salons, value: String(prices.salons.length) },
  ];

  return (
    <div className="bg-mist-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <section className="relative overflow-hidden bg-primary-800">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-coral-400/25 blur-3xl" />
        <div className="container relative pb-10 pt-10 sm:pb-14 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-primary-100">
            <Link href="/" className="hover:text-white">VaraaAi</Link>
            <span aria-hidden>/</span>
            <Link href={listPath} className="hover:text-white">{sName}, {placeName(m, m.city, lang)}</Link>
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{words.h1}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">{words.lead}</p>
        </div>
      </section>

      <div className="container max-w-4xl space-y-10 py-10">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="rounded-2xl border border-[#e8d3a6]/60 bg-white p-4 shadow-sm">
              <dt className="text-xs font-medium leading-snug text-ink-500">{c.label}</dt>
              <dd className="mt-2 text-lg font-extrabold tracking-tight text-primary-800 sm:text-xl">{c.value}</dd>
            </div>
          ))}
        </dl>

        <section className="rounded-2xl border border-mist-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-ink-900">{words.sourceTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{words.source}{m.currency === "JPY" && EXTRAS_NOTE[lang] ? ` ${EXTRAS_NOTE[lang]}` : ""}</p>
        </section>

        {prices.areas.length > 1 && (
          <section>
            <h2 className="text-xl font-bold text-ink-900">{words.areasTitle}</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-mist-200 bg-white">
              <table className="w-full">
                <thead className="bg-mist-50">
                  <tr>
                    <th className={th}>{words.cols.area}</th>
                    <th className={th}>{words.cols.salons}</th>
                    <th className={th}>{words.cols.start}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist-100">
                  {prices.areas.map((a) => (
                    <tr key={a.area}>
                      <td className={td}>
                        <Link href={pagePath(m, service, a.area)} className="font-semibold text-primary-700 hover:underline">{placeName(m, a.area, lang)}</Link>
                      </td>
                      <td className={td}>{a.salons}</td>
                      <td className={`${td} font-semibold`}>{money(a.start)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-bold text-ink-900">{words.salonsTitle}</h2>
          <p className="mt-1 text-sm text-ink-500">{words.salonsNote}</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-mist-200 bg-white">
            <table className="w-full">
              <thead className="bg-mist-50">
                <tr>
                  <th className={th}>{words.cols.salon}</th>
                  <th className={th}>{words.cols.published}</th>
                  <th className={th}>{words.cols.cheapest}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist-100">
                {rows.map((s) => (
                  <tr key={s.listing.id}>
                    <td className={td}>
                      <Link href={profilePath(m, s.listing.id)} className="font-semibold text-primary-700 hover:underline">{s.listing.name}</Link>
                    </td>
                    <td className={`${td} whitespace-nowrap font-semibold`}>{s.lo === s.hi ? money(s.lo) : `${money(s.lo)} – ${money(s.hi)}`}</td>
                    <td className={td}>{s.loLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={listPath} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
            {words.all}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>

        {others.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-ink-900">{words.citiesTitle}</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-mist-200 bg-white">
              <table className="w-full">
                <thead className="bg-mist-50">
                  <tr>
                    <th className={th}>{words.cols.city}</th>
                    <th className={th}>{words.cols.salons}</th>
                    <th className={th}>{words.cols.start}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist-100">
                  <tr className="bg-[#e8d3a6]/20">
                    <td className={`${td} font-semibold`}>{placeName(m, m.city, lang)}</td>
                    <td className={td}>{prices.salons.length}</td>
                    <td className={`${td} font-semibold`}>{money(prices.start)}</td>
                  </tr>
                  {others.map((o) => (
                    <tr key={o.m.id}>
                      <td className={td}>
                        <Link href={pricePath(o.m, o.service)} className="font-semibold text-primary-700 hover:underline">{placeName(o.m, o.m.city, lang)}</Link>
                      </td>
                      <td className={td}>{o.prices.salons.length}</td>
                      <td className={`${td} font-semibold`}>{money(o.prices.start)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {guides.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-ink-900">{LISTING_STRINGS[lang].guidesTitle}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/wiki/${g.slug}`} className="block h-full rounded-2xl border border-mist-200 bg-white p-4 hover:border-primary-300">
                    <span className="font-semibold text-primary-700">{g.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-600">{g.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <div className="space-y-3">
            {words.faq.map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-mist-200 bg-white p-5">
                <h3 className="font-semibold text-ink-900">{q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
