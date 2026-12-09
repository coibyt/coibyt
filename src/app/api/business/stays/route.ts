import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const schema = z.object({ serviceId: z.string().cuid(), isStay: z.boolean(), capacity: z.number().int().min(1).max(500) });

// Pet hotel settings of one service (VaraaAi Life): stay mode on/off and pets per night.
export async function PUT(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const { serviceId, isStay, capacity } = parsed.data;
  const service = await prisma.service.findFirst({ where: { id: serviceId, businessId: access.business.id }, select: { bookingMode: true } });
  if (!service) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const bookingMode = isStay ? "STAY" : service.bookingMode === "STAY" ? "STAFF" : service.bookingMode;
  await prisma.service.update({ where: { id: serviceId }, data: { bookingMode, capacity } });
  return NextResponse.json({ ok: true });
}
