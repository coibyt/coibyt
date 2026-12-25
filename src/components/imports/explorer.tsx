"use client";

import { useEffect, useMemo, useState } from "react";
import { List, LocateFixed, Map as MapIcon, Search } from "lucide-react";
import { ImportCard } from "@/components/imports/card";
import { KindIcon } from "@/components/imports/kind-icon";
import { useNow } from "@/components/restaurants/open-badge";
import { PlaceMap } from "@/components/restaurants/place-map";
import { CHAINS, CITIES, GOODS, KINDS, ORIGINS, areaName, importName } from "@/lib/imports/names";
import { IMPORTS } from "@/lib/imports/strings";
import { VN, importPath, onMap, type CityId, type ImportPin, type Lang } from "@/lib/imports/types";
import { openState } from "@/lib/restaurants/hours";
import { km } from "@/lib/restaurants/types";

const PAGE = 24;
const plain = (s: string) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const field = "h-12 w-full min-w-0 rounded-2xl border border-ink-200 bg-white px-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";
const tally = (keys: string[]) => {
  const m = new Map<string, number>();
  keys.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return m;
};
const NONE = { kind: "", origin: "", goods: "", chain: "", area: "", city: "", q: "" };
type Filters = typeof NONE;

/** Kinds, filters, list and map. The server draws the first cards and gives the numbers of the
 * kinds; the rest comes from /api/imports/pins. Links elsewhere open it with ?area=, ?chain= or ?origin=. */
export function ImportExplorer({ initial, total, kinds, city: fixedCity, lang }: { initial: ImportPin[]; total: number; kinds: [string, number][]; city?: CityId; lang: Lang }) {
  const t = IMPORTS[lang];
  const now = useNow();
  const [all, setAll] = useState<ImportPin[] | null>(initial.length >= total ? initial : null);
  const [failed, setFailed] = useState(false);
  const [f, setF] = useState<Filters>(NONE);
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState<[number, number] | null>(null);
  const [geoFailed, setGeoFailed] = useState(false);
  const [locating, setLocating] = useState(false);
  const [mobileMap, setMobileMap] = useState(false);
  const [wide, setWide] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const set = (k: keyof Filters, v: string) => setF((old) => ({ ...old, [k]: v, ...(k === "city" ? { area: "" } : {}) }));

  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    const s = new URLSearchParams(window.location.search);
    const chain = s.get("chain") ?? "", area = s.get("area") ?? "", origin = s.get("origin") ?? "";
    if (chain || area || origin) setF({ ...NONE, chain: chain in CHAINS ? chain : "", area: /^[a-z0-9-]+$/.test(area) ? area : "", origin: origin in ORIGINS ? origin : "" });
  }, []);
  useEffect(() => {
    if (initial.length >= total) return;
    let live = true;
    fetch("/api/imports/pins")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: ImportPin[]) => live && setAll(d.filter((p) => !fixedCity || p.city === fixedCity)))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [initial.length, total, fixedCity]);

  const places = all ?? initial;
  // A filter was pressed before the full list arrived: no numbers and no "nothing found" yet.
  const waiting = !all && !failed;
  const options = useMemo(() => {
    const inCity = places.filter((p) => !f.city || p.city === f.city);
    const origins = tally(places.flatMap((p) => CHAINS[p.chain].origins)), goods = tally(places.flatMap((p) => CHAINS[p.chain].goods)), chains = tally(places.map((p) => p.chain));
    const has = (keys: string[], m: Map<string, number>) => keys.filter((k) => m.has(k)).map((k): [string, number] => [k, m.get(k)!]);
    return {
      origins: has(Object.keys(ORIGINS), origins), goods: has(Object.keys(GOODS), goods), chains: has(Object.keys(CHAINS), chains), cities: has(Object.keys(CITIES), tally(places.map((p) => p.city))),
      areas: [...tally(inCity.map((p) => p.area))].sort((a, b) => areaName(a[0], "vi").localeCompare(areaName(b[0], "vi"), "vi", { numeric: true })),
    };
  }, [places, f.city]);
  const active = open || !!me || Object.values(f).some(Boolean);
  const found = useMemo(() => {
    const words = plain(f.q).split(/\s+/).filter(Boolean);
    const list = places
      .filter((p) => {
        const c = CHAINS[p.chain];
        return (!f.kind || c.kind === f.kind) && (!f.origin || c.origins.includes(f.origin)) && (!f.goods || c.goods.includes(f.goods)) && (!f.chain || p.chain === f.chain) && (!f.area || p.area === f.area) && (!f.city || p.city === f.city);
      })
      .filter((p) => {
        if (!words.length) return true;
        const text = plain([importName(p), p.address, areaName(p.area, lang), CITIES[p.city].name[lang], KINDS[CHAINS[p.chain].kind].name[lang]].join(" "));
        return words.every((w) => text.includes(w));
      })
      .filter((p) => !open || (now && openState(p, now, VN).state === "open"))
      .map((p) => ({ p, away: me && onMap(p) ? km({ lat: me[0], lng: me[1] }, p) : undefined }));
    return me ? list.sort((a, b) => (a.away ?? 1e9) - (b.away ?? 1e9)) : list;
  }, [places, f, open, now, me, lang]);
  const pins = useMemo(() => found.map(({ p }) => p).filter(onMap).map((p) => ({ id: p.id, slug: p.id, city: p.city, lat: p.lat, lng: p.lng, address: p.address, name: importName(p), countries: [], href: importPath(p), sub: KINDS[CHAINS[p.chain].kind].name[lang], label: t.details })), [found, lang, t]);
  useEffect(() => setShown(PAGE), [f, open, me]);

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

  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold ${on ? "border-primary-800 bg-primary-800 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-[#b08a3e]"}`;
  const select = (k: keyof Filters, label: string, any: string, items: [string, string, number][]) =>
    (items.length > 1 || f[k]) && (
      <label className="min-w-0">
        <span className="sr-only">{label}</span>
        <select value={f[k]} onChange={(e) => set(k, e.target.value)} className={field}>
          <option value="">{any}</option>
          {items.map(([v, name, n]) => (
            <option key={v} value={v}>
              {name} ({n})
            </option>
          ))}
        </select>
      </label>
    );
  const missing = found.length - pins.length;

  return (
    <section id="danh-sach" aria-label={t.hub} className="scroll-mt-20">
      <div className="rounded-3xl border border-ink-100 bg-white p-4 sm:p-6">
        <h2 id="kieu" className="text-xl font-extrabold tracking-tight text-ink-900">{t.kind}</h2>
        <ul aria-labelledby="kieu" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {kinds.map(([g, n]) => {
            const on = f.kind === g;
            return (
              <li key={g} className="grid">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => set("kind", on ? "" : g)}
                  className={`flex min-h-[60px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left text-sm font-semibold leading-snug ${on ? "border-primary-800 bg-primary-800 text-white" : "border-[#eadfc6] bg-[#fdfaf2] text-ink-900 hover:border-[#b08a3e]"}`}
                >
                  <KindIcon kind={g} className={`h-5 w-5 shrink-0 ${on ? "text-[#e8d3a6]" : "text-[#b08a3e]"}`} />
                  <span className="min-w-0">
                    {KINDS[g].name[lang]} <span className={`font-normal ${on ? "text-white/80" : "text-ink-500"}`}>{n}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="relative min-w-0">
            <span className="sr-only">{t.search}</span>
            <Search className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-ink-400" aria-hidden />
            <input type="search" value={f.q} onChange={(e) => set("q", e.target.value)} placeholder={t.search} className={`${field} pl-10 placeholder:text-ink-400`} />
          </label>
          {select("origin", t.origin, `${t.origin}: ${t.anyOrigin}`, options.origins.map(([k, n]) => [k, ORIGINS[k][lang], n]))}
          {select("goods", t.goods, `${t.goods}: ${t.anyGoods}`, options.goods.map(([k, n]) => [k, GOODS[k][lang], n]))}
          {!fixedCity && select("city", t.city, t.anyCity, options.cities.map(([k, n]) => [k, CITIES[k as CityId].name[lang], n]))}
          {select("area", t.area, t.anyArea, options.areas.map(([k, n]) => [k, areaName(k, lang), n]))}
          {select("chain", t.chain, `${t.chain}: ${t.anyChain}`, options.chains.map(([k, n]) => [k, CHAINS[k].name, n]))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={locate} aria-pressed={!!me} disabled={locating} className={chip(!!me)}>
            <LocateFixed className={`h-4 w-4 ${locating ? "animate-pulse" : ""}`} aria-hidden />
            {t.near}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-pressed={open} className={chip(open)}>
            {t.openNow}
          </button>
          {active && (
            <button type="button" onClick={() => { setF(NONE); setOpen(false); setMe(null); }} className="min-h-[44px] px-2 text-sm font-semibold text-ink-700 underline underline-offset-4">
              {t.clear}
            </button>
          )}
        </div>
        {(f.origin || f.goods) && <p className="mt-3 text-sm text-ink-600">{t.filterNote}</p>}
        {f.area && <p className="mt-3 text-sm text-ink-600">{t.areaNote}</p>}
        {failed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.loadFailed}</p>}
        {geoFailed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.geoFailed}</p>}
      </div>

      <div className="mt-5 flex min-h-[44px] items-center justify-between gap-3">
        <p role="status" className="font-semibold text-ink-900">{waiting && active ? t.loading : t.stores(all || active ? found.length : total)}</p>
        <button type="button" onClick={() => setMobileMap(!mobileMap)} className={`${chip(false)} lg:hidden`}>
          {mobileMap ? <List className="h-4 w-4" aria-hidden /> : <MapIcon className="h-4 w-4" aria-hidden />}
          {mobileMap ? t.list : t.map}
        </button>
      </div>

      <div className="mt-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-6">
        <div className={mobileMap ? "hidden lg:block" : ""}>
          {waiting && active ? null : found.length === 0 ? (
            <p className="rounded-3xl border border-ink-100 bg-white p-6 text-ink-700">{t.none}</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {found.slice(0, shown).map(({ p, away }) => (
                <li key={p.id} className="min-w-0">
                  <ImportCard p={p} lang={lang} now={now} away={away} city={!fixedCity} />
                </li>
              ))}
            </ul>
          )}
          {shown < (all ? found.length : active ? 0 : total) && (
            <button type="button" onClick={() => setShown(shown + PAGE)} className="mt-6 min-h-[48px] w-full rounded-full bg-primary-900 px-6 text-sm font-bold text-white hover:bg-primary-800">
              {t.more}
            </button>
          )}
        </div>
        {(wide || mobileMap) && (
          <div className="lg:sticky lg:top-24">
            <div className="h-[70dvh] overflow-hidden rounded-3xl border border-ink-100 lg:h-[calc(100dvh-11rem)]">
              <PlaceMap pins={pins} me={me} lang={lang} />
            </div>
            {all && missing > 0 && <p className="mt-2 text-sm text-ink-600">{t.notOnMap(missing)}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
