import type { SalonState } from "@/lib/owner-start/topics";
import { prisma } from "@/lib/prisma";
import { profileChecklist } from "@/lib/profile-completeness";
import { businessWebsiteTier } from "@/lib/website-plan";

/** What a salon has filled in and which features it already uses. */
export async function salonState(businessId: string): Promise<SalonState & { pct: number }> {
  const [profile, tier, b, game, share, incomeReports] = await Promise.all([
    profileChecklist(businessId),
    businessWebsiteTier(businessId),
    prisma.business.findUniqueOrThrow({
      where: { id: businessId },
      select: {
        aiChatEnabled: true,
        weeklyScheduleOn: true,
        landingPage: { select: { published: true } },
        owner: { select: { _count: { select: { businesses: true } } } },
        _count: { select: { bookings: true, loyaltyCards: true, posts: true, articles: true, offerPages: true, emailCampaigns: true, giftCards: true, products: true } },
      },
    }),
    prisma.salonGame.findUnique({ where: { businessId }, select: { on: true } }),
    prisma.shareProgram.findUnique({ where: { businessId }, select: { on: true } }),
    prisma.staffIncomeReport.count({ where: { businessId } }),
  ]);
  return {
    ...profile,
    free: tier === "FREE",
    bookings: b._count.bookings,
    website: !!b.landingPage?.published,
    loyaltyCards: b._count.loyaltyCards,
    game: !!game?.on,
    share: !!share?.on,
    aiChat: b.aiChatEnabled,
    weeklySchedule: b.weeklyScheduleOn,
    posts: b._count.posts,
    articles: b._count.articles,
    offers: b._count.offerPages,
    campaigns: b._count.emailCampaigns,
    giftCards: b._count.giftCards,
    products: b._count.products,
    incomeReports,
    branches: b.owner._count.businesses,
  };
}
