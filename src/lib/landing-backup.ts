import type { LandingPage } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * "Undo" for the template library: before a template is applied, the
 * website's design, texts and highlights are saved as JSON on the landing
 * page and its photos copied to "prev-" slots. Restoring puts all of it back.
 * Services, products and offers the template added are not removed.
 */
const PREV = "prev-";

// Fields that are not part of the website's look and words.
const SKIP = new Set(["id", "businessId", "published", "planUntil", "planCode", "createdAt", "updatedAt", "previousVersion", "previousAt"]);

type Snapshot = {
  fields: Record<string, unknown>;
  highlights: { id: string; sortOrder: number; title: string; description: string | null; buttonLabel: string | null; buttonTarget: string; buttonUrl: string | null }[];
};

export async function saveLandingBackup(landingPageId: string) {
  const lp = await prisma.landingPage.findUnique({ where: { id: landingPageId }, include: { highlights: true } });
  if (!lp) return;
  const { highlights, ...rest } = lp;
  const fields = Object.fromEntries(Object.entries(rest).filter(([k]) => !SKIP.has(k)));
  const snap: Snapshot = {
    fields,
    highlights: highlights.map((h) => ({ id: h.id, sortOrder: h.sortOrder, title: h.title, description: h.description, buttonLabel: h.buttonLabel, buttonTarget: h.buttonTarget, buttonUrl: h.buttonUrl })),
  };
  const images = await prisma.landingImage.findMany({ where: { landingPageId, NOT: { slot: { startsWith: PREV } } } });
  await prisma.$transaction([
    prisma.landingImage.deleteMany({ where: { landingPageId, slot: { startsWith: PREV } } }),
    prisma.landingImage.createMany({ data: images.map((i) => ({ landingPageId, slot: `${PREV}${i.slot}`, data: i.data, mimeType: i.mimeType })) }),
    prisma.landingPage.update({ where: { id: landingPageId }, data: { previousVersion: JSON.stringify(snap), previousAt: new Date() } }),
  ]);
}

export async function restoreLandingBackup(businessId: string): Promise<boolean> {
  const lp = await prisma.landingPage.findUnique({ where: { businessId }, select: { id: true, previousVersion: true } });
  if (!lp?.previousVersion) return false;
  const snap = JSON.parse(lp.previousVersion) as Snapshot;
  const prev = await prisma.landingImage.findMany({ where: { landingPageId: lp.id, slot: { startsWith: PREV } }, select: { id: true, slot: true } });
  await prisma.$transaction([
    prisma.landingImage.deleteMany({ where: { landingPageId: lp.id, NOT: { slot: { startsWith: PREV } } } }),
    ...prev.map((i) => prisma.landingImage.update({ where: { id: i.id }, data: { slot: i.slot.slice(PREV.length) } })),
    prisma.landingHighlight.deleteMany({ where: { landingPageId: lp.id } }),
    prisma.landingHighlight.createMany({ data: snap.highlights.map((h) => ({ ...h, landingPageId: lp.id })) }),
    prisma.landingPage.update({
      where: { id: lp.id },
      data: { ...(snap.fields as Partial<LandingPage>), previousVersion: null, previousAt: null },
    }),
  ]);
  return true;
}
