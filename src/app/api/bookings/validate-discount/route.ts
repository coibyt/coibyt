import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { findCampaignOffer } from "@/lib/campaign-offer";
import { findUsableVoucher } from "@/lib/loyalty-voucher";
import { auth } from "@/auth";
import { resolveShareDiscount } from "@/lib/share/server";
import { shareStrings } from "@/lib/share/strings";

/** Live-preview check for a gift-card code typed into the booking summary —
 * purely informational (shows the discount before the customer confirms).
 * The booking itself re-validates and redeems the code server-side in
 * createBookingAndPayment, so nothing here is trusted at booking time. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const code = typeof body.code === "string" ? body.code.trim() : "";
  const serviceId = typeof body.serviceId === "string" ? body.serviceId : "";
  if (!code || !serviceId) {
    return NextResponse.json({ valid: false, error: "MISSING_CODE" }, { status: 400 });
  }

  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: { businessId: true },
  });
  if (!service) return NextResponse.json({ valid: false, error: "NOT_FOUND" }, { status: 404 });

  const purchase = await prisma.giftCardPurchase.findUnique({
    where: { code },
    include: { giftCard: true },
  });

  const valid =
    !!purchase &&
    purchase.status === "ACTIVE" &&
    purchase.usesLeft > 0 &&
    (!purchase.expiresAt || purchase.expiresAt > new Date()) &&
    purchase.businessId === service.businessId &&
    purchase.giftCard.serviceId === serviceId;

  if (!valid) {
    // Or a loyalty card's reward code: % off every line, up to its last day (like an email offer).
    const v = await findUsableVoucher(service.businessId, code);
    if (v) {
      const locale = typeof body.locale === "string" ? body.locale : "en";
      const name = locale === "vi" ? "Ưu đãi thẻ thành viên" : locale === "fi" ? "Kanta-asiakasetu" : "Loyalty reward";
      return NextResponse.json({ valid: true, discountPercent: v.percent, name, campaign: true, until: v.until });
    }
    // Or the code printed in one of the salon's emails.
    const o = await findCampaignOffer(service.businessId, { code });
    if (o && !o.expired) {
      return NextResponse.json({ valid: true, discountPercent: o.percent, name: o.name, campaign: true, until: o.until });
    }
    // Or a friend's share code, or a gift of points (src/lib/share).
    const session = await auth();
    const share = await resolveShareDiscount({ businessId: service.businessId, code, userId: session?.user?.id ?? null, email: session?.user?.email ?? null });
    const s = shareStrings(typeof body.locale === "string" ? body.locale : "en");
    if (share && "kind" in share) {
      return share.kind === "friend"
        ? NextResponse.json({ valid: true, discountPercent: share.percent, name: s.friendCode(share.sharerName), share: true })
        : NextResponse.json({ valid: true, discountPercent: 0, amountCents: share.amountCents, name: s.giftCode, share: true });
    }
    if (share && share.error !== "OFF") return NextResponse.json({ valid: false, error: share.error, message: share.error === "NOT_NEW" ? s.notNew : share.error === "TRIAL" ? s.trialOnly : s.ownCode });
    return NextResponse.json({ valid: false, error: "INVALID_CODE" });
  }

  return NextResponse.json({
    valid: true,
    discountPercent: purchase!.giftCard.discountPercent,
    name: purchase!.giftCard.name,
  });
}
