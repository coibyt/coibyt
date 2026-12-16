import { redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { loadLandingEditor } from "@/lib/landing-editor-data";
import { listLibraryWebsites, salonLibraryGroup } from "@/lib/website-library";
import { businessWebsiteTier, foundingSeatsLeft, proUntil } from "@/lib/website-plan";
import { LandingPublishCard } from "@/components/landing-publish-card";
import { LandingEditor } from "@/components/landing-editor";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { WebsiteExtrasCard } from "@/components/offers/website-extras-card";
import { WebsiteLibraryPicker } from "@/components/offers/website-library-picker";
import { WebsitePlanCard } from "@/components/website-plan-card";
import { SalonGameCard } from "@/components/site-game/game-card";
import { WebsitePagesCard } from "@/components/website-pages-card";
import { activatePaidPlan, stripeReady } from "@/lib/website-plan-checkout";
import { CheckCircle2 } from "lucide-react";
import { safeBack } from "@/lib/site-page-editors";

// "My website": for a salon that started from a website template (its
// website plan is on). Only what editing that website needs: status and
// link, the plan, the text and photos of each section, extras, and
// switching to another template. Other salons use the landing page editor.
export default async function MyWebsitePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ paid?: string; back?: string }>;
}) {
  const { locale } = await params;
  const { paid, back: rawBack } = await searchParams;
  const back = safeBack(rawBack);
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const business = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { slug: true, defaultCurrency: true },
  });
  // Back from Stripe Checkout: add the paid months now (the webhook does the
  // same; whichever comes first adds them, once).
  const payment =
    paid && /^cs_[A-Za-z0-9_]+$/.test(paid) && stripeReady()
      ? await activatePaidPlan(paid, owned.businessId).catch(() => "IGNORED" as const)
      : null;
  const { landing, data } = await loadLandingEditor(owned.businessId);
  if (!landing.planUntil) {
    redirect({ href: back ? `/business/dashboard/landing?back=${encodeURIComponent(back)}` : "/business/dashboard/landing", locale });
    return null;
  }
  const [tier, until] = await Promise.all([businessWebsiteTier(owned.businessId), proUntil(owned.businessId)]);
  const library = owned.isOwner ? await listLibraryWebsites() : [];

  // For the template library: does the website already have words or
  // photos (then a new template only changes the design unless the owner
  // ticks more), and can the last template be undone?
  const undo = await prisma.landingPage
    .findUnique({ where: { businessId: owned.businessId }, select: { heroTitle: true, introText: true, previousAt: true, _count: { select: { images: true } } } })
    .then((l) => ({ hasContent: !!(l?.heroTitle || l?.introText || l?._count.images), at: l?.previousAt?.toISOString() ?? null }));
  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      {(payment === "ACTIVATED" || payment === "ALREADY") && (
        <p className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          {locale === "vi" ? "Đã thanh toán. Gói Pro đã được kích hoạt." : locale === "fi" ? "Maksu vastaanotettu. Pro-paketti on käytössä." : "Payment received. Pro is now active."}
        </p>
      )}
      <LandingPublishCard slug={business.slug} initialPublished={landing.published} readOnly={!owned.isOwner} />
      {owned.isOwner && <WebsitePagesCard businessId={owned.businessId} slug={business.slug} locale={locale} />}
      {owned.isOwner && <SalonGameCard businessId={owned.businessId} locale={locale} />}
      {owned.isOwner && tier !== "LEGACY" && (
        <WebsitePlanCard
          locale={locale}
          until={(until ?? landing.planUntil).toISOString()}
          currency={business.defaultCurrency === "VND" ? "VND" : "EUR"}
          seatsLeft={await foundingSeatsLeft()}
          canPayOnline={stripeReady()}
        />
      )}
      <LandingEditor key={landing.updatedAt.getTime()} landing={data} templateMode />
      {owned.isOwner && <WebsiteExtrasCard locale={locale} slug={business.slug} />}
      {owned.isOwner && (
        <WebsiteLibraryPicker
          locale={locale}
          websites={library.filter((w) => w.slug !== business.slug)}
          salonCurrency={business.defaultCurrency}
          hasOwnContent={undo.hasContent}
          undoAt={undo.at}
          ownGroup={await salonLibraryGroup(owned.businessId, library)}
        />
      )}
    </div>
  );
}
