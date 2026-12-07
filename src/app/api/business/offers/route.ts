import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { addDays } from "date-fns";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { TEMPLATES, guessTemplate, isTemplateKey, templateOffer } from "@/lib/offers/templates";
import { slugify } from "@/lib/offers/types";

/** Creates a new offer page from an industry template, as an unpublished
 * draft the owner then edits. Pixel ids are copied from the salon's latest
 * offer so they only have to be typed once. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { template?: string; serviceId?: string; discountPercent?: number };

  const business = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { name: true, city: true, defaultLocale: true },
  });
  const service = body.serviceId
    ? await prisma.service.findFirst({ where: { id: body.serviceId, businessId: owned.businessId, active: true }, select: { id: true, name: true } })
    : await prisma.service.findFirst({ where: { businessId: owned.businessId, active: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { id: true, name: true } });

  const template = isTemplateKey(body.template) ? body.template : guessTemplate(`${service?.name ?? ""} ${business.name}`);
  const pct = Math.min(90, Math.max(0, Math.round(Number(body.discountPercent ?? 20)) || 0));
  const vars = { name: business.name, city: business.city ?? "", service: service?.name ?? "", pct };
  // Template text exists in vi/en/fi/de; other languages are added with "AI translate".
  const locales = Array.from(new Set([business.defaultLocale, "en"])).filter((l) => TEMPLATES[template].offer[l]);
  const mainLocale = locales[0] ?? "en";
  const content = Object.fromEntries(locales.map((l) => [l, { ...templateOffer(template, l, vars) }])) as Prisma.InputJsonObject;

  const base = slugify(`${service?.name ?? "uu-dai"}-${pct ? `giam-${pct}` : ""}`);
  let slug = base;
  for (let i = 2; await prisma.offerPage.findUnique({ where: { businessId_slug: { businessId: owned.businessId, slug } } }); i++) slug = `${base}-${i}`;

  const last = await prisma.offerPage.findFirst({
    where: { businessId: owned.businessId },
    orderBy: { createdAt: "desc" },
    select: { metaPixelId: true, tiktokPixelId: true, googleAdsId: true, googleAdsLabel: true },
  });

  const offer = await prisma.offerPage.create({
    data: {
      businessId: owned.businessId,
      slug,
      template,
      theme: TEMPLATES[template].theme,
      serviceId: service?.id ?? null,
      discountPercent: pct,
      endsAt: addDays(new Date(), 7),
      defaultLocale: mainLocale,
      content,
      imageUrl: TEMPLATES[template].hero,
      ...(last ?? {}),
    },
    select: { id: true },
  });
  return NextResponse.json({ id: offer.id });
}
