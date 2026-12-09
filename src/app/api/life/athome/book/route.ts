import { NextResponse } from "next/server";
import { z } from "zod";
import { formatInTimeZone } from "date-fns-tz";
import { prisma } from "@/lib/prisma";
import { getAvailableSlots } from "@/lib/availability";
import { createBookingAndPayment, SlotUnavailableError } from "@/lib/booking-service";
import { lifeCustomer } from "@/lib/life/customer";

const schema = z.object({
  serviceId: z.string().cuid(),
  startsAt: z.string().datetime(),
  address: z.string().trim().min(5).max(300),
  customerNote: z.string().max(1000).optional(),
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
});

/**
 * Books an at-home service (VaraaAi Life, Service.atCustomerAddress): the
 * usual staff availability and booking engine, read and called as they are,
 * plus the customer's address (Booking.customerAddress, and at the top of
 * the note so every existing booking view shows it).
 */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const d = parsed.data;
  const service = await prisma.service.findUnique({
    where: { id: d.serviceId },
    select: { businessId: true, active: true, atCustomerAddress: true, business: { select: { timezone: true } } },
  });
  if (!service?.active || !service.atCustomerAddress) return NextResponse.json({ error: "SERVICE_NOT_FOUND" }, { status: 404 });
  const customer = await lifeCustomer(d);
  if ("error" in customer) return NextResponse.json({ error: customer.error }, { status: customer.status });
  const user = await prisma.user.findUnique({ where: { id: customer.id }, select: { name: true, email: true } });

  const startsAt = new Date(d.startsAt);
  const slots = await getAvailableSlots({
    businessId: service.businessId,
    serviceId: d.serviceId,
    dateStr: formatInTimeZone(startsAt, service.business.timezone, "yyyy-MM-dd"),
    addOnDurationMin: 0,
  });
  const match = slots.find((s) => s.startsAt.getTime() === startsAt.getTime());
  if (!match) return NextResponse.json({ error: "SLOT_UNAVAILABLE" }, { status: 409 });

  const note = `📍 ${d.address}${d.customerNote?.trim() ? `\n${d.customerNote.trim()}` : ""}`.slice(0, 1000);
  try {
    const { booking } = await createBookingAndPayment({
      customerId: customer.id,
      customerEmail: user?.email ?? customer.email,
      customerName: user?.name ?? "",
      businessId: service.businessId,
      serviceId: d.serviceId,
      staffId: match.staffId,
      startsAt,
      customerNote: note,
      provider: "CASH",
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin,
      assignments: match.assignments,
    });
    await prisma.booking.update({ where: { id: booking.id }, data: { customerAddress: d.address } });
    return NextResponse.json({ bookingId: booking.id });
  } catch (err) {
    if (err instanceof SlotUnavailableError) return NextResponse.json({ error: "SLOT_UNAVAILABLE" }, { status: 409 });
    const code = err instanceof Error ? err.message : "";
    if (["DEMO_SALON", "BUSINESS_SUSPENDED"].includes(code)) return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/athome/book]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
