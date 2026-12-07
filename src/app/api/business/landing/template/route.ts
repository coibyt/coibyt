import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/seo";
import { TEMPLATES, isTemplateKey, templateSite } from "@/lib/offers/templates";

async function templatePhoto(url: string): Promise<Buffer | null> {
  try {
    return await readFile(path.join(process.cwd(), "public", url));
  } catch {
    try {
      const res = await fetch(`${SITE}${url}`);
      return res.ok ? Buffer.from(await res.arrayBuffer()) : null;
    } catch {
      return null;
    }
  }
}

/** Applies an industry template to the salon's website: colours, the hero,
 * intro and highlight texts (in the salon's main language, with its name and
 * city filled in) and the template photos — photos only go into empty
 * slots, so the salon's own pictures are never replaced. Services, prices,
 * team and reviews already come from the salon's own data. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { template?: string };
  if (!isTemplateKey(body.template)) return NextResponse.json({ error: "INVALID_TEMPLATE" }, { status: 400 });
  const key = body.template;
  const tpl = TEMPLATES[key];

  const business = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { name: true, city: true, defaultLocale: true },
  });
  const text = templateSite(key, business.defaultLocale, { name: business.name, city: business.city ?? "" });

  const landing = await prisma.landingPage.upsert({
    where: { businessId: owned.businessId },
    update: {},
    create: { businessId: owned.businessId },
    include: { images: { select: { slot: true } } },
  });

  await prisma.$transaction([
    prisma.landingPage.update({
      where: { id: landing.id },
      data: {
        theme: tpl.theme,
        heroLayout: "FULL",
        heroEyebrow: text.eyebrow,
        heroTitle: text.heroTitle,
        heroText: text.heroText,
        heroButtonTarget: "BOOKING",
        introEnabled: true,
        introLayout: "IMAGE_LEFT",
        introTitle: text.introTitle,
        introText: text.introText,
        introButtonTarget: "BOOKING",
        highlightsEnabled: true,
        galleryEnabled: true,
      },
    }),
    prisma.landingHighlight.deleteMany({ where: { landingPageId: landing.id } }),
    prisma.landingHighlight.createMany({
      data: text.highlights.map((h, i) => ({ landingPageId: landing.id, sortOrder: i, title: h.title, description: h.description, buttonTarget: "BOOKING" })),
    }),
  ]);

  const have = new Set(landing.images.map((i) => i.slot));
  const hasHero = [...have].some((s) => s === "hero" || s.startsWith("hero-slide-"));
  const wanted: [string, string][] = [
    ...(hasHero ? [] : ([["hero-slide-0", tpl.hero]] as [string, string][])),
    ["intro", tpl.gallery[0]],
    ["gallery-0", tpl.gallery[1]],
    ["gallery-1", tpl.gallery[2]],
    ["gallery-2", tpl.gallery[0]],
  ];
  let photos = 0;
  for (const [slot, url] of wanted) {
    if (have.has(slot)) continue;
    const data = await templatePhoto(url);
    if (!data) continue;
    await prisma.landingImage.create({ data: { landingPageId: landing.id, slot, data, mimeType: "image/jpeg" } });
    photos++;
  }
  return NextResponse.json({ ok: true, photos });
}
