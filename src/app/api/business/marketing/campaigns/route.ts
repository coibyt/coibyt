import { NextResponse } from "next/server";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { sendDueCampaigns } from "@/lib/marketing-send";

/** Campaign history with stats, and everything needed to view or reuse one. */
export async function GET() {
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });

  // Fallback for hosts where the reminders cron isn't set up yet.
  await sendDueCampaigns(owned.businessId).catch(() => 0);

  const campaigns = await prisma.emailCampaign.findMany({
    where: { businessId: owned.businessId },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      subject: true,
      preheader: true,
      headline: true,
      message: true,
      bodyHtml: true,
      imageId: true,
      ctaKind: true,
      ctaLabel: true,
      ctaUrl: true,
      offerTitle: true,
      offerCode: true,
      offerExpires: true,
      offerPercent: true,
      segment: true,
      includeCooldown: true,
      loyaltyCard: true,
      senderMode: true,
      audienceCampaignId: true,
      audienceGroup: true,
      status: true,
      scheduledAt: true,
      sentAt: true,
      createdAt: true,
      recipientCount: true,
      sentCount: true,
      openCount: true,
      clickCount: true,
    },
  });

  // What each email's offer brought in: bookings made with it.
  const offerIds = campaigns.filter((c) => c.offerPercent > 0).map((c) => c.id);
  const booked = offerIds.length
    ? await prisma.booking.groupBy({
        by: ["emailCampaignId", "currency"],
        where: { emailCampaignId: { in: offerIds }, status: { notIn: ["CANCELLED", "PENDING_PAYMENT", "NO_SHOW"] } },
        _count: { _all: true },
        _sum: { priceCents: true },
      })
    : [];
  const bookedById = new Map(booked.map((b) => [b.emailCampaignId, { count: b._count._all, cents: b._sum.priceCents ?? 0, currency: b.currency }]));

  return NextResponse.json({
    campaigns: campaigns.map(({ bodyHtml, ...c }) => ({
      ...c,
      booked: c.offerPercent > 0 ? (bookedById.get(c.id) ?? { count: 0, cents: 0, currency: null }) : null,
      // Campaigns from before the studio only stored the HTML body.
      message: c.message ?? bodyHtml.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
      offerExpires: c.offerExpires?.toISOString().slice(0, 10) ?? null,
    })),
  });
}
