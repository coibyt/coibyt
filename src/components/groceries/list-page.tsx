// The grocery guide's front page or a town: hero, what to buy + filters + list + map, towns,
// "add a missing store", and plain links to every store for search engines.
import { Link } from "@/i18n/navigation";
import { MissingForm } from "@/components/groceries/missing-form";
import { StoreExplorer } from "@/components/groceries/explorer";
import { MIN_CITY, loadStores, rankedStores, toStorePin } from "@/lib/groceries/data";
import { cityName, inCity, join } from "@/lib/groceries/names";
import { FLEA } from "@/lib/flea/strings";
import { FLEA_BASE } from "@/lib/flea/types";
import { SHOP } from "@/lib/groceries/strings";
import { approvedTips, withTips } from "@/lib/groceries/tips";
import { SHOP_BASE, SHOP_DAY, storeName, storePath, type Lang, type Store } from "@/lib/groceries/types";
import { count } from "@/lib/restaurants/data";
import { BASE, fmtDay } from "@/lib/restaurants/types";
import { jsonLd, localizedUrl } from "@/lib/seo";

export const groceryTitle = (city: string | undefined, lang: Lang) => SHOP[lang].title(city ? inCity(city, lang) : SHOP[lang].inFinland);
export function groceryLead(city: string | undefined, stores: Store[], lang: Lang) {
  const t = SHOP[lang];
  return city ? t.cityIntro(stores.length, join(rankedStores(stores).slice(0, 2).map(storeName), lang)) : t.intro(stores.length, new Set(stores.map((p) => p.city)).size);
}

export async function GroceryListPage({ city, lang }: { city?: string; lang: Lang }) {
  const t = SHOP[lang];
  const [all, tips] = await Promise.all([loadStores(), approvedTips()]);
  const stores = rankedStores(city ? all.filter((p) => p.city === city) : all).map((p) => withTips(p, tips));
  const cities = count(all.map((p) => p.city)).filter(([c]) => c !== city);
  const cityPages = cities.filter(([, n]) => n >= MIN_CITY);
  const title = groceryTitle(city, lang);
  const path = city ? `${SHOP_BASE}/${city}` : SHOP_BASE;
  const crumbs: [string, string][] = [[t.home, "/"], [t.hub, SHOP_BASE], ...(city ? [[cityName(city), path] as [string, string]] : [])];
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, p === "/" ? "" : p) })) },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: localizedUrl(lang, path), inLanguage: lang, mainEntity: { "@type": "ItemList", numberOfItems: stores.length, itemListElement: stores.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: storeName(p), url: localizedUrl(lang, storePath(p)) })) } },
  ];
  const linkRow = "inline-flex min-h-[44px] items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-[#b08a3e]";

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <span aria-hidden className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none text-[13rem] font-bold leading-none text-[#e8d3a6]/10 md:block">
          市場
        </span>
        <div className="container relative py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            {crumbs.map(([name, p], i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === crumbs.length - 1 ? <span aria-current="page" className="py-2 text-[#e8d3a6]">{name}</span> : <Link href={p} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{title.replace("châu Á", "châu\u00a0Á").replace("Phần Lan", "Phần\u00a0Lan")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{groceryLead(city, stores, lang)}</p>
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <StoreExplorer stores={stores.map(toStorePin)} city={city} lang={lang} />
        <MissingForm lang={lang} />

        {cityPages.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.byCity}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {cityPages.map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={`${SHOP_BASE}/${c}`} className={linkRow}>
                    {cityName(c)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!city && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.nav}</h2>
            <div className="mt-4 columns-1 gap-8 rounded-3xl border border-ink-100 bg-white p-6 sm:columns-2 lg:columns-3">
              {cities.map(([c]) => (
                <div key={c} className="mb-5 break-inside-avoid">
                  <h3 className="font-bold text-ink-900">{cityName(c)}</h3>
                  <ul className="text-sm">
                    {stores.filter((p) => p.city === c).sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
                      <li key={p.id}>
                        <Link href={storePath(p)} prefetch={false} className="inline-block py-1.5 text-ink-700 underline-offset-4 hover:text-primary-700 hover:underline">
                          {storeName(p)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
        <p className="flex flex-wrap gap-2">
          <Link href={FLEA_BASE} className={linkRow}>
            {FLEA[lang].nav} <span aria-hidden className="text-[#b08a3e]">→</span>
          </Link>
          <Link href={BASE} className={linkRow}>
            {t.restaurantsToo} <span aria-hidden className="text-[#b08a3e]">→</span>
          </Link>
        </p>
        <p className="text-sm text-ink-500">
          {t.dataOn(fmtDay(SHOP_DAY, lang))}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-4">{t.osm}</a>
        </p>
      </div>
    </div>
  );
}
