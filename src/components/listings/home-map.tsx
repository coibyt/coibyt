"use client";

import { useEffect, useRef, useState } from "react";
import { csSalons, plSalons } from "@/lib/listings/intro";
import dynamic from "next/dynamic";
import { Link } from "@/i18n/navigation";
import type { MapBusiness, MapPin } from "@/components/search-map";
import { trackListing } from "@/components/listings/track-link";
import { MAP_START, countryFromTimezone, mapCountryFor } from "@/lib/listings/map-country";
import { PLACE_CHIP, PLACE_CHIP_HERE, PLACE_CHIP_IDLE, PLACE_HERE, PLACE_IDLE, PLACE_ROW, PlaceStep } from "@/components/listings/place-step";

// "Find salons near you" on the home page: VaraaAi's map of the city's
// salons with their prices. It opens by itself when the visitor scrolls
// near it (nothing of the map loads with the page, so the page stays fast),
// starts on the visitor's country's city, and "Near me" asks for the
// location only when tapped, then moves the map there.
const SearchMap = dynamic(() => import("@/components/search-map").then((m) => m.SearchMap), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-mist-100" />,
});

export interface HomeMapCity {
  market: string;
  name: string;
  /** Directory page of the city (list view). */
  href: string;
  count: number;
  center: [number, number];
  /** Country code of the city ("FI", "VN"). */
  country: string;
  countryName: string;
  /** Province, region or state. */
  region: string;
  areas: { id: string; name: string; center: [number, number]; href: string }[];
}

const T = {
  vi: {
    eyebrow: "Bản đồ VaraaAi",
    title: "Tìm tiệm gần bạn",
    sub: "Mọi tiệm trên bản đồ, kèm giá. Bấm vào tiệm để xem chi tiết và đặt lịch.",
    near: "Gần tôi",
    locating: "Đang tìm vị trí…",
    denied: "Không lấy được vị trí. Hãy cho phép truy cập vị trí trong trình duyệt.",
    list: "Xem danh sách",
    other: "Quốc gia khác", area: "Khu vực", allAreas: "Tất cả khu vực",
    salons: (n: number) => `${n} tiệm`,
  },
  en: {
    eyebrow: "VaraaAi map",
    title: "Find salons near you",
    sub: "Every salon on the map, with prices. Tap a salon to see it and book.",
    near: "Near me",
    locating: "Finding you…",
    denied: "Couldn't get your location. Please allow location access in your browser.",
    list: "See the list",
    other: "Other countries", area: "Area", allAreas: "All areas",
    salons: (n: number) => `${n} salons`,
  },
  fi: {
    eyebrow: "VaraaAi-kartta",
    title: "Löydä salonki läheltäsi",
    sub: "Kaikki salongit kartalla hintoineen. Napauta salonkia ja varaa aika.",
    near: "Lähelläni",
    locating: "Haetaan sijaintia…",
    denied: "Sijaintia ei saatu. Salli sijainnin käyttö selaimessa.",
    list: "Näytä lista",
    other: "Muut maat", area: "Alue", allAreas: "Kaikki alueet",
    salons: (n: number) => `${n} salonkia`,
  },
  de: {
    eyebrow: "VaraaAi-Karte",
    title: "Salons in Ihrer Nähe",
    sub: "Alle Salons auf der Karte, mit Preisen. Tippen Sie auf einen Salon, um ihn anzusehen und zu buchen.",
    near: "In meiner Nähe",
    locating: "Standort wird gesucht…",
    denied: "Standort nicht verfügbar. Bitte erlauben Sie den Standortzugriff im Browser.",
    list: "Liste ansehen",
    other: "Andere Länder", area: "Ort", allAreas: "Alle Stadtteile",
    salons: (n: number) => `${n} Salons`,
  },
  pl: {
    eyebrow: "Mapa VaraaAi",
    title: "Znajdź salon w pobliżu",
    sub: "Wszystkie salony na mapie, z cenami. Dotknij salonu, aby go zobaczyć i umówić wizytę.",
    near: "W pobliżu",
    locating: "Ustalanie lokalizacji…",
    denied: "Nie udało się ustalić lokalizacji. Zezwól na nią w przeglądarce.",
    list: "Zobacz listę",
    other: "Inne kraje", area: "Miejsce", allAreas: "Wszystkie dzielnice",
    salons: (n: number) => `${n} ${plSalons(n)}`,
  },
  cs: {
    eyebrow: "Mapa VaraaAi",
    title: "Najděte salon ve svém okolí",
    sub: "Všechny salony na mapě i s cenami. Klepněte na salon, prohlédněte si ho a objednejte se.",
    near: "V okolí",
    locating: "Zjišťujeme vaši polohu…",
    denied: "Polohu se nepodařilo zjistit. Povolte ji v prohlížeči.",
    list: "Zobrazit seznam",
    other: "Další země", area: "Místo", allAreas: "Všechny čtvrti",
    salons: (n: number) => `${n} ${csSalons(n)}`,
  },
  th: {
    eyebrow: "แผนที่ VaraaAi",
    title: "ค้นหาร้านใกล้คุณ",
    sub: "ทุกร้านบนแผนที่ พร้อมราคา แตะที่ร้านเพื่อดูข้อมูลและจองคิว",
    near: "ใกล้ฉัน",
    locating: "กำลังหาตำแหน่งของคุณ…",
    denied: "หาตำแหน่งไม่ได้ กรุณาอนุญาตการใช้ตำแหน่งในเบราว์เซอร์",
    list: "ดูรายชื่อ",
    other: "ประเทศอื่น", area: "พื้นที่", allAreas: "ทุกพื้นที่",
    salons: (n: number) => `${n} ร้าน`,
  },
  ja: {
    eyebrow: "VaraaAiマップ",
    title: "近くのサロンを探す",
    sub: "すべてのサロンを料金とあわせて地図に表示しています。サロンをタップすると詳細と予約方法が見られます。",
    near: "現在地の近く",
    locating: "現在地を確認しています…",
    denied: "現在地を取得できませんでした。ブラウザで位置情報を許可してください。",
    list: "一覧を見る",
    other: "ほかの国", area: "エリア", allAreas: "すべてのエリア",
    salons: (n: number) => `${n}件`,
  },
} as const;

function km(a: [number, number], b: [number, number]) {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export function HomeMap({
  cities,
  initial,
  locale,
  country,
  bare = false,
}: {
  cities: HomeMapCity[];
  /** Just the area chooser and the map, for a column of another section (the salon-owner page). */
  bare?: boolean;
  initial: string;
  locale: string;
  /** The visitor's country: its regions come first, other countries below. */
  country: string | null;
}) {
  const lang = locale === "fi" || locale === "en" || locale === "de" || locale === "pl" || locale === "cs" || locale === "th" || locale === "ja" ? locale : "vi";
  const t = T[lang];
  const [city, setCity] = useState(cities.find((c) => c.market === initial)?.market ?? cities[0]?.market);
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState<Record<string, { pins: MapPin[]; businesses: MapBusiness[] }>>({});
  const [me, setMe] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const current = cities.find((c) => c.market === city);
  const [area, setArea] = useState<string | null>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const district = current?.areas.find((a) => a.id === area) ?? null;
  // The server's guess of the visitor's country, else the browser's time zone (below).
  const [place, setPlace] = useState(country);
  const chosen = useRef(false);
  const local = cities.filter((c) => c.country === place);
  // One city of each other country, for its name. Without a directory country of their own, visitors see them all.
  const others = cities.filter((c, i) => c.country !== place && cities.findIndex((x) => x.country === c.country) === i);

  function choose(market: string, areaId: string | null = null) {
    chosen.current = true;
    setCity(market);
    setArea(areaId);
    setVisible(true);
    if (menu.current) menu.current.open = false;
  }

  const cityButton = (c: HomeMapCity, label: string, note: string) => (
    <button key={c.market} type="button" onClick={() => choose(c.market)} className={`mt-2 ${PLACE_ROW} ${c.market === city ? PLACE_HERE : PLACE_IDLE}`}>
      <span className="min-w-0 truncate">
        {label}
        <span className="ml-2 text-xs font-medium text-ink-400">{note}</span>
      </span>
    </button>
  );

  const districts = (c: HomeMapCity) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {[{ id: null, name: t.allAreas }, ...c.areas].map((a) => (
        <button key={a.id ?? "all"} type="button" onClick={() => choose(c.market, a.id)} className={`${PLACE_CHIP} ${c.market === city && a.id === area ? PLACE_CHIP_HERE : PLACE_CHIP_IDLE}`}>
          {a.name}
        </button>
      ))}
    </div>
  );

  const regions = (code: string) => {
    const mine = cities.filter((c) => c.country === code);
    return [...new Set(mine.map((c) => c.region))].map((region) => {
      const list = mine.filter((c) => c.region === region);
      const one = list.length === 1 ? list[0] : null;
      // A region with one city needs no separate step for it.
      const note = (c: HomeMapCity) => (c.name === region ? t.salons(c.count) : `${c.name} · ${t.salons(c.count)}`);
      if (one && one.areas.length === 0) return cityButton(one, region, note(one));
      return (
        <PlaceStep key={region} label={region} note={one ? note(one) : t.salons(list.reduce((n, c) => n + c.count, 0))} group={`home-region-${code}`} here={list.some((c) => c.market === city)}>
          {one
            ? districts(one)
            : list.map((c) =>
                c.areas.length === 0 ? (
                  cityButton(c, c.name, t.salons(c.count))
                ) : (
                  <PlaceStep key={c.market} label={c.name} note={t.salons(c.count)} group={`home-city-${region}`} here={c.market === city}>
                    {districts(c)}
                  </PlaceStep>
                ),
              )}
        </PlaceStep>
      );
    });
  };

  // When the server could not tell the country, the browser's time zone can:
  // a Vietnamese owner in Helsinki gets the Finnish map and menu.
  useEffect(() => {
    if (country) return;
    const guess = mapCountryFor(countryFromTimezone());
    if (!guess || chosen.current) return;
    setPlace(guess);
    if (cities.some((c) => c.market === MAP_START[guess])) setCity(MAP_START[guess]);
  }, [country, cities]);

  // Open by itself when the visitor scrolls near the map.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pins of the shown city, once the map is on screen.
  useEffect(() => {
    if (!visible || !city || data[city]) return;
    trackListing(`map:home-${city}`);
    fetch(`/api/listings/pins?m=${city}&lang=${lang}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j && setData((d) => ({ ...d, [city]: j })))
      .catch(() => {});
  }, [visible, city, lang, data]);

  function nearMe() {
    if (!navigator.geolocation) {
      setError(t.denied);
      return;
    }
    setLocating(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setMe(here);
        setLocating(false);
        setVisible(true);
        // Switch to the nearest city we have.
        const nearest = [...cities].sort((a, b) => km(here, a.center) - km(here, b.center))[0];
        if (nearest && km(here, nearest.center) < 80) {
          chosen.current = true;
          setCity(nearest.market);
          setArea(null);
        }
      },
      () => {
        setLocating(false);
        setError(t.denied);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  }

  if (!current) return null;
  const shown = data[current.market];
  // "Near me" only centers the map when the visitor is in the shown city.
  const meHere = me && km(me, current.center) < 80 ? me : null;

  const chooserAndMap = (
    <>
      {/* Country → region → city → district, like the chooser on the area pages. */}
      <details ref={menu} className={`group ${bare ? "" : "mt-6"} max-w-2xl rounded-2xl border border-[#e8d3a6] bg-white`}>
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
          <span className="text-ink-400">{t.area}:</span>
          <span className="min-w-0 flex-1 truncate">{[current.countryName, current.name, ...(district ? [district.name] : [])].join(" › ")}</span>
          <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
        </summary>
        <div className="max-h-[60vh] overflow-y-auto border-t border-ink-100 px-4 pb-4 pt-1">
          {local.length > 0 && regions(local[0].country)}
          {others.length > 0 && local.length > 0 && <p className="mt-4 border-t border-ink-100 pt-3 text-sm font-semibold text-primary-700">🌍 {t.other}</p>}
          {others.map((c) => (
            <PlaceStep key={c.country} label={c.countryName} group="home-country" here={c.country === current.country}>
              {regions(c.country)}
            </PlaceStep>
          ))}
        </div>
      </details>
      {error && <p className="mt-3 text-sm text-berry-500">{error}</p>}

      <div ref={box} className={`mt-5 ${bare ? "h-[440px] sm:h-[500px]" : "h-[60vh] min-h-[380px]"} overflow-hidden rounded-[2rem] border border-[#e8d3a6]/70 bg-mist-50 shadow-[0_30px_60px_-40px_rgba(46,26,71,0.5)]`}>
        {visible && shown ? (
          <SearchMap
            key={`${current.market}-${district?.id ?? (meHere ? "me" : "city")}`}
            focus={district?.center ?? null}
            businesses={shown.businesses}
            pins={shown.pins}
            locale={locale}
            userLocation={meHere}
            className="h-full"
          />
        ) : (
          <div className="h-full w-full animate-pulse bg-[radial-gradient(circle_at_30%_30%,#efe7f7,transparent_55%),radial-gradient(circle_at_70%_70%,#fbf5e8,transparent_50%)]" />
        )}
      </div>
      <Link href={(district ?? current).href} className="mt-4 inline-flex text-sm font-semibold text-primary-700 hover:underline">
        {t.list} · {(district ?? current).name} →
      </Link>
    </>
  );

  if (bare) return <div>{chooserAndMap}</div>;

  return (
    <section className="bg-[#faf7f2]">
      <div className="container py-16 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b08a3e]">{t.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{t.title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-500 sm:text-base">{t.sub}</p>
          </div>
          <button
            type="button"
            onClick={nearMe}
            disabled={locating}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-800 disabled:opacity-60 sm:self-auto"
          >
            <span aria-hidden>📍</span>
            {locating ? t.locating : t.near}
          </button>
        </div>

        {chooserAndMap}
      </div>
    </section>
  );
}
