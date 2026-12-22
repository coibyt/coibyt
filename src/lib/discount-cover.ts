import { prisma } from "@/lib/prisma";
import { bookingDiscounts } from "@/lib/booking-discounts";
import { otherStaffExtras } from "@/lib/income";
import type { Bearer } from "@/lib/discount-bearer";

/** When the salon bears its own discounts, or only points (src/lib/discount-bearer.ts), a report also carries what
 * the salon adds to the staff member's revenue (StaffIncomeReport.salonCoversCents). It is never
 * counted as money received: totalCents stays what was really collected. */

/** The salon's part for what was really done. A percent follows the amount: a smaller visit gives
 * a smaller part, a bigger one never more than at booking. Points and gift cards are fixed sums.
 * `entered` is what the customer paid, `expected` what was due at booking. */
export function salonCovers(p: { percentCents: number; fixedCents: number; expected: number; entered: number }) {
  const due = p.expected + p.fixedCents;
  const done = due > 0 ? Math.min(1, (p.entered + p.fixedCents) / due) : 1;
  return Math.round(p.percentCents * done) + p.fixedCents;
}

/** The discounts that lowered this report's own part of the visit. */
async function discountsOf(report: { bookingId: string | null; extraServiceId: string | null }) {
  const booking = await prisma.booking.findFirst({
    where: report.bookingId ? { id: report.bookingId } : { extraServices: { some: { id: report.extraServiceId ?? "" } } },
    include: { addOns: { select: { priceCents: true } }, extraServices: { select: { id: true, staffId: true, priceCents: true } } },
  });
  if (!booking) return null;
  const price = (await bookingDiscounts([booking])).get(booking.id);
  if (!price) return null;
  const sum = (kinds: string[]) => price.lines.filter((l) => kinds.includes(l.kind)).reduce((n, l) => n + (l.cents ?? 0), 0);
  // An email or loyalty offer came off every line alike, so each staff member's part of it goes
  // by their part of the price. Everything else came off the booking's own part.
  const spread = sum(["email", "loyalty"]);
  const lines = booking.priceCents + (booking.sharePointsCents ?? 0);
  const part = (x: { id: string; priceCents: number }) => (spread === 0 ? 0 : (price.edit?.slots[x.id]?.cut ?? (lines > 0 ? Math.round((spread * x.priceCents) / lines) : 0)));
  if (!report.bookingId) {
    const own = booking.extraServices.find((x) => x.id === report.extraServiceId);
    return { percentCents: own ? part(own) : 0, fixedCents: 0 };
  }
  const others = otherStaffExtras(booking, booking.extraServices).reduce((n, x) => n + part(x), 0);
  return { percentCents: spread - others + sum(["friend", "salonCard", "offerPage"]), fixedCents: sum(["points", "pointsCard"]) };
}

/** True when the visit was paid in full with a discount, points or a card: nothing to collect. */
export async function paidByDiscount(target: { bookingId?: string; extraServiceId?: string }) {
  const d = await discountsOf({ bookingId: target.bookingId ?? null, extraServiceId: target.extraServiceId ?? null });
  return !!d && d.percentCents + d.fixedCents > 0;
}

/** Works out the salon's part again after a report's amounts were saved. `bearer` is the salon's
 * choice when the staff member sent the report; later corrections keep that choice. */
export async function saveSalonCovers(reportId: string, bearer: Bearer) {
  const r = await prisma.staffIncomeReport.findUnique({ where: { id: reportId } });
  if (!r) return;
  const all = bearer !== "SHARED" && !r.timeOffId ? await discountsOf(r) : null;
  const d = all && bearer === "POINTS" ? { ...all, percentCents: 0 } : all;
  const entered = r.cashCents + r.bankCents + r.mobilePayCents + r.onlineCents + r.giftCard1Cents + r.giftCard2Cents;
  const covers = d && d.percentCents + d.fixedCents > 0 ? salonCovers({ ...d, expected: r.expectedCents, entered }) : null;
  const salonCoversPercent = bearer !== "POINTS";
  if (covers !== r.salonCoversCents || salonCoversPercent !== r.salonCoversPercent) await prisma.staffIncomeReport.update({ where: { id: r.id }, data: { salonCoversCents: covers, salonCoversPercent } });
}

/** The choice a report was sent under, for its later corrections. */
export const bearerOfReport = (r: { salonCoversCents: number | null; salonCoversPercent: boolean }): Bearer => (r.salonCoversCents === null ? "SHARED" : r.salonCoversPercent ? "SALON" : "POINTS");
