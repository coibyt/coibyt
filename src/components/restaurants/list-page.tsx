// The guide's front page, a country, a city, or a country in a city: hero, filters + list + map,
// an introduction to the kitchen, and plain links to every restaurant for search engines.
import { UtensilsCrossed } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BuffetTable } from "@/components/restaurants/buffet-table";
import { RestaurantExplorer } from "@/components/restaurants/explorer";
import { MIN_LIST, count, loadPlaces, ranked, toPin } from "@/lib/restaurants/data";
import { KITCHEN } from "@/lib/restaurants/countries";
import { COUNTRIES, cityName, inCity } from "@/lib/restaurants/names";
import { FOOD } from "@/lib/restaurants/strings";
import { BASE, BUFFET, euro, fmtDay, hasBuffet, placePath, type Lang, type Place } from "@/lib/restaurants/types";
import { SHOP } from "@/lib/groceries/strings";
import { SHOP_BASE } from "@/lib/groceries/types";
import { jsonLd, localizedUrl } from "@/lib/seo";

export interface Scope {
  country?: string;
  city?: string;
  /** Only restaurants with a buffet (/asian-restaurants/buffet). */
  buffet?: boolean;
}
export const inScope = (p: Place, s: Scope) => (!s.country || p.countries.includes(s.country)) && (!s.city || p.city === s.city) && (!s.buffet || hasBuffet(p));
export const scopePath = (s: Scope) => [BASE, s.buffet && "buffet", s.country, s.city].filter(Boolean).join("/");
export const OSM_DAY = "2026-12-24";

export function listTitle(s: Scope, lang: Lang) {
  const place = s.city ? inCity(s.city, lang) : { vi: "ở Phần Lan", en: "in Finland", fi: "Suomessa" }[lang];
  if (s.buffet) return `${FOOD[lang].buffets} ${place}`;
  const c = s.country && s.country !== "asian" ? s.country : null;
  if (lang === "vi") return `Nhà hàng ${c ? COUNTRIES[c].adj.vi : s.country ? "châu Á tổng hợp" : "châu Á"} ${place}`;
  if (lang === "en") return `${c ? COUNTRIES[c].adj.en : s.country ? "Mixed Asian" : "Asian"} restaurants ${place}`;
  // Finnish: "Vietnamilaiset ravintolat Tampereella"
  const adj = c ? COUNTRIES[c].adj.fi.replace(/nen$/, "set") : "aasialaiset";
  return `${adj.charAt(0).toUpperCase()}${adj.slice(1)} ravintolat ${place}`;
}
export function listLead(s: Scope, places: Place[], lang: Lang) {
  const t = FOOD[lang];
  const n = places.length;
  if (s.buffet) {
    const prices = places.flatMap((p) => (p.lunch?.buffet && p.lunch.price != null ? [p.lunch.price] : [])).sort((a, b) => a - b);
    const from = prices.length ? euro(prices[0], lang) : "";
    return {
      vi: `${t.restaurants(n)} có buffet châu Á${from ? `, buffet trưa từ ${from}` : ""}. Xem giá, giờ buffet, bản đồ và đường đi.`,
      en: `${t.restaurants(n)} with an Asian buffet${from ? `, lunch from ${from}` : ""}. See prices, buffet times, map and directions.`,
      fi: `Aasialainen buffet: ${t.restaurants(n)}${from ? `, lounas alkaen ${from}` : ""}. Katso hinnat, buffetajat, kartta ja reittiohjeet.`,
    }[lang];
  }
  if (!s.country && !s.city) return t.intro(n, new Set(places.map((p) => p.city)).size, count(places.flatMap((p) => p.countries)).length);
  const buffet = places.filter(hasBuffet).length;
  const first = ranked(places).slice(0, 3).map((p) => p.name).join(", ");
  return {
    vi: `${t.restaurants(n)}, trong đó có ${first}. ${buffet ? `${buffet} quán có buffet. ` : ""}Xem giờ mở cửa, món ăn, giá, bản đồ và đường đi.`,
    en: `${t.restaurants(n)}, including ${first}. ${buffet ? `${buffet} ${buffet === 1 ? "has" : "have"} a buffet. ` : ""}Opening hours, dishes, prices, map and directions.`,
    fi: `${t.restaurants(n)}, muun muassa ${first}. ${buffet ? `Buffet ${buffet} ravintolassa. ` : ""}Aukioloajat, ruoat, hinnat, kartta ja reittiohjeet.`,
  }[lang];
}

export async function RestaurantListPage({ scope, lang }: { scope: Scope; lang: Lang }) {
  const t = FOOD[lang];
  const all = await loadPlaces();
  const places = ranked(all.filter((p) => inScope(p, scope)));
  const hub = !scope.country && !scope.city && !scope.buffet;
  const buffets = scope.country || scope.buffet ? 0 : places.filter(hasBuffet).length;
  const title = listTitle(scope, lang);
  const countries = scope.buffet ? [] : count((scope.city ? all.filter((p) => p.city === scope.city) : all).flatMap((p) => p.countries)).filter(([c]) => c !== scope.country);
  const cities = count((scope.country ? all.filter((p) => p.countries.includes(scope.country!)) : scope.buffet ? all.filter(hasBuffet) : all).map((p) => p.city)).filter(([c]) => c !== scope.city);
  const kitchen = scope.country ? KITCHEN[scope.country][lang] : null;
  const crumbs: [string, string][] = [[t.hub, BASE]];
  if (scope.country) crumbs.push([COUNTRIES[scope.country].name[lang], `${BASE}/${scope.country}`]);
  if (scope.buffet) crumbs.push([t.buffets, BUFFET]);
  if (scope.city) crumbs.push([cityName(scope.city), scopePath(scope)]);
  const url = localizedUrl(lang, scopePath(scope));
  const byCity = count(places.map((p) => p.city));

  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[t.home, "/"] as [string, string], ...crumbs].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, path === "/" ? "" : path) })) },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url, inLanguage: lang, mainEntity: { "@type": "ItemList", numberOfItems: places.length, itemListElement: places.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: localizedUrl(lang, placePath(p)) })) } },
  ];
  const linkRow = "inline-flex min-h-[44px] items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-[#b08a3e]";

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <span aria-hidden className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none text-[13rem] font-bold leading-none text-[#e8d3a6]/10 md:block">
          {scope.country ? COUNTRIES[scope.country].own : "亞洲"}
        </span>
        <div className="container relative py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            <Link href="/" className="py-2 hover:text-white">{t.home}</Link>
            {crumbs.map(([name, path], i) => (
              <span key={path} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {i === crumbs.length - 1 ? <span aria-current="page" className="text-[#e8d3a6]">{name}</span> : <Link href={path} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{title.replace("châu Á", "châu\u00a0Á").replace("Phần Lan", "Phần\u00a0Lan")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{listLead(scope, places, lang)}</p>
          {buffets >= MIN_LIST && (
            <p className="mt-6">
              <Link href={scopePath({ buffet: true, city: scope.city })} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-6 text-sm font-bold text-primary-900 hover:bg-[#f1e2c1]">
                <UtensilsCrossed className="h-4 w-4" aria-hidden /> {listTitle({ buffet: true, city: scope.city }, lang)} <span className="font-semibold">({buffets})</span>
              </Link>
            </p>
          )}
          {hub && (
            <ul className="-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:max-w-4xl sm:flex-wrap sm:px-0 sm:pb-0">
              {countries.map(([c, n]) => (
                <li key={c} className="shrink-0">
                  <Link href={`${BASE}/${c}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e8d3a6]/40 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/15">
                    {COUNTRIES[c].name[lang]} <span className="font-normal text-[#e8d3a6]">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <RestaurantExplorer initial={places.slice(0, 24).map(toPin)} total={places.length} scope={scope} lang={lang} />

        {scope.buffet && <BuffetTable places={places} city={scope.city} lang={lang} />}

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
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{scope.city ? `${t.byCountry}: ${cityName(scope.city)}` : t.byCountry}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {countries.map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={scopePath({ country: c, city: scope.city })} className={linkRow}>
                    {COUNTRIES[c].name[lang]} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {cities.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{scope.country ? `${COUNTRIES[scope.country].name[lang]}: ${t.byCity.toLowerCase()}` : t.byCity}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {(scope.city && !scope.country ? cities.slice(0, 20) : cities).map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={scopePath({ country: scope.country, buffet: scope.buffet, city: c })} className={linkRow}>
                    {cityName(c)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!hub && !scope.buffet && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.allIn}</h2>
            <div className="mt-4 rounded-3xl border border-ink-100 bg-white p-6">
              {byCity.map(([c]) => (
                <div key={c} className="mt-5 first:mt-0">
                  {!scope.city && <h3 className="font-bold text-ink-900">{cityName(c)}</h3>}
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
        <p>
          <Link href={SHOP_BASE} className={linkRow}>
            {SHOP[lang].nav} <span aria-hidden className="text-[#b08a3e]">→</span>
          </Link>
        </p>
        <p className="text-sm text-ink-500">
          {t.checkedOn(fmtDay(OSM_DAY, lang)).split(",")[0]}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-4">{t.osm}</a>
        </p>
      </div>
    </div>
  );
}
