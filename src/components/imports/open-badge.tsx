"use client";

import { useNow } from "@/components/restaurants/open-badge";
import { IMPORTS } from "@/lib/imports/strings";
import { VN, type Lang } from "@/lib/imports/types";
import { openState } from "@/lib/restaurants/hours";
import { DAYS_SHORT, FOOD } from "@/lib/restaurants/strings";

/** "Open now" in Vietnamese time. On public holidays it says "check first". */
export function OpenBadge({ hours, now, lang, light = false }: { hours?: string[]; now: Date | null; lang: Lang; light?: boolean }) {
  const t = FOOD[lang];
  if (!hours) return <span className="text-sm text-ink-500">{IMPORTS[lang].hoursAsk}</span>;
  if (!now) return <span className="block h-5" />;
  const s = openState({ hours }, now, VN);
  const text = s.state === "open" ? t.open(s.until) : s.state === "closed" ? (s.at ? (s.day == null ? t.opens(s.at) : t.opensDay(DAYS_SHORT[lang][s.day], s.at)) : t.closed) : IMPORTS[lang].holiday;
  const dot = s.state === "open" ? "bg-emerald-500" : s.state === "holiday" ? "bg-[#c79a3f]" : "bg-ink-300";
  const color = light ? "text-white" : s.state === "open" ? "text-emerald-700" : s.state === "holiday" ? "text-[#7a5c22]" : "text-ink-500";
  return (
    <span className={`flex items-center gap-1.5 text-sm font-medium ${color}`}>
      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      {text}
    </span>
  );
}
export function LiveOpenBadge(props: { hours?: string[]; lang: Lang; light?: boolean }) {
  return <OpenBadge {...props} now={useNow()} />;
}
