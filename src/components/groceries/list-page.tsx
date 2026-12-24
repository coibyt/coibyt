// The front page of a country's part of the grocery guide, or a town: hero, what to buy + filters + list + map, towns,
// "add a missing store", and plain links to every store for search engines.
import { Link } from "@/i18n/navigation";
import { MissingForm } from "@/components/groceries/missing-form";
import { StoreExplorer } from "@/components/groceries/explorer";
import { MIN_CITY, liveShopRegions, loadStores, rankedStores, toStorePin } from "@/lib/groceries/data";
import { marketsOf } from "@/lib/groceries/markets";
import { cityName } from "@/lib/groceries/names";
import { shopBase, shopLangIn, type ShopRegion } from "@/lib/groceries/regions";
import { FLEA } from "@/lib/flea/strings";
import { FLEA_BASE } from "@/lib/flea/types";
import { SHOP, shopNav } from "@/lib/groceries/strings";
import { nextOpenSundays } from "@/lib/groceries/sundays";
import { approvedTips, withTips } from "@/lib/groceries/tips";
import { groceryLead, groceryTitle, listPath } from "@/lib/groceries/titles";
import { storeName, storePath, type Lang } from "@/lib/groceries/types";
import { count } from "@/lib/restaurants/data";
import { fmtDay, foodLang, regionBase } from "@/lib/restaurants/types";
import { jsonLd, localizedUrl } from "@/lib/seo";

export async function GroceryListPage({ region, city, lang }: { region: ShopRegion; city?: string; lang: Lang }) {
  const t = SHOP[lang];
  const base = shopBase(region);
  const where = region.food.in[lang];
  const [all, tips, countries] = await Promise.all([loadStores(region), approvedTips(), liveShopRegions()]);
  const others = countries.filter((x) => x.region.id !== region.id);
  const markets = marketsOf(region.id).filter((m) => !city || m.city === city);
  const sundays = nextOpenSundays(region, 6);
  const stores = rankedStores(city ? all.filter((p) => p.city === city) : all).map((p) => withTips(p, tips));
  const cities = count(all.map((p) => p.city)).filter(([c]) => c !== city);
  const cityPages = cities.filter(([, n]) => n >= MIN_CITY);
  // Every store has a link here for search engines; in a big country the towns with a page of their own list theirs there.
  const listed = all.length > 300 ? cities.filter(([, n]) => n < MIN_CITY).sort((a, b) => cityName(a[0], region, lang).localeCompare(cityName(b[0], region, lang), lang)) : cities;
  const title = groceryTitle(city, lang, region);
  const path = listPath(region, city);
  const crumbs: [string, string][] = [[t.home, "/"], [region.path ? shopNav(lang, region) : t.hub, base], ...(city ? [[cityName(city, region, lang), path] as [string, string]] : [])];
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
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{title.replace("châu Á", "châu\u00a0Á").replace("Phần Lan", "Phần\u00a0Lan").replace("Ba Lan", "Ba\u00a0Lan")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{groceryLead(city, stores, lang)}</p>
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <StoreExplorer stores={stores.map(toStorePin)} city={city} region={region.id} lang={lang} />
        {sundays.length > 0 && (
          <section className="rounded-3xl border border-[#eadfc6] bg-[#fdfaf2] p-6">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t.sundayTitle}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-700">{t.sundayText(where.charAt(0).toUpperCase() + where.slice(1), sundays.map((d) => fmtDay(d, lang)).join(", "))}</p>
          </section>
        )}
        {region.sundayRule?.[lang] && (
          <section className="rounded-3xl border border-[#eadfc6] bg-[#fdfaf2] p-6">
            <h2 className="text-xl font-extrabold tracking-tight text-ink-900">{t.sundayTitle}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-ink-700">{region.sundayRule[lang]}</p>
          </section>
        )}
        {markets.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.markets}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {markets.map((m) => (
                <li key={m.slug} className="grid">
                  <Link href={`${base}/${m.slug}`} className="rounded-3xl border border-ink-100 bg-white p-6 hover:border-[#b08a3e]">
                    <span className="block text-lg font-bold text-ink-900">{m.name}</span>
                    <span className="mt-1 block text-sm font-medium text-[#8a6a2a]">{m.address}</span>
                    <span className="mt-2 block leading-relaxed text-ink-700">{m.lead[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <MissingForm lang={lang} country={region.path ? region.id : undefined} />

        {cityPages.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.byCity}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {cityPages.map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={listPath(region, c)} className={linkRow}>
                    {cityName(c, region, lang)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!city && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{shopNav(lang, region)}</h2>
            <div className="mt-4 columns-1 gap-8 rounded-3xl border border-ink-100 bg-white p-6 sm:columns-2 lg:columns-3">
              {listed.map(([c]) => (
                <div key={c} className="mb-5 break-inside-avoid">
                  <h3 className="font-bold text-ink-900">{cityName(c, region, lang)}</h3>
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
          {region.id === "FI" && (
            <Link href={FLEA_BASE} className={linkRow}>
              {FLEA[foodLang(lang)].nav} <span aria-hidden className="text-[#b08a3e]">→</span>
            </Link>
          )}
          <Link href={regionBase(region.food)} className={linkRow}>
            {t.restaurants(where)} <span aria-hidden className="text-[#b08a3e]">→</span>
          </Link>
        </p>
        {!city && others.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-ink-900">{t.otherCountries}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map(({ region: r }) => (
                <li key={r.id}>
                  <Link href={shopBase(r)} className={linkRow}>
                    {shopNav(shopLangIn(lang, r), r)} <span aria-hidden className="text-[#b08a3e]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="text-sm text-ink-500">
          {t.dataOn(fmtDay(region.day, lang))}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-4">{t.osm}</a>
        </p>
      </div>
    </div>
  );
}
