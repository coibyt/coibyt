import { saveShareMedia } from "@/lib/share/media-server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { businessWebsiteTier } from "@/lib/website-plan";
import { cleanShare } from "@/lib/share/config";
import { saveShareTexts } from "@/lib/share/server";

/** The owner saves the salon's share-with-friends settings (Pro). */
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });
  const s = cleanShare(await req.json().catch(() => ({})));
  await prisma.shareProgram.upsert({ where: { businessId: owned.businessId }, create: { businessId: owned.businessId, ...s }, update: s });
  return NextResponse.json({ ok: true, settings: s });
}

/** The owner rewrites what clients send to friends: { texts: { fi: { short, long, video, mailSubject, mail, sms }, en, vi } }. Empty means VaraaAi's own wording. */
export async function PATCH(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { texts?: unknown; media?: unknown };
  // Each editor sends only its own part.
  if ("media" in body) return NextResponse.json({ ok: true, media: await saveShareMedia(owned.businessId, body.media) });
  const texts = await saveShareTexts(owned.businessId, body.texts);
  return NextResponse.json({ ok: true, texts });
}
