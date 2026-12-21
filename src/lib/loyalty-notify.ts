import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { loyaltyTicketEmail } from "@/lib/email/loyalty-ticket-email";
import { SITE_URL } from "@/lib/email/ui";
import { salonDay } from "@/lib/campaign-offer";
import { issueVoucherIfReady, voucherLink } from "@/lib/loyalty-voucher";

/** Emails the card holder that tickets were just added — by a scan at the
 * salon, the owner approving the visit's income report, or a friend's first
 * visit — with where the card stands now. A card that just filled up turns
 * into a reward code here (src/lib/loyalty-voucher.ts), shown in the same
 * email. Never throws: a failed email must not undo or block the ticket. */
export async function notifyTicketsAdded(input: {
  cardId: string;
  kind: "scan" | "visit" | "referral";
  ticketsAdded: number;
  friendName?: string | null;
}) {
  try {
    const card = await prisma.loyaltyCard.findUnique({
      where: { id: input.cardId },
      include: { business: { select: { name: true, slug: true, logoUrl: true, city: true, defaultLocale: true, timezone: true } } },
    });
    if (!card) return;
    const program = await prisma.loyaltyProgram.findUnique({ where: { businessId: card.businessId } });
    if (!program) return;
    const { business } = card;
    const voucher = card.rewardReady ? await issueVoucherIfReady(card.id) : null;
    const locale = business.defaultLocale;
    const mail = loyaltyTicketEmail({
      locale,
      kind: input.kind,
      salon: { name: business.name, logoUrl: business.logoUrl, city: business.city },
      customerName: card.customerName,
      friendName: input.friendName,
      ticketsAdded: input.ticketsAdded,
      // A card that just became a code shows full; it starts again from zero.
      points: voucher ? program.pointsRequired : card.points,
      pointsRequired: program.pointsRequired,
      discountPercent: program.discountPercent,
      rewardReady: card.rewardReady,
      voucher: voucher
        ? { code: voucher.code, percent: voucher.percent, expiresDay: salonDay(voucher.expiresAt, business.timezone), bookUrl: voucherLink(voucher.code, locale) }
        : null,
      cardUrl: `${SITE_URL}/loyalty/${encodeURIComponent(card.token)}`,
      bookUrl: `${SITE_URL}/b/${business.slug}`,
    });
    await sendMail({ to: card.customerEmail, subject: mail.subject, html: mail.html });
  } catch (err) {
    console.error("[notifyTicketsAdded]", input.cardId, err);
  }
}
