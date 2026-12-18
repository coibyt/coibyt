import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { getGameLock, saveGameLock } from "@/lib/site-game/lock";

/** Admin: switch the salon prize wheels off or back on. { all: boolean } for every salon, { businessId, off: boolean } for one. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { all?: unknown; businessId?: unknown; off?: unknown };
  const lock = await getGameLock(true);
  if (typeof body.all === "boolean") {
    await saveGameLock({ ...lock, allOff: body.all });
    return NextResponse.json({ ok: true });
  }
  if (typeof body.businessId !== "string" || typeof body.off !== "boolean") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const id = body.businessId;
  if (!(await prisma.business.findUnique({ where: { id }, select: { id: true } }))) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const blocked = body.off ? [...lock.blocked, id] : lock.blocked.filter((x) => x !== id);
  await saveGameLock({ ...lock, blocked });
  return NextResponse.json({ ok: true });
}
