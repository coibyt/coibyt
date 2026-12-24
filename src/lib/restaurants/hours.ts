// "Open now" in Finnish time. On public holidays without dated hours from the restaurant the
// answer is "check first", never "open".
import type { Place } from "./types";

type HoursOf = Pick<Place, "hours" | "special">;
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

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Finnish public holidays, with Christmas Eve and Midsummer Eve. */
export function isHoliday(iso: string) {
  const md = iso.slice(5);
  if (["01-01", "01-06", "05-01", "12-06", "12-24", "12-25", "12-26"].includes(md)) return true;
  const day = new Date(`${iso}T00:00:00Z`);
  const wd = day.getUTCDay();
  if ((wd === 5 && md >= "06-19" && md <= "06-25") || (wd === 6 && md >= "06-20" && md <= "06-26")) return true;
  return [-2, 0, 1, 39].includes(Math.round((day.getTime() - easter(day.getUTCFullYear())) / 864e5));
}

/** Helsinki date, weekday (0 = Monday) and minutes since midnight. */
export function helsinki(now: Date) {
  const f = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Helsinki", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((p) => [p.type, p.value]),
  );
  const iso = `${f.year}-${f.month}-${f.day}`;
  return { iso, minutes: Number(f.hour) * 60 + Number(f.minute) };
}
const shift = (iso: string, days: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + days * 864e5).toISOString().slice(0, 10);
export const weekday = (iso: string) => (new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7;

/** The hours of one date; null when they can't be known (a holiday). */
function onDate(p: HoursOf, iso: string): string | null {
  const s = p.special?.find((x) => x[0] === iso);
  if (s) return s[1];
  return isHoliday(iso) ? null : (p.hours?.[weekday(iso)] ?? null);
}

export function openState(p: HoursOf, now: Date): OpenState {
  if (!p.hours) return { state: "unknown" };
  const { iso, minutes } = helsinki(now);
  for (const s of spans(onDate(p, shift(iso, -1)) ?? "")) if (s.to > 1440 && minutes < s.to - 1440) return { state: "open", until: s.b };
  const today = onDate(p, iso);
  if (today === null) return { state: "holiday" };
  for (const s of spans(today)) if (minutes >= s.from && minutes < s.to) return { state: "open", until: s.b };
  const later = spans(today).find((s) => s.from > minutes);
  if (later) return { state: "closed", at: later.a };
  for (let i = 1; i < 8; i++) {
    const d = shift(iso, i);
    const h = onDate(p, d);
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
