/** Monday first: "09:00-18:00", "x" = closed, null = the website doesn't say. */
export type Hours = (string | null)[];

export const TIME_ZONE = { FI: "Europe/Helsinki", VN: "Asia/Ho_Chi_Minh", DE: "Europe/Berlin", PL: "Europe/Warsaw", CZ: "Europe/Prague", GB: "Europe/London", AU: "Australia/Sydney", TH: "Asia/Bangkok", JP: "Asia/Tokyo" } as const;

/** Weekday (0 = Monday) and "HH:MM" at the salon. */
export function salonNow(timeZone: string, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((x) => [x.type, x.value]));
  return { day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday), time: `${p.hour}:${p.minute}` };
}

/** true / false, or null when the website doesn't give today's hours. */
export function isOpen(hours: Hours, timeZone: string, now = new Date()): boolean | null {
  const { day, time } = salonNow(timeZone, now);
  const h = hours[day];
  if (!h) return null;
  if (h === "x") return false;
  const [a, b] = h.split("-");
  return time >= a && time < b;
}
