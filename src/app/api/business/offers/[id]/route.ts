import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { cleanPixel } from "@/lib/offers";
import { readContent, slugify } from "@/lib/offers/types";
import { isTemplateKey } from "@/lib/offers/templates";
import { isSiteTheme } from "@/lib/site-theme";
import { isValidLocale } from "@/i18n/is-valid-locale";

async function ownOffer(id: string) {
  const owned = await requireOwnerOnly();
  if (!owned) return null;
  return prisma.offerPage.findFirst({ where: { id, businessId: owned.businessId } });
}

/** Saves the editor's fields. Every field is optional; only valid values are kept. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const offer = await ownOffer(id);
  if (!offer) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const data: Record<string, unknown> = {};

  if (typeof b.published === "boolean") data.published = b.published;
  if (isTemplateKey(b.template)) data.template = b.template;
  if (isSiteTheme(b.theme)) data.theme = b.theme;
  if (typeof b.discountPercent === "number") data.discountPercent = Math.min(90, Math.max(0, Math.round(b.discountPercent)));
  if (b.endsAt === null) data.endsAt = null;
  else if (typeof b.endsAt === "string" && !Number.isNaN(Date.parse(b.endsAt))) data.endsAt = new Date(b.endsAt);
  if (typeof b.defaultLocale === "string" && isValidLocale(b.defaultLocale)) data.defaultLocale = b.defaultLocale;
  if (b.content && typeof b.content === "object") {
    const map = readContent(b.content);
    for (const k of Object.keys(map)) if (!isValidLocale(k)) delete map[k];
    data.content = map;
  }
  if (typeof b.imageUrl === "string" && /^\/templates\/[a-z]+\/[\w-]+\.jpg$/.test(b.imageUrl)) data.imageUrl = b.imageUrl;
  if (typeof b.adSpend === "number" && b.adSpend >= 0) data.adSpendCents = Math.round(b.adSpend * 100);
  for (const k of ["metaPixelId", "tiktokPixelId", "googleAdsId", "googleAdsLabel"] as const) {
    if (k in b) data[k] = cleanPixel(k, b[k]);
  }
  if (typeof b.serviceId === "string") {
    const s = await prisma.service.findFirst({ where: { id: b.serviceId, businessId: offer.businessId, active: true }, select: { id: true } });
    if (s) data.serviceId = s.id;
  }
  if (typeof b.slug === "string") {
    const slug = slugify(b.slug);
    if (slug !== offer.slug) {
      const taken = await prisma.offerPage.findUnique({ where: { businessId_slug: { businessId: offer.businessId, slug } } });
      if (taken) return NextResponse.json({ error: "SLUG_TAKEN" }, { status: 409 });
      data.slug = slug;
    }
  }

  const updated = await prisma.offerPage.update({ where: { id }, data, select: { slug: true } });
  return NextResponse.json({ ok: true, slug: updated.slug });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const offer = await ownOffer(id);
  if (!offer) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  await prisma.offerPage.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
