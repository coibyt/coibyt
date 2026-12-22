import { saveShareMedia } from "@/lib/share/media-server";
import { saveInviteMail } from "@/lib/share/invite-mail";
import { saveSalonAds } from "@/lib/salon-ads";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { businessWebsiteTier } from "@/lib/website-plan";
import { formatInTimeZone } from "date-fns-tz";
import { cleanShare, shareStage } from "@/lib/share/config";
import { clearTrial, giveTrialPoints, loadShare, saveShare, saveShareTexts } from "@/lib/share/server";

/** The owner saves the share-with-friends settings, for all their branches (Pro). */
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });
  const [before, business] = await Promise.all([loadShare(owned.businessId), prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { timezone: true } })]);
  const body: unknown = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const s = cleanShare({ ...before, ...body });
  const today = formatInTimeZone(new Date(), business.timezone, "yyyy-MM-dd");
  // Opened without a day: visits count from today.
  if (s.on && !s.startsOn) s.startsOn = today;
  await saveShare(owned.businessId, s);
  if (shareStage(s, today) === "OPEN" && shareStage(before, today) !== "OPEN") await clearTrial(owned.businessId);
  return NextResponse.json({ ok: true, settings: s });
}

/** Trial: { action: "trialPoints", bookingId } acts as if that friend had been. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { action?: unknown; bookingId?: unknown };
  if (body.action !== "trialPoints" || typeof body.bookingId !== "string") return NextResponse.json({ error: "ACTION" }, { status: 400 });
  const ok = await giveTrialPoints(owned.businessId, body.bookingId);
  return NextResponse.json({ ok }, { status: ok ? 200 : 409 });
}

/** The owner rewrites what clients send to friends: { texts: { fi: { short, long, video, mailSubject, mail, sms }, en, vi } }. Empty means VaraaAi's own wording. */
export async function PATCH(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { texts?: unknown; media?: unknown; mail?: unknown; ads?: unknown };
  // Each editor sends only its own part.
  if ("media" in body) return NextResponse.json({ ok: true, media: await saveShareMedia(owned.businessId, body.media) });
  if ("ads" in body) return NextResponse.json({ ok: true, ads: await saveSalonAds(owned.businessId, body.ads) });
  if ("mail" in body) return NextResponse.json({ ok: true, mail: await saveInviteMail(owned.businessId, body.mail) });
  const texts = await saveShareTexts(owned.businessId, body.texts);
  return NextResponse.json({ ok: true, texts });
}
