"use client";

import { useEffect, useMemo, useState } from "react";
import { CookingPot, Droplets, Fish, Leaf, List, LocateFixed, Map as MapIcon, Nut, Search, Snowflake, Soup, Wheat, type LucideIcon } from "lucide-react";
import { PlaceMap } from "@/components/restaurants/place-map";
import { useNow } from "@/components/restaurants/open-badge";
import { facetsOf, type Facets } from "@/lib/groceries/facets";
import { StoreCard } from "@/components/groceries/store-card";
import { FILTER_GOODS, GOODS, SHOP_COUNTRIES, cityName, originText } from "@/lib/groceries/names";
import { SHOP_REGIONS, type ShopRegionId } from "@/lib/groceries/regions";
import { SHOP } from "@/lib/groceries/strings";
import { openHours } from "@/lib/groceries/sundays";
import { storeName, storePath, type Lang, type StorePin } from "@/lib/groceries/types";
import { openState } from "@/lib/restaurants/hours";
import { km } from "@/lib/restaurants/types";

const PAGE = 24;
const ICONS: Record<string, LucideIcon> = { herbs: Leaf, fishsauce: Droplets, rice: Wheat, noodles: Soup, frozen: Snowflake, seafood: Fish, spices: Nut, household: CookingPot };
const plain = (s: string) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const field = "h-12 w-full min-w-0 rounded-2xl border border-ink-200 bg-white px-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";

/** What to buy, filters, list and map. The stores come with the page. In a big country only the best known ones do,
 * with `facets` for the filters; the rest is fetched for the map, a filter or "show more". */
export function StoreExplorer({ stores: first, facets, city: fixedCity, region: regionId, lang }: { stores: StorePin[]; facets?: Facets; city?: string; region: ShopRegionId; lang: Lang }) {
  const t = SHOP[lang];
  const region = SHOP_REGIONS[regionId];
  const now = useNow();
  const [all, setAll] = useState<StorePin[] | null>(null);
  const [failed, setFailed] = useState(false);
  const stores = all ?? first;
  const [goods, setGoods] = useState<string[]>([]);
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [suburb, setSuburb] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [delivery, setDelivery] = useState(false);
  const [me, setMe] = useState<[number, number] | null>(null);
  const [geoFailed, setGeoFailed] = useState(false);
  const [locating, setLocating] = useState(false);
  const [mobileMap, setMobileMap] = useState(false);
  const [wide, setWide] = useState(false);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    // A town without a page of its own links here with ?city=.
    const c = new URLSearchParams(window.location.search).get("city");
    if (c && !fixedCity && (facets ? facets.cities.some(([k]) => k === c) : first.some((p) => p.city === c))) setCity(c);
    return () => m.removeEventListener("change", on);
  }, [fixedCity, first, facets]);

  const options = useMemo(
    () => {
      const f = facets ?? facetsOf(first, (c) => cityName(c, region, lang));
      return { ...f, goods: new Map(f.goods), towns: new Map(f.cities.map(([c, name]) => [c, name])) };
    },
    [first, facets, region, lang],
  );
  const active = !!(goods.length || country || city || suburb || q || open || delivery || me);
  const missing = !!facets && !all;
  const need = missing && !failed && (wide || mobileMap || active || shown > PAGE);
  useEffect(() => {
    if (!need) return;
    let on = true;
    fetch(`/api/groceries/pins/${region.path}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: StorePin[]) => on && setAll(d))
      .catch(() => on && setFailed(true));
    return () => {
      on = false;
    };
  }, [need, region.path]);
  const waiting = missing && !failed && active;
  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    const list = stores
      .filter((p) => goods.every((g) => p.goods?.includes(g)) && (!country || p.countries.includes(country)) && (!city || p.city === city) && (!suburb || p.district === suburb) && (!delivery || p.delivery))
      .filter((p) => {
        if (!words.length) return true;
        const text = plain([storeName(p), p.address, p.suburb, options.towns.get(p.city), ...p.countries.map((c) => SHOP_COUNTRIES[c].name[lang]), ...(p.goods ?? []).map((x) => GOODS[x][lang])].join(" "));
        return words.every((w) => text.includes(w));
      })
      .filter((p) => !open || (now && openState(openHours(p, now), now, region.food).state === "open"))
      .map((p) => ({ p, away: me ? km({ lat: me[0], lng: me[1] }, p) : undefined }));
    return me ? list.sort((a, b) => a.away! - b.away!) : list;
  }, [stores, goods, country, city, suburb, delivery, q, open, now, me, lang, region, options]);
  const pins = useMemo(() => found.map(({ p }) => ({ ...p, name: storeName(p), href: storePath(p), sub: originText(p.countries.slice(0, 3), lang), label: t.details })), [found, lang, t]);
  useEffect(() => setShown(PAGE), [goods, country, city, suburb, q, open, delivery, me]);

  function locate() {
    if (me) return setMe(null);
    setGeoFailed(false);
    if (!navigator.geolocation) return setGeoFailed(true);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMe([pos.coords.latitude, pos.coords.longitude]);
        setLocating(false);
      },
      () => {
        setGeoFailed(true);
        setLocating(false);
      },
      { timeout: 10_000, maximumAge: 300_000 },
    );
  }
  function clear() {
    setGoods([]); setCountry(""); setCity(""); setSuburb(""); setQ(""); setOpen(false); setDelivery(false); setMe(null);
  }

  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold ${on ? "border-primary-800 bg-primary-800 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-[#b08a3e]"}`;
  const select = (label: string, any: string, value: string, set: (v: string) => void, items: [string, string, number][]) =>
    items.length > 1 && (
      <label className="min-w-0">
        <span className="sr-only">{label}</span>
        <select value={value} onChange={(e) => set(e.target.value)} className={field}>
          <option value="">{any}</option>
          {items.map(([k, name, n]) => (
            <option key={k} value={k}>
              {name} ({n})
            </option>
          ))}
        </select>
      </label>
    );

  return (
    <section id="danh-sach" aria-label={t.hub} className="scroll-mt-36">
      <div className="rounded-3xl border border-ink-100 bg-white p-4 sm:p-6">
        <h2 id="can-mua" className="text-xl font-extrabold tracking-tight text-ink-900">{t.need}</h2>
        <ul aria-labelledby="can-mua" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FILTER_GOODS.map((g) => {
            const Icon = ICONS[g];
            const on = goods.includes(g);
            const n = options.goods.get(g) ?? 0;
            return (
              <li key={g} className="grid">
                <button
                  type="button"
                  aria-pressed={on}
                  disabled={!n}
                  onClick={() => setGoods(on ? goods.filter((x) => x !== g) : [...goods, g])}
                  className={`flex min-h-[60px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left text-sm font-semibold leading-snug disabled:opacity-50 ${on ? "border-primary-800 bg-primary-800 text-white" : "border-[#eadfc6] bg-[#fdfaf2] text-ink-900 enabled:hover:border-[#b08a3e]"}`}
                >
                  <Icon className={`h-5 w-5 shrink-0 ${on ? "text-[#e8d3a6]" : "text-[#b08a3e]"}`} aria-hidden />
                  <span className="min-w-0">
                    {GOODS[g][lang]} <span className={`font-normal ${on ? "text-white/80" : "text-ink-500"}`}>{n}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-sm text-ink-500">{t.needNote}</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className="relative min-w-0">
            <span className="sr-only">{t.search}</span>
            <Search className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-ink-400" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className={`${field} pl-10 placeholder:text-ink-400`} />
          </label>
          {select(t.country, t.allCountries, country, setCountry, options.countries.map(([k, n]) => [k, SHOP_COUNTRIES[k].name[lang], n]))}
          {!fixedCity && select(t.city, t.allCities, city, setCity, options.cities)}
          {fixedCity && select(t.suburb, t.allSuburbs, suburb, setSuburb, options.suburbs)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={locate} aria-pressed={!!me} disabled={locating} className={chip(!!me)}>
            <LocateFixed className={`h-4 w-4 ${locating ? "animate-pulse" : ""}`} aria-hidden />
            {t.near}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-pressed={open} className={chip(open)}>
            {t.openNow}
          </button>
          <button type="button" onClick={() => setDelivery(!delivery)} aria-pressed={delivery} className={chip(delivery)}>
            {t.delivers}
          </button>
          {active && (
            <button type="button" onClick={clear} className="min-h-[44px] px-2 text-sm font-semibold text-ink-700 underline underline-offset-4">
              {t.clear}
            </button>
          )}
        </div>
        {geoFailed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.geoFailed}</p>}
      </div>

      <div className="mt-5 flex min-h-[44px] items-center justify-between gap-3">
        <p role="status" className="font-semibold text-ink-900">{waiting ? t.loading : t.stores(missing && !active ? facets.total : found.length)}</p>
        <button type="button" onClick={() => setMobileMap(!mobileMap)} className={`${chip(false)} lg:hidden`}>
          {mobileMap ? <List className="h-4 w-4" aria-hidden /> : <MapIcon className="h-4 w-4" aria-hidden />}
          {mobileMap ? t.list : t.map}
        </button>
      </div>

      <div className="mt-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-6">
        <div className={mobileMap ? "hidden lg:block" : ""}>
          {waiting ? null : found.length === 0 ? (
            <p className="rounded-3xl border border-ink-100 bg-white p-6 text-ink-700">{t.none}</p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2">
              {found.slice(0, shown).map(({ p, away }) => (
                <li key={p.id} className="min-w-0">
                  <StoreCard p={p} lang={lang} now={now} away={away} />
                </li>
              ))}
            </ul>
          )}
          {!waiting && shown < (missing && !failed ? facets.total : found.length) && (
            <button type="button" onClick={() => setShown(shown + PAGE)} className="mt-6 min-h-[48px] w-full rounded-full bg-primary-900 px-6 text-sm font-bold text-white hover:bg-primary-800">
              {t.more}
            </button>
          )}
        </div>
        {(wide || mobileMap) && (
          <div className="h-[70dvh] overflow-hidden rounded-3xl border border-ink-100 lg:sticky lg:top-36 lg:h-[calc(100dvh-11rem)]">
            <PlaceMap pins={pins} me={me} lang={lang} region={region.food.id} />
          </div>
        )}
      </div>
    </section>
  );
}
