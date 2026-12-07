import { prisma } from "@/lib/prisma";

import { PIXEL_PATTERNS } from "./pixel-patterns";

export { PIXEL_PATTERNS };

export function cleanPixel(key: keyof typeof PIXEL_PATTERNS, v: unknown): string | null {
  const s = typeof v === "string" ? v.trim() : "";
  return s && PIXEL_PATTERNS[key].test(s) ? s : null;
}

export function offerPath(businessSlug: string, offerSlug: string) {
  return `/site/${businessSlug}/o/${offerSlug}`;
}

/** The photo shown on the offer: an uploaded one, else the template photo. */
export function offerImageUrl(o: { id: string; imageUrl: string | null; image?: { updatedAt: Date } | null }) {
  if (o.image) return `/api/offer-image/${o.id}?v=${o.image.updatedAt.getTime()}`;
  return o.imageUrl;
}

export interface OfferStats {
  views: number;
  bookings: number;
  revenueCents: number;
  adSpendCents: number;
  /** Bookings per view, 0–100. */
  conversionPct: number;
  /** Ad spend per booking, null with no bookings or no spend. */
  costPerBookingCents: number | null;
}

/** Bookings each offer page brought (cancelled ones left out). */
export async function offerStats(offers: { id: string; views: number; adSpendCents: number }[]): Promise<Map<string, OfferStats>> {
  const ids = offers.map((o) => o.id);
  const rows = ids.length
    ? await prisma.booking.groupBy({
        by: ["offerPageId"],
        where: { offerPageId: { in: ids }, status: { notIn: ["CANCELLED"] } },
        _count: { _all: true },
        _sum: { priceCents: true },
      })
    : [];
  const byId = new Map(rows.map((r) => [r.offerPageId, r]));
  return new Map(
    offers.map((o) => {
      const r = byId.get(o.id);
      const bookings = r?._count._all ?? 0;
      return [
        o.id,
        {
          views: o.views,
          bookings,
          revenueCents: r?._sum.priceCents ?? 0,
          adSpendCents: o.adSpendCents,
          conversionPct: o.views > 0 ? Math.round((bookings / o.views) * 1000) / 10 : 0,
          costPerBookingCents: bookings > 0 && o.adSpendCents > 0 ? Math.round(o.adSpendCents / bookings) : null,
        },
      ];
    })
  );
}
