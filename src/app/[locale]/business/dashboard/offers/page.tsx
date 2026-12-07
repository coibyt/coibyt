import { redirect } from "@/i18n/navigation";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { OffersList } from "@/components/offers/offers-list";
import { offerImageUrl, offerStats } from "@/lib/offers";
import { contentFor, readContent } from "@/lib/offers/types";

export const dynamic = "force-dynamic";

export default async function OffersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const [business, offers, firstService] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { slug: true } }),
    prisma.offerPage.findMany({
      where: { businessId: owned.businessId },
      orderBy: { createdAt: "desc" },
      include: { image: { select: { updatedAt: true } } },
    }),
    prisma.service.findFirst({ where: { businessId: owned.businessId, active: true }, select: { currency: true } }),
  ]);
  const stats = await offerStats(offers);
  const now = new Date();

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <OffersList
        locale={locale}
        readOnly={!owned.isOwner}
        businessSlug={business.slug}
        hasServices={!!firstService}
        currency={firstService?.currency ?? "EUR"}
        offers={offers.map((o) => {
          const c = contentFor(readContent(o.content), locale, o.defaultLocale);
          return {
            id: o.id,
            slug: o.slug,
            title: c?.title ?? o.slug,
            image: offerImageUrl(o),
            discountPercent: o.discountPercent,
            state: !o.published ? "draft" : o.endsAt && o.endsAt <= now ? "ended" : "live",
            endsAt: o.endsAt?.toISOString() ?? null,
            stats: stats.get(o.id)!,
          };
        })}
      />
    </div>
  );
}
