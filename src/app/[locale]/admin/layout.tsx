import { auth } from "@/auth";
import { redirect } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { adminSupportUnreadCount } from "@/lib/support";
import { waitingClaims } from "@/lib/claims/server";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();
  const t = await getTranslations("admin");

  if (session?.user?.role !== "ADMIN") redirect({ href: "/", locale });

  const links = [
    { href: "/admin", label: t("pendingBusinesses") },
    { href: "/admin/businesses", label: t("allBusinesses") },
    { href: "/admin/categories", label: t("categories") },
    { href: "/admin/platform-affiliates", label: t("platformAffiliatesPage.title") },
    { href: "/admin/ringtones", label: locale === "vi" ? "Nhạc chuông" : locale === "fi" ? "Soittoäänet" : "Ringtones" },
    { href: "/admin/telegram", label: "Bot Telegram" },
    { href: "/admin/site-theme", label: locale === "vi" ? "Giao diện mùa lễ" : locale === "fi" ? "Juhlapyhien ilme" : "Holiday look" },
    { href: "/admin/marketing-email", label: locale === "vi" ? "Hộp thư email marketing" : locale === "fi" ? "Markkinoinnin postilaatikko" : "Marketing mailbox" },
    { href: "/admin/vara-points", label: locale === "vi" ? "Điểm Vara & email" : locale === "fi" ? "Vara-pisteet ja sähköposti" : "Vara points & email" },
    { href: "/admin/loyalty-lite", label: locale === "vi" ? "Thẻ tích điểm miễn phí" : locale === "fi" ? "Ilmaiset kanta-asiakaskortit" : "Free loyalty cards" },
    {
      href: "/admin/listing-claims",
      label: locale === "vi" ? "Nhận trang tiệm" : locale === "fi" ? "Sivujen hallintapyynnöt" : "Salon page requests",
      badge: await waitingClaims(),
    },
    {
      href: "/admin/listing-reviews",
      label: locale === "vi" ? "Đánh giá tiệm" : locale === "fi" ? "Salonkiarvostelut" : "Salon reviews",
      badge: await prisma.listingReview.count({ where: { flaggedAt: { not: null } } }),
    },
    {
      href: "/admin/grocery-tips",
      label: locale === "vi" ? "Siêu thị châu Á: tin khách góp" : locale === "fi" ? "Aasialaiset ruokakaupat: vinkit" : "Asian groceries: visitors' tips",
      badge: await prisma.listingReview.count({ where: { listingId: { startsWith: "shoptip:" }, status: "PENDING" } }),
    },
    {
      href: "/admin/listing-reports",
      label: locale === "vi" ? "Báo tiệm đóng cửa" : locale === "fi" ? "Ilmoitukset suljetuista" : "Closed-salon reports",
      badge: (await prisma.listingReport.groupBy({ by: ["listingId"], where: { handledAt: null } })).length,
    },
    {
      href: "/admin/market",
      label: "Salon Market",
      badge: await prisma.marketAd.count({ where: { OR: [{ status: "PENDING" }, { flaggedAt: { not: null } }] } }),
    },
    { href: "/admin/wiki-areas", label: locale === "vi" ? "Bài viết theo khu vực" : locale === "fi" ? "Alueartikkelit" : "Area articles" },
    {
      href: "/admin/website-requests",
      label: locale === "vi" ? "Website & mã quà tặng" : locale === "fi" ? "Sivustot ja lahjakoodit" : "Websites & gift codes",
      badge: (await prisma.websiteRequest.count({ where: { status: "NEW" } })) + (await prisma.siteDomain.count({ where: { status: "PENDING" } })),
    },
    { href: "/admin/estate", label: "VaraaAi Estate" },
    { href: "/admin/academy", label: locale === "vi" ? "Học viện: người học" : locale === "fi" ? "Akatemian opiskelijat" : "Academy learners" },
    { href: "/admin/paid-academy", label: locale === "vi" ? "Học viện trả phí" : locale === "fi" ? "Maksulliset kurssit" : "Paid courses" },
    { href: "/admin/lucky-wheel", label: locale === "vi" ? "Vòng quay may mắn" : locale === "fi" ? "Onnenpyörä" : "Lucky wheel" },
    { href: "/admin/salon-games", label: locale === "vi" ? "Mini game của tiệm" : locale === "fi" ? "Salonkien pelit" : "Salon games" },
    {
      href: "/admin/support",
      label: "Hỗ trợ",
      badge: await adminSupportUnreadCount(),
    },
  ];

  return (
    <div className="container grid grid-cols-1 gap-8 py-10 md:grid-cols-[220px_minmax(0,1fr)]">
      <DashboardSidebar links={links} title={t("title")} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
