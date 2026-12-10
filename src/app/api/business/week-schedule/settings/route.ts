import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

/** Turns the weekly schedule on or off for all of the owner's branches. */
export async function PATCH(req: Request) {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = z.object({ on: z.boolean() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  await prisma.business.updateMany({ where: { ownerId: access.business.ownerId }, data: { weeklyScheduleOn: parsed.data.on } });
  return NextResponse.json({ ok: true, on: parsed.data.on });
}
