import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { LIFE_FEATURES } from "@/lib/life/features";

const schema = z.object({ features: z.array(z.enum(LIFE_FEATURES)).max(LIFE_FEATURES.length) });

// Extra VaraaAi Life features the owner turns on in Settings.
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const list = [...new Set(parsed.data.features)].join(",");
  await prisma.business.update({ where: { id: owned.businessId }, data: { lifeFeatures: list || null } });
  return NextResponse.json({ ok: true });
}
