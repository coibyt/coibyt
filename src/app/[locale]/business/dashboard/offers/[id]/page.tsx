import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { OfferEditor } from "@/components/offers/offer-editor";
import { offerStats } from "@/lib/offers";
import { readContent } from "@/lib/offers/types";
import { isSiteTheme } from "@/lib/site-theme";

export const dynamic = "force-dynamic";

export default async function OfferEditPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const [offer, business, services] = await Promise.all([
    prisma.offerPage.findFirst({ where: { id, businessId: owned.businessId }, include: { image: { select: { updatedAt: true } } } }),
    prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { slug: true } }),
    prisma.service.findMany({
      where: { businessId: owned.businessId, active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true, name: true, priceCents: true, currency: true, durationMin: true },
    }),
  ]);
  if (!offer) notFound();
  const stats = (await offerStats([offer])).get(offer.id)!;

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <OfferEditor
        locale={locale}
        readOnly={!owned.isOwner}
        businessSlug={business.slug}
        services={services}
        stats={stats}
        initial={{
          id: offer.id,
          slug: offer.slug,
          published: offer.published,
          template: offer.template,
          theme: isSiteTheme(offer.theme) ? offer.theme : "ROSE",
          serviceId: offer.serviceId,
          discountPercent: offer.discountPercent,
          endsAt: offer.endsAt?.toISOString() ?? null,
          defaultLocale: offer.defaultLocale,
          content: readContent(offer.content),
          imageUrl: offer.imageUrl,
          uploadedImageUrl: offer.image ? `/api/offer-image/${offer.id}?v=${offer.image.updatedAt.getTime()}` : null,
          metaPixelId: offer.metaPixelId ?? "",
          tiktokPixelId: offer.tiktokPixelId ?? "",
          googleAdsId: offer.googleAdsId ?? "",
          googleAdsLabel: offer.googleAdsLabel ?? "",
          adSpend: offer.adSpendCents / 100,
        }}
      />
    </div>
  );
}
