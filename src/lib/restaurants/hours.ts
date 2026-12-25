// "Open now" in the country's own time. On public holidays without dated hours from the restaurant the
// answer is "check first", never "open".
import { REGIONS, type Region } from "./regions";
import type { Place } from "./types";

type HoursOf = Pick<Place, "hours" | "special"> & { city?: string; area?: string };
export type OpenState = { state: "open"; until: string } | { state: "closed"; day?: number; at?: string } | { state: "holiday" } | { state: "unknown" };

const min = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const spans = (s: string) =>
  s
    .split(",")
    .filter(Boolean)
    .map((x) => {
      const [a, b] = x.trim().split("-");
      return { from: min(a), to: min(b) <= min(a) ? min(b) + 1440 : min(b), a, b };
    });

/** Local date, and minutes since midnight. */
function local(now: Date, timeZone: string) {
  const f = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((p) => [p.type, p.value]),
  );
  const iso = `${f.year}-${f.month}-${f.day}`;
  return { iso, minutes: Number(f.hour) * 60 + Number(f.minute) };
}
const shift = (iso: string, days: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + days * 864e5).toISOString().slice(0, 10);
export const weekday = (iso: string) => (new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7;

/** The hours of one date; null when they can't be known (a holiday). */
function onDate(p: HoursOf, iso: string, holiday: Region["holiday"]): string | null {
  const s = p.special?.find((x) => x[0] === iso);
  if (s) return s[1];
  return holiday(iso, p.area ?? p.city) ? null : (p.hours?.[weekday(iso)] ?? null);
}

export function openState(p: HoursOf, now: Date, region: Pick<Region, "timeZone" | "holiday"> = REGIONS.FI): OpenState {
  if (!p.hours) return { state: "unknown" };
  const { iso, minutes } = local(now, typeof region.timeZone === "string" ? region.timeZone : region.timeZone(p.area ?? p.city));
  for (const s of spans(onDate(p, shift(iso, -1), region.holiday) ?? "")) if (s.to > 1440 && minutes < s.to - 1440) return { state: "open", until: s.b };
  const today = onDate(p, iso, region.holiday);
  if (today === null) return { state: "holiday" };
  for (const s of spans(today)) if (minutes >= s.from && minutes < s.to) return { state: "open", until: s.b };
  const later = spans(today).find((s) => s.from > minutes);
  if (later) return { state: "closed", at: later.a };
  for (let i = 1; i < 8; i++) {
    const d = shift(iso, i);
    const h = onDate(p, d, region.holiday);
    if (h === null) break;
    if (h) return { state: "closed", day: weekday(d), at: h.slice(0, 5) };
  }
  return { state: "closed" };
}

/** Days with the same hours put together: [[first, last, hours], …]. */
export function groupHours(hours: string[]) {
  const out: [number, number, string][] = [];
  hours.forEach((h, i) => {
    const last = out.at(-1);
    if (last && last[2] === h) last[1] = i;
    else out.push([i, i, h]);
  });
  return out;
}
