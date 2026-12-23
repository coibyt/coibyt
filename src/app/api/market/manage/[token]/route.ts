import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { readAd } from "@/lib/market/shared";
import { adIdFromToken, liveUntil, tellAdmins } from "@/lib/market/server";

type Ctx = { params: Promise<{ token: string }> };
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** The poster's own actions, through the link in the e-mail: renew, close or edit. */
export async function PATCH(req: Request, { params }: Ctx) {
  if (!rateLimit(`market-manage:${await clientIp()}`, 60, 60 * 60_000)) return fail("many", 429);
  const id = adIdFromToken((await params).token);
  const ad = id ? await prisma.marketAd.findUnique({ where: { id }, select: { id: true, status: true } }) : null;
  if (!ad) return fail("gone", 404);
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (b?.action === "renew") {
    // Only an ad an admin has approved as it stands may go on showing.
    if (ad.status !== "LIVE") return fail("fail", 409);
    await prisma.marketAd.update({ where: { id: ad.id }, data: { expiresAt: liveUntil() } });
  } else if (b?.action === "close") {
    await prisma.marketAd.update({ where: { id: ad.id }, data: { status: "CLOSED" } });
  } else if (b?.action === "edit") {
    const read = readAd((k) => b[k]);
    if ("error" in read) return fail(read.error, 400);
    const now = await prisma.marketAd.update({ where: { id: ad.id }, data: { ...read.ad, status: "PENDING", flaggedAt: null } });
    if (ad.status !== "PENDING") await tellAdmins(now, "Tin đã sửa, chờ duyệt lại").catch(() => {});
  } else return fail("fail", 400);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const id = adIdFromToken((await params).token);
  if (!id) return fail("gone", 404);
  await prisma.marketAd.deleteMany({ where: { id } });
  return NextResponse.json({ ok: true });
}
