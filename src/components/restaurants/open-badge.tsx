"use client";

import { useEffect, useState } from "react";
import { openState } from "@/lib/restaurants/hours";
import { REGIONS, type RegionId } from "@/lib/restaurants/regions";
import { DAYS_SHORT, FOOD } from "@/lib/restaurants/strings";
import type { FoodLang, Place } from "@/lib/restaurants/types";

/** The time in the browser, null on the server, so cached pages never show an old state. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function OpenBadge({ place, now, lang, light = false, holiday, region = "FI" }: { place: Pick<Place, "hours" | "special"> & { city?: string; area?: string }; now: Date | null; lang: FoodLang; region?: RegionId; light?: boolean; holiday?: string }) {
  const t = FOOD[lang];
  if (!now) return <span className="block h-5" />;
  const s = openState(place, now, REGIONS[region]);
  const text =
    s.state === "open" ? t.open(s.until) : s.state === "holiday" ? (holiday ?? t.holiday) : s.state === "unknown" ? t.unknown : s.at ? (s.day == null ? t.opens(s.at) : t.opensDay(DAYS_SHORT[lang][s.day], s.at)) : t.closed;
  const dot = s.state === "open" ? "bg-emerald-500" : s.state === "holiday" ? "bg-[#c79a3f]" : "bg-ink-300";
  const color = light ? "text-white" : s.state === "open" ? "text-emerald-700" : s.state === "holiday" ? "text-[#7a5c22]" : "text-ink-500";
  return (
    <span className={`flex items-center gap-1.5 text-sm font-medium ${color}`}>
      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      {text}
    </span>
  );
}
export function LiveOpenBadge(props: { place: Pick<Place, "hours" | "special"> & { city?: string; area?: string }; lang: FoodLang; region?: RegionId; light?: boolean; holiday?: string }) {
  return <OpenBadge {...props} now={useNow()} />;
}
