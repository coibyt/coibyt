import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendBookingConfirmationEmail } from "@/lib/booking-service";
import { bookClassPlaces, ClassFullError, MAX_PLACES_PER_BOOKING } from "@/lib/life/classes";
import { markClassWaitlistBooked } from "@/lib/life/class-waitlist";

const schema = z.object({
  serviceId: z.string().cuid(),
  startsAt: z.string().datetime(),
  places: z.number().int().min(1).max(MAX_PLACES_PER_BOOKING),
  customerNote: z.string().max(1000).optional(),
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
});

// Books places in a group class (VaraaAi Life). Its own path: the beauty
// booking route (/api/bookings) is not involved. Guests get an account the
// same way as there: an email with a password must match it.
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const data = parsed.data;

  const session = await auth();
  let customerId: string;
  let customerEmail: string;
  if (session?.user) {
    customerId = session.user.id;
    customerEmail = session.user.email ?? "";
  } else {
    if (!data.guestName || !data.guestEmail || !data.guestPhone || !data.guestPassword) {
      return NextResponse.json({ error: "GUEST_INFO_REQUIRED" }, { status: 400 });
    }
    const existing = await prisma.user.findUnique({ where: { email: data.guestEmail } });
    if (existing) {
      const ok = existing.password && (await bcrypt.compare(data.guestPassword, existing.password));
      if (!ok) return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 });
      customerId = existing.id;
      customerEmail = existing.email;
    } else {
      const created = await prisma.user.create({
        data: {
          name: data.guestName,
          email: data.guestEmail,
          phone: data.guestPhone,
          password: await bcrypt.hash(data.guestPassword, 12),
        },
      });
      customerId = created.id;
      customerEmail = created.email;
    }
  }

  try {
    const booking = await bookClassPlaces({
      serviceId: data.serviceId,
      startsAt: new Date(data.startsAt),
      places: data.places,
      customerId,
      customerNote: data.customerNote,
    });
    await markClassWaitlistBooked(data.serviceId, booking.startsAt, customerId, customerEmail).catch((err) =>
      console.error("[life class waitlist booked]", err),
    );
    try {
      await sendBookingConfirmationEmail(booking.id);
    } catch (err) {
      console.error("[life class booking email]", err);
    }
    return NextResponse.json({ bookingId: booking.id });
  } catch (err) {
    if (err instanceof ClassFullError) return NextResponse.json({ error: "CLASS_FULL", left: err.left }, { status: 409 });
    const code = err instanceof Error ? err.message : "";
    if (["SERVICE_NOT_FOUND", "SESSION_NOT_FOUND"].includes(code)) return NextResponse.json({ error: code }, { status: 404 });
    if (["DEMO_SALON", "BUSINESS_SUSPENDED"].includes(code)) return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/classes/book]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
