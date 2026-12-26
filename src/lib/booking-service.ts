import { claimShare, pointsPurse, resolveShareDiscount, shareBalance } from "@/lib/share/server";
import { getRingtoneSetting } from "@/lib/ringtone-settings";
import { busyAtOtherBranch, staffLoginUserId } from "@/lib/staff-branches";
import { ringtoneById } from "@/lib/ringtones";
import { rememberBookingCreator } from "@/lib/booking-creators";
import { findCampaignOffer, salonDay } from "@/lib/campaign-offer";
import { findUsableVoucher, notifyVoucherUsed, takeVoucher } from "@/lib/loyalty-voucher";
import { prisma } from "@/lib/prisma";
import { visitEndsAt } from "@/lib/visit-end";
import { inviteForMail } from "@/lib/share/invite-mail";
import { addMinutes, format } from "date-fns";
import { createStripeCheckoutSession } from "@/lib/payments/stripe";
import {
  sendMail,
  bookingConfirmationEmail,
  bookingRescheduledEmail,
  ownerNewBookingEmail,
} from "@/lib/mailer";
import { localeForCountry } from "@/lib/countries";
import { sendPushToUser } from "@/lib/push";
import { emailStaffAboutBooking } from "@/lib/staff-booking-email";
import { toZonedTime } from "date-fns-tz";
import type { ComboAssignment } from "@/lib/availability";
import type { PaymentProvider } from "@prisma/client";
import { bookingNeedsApproval, pushApprovalRequest, sendPendingApprovalEmail } from "@/lib/booking-protect";

export class SlotUnavailableError extends Error {
  constructor() {
    super("SLOT_UNAVAILABLE");
  }
}

/** Online gateways (Stripe) create a Payment row and require a
 * redirect+callback. "CASH" and "BANK_TRANSFER" need neither — like cash,
 * a bank transfer has no automatic reconciliation, so the booking is
 * confirmed immediately and the salon checks their account manually. */
export type BookingPaymentChoice = PaymentProvider | "CASH";

/**
 * Creates the Booking (+ Payment row for online gateways) and kicks off the
 * chosen payment provider's checkout, returning the URL the browser should
 * redirect to. The overlap check is repeated inside the transaction (not
 * just trusted from the availability endpoint the client called earlier) to
 * close the race window between "browse slots" and "confirm booking".
 */
export async function createBookingAndPayment(params: {
  customerId: string;
  customerEmail: string;
  customerName: string;
  businessId: string;
  serviceId: string;
  staffId: string; // resolved concrete staff, even for "any staff" bookings
  startsAt: Date;
  /** Lets the salon's own dashboard shorten/extend one specific booking
   * instead of always using the service's (+ add-ons'/extra services') fixed
   * duration — never accepted from the public customer-facing booking flow. */
  endsAtOverride?: Date;
  /** The owner's own price for this one booking's main service (dashboard
   * only) — in place of the staff member's / service's price. */
  servicePriceOverrideCents?: number;
  customerNote?: string;
  provider: BookingPaymentChoice;
  siteUrl: string;
  /** Add-on catalog item ids the customer selected — prices/durations are
   * always re-read from the DB here, never trusted from the request. */
  addOnIds?: string[];
  /** Other full services booked in the same visit (e.g. manicure + pedicure)
   * — same "never trust the client" treatment as addOnIds. */
  extraServiceIds?: string[];
  /** When the chosen slot splits services across different staff members
   * (see getAvailableSlots' combo computation) — always re-derived
   * server-side from that same availability engine right before this call,
   * never trusted as raw client input. Absent for an ordinary single-staff
   * booking. */
  assignments?: ComboAssignment[];
  /** The affiliate code from the customer's `varaaai_aff_<businessId>` cookie
   * (see AffiliateCookieSetter), if any — re-validated against this
   * business's own active affiliates here, never trusted as-is. */
  affiliateCode?: string;
  /** A GiftCardPurchase.code entered at checkout — re-validated here (not
   * trusted from the client), applied as a % discount on the base service
   * price, and redeemed (GiftCardRedemption + usesLeft decrement) alongside
   * the booking itself. Only valid for the exact service the gift card was
   * sold for. */
  discountCode?: string;
  /** The offer page (OfferPage) the customer booked on — re-validated here:
   * while that offer runs for this service, its discountPercent comes off the
   * base service price (instead of a gift card), and the booking keeps the id
   * so the salon sees how many bookings the page brought. */
  offerPageId?: string;
  /** The campaign email the customer came from (its cookie) — looked up again
   * here. Its % comes off every service and add-on when the appointment is
   * within the offer's dates; never on top of another discount. */
  emailCampaignId?: string;
  /** Set when this checkout's guest form also created the customer's
   * account — passed through to the confirmation email so it can mention
   * the new account (never the password itself). */
  newAccountEmail?: string;
  /** Whether this booking gets any automated email at all (confirmation,
   * reschedule, cancellation, reminders) — always true for a customer's own
   * booking; only the salon's manual-add-booking form ever passes false. */
  sendNotificationEmails?: boolean;
  source?: "WEBSITE" | "MANUAL";
  /** The page language the customer booked in (care emails, src/lib/care). */
  locale?: string;
  /** The salon adding a booking itself may double-book a staff member. */
  allowOverlap?: boolean;
  /** Pay with the customer's share-with-friends points at this salon (as much as covers the price). */
  usePoints?: boolean;
}) {
  const service = await prisma.service.findUniqueOrThrow({
    where: { id: params.serviceId },
    include: { business: { include: { owner: { select: { id: true, name: true, email: true } } } } },
  });
  if (service.business.status === "SUSPENDED") throw new Error("BUSINESS_SUSPENDED");
  // A demo salon (website template) shows the booking flow but takes none.
  if (service.business.isDemo && params.source !== "MANUAL") throw new Error("DEMO_SALON");
  const staff = await prisma.staff.findUnique({ where: { id: params.staffId } });
  const staffOverride = await prisma.staffService.findUnique({
    where: { staffId_serviceId: { staffId: params.staffId, serviceId: params.serviceId } },
  });
  // A staff member can charge, or take, a different amount than the
  // service's own base price/duration — see StaffService.*Override.
  const effectiveServicePriceCents = params.servicePriceOverrideCents ?? staffOverride?.priceCentsOverride ?? service.priceCents;
  const effectiveServiceDurationMin = staffOverride?.durationMinOverride ?? service.durationMin;

  const addOns = params.addOnIds?.length
    ? await prisma.serviceAddOn.findMany({
        where: { id: { in: params.addOnIds }, businessId: params.businessId, active: true },
      })
    : [];
  const addOnDurationSum = addOns.reduce((sum, a) => sum + a.durationMin, 0);

  const extraServices = params.extraServiceIds?.length
    ? await prisma.service.findMany({
        where: { id: { in: params.extraServiceIds }, businessId: params.businessId, active: true },
      })
    : [];
  const extraServiceDurationSum = extraServices.reduce((sum, s) => sum + s.durationMin, 0);

  const assignmentByServiceId = new Map((params.assignments ?? []).map((a) => [a.serviceId, a]));
  const primaryAssignment = params.assignments?.find((a) => a.key === "primary");

  const endsAt =
    params.endsAtOverride ??
    primaryAssignment?.endsAt ??
    addMinutes(
      params.startsAt,
      effectiveServiceDurationMin + addOnDurationSum + extraServiceDurationSum + service.bufferMin
    );

  // Same "read outside the transaction, trust it inside" treatment as the
  // affiliate lookup below — a gift-card code being redeemed twice in the
  // same instant by the same customer isn't a realistic race to guard against.
  const giftCardPurchase = params.discountCode
    ? await prisma.giftCardPurchase.findUnique({
        where: { code: params.discountCode.trim() },
        include: { giftCard: true },
      })
    : null;
  const discountValid =
    !!giftCardPurchase &&
    giftCardPurchase.status === "ACTIVE" &&
    giftCardPurchase.usesLeft > 0 &&
    (!giftCardPurchase.expiresAt || giftCardPurchase.expiresAt > new Date()) &&
    giftCardPurchase.businessId === params.businessId &&
    giftCardPurchase.giftCard.serviceId === params.serviceId;
  const offer = params.offerPageId
    ? await prisma.offerPage.findFirst({
        where: { id: params.offerPageId, businessId: params.businessId },
        select: { id: true, published: true, endsAt: true, serviceId: true, discountPercent: true },
      })
    : null;
  const offerApplies =
    !!offer && offer.published && (!offer.endsAt || offer.endsAt > new Date()) && offer.serviceId === params.serviceId && offer.discountPercent > 0;
  const giftCardApplies = discountValid && !offerApplies;
  const discountCents = offerApplies
    ? Math.round((effectiveServicePriceCents * offer!.discountPercent) / 100)
    : giftCardApplies
      ? Math.round((effectiveServicePriceCents * giftCardPurchase!.giftCard.discountPercent) / 100)
      : 0;

  // A loyalty card's reward code (src/lib/loyalty-voucher.ts): its % off
  // every line like the email offer, for an appointment up to its last day.
  const voucher =
    params.discountCode && !offerApplies && !giftCardApplies ? await findUsableVoucher(params.businessId, params.discountCode) : null;
  const voucherApplies = !!voucher && salonDay(params.startsAt, service.business.timezone) <= voucher.until;

  // The email offer: only when nothing else is taken off. Taken off line by
  // line, so the saved services and add-ons still add up to the total (the
  // calendar and staff income split the visit by those prices).
  let campaignOffer =
    offerApplies || giftCardApplies || voucherApplies
      ? null
      : (params.discountCode ? await findCampaignOffer(params.businessId, { code: params.discountCode }) : null) ??
        (params.emailCampaignId ? await findCampaignOffer(params.businessId, { campaignId: params.emailCampaignId }) : null);
  if (campaignOffer && (campaignOffer.expired || salonDay(params.startsAt, service.business.timezone) > campaignOffer.until)) campaignOffer = null;
  const cutPercent = campaignOffer?.percent ?? (voucherApplies ? voucher!.percent : 0);
  const cut = (cents: number) => (cutPercent ? Math.round((cents * cutPercent) / 100) : 0);
  const campaignDiscountCents =
    cut(effectiveServicePriceCents) + [...addOns, ...extraServices].reduce((sum, x) => sum + cut(x.priceCents), 0);
  for (const x of [...addOns, ...extraServices]) x.priceCents -= cut(x.priceCents);
  const addOnPriceSum = addOns.reduce((sum, a) => sum + a.priceCents, 0);
  const extraServicePriceSum = extraServices.reduce((sum, s) => sum + s.priceCents, 0);

  let totalPriceCents =
    effectiveServicePriceCents - cut(effectiveServicePriceCents) + addOnPriceSum + extraServicePriceSum - discountCents;

  // Share with friends (src/lib/share): a friend's code (percent off a first visit) or a gift of
  // points, only when nothing else is taken off; then the customer's own points, if they chose to.
  const website = (params.source ?? "WEBSITE") === "WEBSITE";
  const share =
    website && params.discountCode && !offerApplies && !giftCardApplies && !campaignOffer && !voucherApplies
      ? await resolveShareDiscount({ businessId: params.businessId, code: params.discountCode, userId: params.customerId, email: params.customerEmail })
      : null;
  if (share && "error" in share && share.error !== "OFF") throw new Error(`SHARE_${share.error}`);
  const shareFriend = share && "kind" in share && share.kind === "friend" ? share : null;
  const shareGift = share && "kind" in share && share.kind === "gift" ? share : null;
  const shareDiscountCents = shareFriend ? Math.round((totalPriceCents * shareFriend.percent) / 100) : shareGift ? Math.min(shareGift.amountCents, totalPriceCents) : 0;
  totalPriceCents -= shareDiscountCents;
  const trialPurse = website && !!params.usePoints && (await pointsPurse(params.businessId, params.customerId)) === "TRIAL";
  const sharePointsCents = website && params.usePoints && totalPriceCents > 0 ? Math.min(totalPriceCents, Math.max(0, await shareBalance(params.businessId, params.customerId, trialPurse))) : 0;
  totalPriceCents -= sharePointsCents;
  // Booked with something from the salon's trial: marked, and never counted as a real friend's visit.
  const shareTrial = !!shareFriend?.trial || !!shareGift?.gift.trial || (sharePointsCents > 0 && trialPurse);

  const affiliate = params.affiliateCode
    ? await prisma.affiliate.findFirst({
        // Codes are stored upper-case; a link typed by hand may not be.
        where: { code: params.affiliateCode.trim().toUpperCase(), businessId: params.businessId, active: true },
      })
    : null;
  const affiliateCommissionCents = affiliate
    ? Math.round((totalPriceCents * affiliate.commissionPercent) / 100)
    : null;

  // A salon only starts earning its referring platform affiliate a cut once
  // its profile clears a minimum bar (an address, opening hours, and at
  // least one active service) — not the instant it's approved, since a
  // brand-new application usually has none of that yet. Checked on every
  // booking rather than once at signup, since the owner can take a while to
  // finish setting up after being approved.
  let platformAffiliate = null;
  if (service.business.referredByAffiliateId) {
    const [hoursCount, activeServiceCount] = await Promise.all([
      prisma.businessHours.count({ where: { businessId: params.businessId } }),
      prisma.service.count({ where: { businessId: params.businessId, active: true } }),
    ]);
    const profileComplete = !!service.business.addressLine && hoursCount > 0 && activeServiceCount > 0;
    if (profileComplete) {
      platformAffiliate = await prisma.platformAffiliate.findFirst({
        where: { id: service.business.referredByAffiliateId, active: true },
      });
    }
  }
  const platformAffiliateCommissionCents = platformAffiliate
    ? Math.round((totalPriceCents * platformAffiliate.commissionPercent) / 100)
    : null;

  const isOffline = params.provider === "CASH" || params.provider === "BANK_TRANSFER";

  // A repeat no-show booking online waits for the salon's decision instead
  // of being confirmed on the spot (Settings → Booking; never for the
  // salon's own manual bookings, and never when the customer pays online).
  const needsApproval =
    isOffline && (params.source ?? "WEBSITE") === "WEBSITE" && (await bookingNeedsApproval(service.business, params.customerId));

  const booking = await prisma.$transaction(async (tx) => {
    // Points, a points gift or a friend's code: still there, and nobody else's in this instant.
    await claimShare(tx, { businessId: params.businessId, customerId: params.customerId, pointsCents: sharePointsCents, giftId: shareGift?.gift.id ?? null, giftCents: shareGift ? shareDiscountCents : 0, friend: !!shareFriend && !shareFriend.trial, trial: trialPurse });
    // A combo booking occupies several staff members at once, each for
    // their own window — check every one of them, not just the primary's,
    // and against both ordinary bookings and other bookings' own split-off
    // extra services (a staff member can be busy via either table).
    const conflictWindows =
      params.assignments && params.assignments.length > 0
        ? params.assignments.map((a) => ({ staffId: a.staffId, startsAt: a.startsAt, endsAt: a.endsAt }))
        : [{ staffId: params.staffId, startsAt: params.startsAt, endsAt }];

    for (const w of conflictWindows) {
      const conflict = await tx.booking.findFirst({
        where: {
          staffId: w.staffId,
          status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] },
          startsAt: { lt: w.endsAt },
          endsAt: { gt: w.startsAt },
        },
        select: { id: true },
      });
      if (conflict && !params.allowOverlap) throw new SlotUnavailableError();

      const extraConflict = await tx.bookingExtraService.findFirst({
        where: {
          staffId: w.staffId,
          startsAt: { lt: w.endsAt },
          endsAt: { gt: w.startsAt },
          booking: { status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] } },
        },
        select: { id: true },
      });
      if (extraConflict && !params.allowOverlap) throw new SlotUnavailableError();

      // The staff member's own blocked time (lunch, leave…) — slot lists
      // already leave it out; this also stops a request racing past them.
      const timeOffConflict = await tx.staffTimeOff.findFirst({
        where: { staffId: w.staffId, startsAt: { lt: w.endsAt }, endsAt: { gt: w.startsAt } },
        select: { id: true },
      });
      if (timeOffConflict && !params.allowOverlap) throw new SlotUnavailableError();

      // The same person at the owner's other branches, plus travel between.
      if (!params.allowOverlap && (await busyAtOtherBranch(w.staffId, w.startsAt, w.endsAt))) throw new SlotUnavailableError();
    }

    const created = await tx.booking.create({
      data: {
        businessId: params.businessId,
        serviceId: params.serviceId,
        staffId: params.staffId,
        customerId: params.customerId,
        startsAt: params.startsAt,
        endsAt,
        priceCents: totalPriceCents,
        depositCents: service.depositCents,
        currency: service.currency,
        customerNote: shareTrial ? `[THỬ / TEST] ${params.customerNote ?? ""}`.trim() : params.customerNote,
        affiliateId: affiliate?.id,
        affiliateCommissionCents,
        platformAffiliateId: platformAffiliate?.id,
        platformAffiliateCommissionCents,
        // Cash and bank transfer have nothing online to wait on, so they're
        // confirmed right away; online gateways stay PENDING_PAYMENT until
        // their callback fires.
        status: needsApproval ? "PENDING_APPROVAL" : isOffline ? "CONFIRMED" : "PENDING_PAYMENT",
        source: params.source ?? "WEBSITE",
        locale: params.locale ?? null,
        notificationEmailsEnabled: params.sendNotificationEmails ?? true,
        offerPageId: offer?.id ?? null,
        emailCampaignId: campaignOffer?.campaignId ?? null,
        // A loyalty reward code shows the same way as an email offer (the code itself is in LoyaltyVoucher).
        campaignDiscountCents: campaignOffer || voucherApplies ? campaignDiscountCents : null,
        shareCodeId: shareFriend?.code.id ?? null,
        shareSharerPercent: shareFriend?.sharerPercent ?? null,
        shareDiscountCents: shareDiscountCents || null,
        sharePointsCents: sharePointsCents || null,
        shareGiftId: shareGift?.gift.id ?? null,
        shareTrial,
      },
    });
    if (sharePointsCents > 0) {
      await tx.sharePoint.create({ data: { businessId: params.businessId, userId: params.customerId, amountCents: -sharePointsCents, kind: "SPENT", bookingId: created.id, trial: trialPurse } });
    }

    if (addOns.length > 0) {
      await tx.bookingAddOn.createMany({
        data: addOns.map((a) => ({
          bookingId: created.id,
          addOnId: a.id,
          name: a.name,
          priceCents: a.priceCents,
          durationMin: a.durationMin,
        })),
      });
    }

    if (extraServices.length > 0) {
      await tx.bookingExtraService.createMany({
        data: extraServices.map((s) => {
          const a = assignmentByServiceId.get(s.id);
          return {
            bookingId: created.id,
            serviceId: s.id,
            name: s.name,
            priceCents: s.priceCents,
            durationMin: s.durationMin,
            staffId: a?.staffId,
            startsAt: a?.startsAt,
            endsAt: a?.endsAt,
          };
        }),
      });
    }

    if (voucherApplies) {
      await takeVoucher(tx, voucher!, {
        id: created.id,
        customerEmail: params.customerEmail,
        customerName: params.customerName,
        discountCents: campaignDiscountCents,
      });
    }

    if (giftCardApplies) {
      await tx.giftCardRedemption.create({
        data: { purchaseId: giftCardPurchase!.id, bookingId: created.id },
      });
      await tx.giftCardPurchase.update({
        where: { id: giftCardPurchase!.id },
        data: { usesLeft: { decrement: 1 } },
      });
    }

    return created;
  });
  // The card holder hears that their code was used (by them or whoever they gave it to).
  if (voucherApplies) void notifyVoucherUsed(voucher!.id);

  if (isOffline) {
    if (booking.notificationEmailsEnabled) {
      const customer = await prisma.user.findUnique({
        where: { id: params.customerId },
        select: { phone: true, isGuest: true },
      });
      if (needsApproval) {
        // "The salon will confirm shortly" to the customer; the owner gets the
        // usual new-booking email plus a push asking for a decision.
        await sendPendingApprovalEmail(booking.id).catch((err) => console.error("[pending approval email]", err));
        await notifyOwnerOfNewBooking({
          ownerId: service.business.owner.id,
          ownerName: service.business.owner.name,
          ownerEmail: service.business.owner.email,
          customerName: params.customerName,
          customerEmail: params.customerEmail,
          customerPhone: customer?.phone,
          customerNote: params.customerNote,
          serviceName: visitServiceName(service.name, extraServices, addOns),
          staffName: staff?.name,
          staffUserId: await staffLoginUserId(staff?.id),
          priceCents: booking.priceCents,
          currency: booking.currency,
          bookingId: booking.id,
          startsAt: booking.startsAt,
          endsAt: await visitEndsAt(booking),
          businessCountry: service.business.country,
          businessTimezone: service.business.timezone,
          businessName: service.business.name,
          siteUrl: params.siteUrl,
        });
        await pushApprovalRequest(booking.id).catch(() => {});
        return {
          booking,
          redirectUrl: `${params.siteUrl}/booking/${booking.id}/success?provider=${params.provider === "CASH" ? "cash" : "bank_transfer"}&pending=1`,
        };
      }
      const email = bookingConfirmationEmail({
        customerName: params.customerName,
        businessName: service.business.name,
        serviceName: visitServiceName(service.name, extraServices, addOns),
        serviceDescription: extraServices.length || addOns.length ? null : service.description,
        startsAt: booking.startsAt,
        endsAt: await visitEndsAt(booking),
        bookingId: booking.id,
        businessLogoUrl: service.business.logoUrl,
        salonUrl: `${params.siteUrl}/b/${service.business.slug}`,
        manageBookingUrl: customer?.isGuest ? null : `${params.siteUrl}/account/bookings`,
        locale: localeForCountry(service.business.country),
        businessTimezone: service.business.timezone,
        priceCents: booking.priceCents,
        currency: booking.currency,
        staffName: staff?.name,
        staffMessage: staff?.staffMessage,
        businessAddress: service.business.addressLine,
        businessCity: service.business.city,
        googleMapsUrl: service.business.googleMapsUrl,
        businessPhone: service.business.phone,
        cancellationWindowHours: service.business.cancellationWindowHours,
        cancellationPolicy: service.business.cancellationPolicy,
        bankInfo:
          params.provider === "BANK_TRANSFER"
            ? {
                bankName: service.business.bankName,
                bankAccountNumber: service.business.bankAccountNumber,
                bankAccountName: service.business.bankAccountName,
                bankBic: service.business.bankBic,
              }
            : undefined,
        newAccountEmail: params.newAccountEmail,
        shareInvite: await inviteForMail("CONFIRM", service.business.id, booking.customerId, localeForCountry(service.business.country)),
      });
      await sendMail({ to: params.customerEmail, ...email });
      await notifyOwnerOfNewBooking({
        ownerId: service.business.owner.id,
        ownerName: service.business.owner.name,
        ownerEmail: service.business.owner.email,
        customerName: params.customerName,
        customerEmail: params.customerEmail,
        customerPhone: customer?.phone,
        customerNote: params.customerNote,
        serviceName: visitServiceName(service.name, extraServices, addOns),
        staffName: staff?.name,
        staffUserId: await staffLoginUserId(staff?.id),
        priceCents: booking.priceCents,
        currency: booking.currency,
        bookingId: booking.id,
        startsAt: booking.startsAt,
        endsAt: await visitEndsAt(booking),
        businessCountry: service.business.country,
        businessTimezone: service.business.timezone,
        businessName: service.business.name,
        siteUrl: params.siteUrl,
      });
    }

    return {
      booking,
      redirectUrl: `${params.siteUrl}/booking/${booking.id}/success?provider=${
        params.provider === "CASH" ? "cash" : "bank_transfer"
      }`,
    };
  }

  const amountCents = booking.depositCents ?? booking.priceCents;

  const session = await createStripeCheckoutSession({
    bookingId: booking.id,
    amountCents,
    currency: booking.currency,
    serviceName: service.name,
    customerEmail: params.customerEmail,
    successUrl: `${params.siteUrl}/booking/${booking.id}/success?provider=stripe`,
    cancelUrl: `${params.siteUrl}/booking/${booking.id}/cancelled`,
  });
  await prisma.payment.create({
    data: {
      bookingId: booking.id,
      provider: "STRIPE",
      amountCents,
      currency: booking.currency,
      providerRef: session.id,
    },
  });

  return { booking, redirectUrl: session.url! };
}

/** Emails the salon owner about a new customer booking, and — only when the
 * appointment itself falls on the salon's own current calendar day — also
 * pushes a bell notification, so the owner is alerted to check their phone
 * right away. A booking for tomorrow or later never pushes: the owner will
 * see it next time they open the dashboard, no urgency to interrupt them.
 * Email and push are independent best-effort channels, each in its own
 * try/catch, so one failing (e.g. SMTP misconfigured) never blocks the
 * other. */
/** "Manicure + Pedicure (+ Gel polish)" — everything in one visit. */
function visitServiceName(main: string, extras: { name: string }[], addOns: { name: string }[]) {
  const base = [main, ...extras.map((e) => e.name)].join(" + ");
  return addOns.length ? `${base} (+ ${addOns.map((a) => a.name).join(", ")})` : base;
}

async function notifyOwnerOfNewBooking(params: {
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  customerName: string;
  customerEmail?: string | null;
  customerPhone?: string | null;
  customerNote?: string | null;
  serviceName: string;
  staffName?: string | null;
  /** The booked stylist's own login, if any — they get the same-day push too. */
  staffUserId?: string | null;
  priceCents?: number | null;
  currency?: string | null;
  bookingId?: string | null;
  startsAt: Date;
  endsAt?: Date | null;
  businessCountry: string;
  businessTimezone: string;
  businessName: string;
  siteUrl: string;
}) {
  const locale = localeForCountry(params.businessCountry);
  const bookingsUrl = `${params.siteUrl}/${locale}/business/dashboard/bookings`;
  // Telegram groups that follow today's new bookings (src/lib/telegram.ts).
  if (params.bookingId) void telegramNewBookingLater(params.bookingId);
  // The booked staff member's inbox, when the owner has that switched on.
  if (params.bookingId) await emailStaffAboutBooking(params.bookingId, "new");

  try {
    const email = ownerNewBookingEmail({
      ownerName: params.ownerName,
      customerName: params.customerName,
      customerEmail: params.customerEmail,
      customerPhone: params.customerPhone,
      customerNote: params.customerNote,
      serviceName: params.serviceName,
      staffName: params.staffName,
      priceCents: params.priceCents,
      currency: params.currency,
      bookingId: params.bookingId,
      startsAt: params.startsAt,
      endsAt: params.endsAt,
      locale,
      businessTimezone: params.businessTimezone,
      businessName: params.businessName,
      bookingsUrl,
    });
    await sendMail({ to: params.ownerEmail, ...email });
  } catch (err) {
    console.error("[notifyOwnerOfNewBooking email]", err);
  }

  try {
    const todayStr = format(toZonedTime(new Date(), params.businessTimezone), "yyyy-MM-dd");
    const bookingDayStr = format(toZonedTime(params.startsAt, params.businessTimezone), "yyyy-MM-dd");
    if (todayStr === bookingDayStr) {
      const time = params.startsAt.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", {
        timeStyle: "short",
        timeZone: params.businessTimezone,
      });
      const payload = {
        title: locale === "vi" ? "🔔 Có lịch hẹn mới hôm nay" : locale === "fi" ? "🔔 Uusi varaus tänään" : "🔔 New booking today",
        tag: `booking-${params.bookingId ?? params.startsAt.getTime()}`,
        urgent: true,
        body:
          locale === "vi"
            ? `${params.customerName} vừa đặt "${params.serviceName}" lúc ${time}`
            : locale === "fi" ? `${params.customerName} varasi juuri palvelun "${params.serviceName}" klo ${time}` : `${params.customerName} just booked "${params.serviceName}" at ${time}`,
        url: bookingsUrl,
      };
      // The owner, plus the stylist the customer booked (when they have
      // their own login), so the person doing the work is alerted too.
      const recipients = new Set([params.ownerId, ...(params.staffUserId ? [params.staffUserId] : [])]);
      const [ownerTone, staffTone] = await Promise.all([getRingtoneSetting("owner"), getRingtoneSetting("staff")]);
      await Promise.all(
        [...recipients].map((id) => sendPushToUser(id, { ...payload, vibrate: ringtoneById(id === params.ownerId ? ownerTone : staffTone).vibrate })),
      );
    }
  } catch (err) {
    console.error("[notifyOwnerOfNewBooking push]", err);
  }
}

/** Loaded on demand: the Telegram code isn't needed to take a booking. */
function telegramNewBookingLater(bookingId: string) {
  return import("@/lib/telegram").then((m) => m.telegramNewBooking(bookingId)).catch((err) => console.error("[telegram] new booking", bookingId, err));
}

/** Builds and sends the confirmation email for an already-confirmed booking
 * — shared by the three online-payment webhooks (Stripe, MoMo, VNPay), each
 * of which only learns a booking is paid well after createBookingAndPayment
 * already returned. */
export async function sendBookingConfirmationEmail(bookingId: string) {
  const full = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      business: { include: { owner: { select: { id: true, name: true, email: true } } } },
      service: true,
      customer: true,
      staff: true,
      addOns: { select: { name: true } },
      extraServices: { select: { name: true } },
    },
  });
  if (!full) return;
  if (!full.notificationEmailsEnabled) return;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";
  const serviceName = visitServiceName(full.service.name, full.extraServices, full.addOns);
  const email = bookingConfirmationEmail({
    customerName: full.customer.name,
    businessName: full.business.name,
    serviceName,
    serviceDescription: full.extraServices.length || full.addOns.length ? null : full.service.description,
    startsAt: full.startsAt,
    endsAt: await visitEndsAt(full),
    bookingId: full.id,
    businessLogoUrl: full.business.logoUrl,
    salonUrl: `${siteUrl}/b/${full.business.slug}`,
    manageBookingUrl: full.customer.isGuest ? null : `${siteUrl}/account/bookings`,
    locale: localeForCountry(full.business.country),
    businessTimezone: full.business.timezone,
    priceCents: full.priceCents,
    currency: full.currency,
    staffName: full.staff?.name,
    staffMessage: full.staff?.staffMessage,
    businessAddress: full.business.addressLine,
    businessCity: full.business.city,
    googleMapsUrl: full.business.googleMapsUrl,
    businessPhone: full.business.phone,
    cancellationWindowHours: full.business.cancellationWindowHours,
    cancellationPolicy: full.business.cancellationPolicy,
    shareInvite: await inviteForMail("CONFIRM", full.businessId, full.customerId, localeForCountry(full.business.country)),
  });
  await sendMail({ to: full.customer.email, ...email });
  await notifyOwnerOfNewBooking({
    ownerId: full.business.owner.id,
    ownerName: full.business.owner.name,
    ownerEmail: full.business.owner.email,
    customerName: full.customer.name,
    customerEmail: full.customer.email,
    customerPhone: full.customer.phone,
    customerNote: full.customerNote,
    serviceName,
    staffName: full.staff?.name,
    staffUserId: await staffLoginUserId(full.staffId),
    priceCents: full.priceCents,
    currency: full.currency,
    bookingId: full.id,
    startsAt: full.startsAt,
    endsAt: await visitEndsAt(full),
    businessCountry: full.business.country,
    businessTimezone: full.business.timezone,
    businessName: full.business.name,
    siteUrl,
  });
}

/** Notifies the customer by email whenever the salon (not the customer
 * themself) moves a booking to a new time/staff from the dashboard calendar
 * — see /api/business/bookings/[id]/reschedule. */
/** Whether a customer's email is a real inbox — not the stand-in given to a
 * walk-in booked by phone number only. */
export function isRealCustomerEmail(email: string | null | undefined) {
  return !!email && !email.endsWith("@walkin.varaaai.com");
}

/** Tells the customer their booking's new time. `force` sends even when the
 * booking's automatic emails are off — the owner chose to, just now. */
export async function sendBookingRescheduledEmail(bookingId: string, opts?: { force?: boolean }): Promise<boolean> {
  const full = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      business: true,
      service: true,
      customer: true,
      staff: true,
      addOns: { select: { name: true } },
      extraServices: { select: { name: true } },
    },
  });
  if (!full) return false;
  if (!full.notificationEmailsEnabled && !opts?.force) return false;
  if (!isRealCustomerEmail(full.customer.email)) return false;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";

  const email = bookingRescheduledEmail({
    customerName: full.customer.name,
    businessName: full.business.name,
    serviceName: visitServiceName(full.service.name, full.extraServices, full.addOns),
    serviceDescription: full.extraServices.length || full.addOns.length ? null : full.service.description,
    startsAt: full.startsAt,
    endsAt: await visitEndsAt(full),
    bookingId: full.id,
    businessLogoUrl: full.business.logoUrl,
    salonUrl: `${siteUrl}/b/${full.business.slug}`,
    locale: localeForCountry(full.business.country),
    businessTimezone: full.business.timezone,
    priceCents: full.priceCents,
    currency: full.currency,
    staffName: full.staff?.name,
    businessAddress: full.business.addressLine,
    businessCity: full.business.city,
    googleMapsUrl: full.business.googleMapsUrl,
    businessPhone: full.business.phone,
    cancellationWindowHours: full.business.cancellationWindowHours,
    cancellationPolicy: full.business.cancellationPolicy,
    manageBookingUrl: `${siteUrl}/account/bookings`,
  });
  await sendMail({ to: full.customer.email, ...email });
  return true;
}

/** Marks a booking as paid/confirmed and returns it, idempotently. */
export async function markBookingPaid(
  bookingId: string,
  provider: PaymentProvider,
  rawResponse?: unknown
) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({ where: { id: bookingId } });
    if (!booking) return null;
    if (booking.status === "CONFIRMED") return booking; // already processed

    await tx.payment.update({
      where: { bookingId },
      data: {
        status: "SUCCEEDED",
        rawResponse: rawResponse ? JSON.stringify(rawResponse) : undefined,
      },
    });

    return tx.booking.update({
      where: { id: bookingId },
      data: { status: "CONFIRMED" },
    });
  });
}

/**
 * A booking the salon typed in by hand for a staff member who has their own login: if it is for TODAY,
 * that staff member gets the same loud alarm (push notification now, in-page alarm through the alerts API)
 * so they can get ready for the customer. The person who entered it is not alarmed about their own entry.
 */
export async function notifyStaffOfManualBooking(bookingId: string, creatorUserId: string, siteUrl: string) {
  try {
    void telegramNewBookingLater(bookingId);
    rememberBookingCreator(bookingId, creatorUserId);
    await emailStaffAboutBooking(bookingId, "new", { actorUserId: creatorUserId });
    const b = await prisma.booking.findUnique({
      where: { id: bookingId },
      select: {
        startsAt: true,
        service: { select: { name: true } },
        customer: { select: { name: true } },
        staffId: true,
        business: { select: { country: true, timezone: true } },
      },
    });
    const staffUserId = await staffLoginUserId(b?.staffId);
    if (!b || !staffUserId || staffUserId === creatorUserId) return;
    const tz = b.business.timezone;
    if (format(toZonedTime(new Date(), tz), "yyyy-MM-dd") !== format(toZonedTime(b.startsAt, tz), "yyyy-MM-dd")) return;

    const locale = localeForCountry(b.business.country);
    const time = b.startsAt.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", { timeStyle: "short", timeZone: tz });
    const tone = await getRingtoneSetting("staff");
    await sendPushToUser(staffUserId, {
      title: locale === "vi" ? "🔔 Bạn có lịch hẹn mới hôm nay" : locale === "fi" ? "🔔 Sinulla on uusi varaus tänään" : "🔔 You have a new booking today",
      body:
        locale === "vi"
          ? `${b.customer.name} · "${b.service.name}" lúc ${time}. Hãy chuẩn bị nhé!`
          : locale === "fi" ? `${b.customer.name} · "${b.service.name}" klo ${time}. Valmistaudu!` : `${b.customer.name} · "${b.service.name}" at ${time}. Get ready!`,
      tag: `booking-${bookingId}`,
      urgent: true,
      url: `${siteUrl}/${locale}/business/dashboard/bookings`,
      vibrate: ringtoneById(tone).vibrate,
    });
  } catch (err) {
    console.error("[notifyStaffOfManualBooking]", err);
  }
}
