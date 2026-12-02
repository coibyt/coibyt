// VaraaAi salons of a market as map markers (dark price pins), for the
// directory maps: a visitor looking at any salon also sees the VaraaAi
// salons nearby with their prices.
import { prisma } from "@/lib/prisma";
import type { MapBusiness } from "@/components/search-map";
import { SERVICE_EXCLUDE, SERVICE_MATCH, kindOf, type Market } from "@/lib/listings";

export async function varaaaiMapBusinesses(m: Market, service: string | null): Promise<MapBusiness[]> {
  const slugs = Object.values(m.varaaai).flat();
  if (slugs.length === 0) return [];
  const kind = service ? kindOf(m, service) : null;
  const rows = await prisma.business.findMany({
    where: { slug: { in: slugs }, status: "APPROVED", lat: { not: null }, lng: { not: null } },
    select: {
      id: true,
      slug: true,
      name: true,
      lat: true,
      lng: true,
      coverUrl: true,
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
      services: { where: { active: true, currency: m.currency }, select: { name: true, priceCents: true } },
    },
  });
  return rows.flatMap((r) => {
    const prices = r.services.filter((s) => !kind || (SERVICE_MATCH[kind].test(s.name) && !SERVICE_EXCLUDE[kind].test(s.name))).map((s) => s.priceCents);
    if (kind && prices.length === 0) return [];
    return [
      {
        id: r.slug,
        slug: r.slug,
        name: r.name,
        lat: r.lat as number,
        lng: r.lng as number,
        minPriceCents: prices.length ? Math.min(...prices) : null,
        currency: m.currency,
        coverUrl: r.coverUrl,
        avgRating: r.reviews.length ? r.reviews.reduce((s, x) => s + x.rating, 0) / r.reviews.length : null,
      },
    ];
  });
}
