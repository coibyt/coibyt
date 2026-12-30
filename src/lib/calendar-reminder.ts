// An all-day reminder for the visitor's own calendar, made in the browser: nothing is sent to VaraaAi.
export interface Reminder {
  title: string;
  /** "2027-01-20" */
  date: string;
  location: string;
  url: string;
}
const compact = (d: string) => d.replace(/-/g, "");
const nextDay = (d: string) => new Date(Date.parse(`${d}T12:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
const text = (s: string) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, (c) => `\\${c}`);

/** RFC 5545: at most 75 octets a line. */
function fold(line: string) {
  const size = (s: string) => new TextEncoder().encode(s).length;
  const out: string[] = [];
  let cur = "";
  for (const ch of line) {
    if (size(cur + ch) > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = ch;
    } else cur += ch;
  }
  return [...out, cur].join("\r\n ");
}

export function reminderIcs(r: Reminder, now = new Date()) {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VaraaAi.Com//Reminder//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:remind-${now.getTime()}@varaaai.com`,
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART;VALUE=DATE:${compact(r.date)}`,
    `DTEND;VALUE=DATE:${compact(nextDay(r.date))}`,
    `SUMMARY:${text(r.title)}`,
    `LOCATION:${text(r.location)}`,
    `DESCRIPTION:${text(r.url)}`,
    `URL:${r.url}`,
    "TRANSP:TRANSPARENT",
    // 9 in the morning of that day
    "BEGIN:VALARM", "TRIGGER:PT9H", "ACTION:DISPLAY", `DESCRIPTION:${text(r.title)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function reminderGoogleUrl(r: Reminder) {
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: r.title, dates: `${compact(r.date)}/${compact(nextDay(r.date))}`, location: r.location, details: r.url })}`;
}
