"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "@/i18n/navigation";
import type { MapBusiness, MapPin } from "@/components/search-map";
import { trackListing } from "@/components/listings/track-link";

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
    other: "Quốc gia khác",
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
    other: "Other countries",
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
    other: "Muut maat",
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
    other: "Andere Länder",
    salons: (n: number) => `${n} Salons`,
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
}: {
  cities: HomeMapCity[];
  initial: string;
  locale: string;
  /** The visitor's country: only its cities show until "Other countries" is tapped. */
  country: string | null;
}) {
  const lang = locale === "fi" || locale === "en" || locale === "de" ? locale : "vi";
  const t = T[lang];
  const [city, setCity] = useState(cities.find((c) => c.market === initial)?.market ?? cities[0]?.market);
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState<Record<string, { pins: MapPin[]; businesses: MapBusiness[] }>>({});
  const [me, setMe] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const current = cities.find((c) => c.market === city);
  const [showAll, setShowAll] = useState(false);
  const local = cities.filter((c) => c.country === country);
  // A visitor from a country without a directory sees every city.
  const shownCities = showAll || local.length === 0 ? cities : local;
  const hasOthers = local.length > 0 && local.length < cities.length;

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
          setCity(nearest.market);
          if (nearest.country !== country) setShowAll(true);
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

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {shownCities.map((c) => (
            <button
              key={c.market}
              type="button"
              onClick={() => setCity(c.market)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                c.market === city ? "bg-primary-800 text-white" : "border border-[#e8d3a6] bg-white text-ink-700 hover:border-[#b08a3e]"
              }`}
            >
              {c.name} <span className={c.market === city ? "text-[#e8d3a6]" : "text-ink-400"}>· {t.salons(c.count)}</span>
            </button>
          ))}
          {hasOthers && !showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-primary-700 hover:underline"
            >
              🌍 {t.other}
            </button>
          )}
        </div>
        {error && <p className="mt-3 text-sm text-berry-500">{error}</p>}

        <div ref={box} className="mt-5 h-[60vh] min-h-[380px] overflow-hidden rounded-[2rem] border border-[#e8d3a6]/70 bg-mist-50 shadow-[0_30px_60px_-40px_rgba(46,26,71,0.5)]">
          {visible && shown ? (
            <SearchMap
              key={`${current.market}-${meHere ? "me" : "city"}`}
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
        <Link href={current.href} className="mt-4 inline-flex text-sm font-semibold text-primary-700 hover:underline">
          {t.list} · {current.name} →
        </Link>
      </div>
    </section>
  );
}
