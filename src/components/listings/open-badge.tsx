"use client";

import { useSyncExternalStore } from "react";
import { isOpen, type Hours } from "@/lib/listings/open-now";

function everyMinute(cb: () => void) {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
}

/** Read in the browser, because the page itself is cached. */
export function OpenBadge({ hours, timeZone, open, shut }: { hours: Hours; timeZone: string; open: string; shut: string }) {
  const now = useSyncExternalStore(everyMinute, () => isOpen(hours, timeZone), () => null);
  if (now === null) return null;
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${now ? "bg-emerald-50 text-emerald-700" : "bg-ink-50 text-ink-500"}`}>{now ? open : shut}</span>;
}
