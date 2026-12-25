/** Dates on the admin pages, in the owner's own time zone. */
const day = new Intl.DateTimeFormat("vi-VN", { timeZone: "Europe/Helsinki", day: "2-digit", month: "2-digit", year: "numeric" });
const time = new Intl.DateTimeFormat("vi-VN", { timeZone: "Europe/Helsinki", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
export const adminDay = (d: Date | null | undefined) => (d ? day.format(d) : "—");
export const adminDateTime = (d: Date | null | undefined) => (d ? `${day.format(d)} ${time.format(d)}` : "—");
export function daysAgo(d: Date, now = new Date()) {
  const n = Math.floor((+now - +d) / 86_400_000);
  return n <= 0 ? "hôm nay" : n === 1 ? "hôm qua" : `${n} ngày trước`;
}
