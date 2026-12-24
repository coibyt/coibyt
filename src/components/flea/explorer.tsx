"use client";

import { useEffect, useMemo, useState } from "react";
import { List, LocateFixed, Map as MapIcon, Search } from "lucide-react";
import { PlaceMap } from "@/components/restaurants/place-map";
import { useNow } from "@/components/restaurants/open-badge";
import { FleaCard } from "@/components/flea/flea-card";
import { KindIcon } from "@/components/flea/kind-icon";
import { KINDS, THINGS, cityName } from "@/lib/flea/names";
import { FLEA } from "@/lib/flea/strings";
import { onMap, fleaName, fleaPath, type FleaPin, type Lang } from "@/lib/flea/types";
import { openState } from "@/lib/restaurants/hours";
import { km } from "@/lib/restaurants/types";

const PAGE = 24;
const plain = (s: string) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const field = "h-12 w-full min-w-0 rounded-2xl border border-ink-200 bg-white px-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";
const tally = (keys: string[]) => {
  const m = new Map<string, number>();
  keys.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
};

/** Kinds, filters, list and map. The server draws the first cards and gives the numbers of the
 * filters; the rest comes from /api/flea/pins. */
export function FleaExplorer({ initial, total, kinds, city: fixedCity, lang }: { initial: FleaPin[]; total: number; kinds: [string, number][]; city?: string; lang: Lang }) {
  const t = FLEA[lang];
  const now = useNow();
  const [all, setAll] = useState<FleaPin[] | null>(initial.length >= total ? initial : null);
  const [failed, setFailed] = useState(false);
  const [kind, setKind] = useState("");
  const [thing, setThing] = useState("");
  const [city, setCity] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [student, setStudent] = useState(false);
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
    if (c && !fixedCity && /^[a-z-]+$/.test(c)) setCity(c);
    return () => m.removeEventListener("change", on);
  }, [fixedCity]);
  useEffect(() => {
    if (initial.length >= total) return;
    let live = true;
    fetch("/api/flea/pins")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: FleaPin[]) => live && setAll(d.filter((p) => !fixedCity || p.city === fixedCity)))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [initial.length, total, fixedCity]);

  const places = all ?? initial;
  // A filter was pressed before the full list arrived: no numbers and no "nothing found" yet.
  const waiting = !all && !failed;

  const options = useMemo(() => ({ goods: tally(places.flatMap((p) => p.goods ?? [])), cities: tally(places.map((p) => p.city)).sort((a, b) => cityName(a[0]).localeCompare(cityName(b[0]), "fi")), students: places.some((p) => p.student) }), [places]);
  const active = !!(kind || thing || city || q || open || student || me);
  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    const list = places
      .filter((p) => (!kind || p.kind === kind) && (!thing || p.goods?.includes(thing)) && (!city || p.city === city) && (!student || p.student))
      .filter((p) => {
        if (!words.length) return true;
        const text = plain([fleaName(p), p.address, cityName(p.city), KINDS[p.kind].name[lang], ...(p.goods ?? []).map((x) => THINGS[x][lang])].join(" "));
        return words.every((w) => text.includes(w));
      })
      .filter((p) => !open || (now && !p.season && openState(p, now).state === "open"))
      .map((p) => ({ p, away: me && onMap(p) ? km({ lat: me[0], lng: me[1] }, p) : undefined }));
    return me ? list.sort((a, b) => (a.away ?? Infinity) - (b.away ?? Infinity) || 0) : list;
  }, [places, kind, thing, city, student, q, open, now, me, lang]);
  const pins = useMemo(() => found.map(({ p }) => p).filter(onMap).map((p) => ({ ...p, name: fleaName(p), countries: [], href: fleaPath(p), sub: KINDS[p.kind].name[lang], label: t.details })), [found, lang, t]);
  useEffect(() => setShown(PAGE), [kind, thing, city, q, open, student, me]);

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
    setKind(""); setThing(""); setCity(""); setQ(""); setOpen(false); setStudent(false); setMe(null);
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
    <section id="danh-sach" aria-label={t.hub} className="scroll-mt-20">
      <div className="rounded-3xl border border-ink-100 bg-white p-4 sm:p-6">
        <h2 id="kieu" className="text-xl font-extrabold tracking-tight text-ink-900">{t.kind}</h2>
        <ul aria-labelledby="kieu" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {kinds.map(([g, n]) => {
            const on = kind === g;
            return (
              <li key={g} className="grid">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setKind(on ? "" : g)}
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

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className="relative min-w-0">
            <span className="sr-only">{t.search}</span>
            <Search className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-ink-400" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className={`${field} pl-10 placeholder:text-ink-400`} />
          </label>
          {select(t.want, `${t.want}: ${t.anyGoods.toLowerCase()}`, thing, setThing, options.goods.map(([k, n]) => [k, THINGS[k][lang], n]))}
          {!fixedCity && select(t.city, t.allCities, city, setCity, options.cities.map(([k, n]) => [k, cityName(k), n]))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={locate} aria-pressed={!!me} disabled={locating} className={chip(!!me)}>
            <LocateFixed className={`h-4 w-4 ${locating ? "animate-pulse" : ""}`} aria-hidden />
            {t.near}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-pressed={open} className={chip(open)}>
            {t.openNow}
          </button>
          {(options.students || student) && (
            <button type="button" onClick={() => setStudent(!student)} aria-pressed={student} className={chip(student)}>
              {t.studentChip}
            </button>
          )}
          {active && (
            <button type="button" onClick={clear} className="min-h-[44px] px-2 text-sm font-semibold text-ink-700 underline underline-offset-4">
              {t.clear}
            </button>
          )}
        </div>
        {thing && <p className="mt-3 text-sm text-ink-600">{t.goodsNote}</p>}
        {failed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.loadFailed}</p>}
        {geoFailed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.geoFailed}</p>}
      </div>

      <div className="mt-5 flex min-h-[44px] items-center justify-between gap-3">
        <p role="status" className="font-semibold text-ink-900">{waiting && active ? t.loading : t.places(all || active ? found.length : total)}</p>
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
            <ul className="grid gap-5 sm:grid-cols-2">
              {found.slice(0, shown).map(({ p, away }) => (
                <li key={p.id} className="min-w-0">
                  <FleaCard p={p} lang={lang} now={now} away={away} />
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
          <div className="h-[70dvh] overflow-hidden rounded-3xl border border-ink-100 lg:sticky lg:top-24 lg:h-[calc(100dvh-8rem)]">
            <PlaceMap pins={pins} me={me} lang={lang} />
          </div>
        )}
      </div>
    </section>
  );
}
