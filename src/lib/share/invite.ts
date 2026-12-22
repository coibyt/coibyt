import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { activeShare, pointsBranchIds } from "@/lib/share/server";
import { brandOf, splitFor } from "@/lib/share/config";
import { SERVICE_TAIL } from "@/lib/share/short";
import { pickMedia } from "@/lib/share/media";
import { loadShareMedia } from "@/lib/share/media-server";

/** What a friend's invite shows: the salon, the service the sharer picked (if any) and the
 * friend's discount. The sharer's name never shows: the code is all a friend sees of them. */
export const loadInvite = cache(async (rawKey: string, tail?: string | null) => {
  const key = rawKey.slice(0, 16);
  if (!/^[A-Za-z0-9]{4,16}$/.test(key)) return null;
  const row = await prisma.shareCode.findUnique({ where: { linkKey: key }, select: { businessId: true, userId: true, code: true, sharerPercent: true } });
  if (!row) return null;
  const business = await prisma.business.findUnique({
    where: { id: row.businessId },
    select: { id: true, slug: true, name: true, city: true, addressLine: true, defaultLocale: true, logoUrl: true, coverUrl: true, status: true, landingPage: { select: { published: true, theme: true } } },
  });
  if (!business || business.status !== "APPROVED" || !business.landingPage?.published) return null;
  const [s, media, service] = await Promise.all([
    activeShare(business.id, { userId: row.userId }),
    loadShareMedia(business.id),
    tail && new RegExp(`^[a-z0-9]{${SERVICE_TAIL}}$`).test(tail)
      ? prisma.service.findFirst({
          where: { businessId: business.id, active: true, id: { endsWith: tail } },
          select: { id: true, name: true, priceCents: true, currency: true, durationMin: true, videoUrl: true, images: { select: { id: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }], take: 1 } },
        })
      : null,
  ]);
  // The invite is good at every branch: each with the same service there, matched by name.
  const plain = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const rows = s
    ? await prisma.business.findMany({
        where: { id: { in: await pointsBranchIds(business.id) }, status: "APPROVED", landingPage: { published: true } },
        select: { id: true, slug: true, name: true, addressLine: true, city: true, services: { where: service ? { active: true } : { id: "" }, select: { id: true, name: true, priceCents: true, currency: true } } },
        orderBy: { createdAt: "asc" },
      })
    : [];
  const branches = rows.map(({ services, ...b }) => ({ ...b, service: service ? (services.find((x) => x.id === service.id) ?? services.find((x) => plain(x.name) === plain(service.name)) ?? null) : null }));
  // The salon the invite is from comes first.
  branches.sort((a, b) => Number(b.id === business.id) - Number(a.id === business.id));
  const picked = pickMedia(media, service?.name);
  const ownVideo = service?.videoUrl && /\.(mp4|webm)(\?|$)|youtube\.com\/|youtu\.be\//i.test(service.videoUrl) ? service.videoUrl : null;
  return {
    key,
    // The service's own photo and video win over the salon's picks.
    image: service?.images[0] ? `/api/service-image/${service.images[0].id}` : picked.image,
    video: ownVideo ?? picked.video,
    // Good at every branch, so it speaks for all of them.
    business: branches.length > 1 ? { ...business, name: brandOf(branches.map((b) => b.name)).brand ?? business.name, addressLine: null, city: brandOf(branches.map((b) => b.name)).places.join(", ") } : business,
    branches,
    service,
    // With sharing off the page still leads to booking, just without a discount.
    friend: s ? splitFor(s, row.sharerPercent == null ? null : s.totalPercent - row.sharerPercent).friend : 0,
    code: s ? row.code : "",
  };
});
