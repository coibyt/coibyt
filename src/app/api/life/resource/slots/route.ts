import { NextResponse } from "next/server";
import { getResourceSlots } from "@/lib/life/resources";

// Start times of a court/room service on one day, with the free courts/rooms.
// GET ?serviceId=…&date=YYYY-MM-DD&units=1
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const serviceId = searchParams.get("serviceId");
  const date = searchParams.get("date");
  const units = Number(searchParams.get("units") ?? 1) || 1;
  if (!serviceId || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
  const slots = await getResourceSlots(serviceId, date, units);
  return NextResponse.json({ slots: slots.map((s) => ({ startsAt: s.startsAt.toISOString(), endsAt: s.endsAt.toISOString(), free: s.free })) });
}
