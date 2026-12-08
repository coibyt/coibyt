import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  serviceId: z.string().cuid(),
  isTable: z.boolean(),
  capacity: z.number().int().min(1).max(2000),
  maxPartySize: z.number().int().min(1).max(30),
});

// Restaurant table settings of one service (VaraaAi Life): table mode on/off,
// guests seated at once, and the largest party confirmed online.
export async function PUT(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const { serviceId, isTable, capacity, maxPartySize } = parsed.data;
  const service = await prisma.service.findFirst({
    where: { id: serviceId, businessId: access.business.id },
    select: { id: true, bookingMode: true },
  });
  if (!service) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  // Switching table mode off only turns a table service back to normal booking.
  const bookingMode = isTable ? "PARTY" : service.bookingMode === "PARTY" ? "STAFF" : service.bookingMode;
  await prisma.service.update({ where: { id: serviceId }, data: { bookingMode, capacity, maxPartySize } });
  return NextResponse.json({ ok: true });
}
