import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { ogImage } from "@/lib/og-image";
import { alternatesFor, localizedUrl, metaDescription } from "@/lib/seo";
import { SERIF } from "@/components/wiki/parts";
import { toolkitLang, TOOLKIT_PATH } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";
import { KINDS, MARKET_PATH, TRADES, countryName, isCountry, isKind, isTrade } from "@/lib/market/shared";
import { liveWhere } from "@/lib/market/server";
import { marketStrings } from "@/lib/market/strings";

type Search = { kind?: string; country?: string; trade?: string; city?: string; page?: string };
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };
const PER_PAGE = 24;

export const dynamic = "force-dynamic";

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v.trim().slice(0, 80) : undefined) || undefined;

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = marketStrings(lang);
  const filtered = Object.keys(await searchParams).length > 0;
  const description = metaDescription(s.meta);
  return {
    title: s.metaTitle,
    description,
    alternates: alternatesFor(MARKET_PATH, lang),
    // Filtered lists are the same ads again.
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: s.metaTitle, description, url: localizedUrl(lang, MARKET_PATH), type: "website", siteName: "VaraaAi", images: [ogImage(locale)] },
  };
}

export default async function MarketPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = marketStrings(lang);
  const sp = await searchParams;
  const q: Search = {
    kind: isKind(sp.kind) ? sp.kind : undefined,
    country: isCountry(sp.country) ? sp.country : undefined,
    trade: isTrade(sp.trade) ? sp.trade : undefined,
    city: one(sp.city),
  };
  const page = Math.min(500, Math.max(1, Number.parseInt(one(sp.page) ?? "1", 10) || 1));
  const live = liveWhere();
  const where = { ...live, kind: q.kind, country: q.country, trade: q.trade, ...(q.city ? { city: { contains: q.city } } : {}) };
  const [ads, total, places] = await Promise.all([
    prisma.marketAd.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
      select: { id: true, kind: true, intent: true, trade: true, country: true, city: true, title: true, price: true, lang: true, publishedAt: true, photos: { select: { id: true }, orderBy: { sort: "asc" }, take: 1 } },
    }),
    prisma.marketAd.count({ where }),
    prisma.marketAd.groupBy({ by: ["country"], where: live }),
  ]);
  const href = (change: Search) => {
    const all = Object.entries({ ...q, ...change }).filter(([, v]) => v) as [string, string][];
    return all.length ? `${MARKET_PATH}?${new URLSearchParams(all)}` : MARKET_PATH;
  };
  const countries = [...new Set([...places.map((p) => p.country), ...(q.country ? [q.country] : [])])].map((c) => ({ code: c, name: countryName(c, lang) })).sort((a, b) => a.name.localeCompare(b.name, lang));
  const pages = Math.ceil(total / PER_PAGE);
  const filtered = !!(q.kind || q.country || q.trade || q.city);
  const date = new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Europe/Helsinki" });
  const kit = toolkitStrings(lang).hub;

  return (
    <div lang={lang} className="bg-mist-50 pb-20">
      <header className="bg-[#1a1326] text-white">
        <div className="container max-w-5xl py-10 sm:py-14">
          <p className="font-extrabold text-[#e8d3a6]">Salon Market</p>
          <h1 className={`${SERIF} mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-5xl`}>{s.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{s.lead}</p>
          <Link href={`${MARKET_PATH}/new${q.kind ? `?kind=${q.kind}` : ""}`} className="btn-accent mt-6 min-h-12 px-6">{s.post}</Link>
        </div>
      </header>

      <div className="container max-w-5xl pt-6 sm:pt-8">
        <nav aria-label="Salon Market" className="grid grid-cols-4 gap-1 rounded-2xl bg-white p-1 ring-1 ring-ink-100">
          {([undefined, ...KINDS] as const).map((k) => (
            <Link key={k ?? "all"} href={href({ kind: k })} aria-current={q.kind === k ? "page" : undefined} className={`flex min-h-12 items-center justify-center rounded-xl px-1.5 text-center text-sm font-bold leading-tight sm:text-[15px] ${q.kind === k ? "bg-primary-500 text-white" : "text-ink-700 hover:bg-primary-50"}`}>
              {k ? s.kinds[k] : s.all}
            </Link>
          ))}
        </nav>

        <form action={localizedUrl(locale, MARKET_PATH).replace(/^https?:\/\/[^/]+/, "")} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
          {q.kind && <input type="hidden" name="kind" value={q.kind} />}
          <select name="country" aria-label={s.country} defaultValue={q.country ?? ""} className="input min-h-12 !text-base">
            <option value="">{s.anyCountry}</option>
            {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
          <select name="trade" aria-label={s.trade} defaultValue={q.trade ?? ""} className="input min-h-12 !text-base">
            <option value="">{s.anyTrade}</option>
            {TRADES.map((t) => <option key={t} value={t}>{s.trades[t]}</option>)}
          </select>
          <input name="city" aria-label={s.city} placeholder={s.city} defaultValue={q.city} maxLength={80} className="input min-h-12 !text-base" />
          <button type="submit" className="btn-outline min-h-12 justify-center"><Search className="h-4 w-4" aria-hidden /> {s.search}</button>
        </form>

        {ads.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-ink-100 sm:p-10">
            <h2 className={`${SERIF} text-2xl font-bold text-ink-900`}>{s.empty}</h2>
            {total === 0 && places.length === 0 && <p className="mt-2 text-base text-ink-700">{s.emptyBody}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`${MARKET_PATH}/new${q.kind ? `?kind=${q.kind}` : ""}`} className="btn-primary min-h-12">{s.post}</Link>
              {filtered && <Link href={MARKET_PATH} className="btn-ghost min-h-12">{s.clear}</Link>}
            </div>
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm font-semibold text-ink-700">{s.count(total)}</p>
            <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
              {ads.map((a) => (
                <li key={a.id}>
                  <Link href={`${MARKET_PATH}/${a.id}`} className="group flex gap-4 p-4 transition hover:bg-primary-50/50 sm:gap-6 sm:p-6">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#8a6a2a]">{s.intents[`${a.kind}.${a.intent}`]} · {isTrade(a.trade) ? s.trades[a.trade] : a.trade}</span>
                      <span lang={a.lang} className="mt-1 block break-words text-lg font-extrabold leading-snug text-ink-900 group-hover:text-primary-600">{a.title}</span>
                      {a.price && <span lang={a.lang} className="mt-1 block break-words font-bold text-ink-900">{a.price}</span>}
                      <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-700">
                        <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4 shrink-0" aria-hidden /> {a.city}, {countryName(a.country, lang)}</span>
                        {a.publishedAt && <span>{date.format(a.publishedAt)}</span>}
                      </span>
                    </span>
                    {a.photos[0] && (
                      <span className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-primary-50 sm:h-28 sm:w-36">
                        <Image src={`/api/market/photo/${a.photos[0].id}`} alt="" fill unoptimized className="object-cover" />
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            {pages > 1 && (
              <nav className="mt-6 flex items-center justify-between gap-3" aria-label={`${page}/${pages}`}>
                {page > 1 ? <Link href={href({ page: String(page - 1) })} className="btn-outline min-h-12">{s.prev}</Link> : <span />}
                <span className="text-sm font-semibold text-ink-700">{page}/{pages}</span>
                {page < pages ? <Link href={href({ page: String(page + 1) })} className="btn-outline min-h-12">{s.next}</Link> : <span />}
              </nav>
            )}
          </>
        )}

        <Link href={TOOLKIT_PATH} className="group mt-8 flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-[#e8d3a6] sm:p-7">
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-extrabold text-ink-900 group-hover:text-primary-600">{kit.name}</span>
            <span className="mt-1 block text-[15px] leading-relaxed text-ink-700">{kit.card}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-primary-500" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
