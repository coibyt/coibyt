// Countries that close most shops on Sundays (regions.ts: openSundays). A store marked `tradingSundays`
// keeps its Sunday hours only on the Sundays when shops may open.
import { shopRegionOf, type ShopRegion } from "./regions";
import type { Store } from "./types";

const sunday = (iso: string, weeks: number) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + ((7 - d.getUTCDay()) % 7) + weeks * 7);
  return d.toISOString().slice(0, 10);
};

/** The hours for "open now": on the next Sundays without trade such a store is closed. */
export function openHours<T extends Pick<Store, "id" | "hours" | "special" | "tradingSundays">>(p: T, now: Date | null): T {
  const open = shopRegionOf(p.id).openSundays;
  if (!open || !p.tradingSundays || !p.hours?.[6] || !now) return p;
  const last = open.at(-1)!.slice(0, 4);
  // From yesterday on: near midnight the date in the shop's country may be a day behind.
  const from = new Date(now.getTime() - 864e5).toISOString().slice(0, 10);
  const closed = [0, 1, 2].map((w) => sunday(from, w)).filter((d) => d.slice(0, 4) <= last && !open.includes(d) && !p.special?.some(([s]) => s === d));
  return closed.length ? { ...p, special: [...(p.special ?? []), ...closed.map((d): [string, string] => [d, ""])] } : p;
}

/** The next Sundays when shops may open, from today on. */
export const nextOpenSundays = (r: ShopRegion, n: number) => (r.openSundays ?? []).filter((d) => d >= new Date().toISOString().slice(0, 10)).slice(0, n);
