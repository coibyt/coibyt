// The front page of a country's part, a kitchen, a city, or a kitchen in a city: hero, filters + list + map,
// an introduction to the kitchen, and plain links to every restaurant for search engines.
import { UtensilsCrossed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BuffetTable } from "@/components/restaurants/buffet-table";
import { RestaurantExplorer } from "@/components/restaurants/explorer";
import { BIG_LIST, HUGE_LIST, MIN_LIST, cityCounts, count, placesIn, ranked, sumsOf, toPin } from "@/lib/restaurants/data";
import { AU_NAIL_CITIES } from "@/lib/restaurants/australia";
import { kitchenOf } from "@/lib/restaurants/kitchens";
import { COUNTRIES, cityName, districtName, inCity } from "@/lib/restaurants/names";
import { ASIAN_REGIONS, REGIONS, foodLangIn } from "@/lib/restaurants/regions";
import { foodText } from "@/lib/restaurants/strings";
import { hubLead, listLead, listTitle, listed, scopePath, type Scope } from "@/lib/restaurants/titles";
import { fmtDay, foodLang, hasBuffet, hasLunch, km, placePath, regionBase, usesOverture, OVERTURE, type FoodLang } from "@/lib/restaurants/types";
import { liveShopRegions } from "@/lib/groceries/data";
import { shopBase, shopLangIn } from "@/lib/groceries/regions";
import { shopNav } from "@/lib/groceries/strings";
import { vnWords } from "@/lib/restaurants/vietnam-texts";
import { VN_WARDS } from "@/lib/restaurants/vietnam-wards";
import { jsonLd, localizedUrl } from "@/lib/seo";

export async function RestaurantListPage({ scope, lang }: { scope: Scope; lang: FoodLang }) {
  const region = scope.region ?? REGIONS.FI;
  const t = foodText(lang, region);
  const shops = (await liveShopRegions()).find((x) => x.region.food.id === region.id)?.region;
  const base = regionBase(region);
  const offer = scope.buffet || scope.lunch || scope.halal;
  const hub = !scope.country && !scope.city && !offer;
  const s = await sumsOf(region);
  const here = scope.city ? s.cities[scope.city] : null;
  // A country's front page works with its numbers; every other page has its restaurants.
  const places = ranked(hub ? s.first : await placesIn(region, scope));
  const total = hub ? s.total : places.length;
  const [lunches, buffets] = scope.district ? [0, 0] : [here?.lunch ?? s.lunch, here?.buffet ?? s.buffet];
  const offers = scope.country || scope.district || offer
    ? []
    : ([region.lunch && [{ region, lunch: true, city: scope.city }, lunches], [{ region, buffet: true, city: scope.city }, buffets], region.halal && [{ region, halal: true, city: scope.city }, here?.halal ?? s.halal]] as (false | [Scope, number])[]).filter((x): x is [Scope, number] => !!x && x[1] >= MIN_LIST);
  const title = listTitle(scope, lang);
  const countries = (offer ? [] : here ? Object.entries(here.kitchens).sort((a, b) => b[1] - a[1]) : s.kitchens).filter(([c]) => c !== scope.country);
  const others = cityCounts(s, scope).filter(([c]) => c !== scope.city && listed({ region, city: c, buffet: scope.buffet, halal: scope.halal }));
  // In a country with hundreds of towns: the nearest ones on a town's page, those with a page for search engines elsewhere.
  const many = others.length > 60;
  const cities = !many ? others : here ? [...others].sort((a, b) => km(s.cities[a[0]], here) - km(s.cities[b[0]], here)).slice(0, 24) : others.filter(([, n]) => n >= MIN_LIST);
  const kitchen = scope.country ? kitchenOf(scope.country, lang, region) : null;
  const crumbs: [string, string][] = [[region.path ? listTitle({ region }, lang) : t.hub, base]];
  if (scope.country) crumbs.push([COUNTRIES[scope.country].name[lang], `${base}/${scope.country}`]);
  if (offer) crumbs.push([scope.halal ? vnWords(lang).halalTitle : scope.buffet ? t.buffets : t.lunches, scopePath({ ...scope, city: undefined })]);
  if (scope.city) crumbs.push([cityName(scope.city, region, lang), scopePath({ ...scope, district: undefined })]);
  if (scope.city && scope.district) crumbs.push([districtName(scope.city, scope.district, lang, region), scopePath(scope)]);
  const url = localizedUrl(lang, scopePath(scope));
  const byCity = count(places.map((p) => p.city));
  // The parts of a big city, in their own order (the 1st arrondissement first).
  const parts = scope.city && !scope.country && !offer ? Object.keys(region.cities[scope.city].districts ?? {}).filter((d) => d !== scope.district).map((d) => [d, here?.districts[d] ?? 0] as const).filter(([, n]) => n > 0) : [];
  // Hundreds of suburbs (Australia): the biggest first, on a suburb's own page the nearest.
  const mid = scope.district && here?.at[scope.district];
  if (parts.length > 40) parts.sort(mid ? (a, b) => km(here.at[a[0]], mid) - km(here.at[b[0]], mid) : (a, b) => b[1] - a[1]);
  const shownParts = parts.length > 40 ? parts.slice(0, mid ? 20 : 40) : parts;
  const moreParts = mid ? [] : parts.slice(shownParts.length).map(([d]) => [d, districtName(scope.city!, d, lang, region)]).sort((a, b) => a[1].localeCompare(b[1]));
  // Too many names for one page: the pages of the parts, cities and kitchens list them.
  const tooMany = (places.length > 900 && (scope.city ? parts.length > 0 || !!region.cities[scope.city].districts : others.length > 1)) || (!scope.city && byCity.length > 150);

  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[t.home, "/"] as [string, string], ...crumbs].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, path === "/" ? "" : path) })) },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url, inLanguage: lang, mainEntity: { "@type": "ItemList", numberOfItems: total, itemListElement: places.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: localizedUrl(lang, placePath(p)) })) } },
  ];
  const colon = lang === "fr" ? " :" : ":";
  const linkRow = "inline-flex min-h-[44px] items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-[#b08a3e]";

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <span aria-hidden className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none text-[13rem] font-bold leading-none text-[#e8d3a6]/10 md:block">
          {scope.country ? COUNTRIES[scope.country].own : region.base ? region.name.vi : "亞洲"}
        </span>
        <div className="container relative py-5 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            <Link href="/" className="py-2 hover:text-white">{t.home}</Link>
            {crumbs.map(([name, path], i) => (
              <span key={path} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {i === crumbs.length - 1 ? <span aria-current="page" className="text-[#e8d3a6]">{name}</span> : <Link href={path} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-1 max-w-3xl text-balance text-[1.7rem] font-extrabold leading-tight sm:mt-3 tracking-tight sm:text-5xl">{title.replace("châu Á", "châu\u00a0Á").replace("Phần Lan", "Phần\u00a0Lan").replace("Ba Lan", "Ba\u00a0Lan")}</h1>
          <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-4 sm:text-lg">{hub ? hubLead(s, lang, region) : listLead(scope, places, lang)}</p>
          {offers.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
              {offers.map(([s, n]) => (
                <Link key={scopePath(s)} href={scopePath(s)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-6 text-sm font-bold text-primary-900 hover:bg-[#f1e2c1]">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden /> {listTitle(s, lang)} <span className="font-semibold">({n})</span>
                </Link>
              ))}
            </p>
          )}
          {hub && (
            <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mt-7 sm:mx-0 sm:max-w-4xl sm:flex-wrap sm:px-0 sm:pb-0">
              {countries.map(([c, n]) => (
                <li key={c} className="shrink-0">
                  <Link href={`${base}/${c}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e8d3a6]/40 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/15">
                    {COUNTRIES[c].name[lang]} <span className="font-normal text-[#e8d3a6]">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <RestaurantExplorer initial={places.slice(0, 24).map(toPin)} total={total} scope={{ country: scope.country, city: scope.city, district: scope.district, buffet: scope.buffet, lunch: scope.lunch, halal: scope.halal }} facets={total > BIG_LIST ? { countries: hub ? s.kitchens : count(places.flatMap((p) => p.countries)), cities: (hub ? cityCounts(s) : byCity).filter(([, n], i) => n >= MIN_LIST || i < 300).map(([c, n]): [string, number, string] => [c, n, cityName(c, region, lang)]), dishes: hub ? s.dishes : count(places.flatMap((p) => p.tags ?? [])) } : undefined} huge={hub && total > HUGE_LIST} regionId={region.id} lang={lang} hasBuffet={region.id === "FI" || (hub ? s.buffet > 0 : places.some(hasBuffet))} />

        {region.id === "VN" && scope.city && scope.district && VN_WARDS[scope.city]?.[scope.district] && (
          <p className="max-w-3xl leading-relaxed text-ink-700">{vnWords(lang).wards(districtName(scope.city, scope.district, lang, region), VN_WARDS[scope.city][scope.district].split("|").join(", "))}</p>
        )}
        {parts.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{region.id === "AU" ? t.bySuburb : t.byDistrict}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {shownParts.map(([d, n]) => (
                <li key={d} className="grid">
                  <Link href={scopePath({ region, city: scope.city, district: d })} className={linkRow}>
                    {districtName(scope.city!, d, lang, region)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {moreParts.length > 0 && (
              <details className="mt-4 rounded-3xl border border-ink-100 bg-white p-6">
                <summary className="min-h-[44px] cursor-pointer py-2 font-semibold text-ink-900">{t.moreSuburbs} ({moreParts.length})</summary>
                <ul className="mt-2 columns-2 gap-6 text-sm sm:columns-3 lg:columns-5">
                  {moreParts.map(([d, name]) => (
                    <li key={d} className="break-inside-avoid">
                      <Link href={scopePath({ region, city: scope.city, district: d })} prefetch={false} className="inline-block py-1.5 text-ink-700 hover:underline">{name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        )}
        {region.id === "VN" && scope.halal && <p className="max-w-3xl rounded-3xl border border-ink-100 bg-white p-6 leading-relaxed text-ink-700">{vnWords(lang).halalNote}</p>}
        {(scope.buffet || scope.lunch) && <BuffetTable places={places} city={scope.city} region={region} lunch={scope.lunch} lang={lang} />}

        {kitchen && (
          <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{COUNTRIES[scope.country!].name[lang]}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink-700">{kitchen.text}</p>
            <h3 className="mt-6 text-lg font-bold text-ink-900">{t.tryFirst}</h3>
            <dl className="mt-3 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {kitchen.dishes.map(([name, text]) => (
                <div key={name}>
                  <dt className="font-semibold text-ink-900">{name}</dt>
                  <dd className="text-ink-700">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {!hub && countries.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{scope.city ? `${t.byCountry}${colon} ${cityName(scope.city, region, lang)}` : t.byCountry}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {countries.map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={scopePath({ region, country: c, city: scope.city })} className={linkRow}>
                    {COUNTRIES[c].name[lang]} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {cities.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{scope.country ? `${COUNTRIES[scope.country].name[lang]}${colon} ${t.byCity.toLowerCase()}` : t.byCity}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {(scope.city && !scope.country ? cities.slice(0, 24) : cities.slice(0, 40)).map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={scopePath({ ...scope, city: c })} className={linkRow}>
                    {cityName(c, region, lang)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {!scope.city && cities.length > 40 && (
              <details className="mt-4 rounded-3xl border border-ink-100 bg-white p-6">
                <summary className="min-h-[44px] cursor-pointer py-2 font-semibold text-ink-900">{t.allCities} ({cities.length})</summary>
                <ul className="mt-2 columns-2 gap-6 text-sm sm:columns-3 lg:columns-5">
                  {cities.slice(40).map(([c]) => [c, cityName(c, region, lang)]).sort((a, b) => a[1].localeCompare(b[1])).map(([c, name]) => (
                    <li key={c} className="break-inside-avoid">
                      <Link href={scopePath({ ...scope, city: c })} prefetch={false} className="inline-block py-1.5 text-ink-700 hover:underline">{name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        )}

        {!hub && !offer && !tooMany && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.allIn}</h2>
            <div className="mt-4 rounded-3xl border border-ink-100 bg-white p-6">
              {byCity.map(([c]) => (
                <div key={c} className="mt-5 first:mt-0">
                  {!scope.city && <h3 className="font-bold text-ink-900">{cityName(c, region, lang)}</h3>}
                  <ul className="mt-1 columns-2 gap-6 text-sm sm:columns-3 lg:columns-4">
                    {places.filter((p) => p.city === c).sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
                      <li key={p.id} className="break-inside-avoid">
                        <Link href={placePath(p)} prefetch={false} className="inline-block py-1.5 text-ink-700 underline-offset-4 hover:text-primary-700 hover:underline">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
        {shops && (
          <p>
            <Link href={shopBase(shops)} className={linkRow}>
              {shopNav(shopLangIn(lang, shops), shops)} <span aria-hidden className="text-[#b08a3e]">→</span>
            </Link>
          </p>
        )}
        {region.id === "AU" && scope.city && !scope.country && !offer && AU_NAIL_CITIES.has(scope.city) && (
          <p>
            <Link href={`/australia/nail-salons/${scope.city}`} className={linkRow}>
              {lang === "vi" ? "Tiệm nail" : "Nail salons"} {inCity(scope.city, lang, region)} <span aria-hidden className="text-[#b08a3e]">→</span>
            </Link>
          </p>
        )}
        {hub && (
          <section>
            <h2 className="text-lg font-bold text-ink-900">{t.otherCountries}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {ASIAN_REGIONS.filter((r) => r.id !== region.id).map((r) => (
                <li key={r.id}>
                  <Link href={regionBase(r)} className={linkRow}>
                    {listTitle({ region: r }, foodLangIn(lang, r))} <span aria-hidden className="text-[#b08a3e]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="text-sm text-ink-500">
          {t.checkedOn(fmtDay(region.day, lang)).split(",")[0]}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-4">{t.osm}</a>
          {usesOverture(region) && <> <a href={OVERTURE} target="_blank" rel="noopener" className="underline underline-offset-4">© Overture Maps Foundation</a>.</>}
          {region.id === "AU" && <> {lang === "vi" ? "Ranh giới khu phố" : "Suburb boundaries"}: Australian Bureau of Statistics, CC BY 4.0.</>}
        </p>
      </div>
    </div>
  );
}
