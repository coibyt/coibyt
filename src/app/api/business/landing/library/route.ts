import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { applyLibraryWebsite, type LibraryParts } from "@/lib/website-library";
import { prisma } from "@/lib/prisma";
import { restoreLandingBackup, saveLandingBackup } from "@/lib/landing-backup";

/** Copies a demo website from the template library into the salon's own
 * account — only the parts the owner ticked. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { slug?: unknown; parts?: Partial<Record<keyof LibraryParts, unknown>> };
  if (typeof body.slug !== "string" || !body.slug) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const p = body.parts ?? {};
  const parts: LibraryParts = {
    design: p.design === true,
    texts: p.texts === true,
    photos: p.photos === true,
    replacePhotos: p.replacePhotos === true,
    services: p.services === true,
    products: p.products === true,
    offers: p.offers === true,
  };
  // Keep the website as it is now, so the owner can undo this template.
  if (parts.design || parts.texts || parts.photos) {
    const lp = await prisma.landingPage.findUnique({ where: { businessId: owned.businessId }, select: { id: true } });
    if (lp) await saveLandingBackup(lp.id);
  }
  try {
    const result = await applyLibraryWebsite(owned.businessId, body.slug, parts);
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    if (e instanceof Error && e.message === "NOT_FOUND") return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    throw e;
  }
}

/** Undo the last template: the website goes back to how it was before. */
export async function DELETE() {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const ok = await restoreLandingBackup(owned.businessId);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "NO_BACKUP" }, { status: 404 });
}
