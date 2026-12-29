// A market or trade centre with several Asian food stores (lib/groceries/markets.ts): how to get there,
// hours, what is sold, its stores and the restaurants around.
import { BadgeCheck, MapPin, Navigation } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SalonArticle } from "@/components/listings/salon-article";
import { NearRestaurants } from "@/components/groceries/near-restaurants";
import { StoreTiles } from "@/components/groceries/near-stores";
import { PlaceMap } from "@/components/restaurants/place-map";
import { around, loadStores, rankedStores } from "@/lib/groceries/data";
import type { Market } from "@/lib/groceries/markets";
import { originText } from "@/lib/groceries/names";
import { SHOP_REGIONS, shopBase } from "@/lib/groceries/regions";
import { SHOP, shopNav } from "@/lib/groceries/strings";
import { storeName, storePath, type Lang } from "@/lib/groceries/types";
import { placesNear } from "@/lib/restaurants/data";
import { fmtDay } from "@/lib/restaurants/types";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

const host = (u: string) => new URL(u).host.replace(/^www\./, "");

export async function MarketPage({ m, lang }: { m: Market; lang: Lang }) {
  const t = SHOP[lang];
  const region = SHOP_REGIONS[m.region];
  const base = shopBase(region);
  const [all, food] = await Promise.all([loadStores(region), placesNear(region.food, m.lat, m.lng)]);
  const stores = rankedStores(all.filter((s) => s.market === m.slug));
  const near = around(food, m, 3, 8);
  const { sections, faq } = m.text[lang] ?? m.text.en ?? { sections: [], faq: [] };
  const title = m.title[lang] ?? m.name;
  const url = localizedUrl(lang, `${base}/${m.slug}`);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(m.address)}`;
  const crumbs: [string, string][] = [[t.home, "/"], [shopNav(lang, region), base], [m.name, `${base}/${m.slug}`]];
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, p === "/" ? "" : p) })) },
    { "@context": "https://schema.org", "@type": "ShoppingCenter", "@id": url, name: m.name, url, description: m.lead[lang], address: { "@type": "PostalAddress", streetAddress: m.address, addressCountry: m.region }, geo: { "@type": "GeoCoordinates", latitude: m.lat, longitude: m.lng } },
    ...(faq.length ? [faqJsonLd(faq.map((f) => [f.q, f.a] as const))] : []),
  ];
  const pins = [
    { id: m.slug, slug: m.slug, city: m.city, name: m.name, countries: [], lat: m.lat, lng: m.lng, address: m.address, href: `${base}/${m.slug}`, sub: m.address, label: t.details },
    ...stores.map((s) => ({ id: s.id, slug: s.slug, city: s.city, name: storeName(s), countries: [], lat: s.lat, lng: s.lng, address: s.address, href: storePath(s), sub: originText(s.countries.slice(0, 3), lang), label: t.details })),
  ];
  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="bg-primary-800 text-white">
        <div className="container py-5 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            {crumbs.map(([name, p], i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === crumbs.length - 1 ? <span aria-current="page" className="py-2 text-[#e8d3a6]">{name}</span> : <Link href={p} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-1 max-w-3xl text-balance text-[1.7rem] font-extrabold leading-tight sm:mt-3 tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-4 sm:text-lg">{m.lead[lang]}</p>
          <p className="mt-4 flex items-start gap-2 text-white/85">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            {m.address}
          </p>
          <a href={directions} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
            <Navigation className="h-4 w-4" aria-hidden /> {t.directions}
          </a>
        </div>
      </header>

      <div className="container grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-1">
          {m.hours && (
            <section className="rounded-3xl border border-ink-100 bg-white p-6">
              <h2 className="text-xl font-bold text-ink-900">{t.marketHours}</h2>
              <dl className="mt-3 divide-y divide-ink-50 text-sm">
                {m.hours.map(([part, h]) => (
                  <div key={part[lang]} className="py-2.5">
                    <dt className="text-ink-700">{part[lang]}</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-ink-900">{h[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <div className="h-80 overflow-hidden rounded-3xl border border-ink-100">
            <PlaceMap pins={pins} focus={m.slug} lang={lang} region={region.food.id} />
          </div>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-ink-500">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b08a3e]" aria-hidden />
            <span className="min-w-0 break-words">
              {t.dataOn(fmtDay(m.checked, lang))}. {t.source}:{" "}
              {m.sources.filter((s, i, a) => a.findIndex((o) => host(o) === host(s)) === i).map((s, i) => (
                <span key={s}>
                  {i > 0 && ", "}
                  <a href={s} target="_blank" rel="noopener nofollow" className="underline underline-offset-4">{host(s)}</a>
                </span>
              ))}
            </span>
          </p>
        </aside>
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <SalonArticle sections={sections} faq={faq} faqTitle={t.faq} />
        </div>
        {stores.length > 0 && (
          <section className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.inMarket}</h2>
            <StoreTiles items={stores.map((store) => ({ store, note: store.address?.split(",")[0] }))} lang={lang} />
          </section>
        )}
        <NearRestaurants near={near} lang={lang} />
      </div>
    </div>
  );
}
