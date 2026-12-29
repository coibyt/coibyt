import type { LoyaltyCard } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { eligibleVisits, findOwnerCard } from "@/lib/loyalty";
import { autoIssueLoyaltyCard, isRealCustomerEmail } from "@/lib/loyalty-issue";
import { issueVoucherIfReady } from "@/lib/loyalty-voucher";
import { notifyTicketsAdded } from "@/lib/loyalty-notify";

/** Tickets without the QR (owner, 2026-12-21): when the owner approves a
 * staff member's income report for a booking, the customer's loyalty card
 * gets that visit's ticket and the customer an email. One ticket per visit:
 * a visit the staff already scanned by QR earns nothing more, and a QR scan
 * after this finds no unscanned visit left (see eligibleVisits). Taking the
 * approval back takes the ticket back. Never throws: approving a report must
 * not fail because of the card. */

export async function stampVisitFromReport(reportId: string) {
  try {
    const report = await prisma.staffIncomeReport.findUnique({ where: { id: reportId }, select: { bookingId: true, status: true } });
    if (!report?.bookingId || report.status !== "APPROVED") return;
    const booking = await prisma.booking.findUnique({
      where: { id: report.bookingId },
      select: { id: true, businessId: true, status: true, startsAt: true, customer: { select: { name: true, email: true, phone: true } } },
    });
    if (!booking || !["CONFIRMED", "COMPLETED"].includes(booking.status)) return;
    const email = booking.customer.email.trim().toLowerCase();
    if (!isRealCustomerEmail(email)) return;
    if (await prisma.loyaltyScan.findUnique({ where: { bookingId: booking.id }, select: { id: true } })) return;

    let card: LoyaltyCard | null = (await findOwnerCard(booking.businessId, email)) ?? null;
    if (!card) {
      // "Give every customer a card" switched on: this visit is their first ticket.
      const issued = await autoIssueLoyaltyCard(booking.businessId, booking.customer, booking.id);
      // The welcome email already shows it.
      if (issued?.ok && issued.visitCounted) return;
      if (issued?.ok) card = await prisma.loyaltyCard.findUnique({ where: { id: issued.cardId } });
    }
    if (!card) return;
    const program = await prisma.loyaltyProgram.findUnique({ where: { businessId: card.businessId } });
    if (!program) return;

    // A card still waiting for the salon to give its reward by hand becomes a code first.
    if (card.rewardReady) {
      await issueVoucherIfReady(card.id);
      card = (await prisma.loyaltyCard.findUnique({ where: { id: card.id } }))!;
    }

    // Already counted by a QR scan of this visit?
    const visits = (await eligibleVisits(card)) + (booking.startsAt > new Date() ? 1 : 0);
    if (card.totalScans >= visits) return;

    const points = card.points + 1;
    const stamped = await prisma.$transaction(async (tx) => {
      const taken = await tx.loyaltyScan.findUnique({ where: { bookingId: booking.id }, select: { id: true } });
      if (taken) return false;
      await tx.loyaltyScan.create({ data: { cardId: card!.id, bookingId: booking.id } });
      await tx.loyaltyCard.update({
        where: { id: card!.id },
        data: { points: Math.min(points, program.pointsRequired), totalScans: { increment: 1 }, rewardReady: points >= program.pointsRequired },
      });
      return true;
    });
    if (stamped) await notifyTicketsAdded({ cardId: card.id, kind: "visit", ticketsAdded: 1 });
  } catch (err) {
    console.error("[stampVisitFromReport]", reportId, err);
  }
}

/** The owner took the approval back (or sent the report back): the visit's
 * ticket comes off again. A code the card already turned into stays. */
export async function unstampVisit(reportId: string) {
  try {
    const report = await prisma.staffIncomeReport.findUnique({ where: { id: reportId }, select: { bookingId: true } });
    if (!report?.bookingId) return;
    const scan = await prisma.loyaltyScan.findUnique({ where: { bookingId: report.bookingId }, select: { id: true, cardId: true } });
    if (!scan) return;
    await prisma.$transaction(async (tx) => {
      const card = await tx.loyaltyCard.findUnique({ where: { id: scan.cardId }, select: { points: true, totalScans: true } });
      await tx.loyaltyScan.delete({ where: { id: scan.id } });
      if (!card) return;
      await tx.loyaltyCard.update({
        where: { id: scan.cardId },
        data: { points: Math.max(0, card.points - 1), totalScans: Math.max(0, card.totalScans - 1), rewardReady: false },
      });
    });
  } catch (err) {
    console.error("[unstampVisit]", reportId, err);
  }
}
