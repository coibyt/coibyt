import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { landingPageSchema } from "@/lib/validations";
import { restoreLandingBackup, saveLandingBackup } from "@/lib/landing-backup";
import { formatMoney } from "@/lib/money";

/**
 * "Edit right on the website": the signed-in owner of a salon taps a text or
 * a photo on their own home page and changes it there. GET gives the current
 * words, POST saves the changes (keeping the previous version first, so it
 * can be undone), DELETE puts the previous version back. The salon is the one
 * whose website is open (by slug), checked against the signed-in owner.
 */

const TEXT_FIELDS = [
  "heroEyebrow",
  "heroTitle",
  "heroText",
  "heroButtonLabel",
  "introTitle",
  "introText",
  "introButtonLabel",
  "highlightsTitle",
  "servicesTitle",
  "galleryTitle",
] as const;
type TextField = (typeof TEXT_FIELDS)[number];

const MAX_IMAGE = 5 * 1024 * 1024;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const fieldsSchema = landingPageSchema.pick(Object.fromEntries(TEXT_FIELDS.map((f) => [f, true])) as Record<TextField, true>);
const highlightSchema = z.record(
  z.string(),
  z.object({ title: z.string().trim().min(1).max(150).optional(), description: z.string().max(2000).optional(), buttonLabel: z.string().max(60).optional() }),
);

async function ownedLanding(slug: string | null) {
  const session = await auth();
  if (!slug || !session?.user) return null;
  const business = await prisma.business.findUnique({ where: { slug }, select: { id: true, ownerId: true } });
  if (!business || business.ownerId !== session.user.id) return null;
  const landing = await prisma.landingPage.findUnique({
    where: { businessId: business.id },
    include: { highlights: { orderBy: [{ sortOrder: "asc" }, { id: "asc" }] } },
  });
  return landing ? { businessId: business.id, landing } : null;
}

const noStore = { headers: { "Cache-Control": "private, no-store" } };

export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const owned = await ownedLanding(params.get("slug"));
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { landing } = owned;
  const lang = params.get("lang") ?? "en";
  // Services are edited in the dashboard; the page only links each one there.
  const services = await prisma.service.findMany({
    where: { businessId: owned.businessId, active: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, name: true, durationMin: true, priceCents: true, currency: true },
  });
  return NextResponse.json(
    {
      businessId: owned.businessId,
      landingId: landing.id,
      services: services.map((s) => ({ id: s.id, name: s.name, durationMin: s.durationMin, price: formatMoney(s.priceCents, s.currency, lang) })),
      fields: Object.fromEntries(TEXT_FIELDS.map((f) => [f, landing[f] ?? ""])),
      highlights: landing.highlights.map((h) => ({ id: h.id, title: h.title, description: h.description ?? "", buttonLabel: h.buttonLabel ?? "" })),
      previousAt: landing.previousAt,
    },
    noStore,
  );
}

export async function POST(req: Request) {
  const form = await req.formData();
  const owned = await ownedLanding(String(form.get("slug") ?? ""));
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { landing } = owned;

  let fieldsRaw: unknown;
  let highlightsRaw: unknown;
  try {
    fieldsRaw = JSON.parse(String(form.get("fields") ?? "{}"));
    highlightsRaw = JSON.parse(String(form.get("highlights") ?? "{}"));
  } catch {
    return NextResponse.json({ error: "BAD_JSON" }, { status: 400 });
  }
  const fields = fieldsSchema.safeParse(fieldsRaw);
  const highlights = highlightSchema.safeParse(highlightsRaw);
  if (!fields.success || !highlights.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });

  const ownHighlights = new Set(landing.highlights.map((h) => h.id));
  if (Object.keys(highlights.data).some((id) => !ownHighlights.has(id))) return NextResponse.json({ error: "INVALID" }, { status: 400 });

  // Photos: form entries "img:<slot>" for the hero slides, the intro, the
  // gallery and the highlights of this landing page.
  const images: { slot: string; data: Buffer; mimeType: string }[] = [];
  for (const [key, value] of form.entries()) {
    if (!key.startsWith("img:")) continue;
    const slot = key.slice(4);
    const fixed = slot === "hero" || slot === "intro" || /^hero-slide-[0-4]$/.test(slot) || /^gallery-[0-7]$/.test(slot);
    if (!fixed && !ownHighlights.has(slot)) return NextResponse.json({ error: "INVALID_SLOT" }, { status: 400 });
    if (!(value instanceof File)) return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
    if (value.size > MAX_IMAGE) return NextResponse.json({ error: "FILE_TOO_LARGE" }, { status: 400 });
    if (!IMAGE_TYPES.has(value.type)) return NextResponse.json({ error: "UNSUPPORTED_TYPE" }, { status: 400 });
    images.push({ slot, data: Buffer.from(await value.arrayBuffer()), mimeType: value.type });
  }

  const hasFields = Object.keys(fields.data).length > 0;
  if (!hasFields && Object.keys(highlights.data).length === 0 && images.length === 0) return NextResponse.json({ ok: true });

  await saveLandingBackup(landing.id);
  await prisma.$transaction([
    ...(hasFields ? [prisma.landingPage.update({ where: { id: landing.id }, data: fields.data })] : []),
    ...Object.entries(highlights.data).map(([id, data]) => prisma.landingHighlight.update({ where: { id }, data })),
    ...images.map((img) =>
      prisma.landingImage.upsert({
        where: { landingPageId_slot: { landingPageId: landing.id, slot: img.slot } },
        update: { data: img.data, mimeType: img.mimeType },
        create: { landingPageId: landing.id, slot: img.slot, data: img.data, mimeType: img.mimeType },
      }),
    ),
  ]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const owned = await ownedLanding(new URL(req.url).searchParams.get("slug"));
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const ok = await restoreLandingBackup(owned.businessId);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
