import { NextResponse } from "next/server";
import { z } from "zod";
import { sendBookingConfirmationEmail } from "@/lib/booking-service";
import { pushApprovalRequest, sendPendingApprovalEmail } from "@/lib/booking-protect";
import { bookParty, MAX_PARTY_REQUEST, PartyFullError } from "@/lib/life/party";
import { lifeCustomer } from "@/lib/life/customer";

const schema = z.object({
  serviceId: z.string().cuid(),
  startsAt: z.string().datetime(),
  partySize: z.number().int().min(1).max(MAX_PARTY_REQUEST),
  customerNote: z.string().max(1000).optional(),
  guestName: z.string().min(2).max(100).optional(),
  guestEmail: z.string().email().optional(),
  guestPhone: z.string().min(6).max(30).optional(),
  guestPassword: z.string().min(8).max(72).optional(),
});

// Books a restaurant table (VaraaAi Life). Its own path, apart from /api/bookings.
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const d = parsed.data;
  const customer = await lifeCustomer(d);
  if ("error" in customer) return NextResponse.json({ error: customer.error }, { status: customer.status });

  try {
    const booking = await bookParty({
      serviceId: d.serviceId,
      startsAt: new Date(d.startsAt),
      partySize: d.partySize,
      customerId: customer.id,
      customerNote: d.customerNote,
    });
    try {
      // A big party is a request: "the restaurant will confirm" to the guest
      // and a push to the owner, as for beauty bookings that need approval.
      if (booking.status === "PENDING_APPROVAL") {
        await sendPendingApprovalEmail(booking.id);
        await pushApprovalRequest(booking.id).catch(() => {});
      } else {
        await sendBookingConfirmationEmail(booking.id);
      }
    } catch (err) {
      console.error("[life party booking email]", err);
    }
    return NextResponse.json({ bookingId: booking.id, request: booking.status === "PENDING_APPROVAL" });
  } catch (err) {
    if (err instanceof PartyFullError) return NextResponse.json({ error: "NO_ROOM" }, { status: 409 });
    const code = err instanceof Error ? err.message : "";
    if (["SERVICE_NOT_FOUND", "SLOT_NOT_FOUND"].includes(code)) return NextResponse.json({ error: code }, { status: 404 });
    if (["DEMO_SALON", "BUSINESS_SUSPENDED"].includes(code)) return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/party/book]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
