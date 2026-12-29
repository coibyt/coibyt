import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { loyaltyCardEmail } from "@/lib/email/loyalty-card-email";
import { formatMoney } from "@/lib/money";
import { welcomeTickets } from "@/lib/loyalty-welcome";
import { findOwnerCard, loyaltyQrPng, newLoyaltyToken } from "@/lib/loyalty";

/** Placeholder emails the salon makes for walk-ins have no inbox behind them. */
export function isRealCustomerEmail(email: string) {
  return /@/.test(email) && !/@walkin\.varaaai\.com$/i.test(email);
}

export type IssueResult = { ok: true; cardId: string; token: string; visitCounted: boolean } | { ok: false; error: "NO_PROGRAM" | "ALREADY_ACTIVE" | "NO_EMAIL" };

/** Creates a customer's loyalty card at `businessId` and emails it with the
 * QR, in the language the salon chose for its customers. One card per owner:
 * a card from any of the owner's branches already counts. The card starts
 * with the welcome ticket. When a visit is what made it (`visitBookingId`),
 * its first ticket is that visit's instead, so one visit isn't worth two. */
export async function issueLoyaltyCard(
  businessId: string,
  customer: { name: string; email: string; phone?: string | null },
  visitBookingId?: string,
): Promise<IssueResult> {
  const email = customer.email.trim().toLowerCase();
  if (!isRealCustomerEmail(email)) return { ok: false, error: "NO_EMAIL" };
  const program = await prisma.loyaltyProgram.findUnique({
    where: { businessId },
    include: { business: { select: { name: true, defaultLocale: true, logoUrl: true, city: true } } },
  });
  if (!program) return { ok: false, error: "NO_PROGRAM" };
  if (await findOwnerCard(businessId, email)) return { ok: false, error: "ALREADY_ACTIVE" };

  const token = await newLoyaltyToken();
  const points = welcomeTickets(program.pointsRequired);
  const visitCounted = !!visitBookingId && points > 0;
  let card;
  try {
    card = await prisma.loyaltyCard.create({
      data: {
        businessId, customerName: customer.name, customerEmail: email, customerPhone: customer.phone || null, token, points,
        ...(visitCounted ? { totalScans: 1, scans: { create: { bookingId: visitBookingId } } } : {}),
      },
    });
  } catch {
    // Two requests at once: the unique (businessId, customerEmail) kept one.
    return { ok: false, error: "ALREADY_ACTIVE" };
  }

  const locale = program.business.defaultLocale;
  const price = program.priceCents > 0 ? formatMoney(program.priceCents, program.currency, locale) : null;
  const qr = await loyaltyQrPng(token);
  const mail = loyaltyCardEmail({
    locale,
    salon: { name: program.business.name, logoUrl: program.business.logoUrl, city: program.business.city },
    customerName: customer.name,
    token,
    points,
    pointsRequired: program.pointsRequired,
    discountPercent: program.discountPercent,
    price,
  });
  await sendMail({
    to: email,
    subject: mail.subject,
    html: mail.html,
    // A plain attachment (no cid) so the QR can be saved as a file too.
    attachments: [{ filename: `${token}.png`, content: qr, contentType: "image/png" }],
  });
  return { ok: true, cardId: card.id, token, visitCounted };
}

/** When the salon has switched on "give every customer a card": a card for
 * this customer, unless they already hold one. Never throws — a booking or a
 * sign-up must not fail because of it. */
export async function autoIssueLoyaltyCard(businessId: string, customer: { name: string; email: string; phone?: string | null }, visitBookingId?: string) {
  try {
    const program = await prisma.loyaltyProgram.findUnique({ where: { businessId }, select: { autoIssue: true } });
    if (!program?.autoIssue) return null;
    return await issueLoyaltyCard(businessId, customer, visitBookingId);
  } catch (err) {
    console.error("[loyalty auto-issue]", err);
    return null;
  }
}

/** A customer who just created an account: a card at each salon with the
 * switch on where this email has booked before (one per owner). */
export async function autoIssueForNewAccount(user: { name: string; email: string; phone?: string | null }) {
  try {
    const email = user.email.trim().toLowerCase();
    const rows = await prisma.booking.findMany({
      where: { customer: { email }, business: { loyaltyProgram: { autoIssue: true } } },
      select: { businessId: true },
      orderBy: { startsAt: "desc" },
      distinct: ["businessId"],
    });
    for (const r of rows) await autoIssueLoyaltyCard(r.businessId, user);
  } catch (err) {
    console.error("[loyalty auto-issue account]", err);
  }
}
