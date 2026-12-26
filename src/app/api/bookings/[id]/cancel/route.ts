import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { visitEndsAt } from "@/lib/visit-end";
import { sendMail, ownerBookingCancelledEmail, bookingCancelledEmail } from "@/lib/mailer";
import { localeForCountry } from "@/lib/countries";
import { emailStaffAboutBooking } from "@/lib/staff-booking-email";
import { notifyWaitlistForBooking } from "@/lib/waitlist";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  }

  const booking = await prisma.booking.findFirst({
    where: { id, customerId: session.user.id },
    include: {
      business: {
        include: { owner: { select: { name: true, email: true } } },
      },
      service: { select: { name: true } },
      staff: { select: { name: true } },
      customer: { select: { name: true, email: true, phone: true } },
    },
  });
  if (!booking) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (!["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"].includes(booking.status)) {
    return NextResponse.json({ error: "CANNOT_CANCEL" }, { status: 409 });
  }

  const hoursUntilStart = (booking.startsAt.getTime() - Date.now()) / 3_600_000;
  if (hoursUntilStart < booking.business.cancellationWindowHours) {
    return NextResponse.json({ error: "CANCELLATION_WINDOW_PASSED" }, { status: 409 });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: { status: "CANCELLED", cancelReason: "CANCELLED_BY_CUSTOMER", cancelledAt: new Date() },
  });

  if (booking.notificationEmailsEnabled) {
    try {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";
      const locale = localeForCountry(booking.business.country);
      await sendMail({
        to: booking.business.owner.email,
        ...ownerBookingCancelledEmail({
          ownerName: booking.business.owner.name,
          customerName: booking.customer.name,
          customerEmail: booking.customer.email,
          customerPhone: booking.customer.phone,
          serviceName: booking.service.name,
          staffName: booking.staff?.name,
          priceCents: booking.priceCents,
          currency: booking.currency,
          bookingId: booking.id,
          startsAt: booking.startsAt,
          endsAt: await visitEndsAt(booking),
          locale,
          businessTimezone: booking.business.timezone,
          businessName: booking.business.name,
          bookingsUrl: `${siteUrl}/${locale}/business/dashboard/bookings`,
        }),
      });
    } catch (err) {
      console.error("[customer cancel: owner notification]", err);
    }
    try {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";
      await sendMail({
        to: booking.customer.email,
        ...bookingCancelledEmail({
          customerName: booking.customer.name,
          businessName: booking.business.name,
          serviceName: booking.service.name,
          startsAt: booking.startsAt,
          endsAt: await visitEndsAt(booking),
          bookingId: booking.id,
          locale: localeForCountry(booking.business.country),
          businessTimezone: booking.business.timezone,
          staffName: booking.staff?.name,
          businessAddress: booking.business.addressLine,
          businessCity: booking.business.city,
          googleMapsUrl: booking.business.googleMapsUrl,
          businessPhone: booking.business.phone,
          businessLogoUrl: booking.business.logoUrl,
          salonUrl: `${siteUrl}/b/${booking.business.slug}`,
        }),
      });
    } catch (err) {
      console.error("[customer cancel: customer confirmation]", err);
    }
  }

  await emailStaffAboutBooking(id, "cancelled");
  // The freed slot goes to whoever is waiting for it (src/lib/waitlist.ts).
  await notifyWaitlistForBooking(id).catch((err) => console.error("[customer cancel: waitlist]", err));

  return NextResponse.json({ booking: updated });
}
