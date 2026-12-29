"use client";

import { useEffect, useMemo, useState } from "react";
import { List, LocateFixed, Map as MapIcon, Search } from "lucide-react";
import { PlaceMap } from "@/components/restaurants/place-map";
import { RestaurantCard } from "@/components/restaurants/restaurant-card";
import { useNow } from "@/components/restaurants/open-badge";
import { openState } from "@/lib/restaurants/hours";
import { COUNTRIES, DISH_TAGS, TAGS, cityName } from "@/lib/restaurants/names";
import { REGIONS, type RegionId } from "@/lib/restaurants/regions";
import { foodText } from "@/lib/restaurants/strings";
import { km, regionBase, type Dot, type FoodLang, type Pin } from "@/lib/restaurants/types";

const PAGE = 24;
const plain = (s: string) => s.toLowerCase().replace(/đ/g, "d").replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const field = "h-12 w-full min-w-0 rounded-2xl border border-ink-200 bg-white px-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";

/** Filters, list and map. `facets`: a list so long that it is only loaded when it is needed, with the numbers for the filters
 * (cities with their names). `huge`: a whole country, of which only the part that the visitor asks for is loaded.
 * The server draws the first cards; the rest comes from /api/restaurants/pins (one country, or one city of it). */
export function RestaurantExplorer({ initial, total, scope, facets, huge = false, regionId, lang, hasBuffet }: { initial: Pin[]; total: number; hasBuffet: boolean; facets?: { countries: [string, number][]; dishes: [string, number][]; cities: [string, number, string][] }; huge?: boolean; scope: { country?: string; city?: string; district?: string; buffet?: boolean; lunch?: boolean; halal?: boolean }; regionId: RegionId; lang: FoodLang }) {
  const region = REGIONS[regionId];
  const t = foodText(lang, region);
  const now = useNow();
  const [loaded, setLoaded] = useState<{ part: string; pins: Pin[] } | null>(null);
  const [towns, setTowns] = useState<Dot[]>([]);
  const [failed, setFailed] = useState(false);
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [dish, setDish] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [buffet, setBuffet] = useState(false);
  const [lunch, setLunch] = useState(false);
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
    return () => m.removeEventListener("change", on);
  }, []);
  const active = !!(country || city || dish || q || open || buffet || lunch || me);
  const [need, setNeed] = useState(!facets);
  useEffect(() => {
    if (active || wide || mobileMap) setNeed(true);
  }, [active, wide, mobileMap]);
  // Which part of the country the list needs; in a huge one the smallest that holds the answer.
  const offer = scope.buffet ? "buffet" : scope.lunch ? "lunch" : scope.halal ? "halal" : "";
  const wanted = city || (me && `near/${Math.round(me[0] * 2) / 2},${Math.round(me[1] * 2) / 2}`) || country || (buffet && "buffet") || (lunch && "lunch") || "";
  const part = !region.path ? "" : huge ? wanted : scope.city || scope.country || offer;
  const all = initial.length >= total ? initial : loaded?.part === part ? loaded.pins : null;
  const has = !!all;
  useEffect(() => {
    if (has || !need || (huge && !active)) return;
    let live = true;
    setFailed(false);
    fetch(["/api/restaurants/pins", region.path, part].filter(Boolean).join("/"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Pin[]) => live && setLoaded({ part, pins: d.filter((p) => (!scope.country || p.countries.includes(scope.country)) && (!scope.city || p.city === scope.city) && (!scope.district || p.district === scope.district) && (!scope.buffet || p.buffet) && (!scope.lunch || p.lunch) && (!scope.halal || p.halal)) }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [has, need, huge, active, part, region.path, scope.country, scope.city, scope.district, scope.buffet, scope.lunch, scope.halal]);
  // Before that, the map of a huge country shows its towns.
  const map = wide || mobileMap;
  useEffect(() => {
    if (!huge || !map) return;
    let live = true;
    fetch(`/api/restaurants/pins/${region.path}/cities`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: [string, string, number, number, number][]) => live && setTowns(d.map(([slug, name, n, lat, lng]) => ({ id: slug, slug, city: slug, name, countries: [], lat, lng, sub: t.results(n), href: `${regionBase(region)}/${slug}`, label: t.list, size: Math.min(26, 4 + Math.sqrt(n)) }))))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [huge, map, region, t]);

  const base = all ?? initial;
  const options = useMemo(() => {
    const n = (keys: string[]) => {
      const m = new Map<string, number>();
      keys.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
      return [...m].sort((a, b) => b[1] - a[1]);
    };
    const dishes = (items: [string, number][]) => items.filter(([k]) => DISH_TAGS.includes(k) || k === "vegan" || k === "vegetarian");
    const names = new Map(base.map((p) => [p.city, p.town ?? cityName(p.city, region, lang)]));
    if (facets && (huge || !all)) return { ...facets, dishes: dishes(facets.dishes) };
    return { countries: n(base.flatMap((p) => p.countries)), cities: n(base.map((p) => p.city)).map(([k, x]): [string, number, string] => [k, x, names.get(k)!]), dishes: dishes(n(base.flatMap((p) => p.tags ?? []))) };
  }, [base, all, facets, huge, region, lang]);

  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    const list = base
      .filter((p) => (!country || p.countries.includes(country)) && (!city || p.city === city) && (!dish || p.tags?.includes(dish)) && (!buffet || p.buffet) && (!lunch || p.lunch))
      .filter((p) => {
        if (!words.length) return true;
        const text = plain([p.name, p.address, p.town, cityName(p.city, region), cityName(p.city, region, lang), ...p.countries.map((c) => COUNTRIES[c].name[lang]), ...(p.tags ?? []).map((x) => TAGS[x][lang])].join(" "));
        return words.every((w) => text.includes(w));
      })
      .filter((p) => !open || (now && openState(p, now, region).state === "open"))
      .map((p) => ({ p, away: me ? km({ lat: me[0], lng: me[1] }, p) : undefined }));
    return me ? list.sort((a, b) => a.away! - b.away!) : list;
  }, [base, country, city, dish, buffet, lunch, q, open, now, me, region, lang]);
  const pins = useMemo(() => found.map((f) => f.p), [found]);
  useEffect(() => setShown(PAGE), [country, city, dish, q, open, buffet, lunch, me]);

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
  // Links from the home page: ?dish=pho, ?near=1.
  useEffect(() => {
    const ask = new URLSearchParams(window.location.search);
    const d = ask.get("dish");
    if (d && DISH_TAGS.includes(d)) setDish(d);
    if (ask.get("near")) locate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function clear() {
    setCountry(""); setCity(""); setDish(""); setQ(""); setOpen(false); setBuffet(false); setLunch(false); setMe(null);
  }

  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold ${on ? "border-primary-800 bg-primary-800 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-[#b08a3e]"}`;
  const select = (label: string, any: string, value: string, set: (v: string) => void, items: [string, string, number][], span = "") =>
    items.length > 1 && (
      <label className={`min-w-0 ${span}`}>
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
      <div className="rounded-3xl border border-ink-100 bg-white p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <label className="relative col-span-2 min-w-0 sm:col-span-1">
            <span className="sr-only">{t.search}</span>
            <Search className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-ink-400" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className={`${field} pl-10 placeholder:text-ink-400`} />
          </label>
          {!scope.country && select(t.country, t.allCountries, country, setCountry, options.countries.map(([k, n]) => [k, COUNTRIES[k].name[lang], n]))}
          {!scope.city && select(t.city, t.allCities, city, setCity, options.cities.map(([k, n, name]) => [k, name, n]))}
          {select(t.dish, t.allDishes, dish, setDish, options.dishes.map(([k, n]) => [k, TAGS[k][lang], n]), scope.country || scope.city ? "" : "col-span-2 sm:col-span-1")}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={locate} aria-pressed={!!me} disabled={locating} className={chip(!!me)}>
            <LocateFixed className={`h-4 w-4 ${locating ? "animate-pulse" : ""}`} aria-hidden />
            {t.near}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-pressed={open} className={chip(open)}>
            {t.openNow}
          </button>
          {region.lunch && !scope.lunch && (
            <button type="button" onClick={() => setLunch(!lunch)} aria-pressed={lunch} className={chip(lunch)}>
              {t.hasLunch}
            </button>
          )}
          {!scope.buffet && hasBuffet && (
            <button type="button" onClick={() => setBuffet(!buffet)} aria-pressed={buffet} className={chip(buffet)}>
              {t.buffet}
            </button>
          )}
          {active && (
            <button type="button" onClick={clear} className="min-h-[44px] px-2 text-sm font-semibold text-ink-700 underline underline-offset-4">
              {t.clear}
            </button>
          )}
        </div>
        {geoFailed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.geoFailed}</p>}
        {failed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.failed}</p>}
      </div>

      <div className="mt-5 flex min-h-[44px] items-center justify-between gap-3">
        <p role="status" className="font-semibold text-ink-900">
          {all || active ? t.results(found.length) : t.results(total)}
          {!all && !failed && active && <span className="font-normal text-ink-500"> {t.loading}</span>}
        </p>
        <button type="button" onClick={() => setMobileMap(!mobileMap)} className={`${chip(false)} lg:hidden`}>
          {mobileMap ? <List className="h-4 w-4" aria-hidden /> : <MapIcon className="h-4 w-4" aria-hidden />}
          {mobileMap ? t.list : t.map}
        </button>
      </div>

      <div className="mt-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-6">
        <div className={mobileMap ? "hidden lg:block" : ""}>
          {found.length === 0 ? (
            <p className="rounded-3xl border border-ink-100 bg-white p-6 text-ink-700">{t.none}</p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2">
              {found.slice(0, shown).map(({ p, away }) => (
                <li key={p.id} className="min-w-0">
                  <RestaurantCard p={p} lang={lang} now={now} away={away} />
                </li>
              ))}
            </ul>
          )}
          {(shown < found.length || (!huge && !all && !failed && found.length < total && !active)) && (
            <button type="button" onClick={() => { setNeed(true); setShown(shown + PAGE); }} className="mt-6 min-h-[48px] w-full rounded-full bg-primary-900 px-6 text-sm font-bold text-white hover:bg-primary-800">
              {t.more}
            </button>
          )}
        </div>
        {(wide || mobileMap) && (
          <div className="h-[70dvh] overflow-hidden rounded-3xl border border-ink-100 lg:sticky lg:top-36 lg:h-[calc(100dvh-11rem)]">
            <PlaceMap pins={huge && !active && towns.length ? towns : pins} me={me} region={regionId} lang={lang} />
          </div>
        )}
      </div>
    </section>
  );
}
