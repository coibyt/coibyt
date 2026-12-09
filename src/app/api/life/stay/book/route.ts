import { NextResponse } from "next/server";
import { z } from "zod";
import { sendBookingConfirmationEmail } from "@/lib/booking-service";
import { bookStay, MAX_PETS, StayFullError } from "@/lib/life/stays";
import { lifeCustomer } from "@/lib/life/customer";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const schema = z.object({
  serviceId: z.string().cuid(),
  checkIn: date,
  checkOut: date,
  pets: z.number().int().min(1).max(MAX_PETS),
  customerNote: z.string().max(1500).optional(),
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
});

// Books a pet hotel stay (VaraaAi Life). Its own path, apart from /api/bookings.
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const d = parsed.data;
  const customer = await lifeCustomer(d);
  if ("error" in customer) return NextResponse.json({ error: customer.error }, { status: customer.status });
  try {
    const booking = await bookStay({ serviceId: d.serviceId, checkIn: d.checkIn, checkOut: d.checkOut, pets: d.pets, customerId: customer.id, customerNote: d.customerNote });
    try {
      await sendBookingConfirmationEmail(booking.id);
    } catch (err) {
      console.error("[life stay email]", err);
    }
    return NextResponse.json({ bookingId: booking.id });
  } catch (err) {
    if (err instanceof StayFullError) return NextResponse.json({ error: "NO_ROOM" }, { status: 409 });
    const code = err instanceof Error ? err.message : "";
    if (["INVALID_DATES", "INVALID_PETS"].includes(code)) return NextResponse.json({ error: code }, { status: 400 });
    if (code === "SERVICE_NOT_FOUND") return NextResponse.json({ error: code }, { status: 404 });
    if (["DEMO_SALON", "BUSINESS_SUSPENDED"].includes(code)) return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/stay/book]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
