import type { Rule } from "./plan";

/** Days as "YYYY-MM-DD", counted in UTC so that no time zone moves a deadline. */
export type Day = string;
const at = (d: Day) => new Date(`${d}T00:00:00Z`);
const day = (d: Date): Day => d.toISOString().slice(0, 10);
const ymd = (y: number, m: number, d: number) => day(new Date(Date.UTC(y, m - 1, d)));

export const isDay = (v: unknown): v is Day => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(at(v).getTime()) && day(at(v)) === v;
export const addDays = (d: Day, n: number): Day => day(new Date(at(d).getTime() + n * 86400000));
/** Same day n months on; a day that month lacks becomes its last day. */
export function addMonths(d: Day, n: number): Day {
  const x = at(d);
  const y = x.getUTCFullYear(), m = x.getUTCMonth() + 1 + n;
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return ymd(y, m, Math.min(x.getUTCDate(), last));
}
/** Today by the visitor's own clock. */
export function today(): Day {
  const n = new Date();
  return ymd(n.getFullYear(), n.getMonth() + 1, n.getDate());
}

/** Dated deadlines in the first year; always at least the first one. Routine work has none. */
export function deadlines(rule: Rule, opening: Day): Day[] {
  const y = Number(opening.slice(0, 4)), m = Number(opening.slice(5, 7));
  const end = addMonths(opening, 12);
  if (rule.k === "after") return [rule.months ? addMonths(opening, rule.months) : addDays(opening, rule.days ?? 0)];
  if (rule.k === "monthly") {
    return Array.from({ length: 12 }, (_, i) => (rule.day < 0 ? ymd(y, m + rule.lag + i + 1, 0) : ymd(y, m + rule.lag + i, rule.day)));
  }
  if (rule.k === "vnRevenue") return [...(m <= 6 ? [ymd(y, 7, 31)] : []), ymd(y + 1, 1, 31)];
  if (rule.k === "dates") {
    const all: Day[] = [];
    for (let yy = rule.nextYear ? y + 1 : y; yy <= y + 2; yy++) {
      for (const [mm, dd] of rule.md) {
        const due = ymd(yy, mm, dd);
        // A return is owed only for a period the salon was open in.
        if (rule.covers ? ymd(yy, mm, 0) >= opening : due > opening) all.push(due);
      }
    }
    all.sort();
    return all.filter((d, i) => i === 0 || d <= end);
  }
  return [];
}

export interface CalendarItem { uid: string; date: Day; title: string; note: string; repeat?: { day: number; count: number } }
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
/** Lines may hold 75 bytes; longer ones go on after a line break and a space. */
function fold(line: string): string {
  const enc = new TextEncoder();
  let out = "", size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 73) {
      out += "\r\n ";
      size = 1;
    }
    out += ch;
    size += n;
  }
  return out;
}

/** An .ics file with whole-day entries and a reminder a week before. */
export function toIcs(items: CalendarItem[], stamp: Date): string {
  const now = stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VaraaAi//Opening file//EN", "CALSCALE:GREGORIAN"];
  for (const i of items) {
    lines.push(
      "BEGIN:VEVENT", `UID:${i.uid}@varaaai.com`, `DTSTAMP:${now}`,
      `DTSTART;VALUE=DATE:${i.date.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${addDays(i.date, 1).replace(/-/g, "")}`,
      ...(i.repeat ? [`RRULE:FREQ=MONTHLY;BYMONTHDAY=${i.repeat.day};COUNT=${i.repeat.count}`] : []),
      `SUMMARY:${esc(i.title)}`, `DESCRIPTION:${esc(i.note)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(i.title)}`, "TRIGGER:-P7D", "END:VALARM", "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
