import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { businessWebsiteTier } from "@/lib/website-plan";
import { cleanGame, gameProblem } from "@/lib/site-game/config";
import { loadGame } from "@/lib/site-game/server";

const no = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Saves the salon's prize wheel: { on, config }. */
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return no("FORBIDDEN", 403);
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return no("PRO_REQUIRED", 403);
  const body = (await req.json().catch(() => null)) as { on?: unknown; config?: unknown } | null;
  if (!body?.config || typeof body.config !== "object") return no("INVALID", 400);
  const on = body.on === true;
  const config = cleanGame(body.config, (await loadGame(owned.businessId)).config);
  const problem = gameProblem(config);
  if (on && problem) return no(problem, 400);
  const data = { on, config: JSON.stringify(config) };
  await prisma.salonGame.upsert({ where: { businessId: owned.businessId }, update: data, create: { businessId: owned.businessId, ...data } });
  return NextResponse.json({ ok: true });
}

/** Marks a prize code used, or not used: { id, used }. */
export async function PATCH(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return no("FORBIDDEN", 403);
  const { id, used } = (await req.json().catch(() => ({}))) as { id?: unknown; used?: unknown };
  if (typeof id !== "string") return no("INVALID", 400);
  const r = await prisma.salonGameEntry.updateMany({
    where: { id, businessId: owned.businessId, code: { not: null }, usedAt: used === true ? null : { not: null } },
    data: { usedAt: used === true ? new Date() : null },
  });
  return r.count ? NextResponse.json({ ok: true }) : no("NOT_FOUND", 409);
}

/** Deletes one player, when a client asks for it: { id }. */
export async function DELETE(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return no("FORBIDDEN", 403);
  const { id } = (await req.json().catch(() => ({}))) as { id?: unknown };
  if (typeof id !== "string") return no("INVALID", 400);
  await prisma.salonGameEntry.deleteMany({ where: { id, businessId: owned.businessId } });
  return NextResponse.json({ ok: true });
}
