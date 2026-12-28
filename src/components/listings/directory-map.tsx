"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { MapBusiness, MapPin } from "@/components/search-map";
import { trackListing } from "@/components/listings/track-link";

// The VaraaAi map of a directory page (or of one salon's page): VaraaAi
// salons as dark price pins, the other salons as purple price pins, so a
// visitor looking at one salon sees the others nearby with their prices.
// Leaflet loads only when the map is opened. A salon card's "Show on the map"
// button opens it centered on that salon (see ShowOnMapButton).
const SearchMap = dynamic(() => import("@/components/search-map").then((m) => m.SearchMap), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-3xl bg-mist-100" />,
});

export const FOCUS_EVENT = "varaaai:map-focus";
export type FocusDetail = { id: string; center: [number, number] };

const T = {
  fi: { show: "Näytä salongit kartalla", hide: "Piilota kartta" },
  de: { show: "Salons auf der Karte anzeigen", hide: "Karte ausblenden" },
  pl: { show: "Pokaż salony na mapie", hide: "Ukryj mapę" }, cs: { show: "Zobrazit salony na mapě", hide: "Skrýt mapu" }, th: { show: "ดูร้านบนแผนที่", hide: "ซ่อนแผนที่" }, ja: { show: "サロンを地図で見る", hide: "地図を閉じる" },
  en: { show: "Show the salons on a map", hide: "Hide the map" },
  vi: { show: "Xem các tiệm trên bản đồ", hide: "Ẩn bản đồ" },
} as const;

export function DirectoryMap({
  businesses,
  pins,
  locale,
  lang,
  page,
  initialFocus = null,
  alwaysOpen = false,
}: {
  businesses: MapBusiness[];
  pins: MapPin[];
  locale: string;
  lang: "fi" | "en" | "vi" | "de" | "pl" | "cs" | "th" | "ja";
  /** Counted as "map:<page>" — which directory page's map was opened. */
  page: string;
  /** Open centered on this salon (a salon's own page). */
  initialFocus?: FocusDetail | null;
  /** No open/close button (a salon's own page). */
  alwaysOpen?: boolean;
}) {
  const [open, setOpen] = useState(alwaysOpen);
  const [focus, setFocus] = useState<FocusDetail | null>(initialFocus);
  const box = useRef<HTMLDivElement>(null);

  // "Show on the map" on a salon card: open, center on it, scroll here.
  useEffect(() => {
    const onFocus = (e: Event) => {
      const d = (e as CustomEvent<FocusDetail>).detail;
      setFocus(d);
      setOpen(true);
      box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(FOCUS_EVENT, onFocus);
  }, []);

  if (businesses.length + pins.length === 0 && !initialFocus) return null;
  const t = T[lang];
  return (
    <div ref={box} className="scroll-mt-24">
      {!alwaysOpen && (
        <button
          type="button"
          onClick={() => {
            if (!open) trackListing(`map:${page}`);
            setOpen(!open);
          }}
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-bold text-primary-700 shadow-sm hover:bg-primary-50"
        >
          <span aria-hidden>🗺️</span>
          {open ? t.hide : t.show}
        </button>
      )}
      {open && (
        <div className={alwaysOpen ? "" : "mt-4"}>
          <SearchMap
            businesses={businesses}
            pins={pins}
            locale={locale}
            focus={focus?.center ?? null}
            focusId={focus?.id ?? null}
            className="h-[60vh] min-h-[380px] rounded-3xl border border-ink-100"
          />
        </div>
      )}
    </div>
  );
}

const SHOW = {
  fi: "Näytä kartalla",
  de: "Auf der Karte anzeigen",
  pl: "Pokaż na mapie", cs: "Zobrazit na mapě", th: "ดูบนแผนที่", ja: "地図で見る",
  en: "Show on the map",
  vi: "Xem trên bản đồ",
} as const;

/** On a salon card: opens the page's VaraaAi map centered on this salon. */
export function ShowOnMapButton({ id, center, lang }: { id: string; center: [number, number]; lang: "fi" | "en" | "vi" | "de" | "pl" | "cs" | "th" | "ja" }) {
  return (
    <button
      type="button"
      onClick={() => {
        trackListing(`map:${id}`);
        window.dispatchEvent(new CustomEvent<FocusDetail>(FOCUS_EVENT, { detail: { id, center } }));
      }}
      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mist-100 px-3.5 py-1.5 text-sm font-semibold text-primary-700 hover:bg-primary-50"
    >
      <span aria-hidden>📍</span>
      {SHOW[lang]}
    </button>
  );
}
