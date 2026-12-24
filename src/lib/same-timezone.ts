// Comparing time zones by name is wrong: one zone can have two names. Chrome
// reports Vietnam as "Asia/Saigon" and India as "Asia/Calcutta", while salons
// store "Asia/Ho_Chi_Minh" and "Asia/Kolkata".

/** Old names browsers still report → the names used in src/lib/countries.ts. */
const RENAMED: Record<string, string> = {
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Katmandu": "Asia/Kathmandu",
  "Asia/Rangoon": "Asia/Yangon",
  "Europe/Kiev": "Europe/Kyiv",
  "America/Buenos_Aires": "America/Argentina/Buenos_Aires",
};

/** The current name of a zone, for looking it up in a list of zones. */
export function currentZoneName(timezone: string): string {
  return RENAMED[timezone] ?? timezone;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

/** The date and time a clock in this zone shows at that moment. */
function wallClock(at: Date, timezone: string): string {
  let f = formatters.get(timezone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
    formatters.set(timezone, f);
  }
  return f.format(at);
}

/** Whether clocks in both zones show the same time at every given moment.
 * Used to decide if "your local time" is worth showing next to salon time;
 * pass the moments on screen, since summer time can change the answer. */
export function sameClock(a: string, b: string, moments: (Date | string)[]): boolean {
  if (currentZoneName(a) === currentZoneName(b)) return true;
  try {
    return moments.every((m) => {
      const at = new Date(m);
      return wallClock(at, a) === wallClock(at, b);
    });
  } catch {
    // A zone name this browser does not know.
    return false;
  }
}
