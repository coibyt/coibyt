import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { businessWebsiteTier } from "@/lib/website-plan";
import { cleanShare } from "@/lib/share/config";

/** The owner saves the salon's share-with-friends settings (Pro). */
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });
  const s = cleanShare(await req.json().catch(() => ({})));
  await prisma.shareProgram.upsert({ where: { businessId: owned.businessId }, create: { businessId: owned.businessId, ...s }, update: s });
  return NextResponse.json({ ok: true, settings: s });
}
