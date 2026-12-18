import { ProLock } from "@/components/pro-lock";
import { businessWebsiteTier } from "@/lib/website-plan";
import { redirect, Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { isSegment, segmentCounts } from "@/lib/marketing-recipients";
import { sendDueCampaigns } from "@/lib/marketing-send";
import { siteSerif } from "@/lib/site-fonts";
import { MarketingStudio } from "@/components/marketing-studio";
import { VaraPointsPanel } from "@/components/vara-points-panel";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { Gift, Share2, Users } from "lucide-react";
import { shareStrings } from "@/lib/share/strings";
import { profileChecklist } from "@/lib/profile-completeness";
import { ProfileLock } from "@/components/profile-lock";
import { emailDailyLimitFor } from "@/lib/email-daily-limit";
import { brandNameFor } from "@/lib/marketing-send";
import { gameAdminStrings } from "@/lib/site-game/admin-strings";
import { auth } from "@/auth";

export default async function MarketingDashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  // ?segment=LAPSED opens the composer on that audience (from the customers page).
  searchParams: Promise<{ segment?: string }>;
}) {
  const { locale } = await params;
  const { segment } = await searchParams;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const t = await getTranslations("dashboard");
  const profile = await profileChecklist(owned.businessId);
  if (!profile.unlocked) {
    return <ProfileLock locale={locale} feature="marketing" isOwner={owned.isOwner} pct={profile.pct} checklist={profile.checklist} />;
  }
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return <ProLock locale={locale} feature="email" isOwner={owned.isOwner} />;

  // Scheduled campaigns whose time has come, in case the cron isn't set up.
  await sendDueCampaigns(owned.businessId).catch(() => 0);
  const [counts, business, loyaltyProgram, dailyLimit, session] = await Promise.all([
    segmentCounts(owned.businessId),
    prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { name: true, logoUrl: true, ownerId: true, ownEmailAllowed: true, marketingEmail: true, marketingEmailVerifiedAt: true } }),
    prisma.loyaltyProgram.findUnique({ where: { businessId: owned.businessId }, select: { pointsRequired: true, discountPercent: true } }),
    emailDailyLimitFor(owned.businessId),
    auth(),
  ]);
  // Several branches: emails can go out as the whole brand instead of this one.
  const branchCount = await prisma.business.count({ where: { ownerId: business.ownerId } });
  const brand = branchCount > 1 ? { name: await brandNameFor(business.ownerId), branchName: business.name } : null;

  return (
    <div className={`${siteSerif.variable} space-y-6`}>
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <div className="flex flex-wrap justify-end gap-2">
        <Link href="/business/dashboard/marketing/game" className="btn-outline !px-3 !py-1.5 text-xs">
          <Gift className="h-3.5 w-3.5" /> {gameAdminStrings(locale).nav}
        </Link>
        <Link href="/business/dashboard/marketing/share" className="btn-outline !px-3 !py-1.5 text-xs">
          <Share2 className="h-3.5 w-3.5" /> {shareStrings(locale).title}
        </Link>
        <Link href="/business/dashboard/marketing/affiliates" className="btn-outline !px-3 !py-1.5 text-xs">
          <Users className="h-3.5 w-3.5" /> {t("affiliatesPage.title")}
        </Link>
      </div>
      <MarketingStudio
        locale={locale}
        isOwner={owned.isOwner}
        initialCounts={counts}
        salon={business}
        initialSegment={isSegment(segment) ? segment : "ALL"}
        loyaltyProgram={loyaltyProgram}
        dailyLimit={dailyLimit}
        ownerEmail={owned.isOwner ? (session?.user?.email ?? "") : ""}
        brand={brand}
        ownEmail={business.ownEmailAllowed ? { email: business.marketingEmail, verified: !!business.marketingEmailVerifiedAt } : null}
      />
      <div id="vara-points" className="scroll-mt-24">
        <VaraPointsPanel locale={locale} />
      </div>
    </div>
  );
}
