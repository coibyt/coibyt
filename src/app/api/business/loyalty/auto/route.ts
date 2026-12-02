import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

/** The owner's "give every customer a card automatically" switch. */
export async function PUT(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = z.object({ on: z.boolean() }).safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const r = await prisma.loyaltyProgram.updateMany({ where: { businessId: owned.businessId }, data: { autoIssue: parsed.data.on } });
  if (r.count === 0) return NextResponse.json({ error: "NO_PROGRAM" }, { status: 409 });
  return NextResponse.json({ ok: true, on: parsed.data.on });
}
