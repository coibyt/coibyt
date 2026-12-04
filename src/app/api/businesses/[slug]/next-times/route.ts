import { NextResponse } from "next/server";
import { addDays } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { prisma } from "@/lib/prisma";
import { getAvailableSlots } from "@/lib/availability";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const DAYS = 7;
const MAX_TIMES = 5;

/** The first day (today up to a week ahead) with free times for one service,
 * and a few of its times, for the directory pages. Date and times are in the
 * salon's own timezone, as the booking page's ?date=&time= expects. */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const serviceId = new URL(req.url).searchParams.get("serviceId");
  if (!serviceId) return NextResponse.json({ error: "serviceId is required" }, { status: 400 });
  if (!rateLimit(`next-times:${await clientIp()}`, 60, 60_000)) return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });

  const service = await prisma.service.findFirst({
    where: { id: serviceId, active: true, business: { slug, status: "APPROVED" } },
    select: { businessId: true, business: { select: { timezone: true } } },
  });
  if (!service) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const tz = service.business.timezone;
  const today = formatInTimeZone(new Date(), tz, "yyyy-MM-dd");
  for (let i = 0; i < DAYS; i++) {
    // Counted on the calendar date itself, so a clock change can't skip a day.
    const date = addDays(new Date(`${today}T12:00:00Z`), i).toISOString().slice(0, 10);
    const slots = await getAvailableSlots({ businessId: service.businessId, serviceId, dateStr: date });
    if (slots.length === 0) continue;
    const all = slots.map((s) => formatInTimeZone(s.startsAt, tz, "HH:mm"));
    // One time per hour, spread from the first to the last of the day.
    const hourly = all.filter((t, k) => k === 0 || t.slice(0, 2) !== all[k - 1].slice(0, 2));
    const times = hourly.length <= MAX_TIMES ? hourly : Array.from({ length: MAX_TIMES }, (_, k) => hourly[Math.round((k * (hourly.length - 1)) / (MAX_TIMES - 1))]);
    return NextResponse.json({ date, dayOffset: i, times }, { headers: { "Cache-Control": "private, max-age=60" } });
  }
  return NextResponse.json({ date: null, dayOffset: null, times: [] });
}
