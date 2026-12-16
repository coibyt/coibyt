import { Sparkles } from "lucide-react";
import { Link, redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { loadLandingEditor } from "@/lib/landing-editor-data";
import { LandingPublishCard } from "@/components/landing-publish-card";
import { LandingEditor } from "@/components/landing-editor";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { LandingTemplatePicker } from "@/components/offers/landing-template-picker";
import { WebsiteExtrasCard } from "@/components/offers/website-extras-card";
import { SalonGameCard } from "@/components/site-game/game-card";
import { WebsitePagesCard } from "@/components/website-pages-card";
import { WebsitePlanCard } from "@/components/website-plan-card";
import { businessWebsiteTier, foundingSeatsLeft, proUntil } from "@/lib/website-plan";
import { stripeReady } from "@/lib/website-plan-checkout";
import { safeBack } from "@/lib/site-page-editors";

const INVITE = {
  vi: ["Muốn một website hoàn chỉnh?", "Chọn một website mẫu: thiết kế, chữ, ảnh và dịch vụ có sẵn, bạn chỉ cần sửa lại cho tiệm.", "Xem website mẫu"],
  en: ["Want a complete website?", "Pick a website template: design, text, photos and services ready, you only adjust them for your salon.", "See website templates"],
  fi: ["Haluatko valmiin verkkosivun?", "Valitse valmis sivustopohja: ulkoasu, tekstit, kuvat ja palvelut valmiina, muokkaat vain omaksesi.", "Katso valmiit sivustot"],
};

// The salon's own landing page, built section by section. A salon on a
// website template edits its site on "My website" (/business/dashboard/website).
export default async function LandingDashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ back?: string }>;
}) {
  const { locale } = await params;
  const back = safeBack((await searchParams).back);
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const business = await prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { slug: true, defaultCurrency: true } });
  const { landing, data } = await loadLandingEditor(owned.businessId);
  if (landing.planUntil) {
    redirect({ href: back ? `/business/dashboard/website?back=${encodeURIComponent(back)}` : "/business/dashboard/website", locale });
    return null;
  }
  // A salon from after the plan began, without a website template: its plan shows here.
  const [tier, until] = await Promise.all([businessWebsiteTier(owned.businessId), proUntil(owned.businessId)]);
  const [inviteTitle, inviteText, inviteButton] = INVITE[locale as keyof typeof INVITE] ?? INVITE.en;

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <LandingPublishCard slug={business.slug} initialPublished={landing.published} readOnly={!owned.isOwner} />
      {owned.isOwner && <WebsitePagesCard businessId={owned.businessId} slug={business.slug} locale={locale} />}
      {owned.isOwner && until && tier !== "LEGACY" && (
        <WebsitePlanCard locale={locale} until={until.toISOString()} currency={business.defaultCurrency === "VND" ? "VND" : "EUR"} seatsLeft={await foundingSeatsLeft()} canPayOnline={stripeReady()} />
      )}
      {owned.isOwner && <SalonGameCard businessId={owned.businessId} locale={locale} />}
      {owned.isOwner && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fbf6ea] to-white p-5 sm:p-6">
          <div className="max-w-xl">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
              <Sparkles className="h-5 w-5 text-[#b08a3e]" />
              {inviteTitle}
            </h2>
            <p className="mt-1 text-sm text-ink-700">{inviteText}</p>
          </div>
          <Link href="/website" className="rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
            {inviteButton}
          </Link>
        </section>
      )}
      {owned.isOwner && <LandingTemplatePicker locale={locale} />}
      <LandingEditor key={landing.updatedAt.getTime()} landing={data} />
      {owned.isOwner && <WebsiteExtrasCard locale={locale} slug={business.slug} />}
    </div>
  );
}
