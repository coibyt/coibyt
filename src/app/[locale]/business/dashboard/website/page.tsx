import { redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { loadLandingEditor } from "@/lib/landing-editor-data";
import { listLibraryWebsites } from "@/lib/website-library";
import { foundingSeatsLeft } from "@/lib/website-plan";
import { LandingPublishCard } from "@/components/landing-publish-card";
import { LandingEditor } from "@/components/landing-editor";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { WebsiteExtrasCard } from "@/components/offers/website-extras-card";
import { WebsiteLibraryPicker } from "@/components/offers/website-library-picker";
import { WebsitePlanCard } from "@/components/website-plan-card";

// "My website": for a salon that started from a website template (its
// website plan is on). Only what editing that website needs: status and
// link, the plan, the text and photos of each section, extras, and
// switching to another template. Other salons use the landing page editor.
export default async function MyWebsitePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const business = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { slug: true, defaultCurrency: true },
  });
  const { landing, data } = await loadLandingEditor(owned.businessId);
  if (!landing.planUntil) {
    redirect({ href: "/business/dashboard/landing", locale });
    return null;
  }
  const library = owned.isOwner ? await listLibraryWebsites() : [];

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <LandingPublishCard slug={business.slug} initialPublished={landing.published} readOnly={!owned.isOwner} />
      {owned.isOwner && (
        <WebsitePlanCard
          locale={locale}
          until={landing.planUntil.toISOString()}
          currency={business.defaultCurrency === "VND" ? "VND" : "EUR"}
          seatsLeft={await foundingSeatsLeft()}
        />
      )}
      <LandingEditor key={landing.updatedAt.getTime()} landing={data} templateMode />
      {owned.isOwner && <WebsiteExtrasCard locale={locale} slug={business.slug} />}
      {owned.isOwner && (
        <WebsiteLibraryPicker locale={locale} websites={library.filter((w) => w.slug !== business.slug)} salonCurrency={business.defaultCurrency} />
      )}
    </div>
  );
}
