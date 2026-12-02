"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { MapBusiness, MapPin } from "@/components/search-map";
import { trackListing } from "@/components/listings/track-link";

// "Show the salons on the map" on a directory page: VaraaAi salons as price
// pins, the other salons as small dots — the same map as /search. Leaflet
// loads only when the map is opened.
const SearchMap = dynamic(() => import("@/components/search-map").then((m) => m.SearchMap), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-3xl bg-mist-100" />,
});

const T = {
  fi: { show: "Näytä salongit kartalla", hide: "Piilota kartta" },
  en: { show: "Show the salons on a map", hide: "Hide the map" },
  vi: { show: "Xem các tiệm trên bản đồ", hide: "Ẩn bản đồ" },
} as const;

export function DirectoryMap({
  businesses,
  pins,
  locale,
  lang,
  page,
}: {
  businesses: MapBusiness[];
  pins: MapPin[];
  locale: string;
  lang: "fi" | "en" | "vi";
  /** Counted as "map:<page>" — which directory page's map was opened. */
  page: string;
}) {
  const [open, setOpen] = useState(false);
  if (businesses.length + pins.length === 0) return null;
  const t = T[lang];
  return (
    <div>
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
      {open && (
        <div className="mt-4">
          <SearchMap businesses={businesses} pins={pins} locale={locale} className="h-[60vh] min-h-[380px] rounded-3xl border border-ink-100" />
        </div>
      )}
    </div>
  );
}
