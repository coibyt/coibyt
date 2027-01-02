import { OVERVIEW_HREF, ownerNavGroups } from "@/lib/dashboard-nav-groups";
import { EmailVerifyBanner } from "@/components/email-verify-banner";
import { auth } from "@/auth";
import { offersStrings } from "@/lib/offers/dashboard-strings";
import { prisma } from "@/lib/prisma";
import { FEATURE_HREF, LIFE_FEATURES, visibleLifeFeatures } from "@/lib/life/features";
import { ADMIN_ACT_COOKIE, getBusinessAccess, listOwnedBusinesses } from "@/lib/current-business";
import { cookies } from "next/headers";
import { BranchSwitcher } from "@/components/branch-switcher";
import { staffBranches } from "@/lib/staff-branches";
import { ownerSupportUnreadCount } from "@/lib/support";
import { redirect } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { PendingBanner } from "@/components/pending-banner";
import { openWaitingSalons } from "@/lib/approve-business";
import { DashboardBody } from "@/components/dashboard-body";
import { DashboardShell } from "@/components/dashboard-shell";
import { DashboardSupportWidget } from "@/components/dashboard-support-widget";
import { BookingAlarm } from "@/components/booking-alarm";
import { incomeStrings } from "@/lib/income-strings";
import { IncomeReminderAlarm } from "@/components/income-reminder-alarm";
import { teamCounts } from "@/lib/team";
import { teamStrings } from "@/lib/team-strings";
import { inventoryStrings } from "@/lib/inventory-strings";
import { profileChecklist } from "@/lib/profile-completeness";
import { newWaitlistCount } from "@/lib/waitlist";
import { academyStrings } from "@/lib/academy/strings";
import { ownerBranchColors } from "@/lib/branch-colors-server";
import { Suspense } from "react";
import { BackToSite } from "@/components/back-to-site";
import { articleStrings } from "@/lib/article-strings";
import { weekScheduleBanner } from "@/lib/week-schedule";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";
import { WeekBanner } from "@/components/week-schedule/week-banner";

export default async function BusinessDashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const access = await getBusinessAccess();
  const t = await getTranslations("business");
  const tSupport = await getTranslations("support");
  const tDash = await getTranslations("dashboard");

  if (!access) {
    redirect({ href: "/business/apply", locale });
    return;
  }

  const { business, isOwner, permissions, viewOnlyEverywhere } = access;
  // A "view all pages, read-only" staff member sees these links too — Staff
  // management, Settings and Support stay owner-only regardless (see
  // requireOwnerOrReadOnlyViewer).
  const canViewReadOnlyPages = isOwner || viewOnlyEverywhere;

  const session = await auth();
  // Owners switch between their branches; staff between the branches they
  // work at (Staff.branchGroup).
  const branches = !session?.user
    ? []
    : isOwner
      ? (await listOwnedBusinesses(session.user.id)).map((b) => ({ id: b.id, name: b.name }))
      : await staffBranches(session.user.id);
  // Each branch's colour, when the owner has several (Settings › Branches).
  const branchColor = (await ownerBranchColors(business.ownerId)).find((b) => b.id === business.id)?.color ?? null;
  const switcher =
    branches.length > 1 ? (
      <BranchSwitcher branches={branches} activeId={business.id} locale={locale} color={branchColor} />
    ) : null;

  // Signed up before salons opened by themselves: it opens now.
  const opened = business.status === "PENDING" && (await openWaitingSalons(business.ownerId)) > 0;
  if (business.status !== "APPROVED" && !opened) {
    const user = session?.user
      ? await prisma.user.findUnique({
          where: { id: session.user.id },
          select: { emailVerified: true },
        })
      : null;
    return (
      <div className="container max-w-lg py-16">
        {switcher && <div className="mb-4">{switcher}</div>}
        <PendingBanner status={business.status} emailVerified={!!user?.emailVerified} />
      </div>
    );
  }

  // Team hub: chat, notices and training — for everyone with a login.
  const team = session?.user ? await teamCounts(session.user.id, business.id, isOwner) : null;
  // Loyalty and marketing open once the salon profile is complete enough.
  const locked = !(await profileChecklist(business.id)).unlocked;
  // The owner's email is not verified yet (a website-template signup goes
  // live before that): the red reminder on every dashboard page.
  const ownerUnverified =
    isOwner && session?.user
      ? await prisma.user
          .findUnique({ where: { id: session.user.id }, select: { email: true, emailVerified: true } })
          .then((u) => (u && !u.emailVerified ? u.email : null))
      : null;
  // VaraaAi Life pages only for the salon's own sector, the ones it turned
  // on in Settings and the ones it already uses (src/lib/life/features.ts).
  const lifeOn = await visibleLifeFeatures(business.id);
  // Weekly schedule: what the staff member owes, or what waits for the owner.
  const weekBanner = session?.user ? await weekScheduleBanner(session.user.id, isOwner, business) : null;
  const onWebsitePlan = !!(await prisma.landingPage.findUnique({ where: { businessId: business.id }, select: { planUntil: true } }))?.planUntil;

  const links = [
    { href: OVERVIEW_HREF, label: t("overview") },
    ...(team
      ? [{ href: "/business/dashboard/utilities", label: teamStrings(locale).nav, badge: team.chat + team.announcements + team.training + team.support }]
      : []),
    ...(isOwner ? [{ href: "/market/new", label: locale === "vi" ? "Đăng tin: tuyển thợ, sang tiệm" : locale === "fi" ? "Ilmoita: työpaikat, tavarat" : "Post an ad: jobs, equipment" }] : []),
    ...(isOwner || permissions.services
      ? [{ href: "/business/dashboard/services", label: t("services") }]
      : []),
    ...(isOwner || permissions.products
      ? [{ href: "/business/dashboard/products", label: t("products") }]
      : []),
    ...(isOwner || permissions.products
      ? [{ href: "/business/dashboard/orders", label: tDash("ordersPage.nav") }]
      : []),
    ...(isOwner || access.canUseInventory || viewOnlyEverywhere
      ? [{ href: "/business/dashboard/inventory", label: inventoryStrings(locale).nav }]
      : []),
    ...(isOwner ? [{ href: "/business/dashboard/staff", label: t("staff") }] : []),
    // Weekly schedule: the owner always (the switch lives there), staff once it is on.
    ...(isOwner || (access.staffId && business.weeklyScheduleOn)
      ? [
          {
            href: "/business/dashboard/schedule",
            label: weekScheduleStrings(locale).nav,
            badge: weekBanner?.kind === "owner" ? weekBanner.n : weekBanner?.kind === "ask" ? 1 : 0,
          },
        ]
      : []),
    ...(canViewReadOnlyPages ? [{ href: "/business/dashboard/fanpage", label: t("fanpage") }] : []),
    ...(canViewReadOnlyPages ? [{ href: "/business/dashboard/news", label: articleStrings(locale).title }] : []),
    // A salon on a website template edits it on "My website"; others build a landing page.
    ...(canViewReadOnlyPages
      ? [
          onWebsitePlan
            ? { href: "/business/dashboard/website", label: locale === "vi" ? "Website của tôi" : locale === "fi" ? "Oma verkkosivu" : "My website" }
            : { href: "/business/dashboard/landing", label: tDash("landing.nav") },
        ]
      : []),
    ...(canViewReadOnlyPages ? [{ href: "/business/dashboard/offers", label: offersStrings(locale).nav }] : []),
    ...(canViewReadOnlyPages ? [{ href: "/business/dashboard/marketing", label: tDash("marketing.nav"), locked }] : []),
    ...(canViewReadOnlyPages ? [{ href: "/business/dashboard/gift-cards", label: tDash("giftCards.nav") }] : []),
    // Staff who work with bookings scan loyalty cards and issue new ones.
    ...(canViewReadOnlyPages || permissions.bookings
      ? [{ href: "/business/dashboard/loyalty", label: tDash("loyalty.nav"), locked }]
      : []),
    // The badge: customers who joined the wait list since the owner last looked.
    ...(isOwner || permissions.bookings
      ? [{ href: "/business/dashboard/bookings", label: t("bookings"), badge: await newWaitlistCount(business.id, business.waitlistSeenAt) }]
      : []),
    // Income reports: the owner approves everyone's, staff see their own.
    ...(isOwner
      ? [
          {
            href: "/business/dashboard/income",
            label: incomeStrings(locale).ownerEyebrow,
            badge: await prisma.staffIncomeReport.count({ where: { businessId: business.id, status: "PENDING" } }),
          },
        ]
      : access.staffId
        ? [
            {
              href: "/business/dashboard/income",
              label: incomeStrings(locale).staffEyebrow,
              // Reports the owner sent back for fixing.
              badge: await prisma.staffIncomeReport.count({ where: { staffId: access.staffId, status: "REJECTED" } }),
            },
          ]
        : []),
    // Học viện: video lessons on using VaraaAi and on the craft — for the owner and every staff member.
    { href: "/business/dashboard/academy", label: academyStrings(locale).back },
    ...(isOwner || permissions.customers
      ? [{ href: "/business/dashboard/customers", label: t("customers") }]
      : []),
    ...(isOwner || permissions.customers
      ? [{ href: "/business/dashboard/messages", label: t("messages") }]
      : []),
    ...(isOwner || permissions.hours
      ? [{ href: "/business/dashboard/hours", label: t("hours") }]
      : []),
    // VaraaAi Life pages, filtered by lifeOn above.
    ...(isOwner || permissions.services
      ? [
          ...[
            { href: "/business/dashboard/tables", label: locale === "vi" ? "Đặt bàn" : locale === "fi" ? "Pöytävaraukset" : "Table bookings" },
            { href: "/business/dashboard/courts", label: locale === "vi" ? "Sân & phòng" : locale === "fi" ? "Kentät & tilat" : "Courts & rooms" },
            { href: "/business/dashboard/stays", label: locale === "vi" ? "Khách sạn thú cưng" : locale === "fi" ? "Lemmikkihoitola" : "Pet hotel" },
            { href: "/business/dashboard/at-home", label: locale === "vi" ? "Dịch vụ tại nhà" : locale === "fi" ? "Kotikäynnit" : "At-home services" },
            { href: "/business/dashboard/classes", label: locale === "vi" ? "Lớp nhóm" : locale === "fi" ? "Ryhmätunnit" : "Group classes" },
          ].filter((l) => LIFE_FEATURES.some((f) => FEATURE_HREF[f] === l.href && lifeOn.has(f))),
        ]
      : []),
    ...(isOwner || permissions.reviews
      ? [{ href: "/business/dashboard/reviews", label: t("reviews") }]
      : []),
    ...(isOwner ? [{ href: "/business/dashboard/settings", label: t("settings") }] : []),
    ...(isOwner
      ? [
          {
            href: "/business/dashboard/support",
            label: tSupport("nav"),
            badge: session?.user ? await ownerSupportUnreadCount(session.user.id) : 0,
          },
        ]
      : []),
  ];

  return (
    <DashboardShell>
      <DashboardSidebar links={links} groups={isOwner ? ownerNavGroups(links, locale) : undefined} title={t("dashboardTitle")} />
      <DashboardBody switcher={switcher} branchColor={branchColor}>
        <div key={business.id} className="contents">
          {session?.user?.role === "ADMIN" && (await cookies()).get(ADMIN_ACT_COOKIE)?.value === business.id && (
            <a href={`/admin/website-requests`} className="mb-4 block rounded-2xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-900">
              VaraaAi đang làm website hộ: {business.name}. Bấm để quay lại trang quản trị và thoát.
            </a>
          )}
          {ownerUnverified && <EmailVerifyBanner locale={locale} email={ownerUnverified} className="mb-4" />}
          {weekBanner && <WeekBanner key={weekBanner.kind} banner={weekBanner} locale={locale} />}
          {isOwner && (
            <Suspense fallback={null}>
              <BackToSite locale={locale} />
            </Suspense>
          )}
          {children}
        </div>
      </DashboardBody>
      {/* Owners and staff alike: support chat and the same-day booking alarm. */}
      <DashboardSupportWidget locale={locale} />
      <BookingAlarm
        locale={locale}
        staffAlarm={isOwner ? undefined : { on: business.staffAlarmOn, changedAt: business.staffAlarmChangedAt?.toISOString() ?? null }}
      />
      {/* Staff with bookings not reported 24 hours after they ended, when the
          owner has income report reminders on. */}
      {!isOwner && access.staffId && business.incomeRemindersSince && <IncomeReminderAlarm locale={locale} />}
    </DashboardShell>
  );
}
