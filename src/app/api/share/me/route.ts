import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { sendGiftCard } from "@/lib/share/gift-card";
import { friendChoices } from "@/lib/share/config";
import { activeShare, cancelGift, ensureShareCode, makeGift, pointsBranchIds, renameShareCode } from "@/lib/share/server";

/** The sharer's own changes: { action, businessId, ... }. Only ever their own code and gifts. */
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "AUTH" }, { status: 401 });
  const userId = session.user.id;
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const businessId = typeof b.businessId === "string" ? b.businessId : "";

  if (b.action === "cancelGift") {
    return NextResponse.json({ ok: await cancelGift(String(b.giftId ?? ""), userId) });
  }
  if (b.action === "sendGift") {
    if (!rateLimit(`share-gift-mail:${userId}`, 20, 86_400_000)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
    const r = await sendGiftCard(String(b.giftId ?? ""), userId, String(b.email ?? ""));
    return r === "OK" ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r }, { status: 400 });
  }
  if (b.action === "reports") {
    await prisma.shareCode.updateMany({ where: { businessId: { in: await pointsBranchIds(businessId) }, userId }, data: { reportEmails: b.on === true } });
    return NextResponse.json({ ok: true });
  }

  const s = businessId ? await activeShare(businessId, { userId }) : null;
  if (!s) return NextResponse.json({ error: "OFF" }, { status: 403 });
  const code = await ensureShareCode(businessId, userId);

  if (b.action === "rename") {
    const r = await renameShareCode(code.id, String(b.code ?? ""));
    return NextResponse.json(r, { status: r.ok ? 200 : 400 });
  }
  if (b.action === "split") {
    const friend = Number(b.friend);
    if (!friendChoices(s).includes(friend)) return NextResponse.json({ error: "SPLIT" }, { status: 400 });
    await prisma.shareCode.updateMany({ where: { businessId: { in: await pointsBranchIds(businessId) }, userId }, data: { sharerPercent: s.totalPercent - friend } });
    return NextResponse.json({ ok: true });
  }
  if (b.action === "gift") {
    const r = await makeGift(businessId, userId, Math.round(Number(b.amountCents)), { toName: String(b.toName ?? ""), fromName: String(b.fromName ?? ""), message: String(b.message ?? ""), design: String(b.design ?? ""), locale: String(b.locale ?? "") }, s.isTrial);
    return r.ok ? NextResponse.json({ ok: true, id: r.gift.id, code: r.gift.code }) : NextResponse.json(r, { status: 400 });
  }
  return NextResponse.json({ error: "ACTION" }, { status: 400 });
}
