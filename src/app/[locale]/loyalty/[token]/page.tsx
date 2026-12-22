import type { Metadata } from "next";
import QRCode from "qrcode";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { getBusinessAccess } from "@/lib/current-business";
import { ensureReferralCode, inviteUrl, settleReferrals } from "@/lib/loyalty-referral";
import { loyaltyScanUrl } from "@/lib/loyalty";
import { loyaltyCardStrings, firstName } from "@/lib/loyalty-card-strings";
import { siteSerif } from "@/lib/site-fonts";
import { routing } from "@/i18n/routing";
import { LoyaltyMemberCard, type MemberCardData } from "@/components/loyalty-member-card";
import { salonDay } from "@/lib/campaign-offer";
import { voucherLink } from "@/lib/loyalty-voucher";
import { SalonAds } from "@/components/salon-ads";
import { salonAdsFor } from "@/lib/salon-ads";

type Params = Promise<{ locale: string; token: string }>;

// A customer's own card: never in search results.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return { title: loyaltyCardStrings(locale).memberCard, robots: { index: false, follow: false } };
}

/** What a loyalty QR opens: the member card with the customer's name, their
 * tickets, the invite-a-friend link and history. Anyone holding the QR sees
 * it; the salon's own staff also get an "Add 1 ticket" button. */
export default async function LoyaltyCardPage({ params }: { params: Params }) {
  const { locale, token } = await params;
  const S = loyaltyCardStrings(locale);

  const found = await prisma.loyaltyCard.findUnique({
    where: { token: decodeURIComponent(token).trim().toUpperCase() },
    select: { id: true },
  });
  if (!found) {
    return (
      <div className="container max-w-md py-24 text-center">
        <h1 className="text-xl font-bold text-ink-900">{S.notFoundTitle}</h1>
        <Link href="/" className="mt-4 inline-block text-sm font-semibold text-primary-600 hover:underline">
          VaraaAi
        </Link>
      </div>
    );
  }

  // Friends' visits may have earned bonus tickets since the last look.
  await settleReferrals({ cardId: found.id });
  const card = (await prisma.loyaltyCard.findUnique({
    where: { id: found.id },
    include: {
      business: {
        select: { id: true, ownerId: true, name: true, slug: true, logoUrl: true, city: true, phone: true, timezone: true, loyaltyProgram: true },
      },
      scans: { select: { createdAt: true }, orderBy: { createdAt: "desc" }, take: 30 },
      rewards: { select: { createdAt: true }, orderBy: { createdAt: "desc" }, take: 30 },
      referrals: { select: { friendName: true, status: true, createdAt: true, rewardedAt: true }, orderBy: { createdAt: "desc" } },
      vouchers: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  }))!;
  const code = await ensureReferralCode(card);

  const [session, access] = await Promise.all([auth(), getBusinessAccess()]);
  // Staff of any branch of the card's owner: the branches share their cards.
  const isStaff =
    !!access && access.business.ownerId === card.business.ownerId && (access.isOwner || access.permissions.bookings);
  // The customer looking at their own card (not the salon stamping it): once
  // per 10 minutes, for the marketing studio's "scanned the QR" group.
  if (!isStaff) {
    const recent = await prisma.loyaltyCardView.findFirst({
      where: { cardId: card.id, createdAt: { gt: new Date(Date.now() - 10 * 60 * 1000) } },
      select: { id: true },
    });
    if (!recent) await prisma.loyaltyCardView.create({ data: { cardId: card.id } }).catch(() => {});
  }

  const program = card.business.loyaltyProgram;
  const history: MemberCardData["history"] = [
    ...card.scans.map((s) => ({ kind: "visit" as const, at: s.createdAt.toISOString() })),
    ...card.referrals
      .filter((r) => r.status === "REWARDED" && r.rewardedAt)
      .map((r) => ({ kind: "bonus" as const, at: r.rewardedAt!.toISOString() })),
    ...card.rewards.map((r) => ({ kind: "reward" as const, at: r.createdAt.toISOString() })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 30);

  // The customer shows this on their phone; the salon scans it to add a ticket.
  const qr = await QRCode.toDataURL(loyaltyScanUrl(card.token), {
    width: 640,
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#2a1830", light: "#ffffff" },
  });

  // A code counts as used while the booking that took it still stands.
  const holders = await prisma.booking.findMany({
    where: { id: { in: card.vouchers.map((v) => v.bookingId).filter((id): id is string => !!id) } },
    select: { id: true, status: true },
  });
  const standing = new Set(holders.filter((b) => b.status !== "CANCELLED" && b.status !== "NO_SHOW").map((b) => b.id));
  const now = new Date();
  const tz = card.business.timezone;
  const vouchers: MemberCardData["vouchers"] = card.vouchers.map((v) => {
    const used = !!v.bookingId && standing.has(v.bookingId);
    return {
      code: v.code,
      percent: v.percent,
      expiresDay: salonDay(v.expiresAt, tz),
      bookUrl: voucherLink(v.code, locale),
      status: used ? "used" : v.expiresAt <= now ? "expired" : "active",
      giftedTo: v.giftedToEmail,
      // First names only — this page is open to whoever holds the QR.
      usedBy: used && v.usedByEmail !== card.customerEmail.toLowerCase() ? firstName(v.usedByName ?? "") : null,
      usedDay: used && v.usedAt ? salonDay(v.usedAt, tz) : null,
    };
  });

  const data: MemberCardData = {
    token: card.token,
    qr,
    customerName: card.customerName,
    points: card.points,
    rewardReady: card.rewardReady,
    rewardsEarned: card.rewardsEarned,
    inviteUrl: inviteUrl(code, locale === routing.defaultLocale ? "" : `/${locale}`),
    program: program ? { pointsRequired: program.pointsRequired, discountPercent: program.discountPercent } : null,
    business: {
      name: card.business.name,
      slug: card.business.slug,
      logoUrl: card.business.logoUrl,
      city: card.business.city,
      phone: card.business.phone,
    },
    // First names only — this page is open to whoever holds the QR.
    friends: card.referrals.map((r) => ({ name: firstName(r.friendName), rewarded: r.status === "REWARDED" })),
    history,
    vouchers,
  };

  // The client looking at their own card, not the salon stamping it.
  const ads = isStaff ? null : await salonAdsFor(card.business.id);

  return (
    <div className={siteSerif.variable}>
      {ads && <SalonAds {...ads} from="card" locale={locale} withBanner />}
      <LoyaltyMemberCard data={data} locale={locale} isStaff={isStaff} signedIn={!!session?.user} />
    </div>
  );
}
