import type { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { CARE_KINDS, readCareSettings } from "@/lib/care/kinds";

/** Settings → Notifications: the salon's care emails (src/lib/care). One
 * change at a time: a switch, one kind's settings, or one service's kind. */
const schema = z.object({
  aftercareOn: z.boolean().optional(),
  rebookAutoOn: z.boolean().optional(),
  kind: z.object({ id: z.enum(CARE_KINDS), off: z.boolean(), weeks: z.number().int().min(1).max(52), note: z.string().max(600) }).optional(),
  service: z.object({ id: z.string().max(40), careKind: z.enum([...CARE_KINDS, "none"]).nullable() }).optional(),
});

export async function PATCH(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const { aftercareOn, rebookAutoOn, kind, service } = parsed.data;
  if (service) {
    const r = await prisma.service.updateMany({ where: { id: service.id, businessId: owned.businessId }, data: { careKind: service.careKind } });
    if (!r.count) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }
  if (aftercareOn !== undefined || rebookAutoOn !== undefined || kind) {
    const now = kind ? await prisma.business.findUniqueOrThrow({ where: { id: owned.businessId }, select: { careSettings: true } }) : null;
    await prisma.business.update({
      where: { id: owned.businessId },
      data: {
        aftercareOn,
        rebookAutoOn,
        ...(kind ? { careSettings: { ...readCareSettings(now?.careSettings), [kind.id]: { off: kind.off, weeks: kind.weeks, note: kind.note.trim() } } as Prisma.InputJsonObject } : {}),
      },
    });
  }
  return NextResponse.json({ ok: true });
}
