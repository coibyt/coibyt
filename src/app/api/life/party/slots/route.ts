import { NextResponse } from "next/server";
import { getPartySlots } from "@/lib/life/party";

// Seating times of a restaurant table service on one day, with seats left.
// GET ?serviceId=…&date=YYYY-MM-DD
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const serviceId = searchParams.get("serviceId");
  const date = searchParams.get("date");
  if (!serviceId || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
  const slots = await getPartySlots(serviceId, date);
  return NextResponse.json({ slots: slots.map((s) => ({ startsAt: s.startsAt.toISOString(), left: s.left })) });
}
