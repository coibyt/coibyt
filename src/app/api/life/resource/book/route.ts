import { NextResponse } from "next/server";
import { z } from "zod";
import { sendBookingConfirmationEmail } from "@/lib/booking-service";
import { bookResource, MAX_UNITS, ResourceTakenError } from "@/lib/life/resources";
import { lifeCustomer } from "@/lib/life/customer";

const schema = z.object({
  serviceId: z.string().cuid(),
  startsAt: z.string().datetime(),
  units: z.number().int().min(1).max(MAX_UNITS),
  resourceId: z.string().cuid().nullable(),
  customerNote: z.string().max(1000).optional(),
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
});

// Books a court or room (VaraaAi Life). Its own path, apart from /api/bookings.
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const d = parsed.data;
  const customer = await lifeCustomer(d);
  if ("error" in customer) return NextResponse.json({ error: customer.error }, { status: customer.status });
  try {
    const booking = await bookResource({
      serviceId: d.serviceId,
      startsAt: new Date(d.startsAt),
      units: d.units,
      resourceId: d.resourceId,
      customerId: customer.id,
      customerNote: d.customerNote,
    });
    try {
      await sendBookingConfirmationEmail(booking.id);
    } catch (err) {
      console.error("[life resource booking email]", err);
    }
    return NextResponse.json({ bookingId: booking.id });
  } catch (err) {
    if (err instanceof ResourceTakenError) return NextResponse.json({ error: "TAKEN" }, { status: 409 });
    const code = err instanceof Error ? err.message : "";
    if (["SERVICE_NOT_FOUND", "SLOT_NOT_FOUND"].includes(code)) return NextResponse.json({ error: code }, { status: 404 });
    if (["DEMO_SALON", "BUSINESS_SUSPENDED"].includes(code)) return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/resource/book]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
