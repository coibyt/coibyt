/** Weekly schedule (src/lib/week-schedule.ts): the parts the browser uses too
 * — the shape of a week, checking it, comparing two weeks and finding the
 * bookings a new week would leave without their staff member. */

/** One working stretch at one branch, in minutes since midnight. */
export interface Shift {
  businessId: string;
  open: number;
  close: number;
}
/** weekday: 0 = Sunday … 6 = Saturday, as in StaffHours. */
export interface WeekDay {
  weekday: number;
  shifts: Shift[];
}
export type Week = WeekDay[];

/** Monday first, the way salons plan a week. */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
export const MAX_SHIFTS_PER_DAY = 4;

export type WeekStatus = "ASKED" | "KEPT" | "PENDING" | "APPROVED" | "REJECTED";

export function emptyWeek(): Week {
  return WEEK_ORDER.map((weekday) => ({ weekday, shifts: [] }));
}

/** A week from untrusted input, in Monday-first order with every day present;
 * null when it doesn't hold together. `branches` = the business ids the
 * person works at. */
export function cleanWeek(raw: unknown, branches: string[]): Week | null {
  if (!Array.isArray(raw)) return null;
  const byDay = new Map<number, Shift[]>();
  for (const d of raw) {
    if (!d || typeof d !== "object") return null;
    const weekday = (d as { weekday?: unknown }).weekday;
    const shifts = (d as { shifts?: unknown }).shifts;
    if (typeof weekday !== "number" || !Number.isInteger(weekday) || weekday < 0 || weekday > 6 || byDay.has(weekday)) return null;
    if (!Array.isArray(shifts) || shifts.length > MAX_SHIFTS_PER_DAY) return null;
    const list: Shift[] = [];
    for (const s of shifts) {
      const { businessId, open, close } = (s ?? {}) as Partial<Shift>;
      if (typeof businessId !== "string" || !branches.includes(businessId)) return null;
      if (typeof open !== "number" || typeof close !== "number") return null;
      if (!Number.isInteger(open) || !Number.isInteger(close) || open < 0 || close > 1440 || open >= close) return null;
      list.push({ businessId, open, close });
    }
    list.sort((a, b) => a.open - b.open);
    // One person can't be in two places at once.
    for (let i = 1; i < list.length; i++) if (list[i].open < list[i - 1].close) return null;
    byDay.set(weekday, list);
  }
  return WEEK_ORDER.map((weekday) => ({ weekday, shifts: byDay.get(weekday) ?? [] }));
}

function dayKey(d: WeekDay | undefined) {
  return (d?.shifts ?? []).map((s) => `${s.businessId}@${s.open}-${s.close}`).join(",");
}

/** The weekdays whose shifts differ between the two weeks. */
export function changedDays(a: Week | null | undefined, b: Week | null | undefined): Set<number> {
  const out = new Set<number>();
  for (const w of WEEK_ORDER) {
    if (dayKey(a?.find((d) => d.weekday === w)) !== dayKey(b?.find((d) => d.weekday === w))) out.add(w);
  }
  return out;
}

export function sameWeek(a: Week | null | undefined, b: Week | null | undefined) {
  return changedDays(a, b).size === 0;
}

export function weekMinutes(w: Week) {
  return w.reduce((sum, d) => sum + d.shifts.reduce((s, x) => s + (x.close - x.open), 0), 0);
}

export function hhmm(min: number) {
  const m = Math.max(0, Math.min(1440, Math.round(min)));
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** A booking in the week, already in the salon's own time. */
export interface WeekBooking {
  id: string;
  businessId: string;
  weekday: number;
  /** YYYY-MM-DD, salon time. */
  date: string;
  start: number;
  end: number;
  customerName: string;
  serviceName: string;
}

/** Bookings the week would leave outside the person's hours at that branch. */
export function uncoveredBookings(week: Week, bookings: WeekBooking[]): WeekBooking[] {
  return bookings.filter((b) => {
    const day = week.find((d) => d.weekday === b.weekday);
    return !day?.shifts.some((s) => s.businessId === b.businessId && s.open <= b.start && b.end <= s.close);
  });
}

/** "15.12 – 21.12" for the week starting on the Monday given. */
export function weekLabel(weekStart: string) {
  const [y, m, d] = weekStart.split("-").map(Number);
  const start = new Date(Date.UTC(y, m - 1, d));
  const end = new Date(Date.UTC(y, m - 1, d + 6));
  const f = (x: Date) => `${x.getUTCDate()}.${x.getUTCMonth() + 1}`;
  return `${f(start)} – ${f(end)}`;
}

/** "21.12" for a YYYY-MM-DD. */
export function dayLabel(date: string) {
  return `${Number(date.slice(8, 10))}.${Number(date.slice(5, 7))}`;
}

/** The YYYY-MM-DD `n` days after `date`. */
export function addDays(date: string, n: number) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
