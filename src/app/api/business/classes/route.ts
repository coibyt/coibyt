import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  serviceId: z.string().cuid(),
  isClass: z.boolean(),
  capacity: z.number().int().min(1).max(500),
  schedules: z
    .array(
      z.object({
        weekday: z.number().int().min(0).max(6),
        startMinute: z.number().int().min(0).max(24 * 60 - 1),
        staffId: z.string().cuid().nullable(),
      }),
    )
    .max(100),
});

// Group-class settings of one service (VaraaAi Life): class mode on/off,
// places per session and the weekly times (replaced as a whole).
export async function PUT(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const { serviceId, isClass, capacity, schedules } = parsed.data;
  const businessId = access.business.id;

  const service = await prisma.service.findFirst({ where: { id: serviceId, businessId }, select: { id: true, bookingMode: true } });
  if (!service) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const staffIds = [...new Set(schedules.map((s) => s.staffId).filter((s): s is string => !!s))];
  if (staffIds.length) {
    const own = await prisma.staff.count({ where: { id: { in: staffIds }, businessId } });
    if (own !== staffIds.length) return NextResponse.json({ error: "BAD_STAFF" }, { status: 400 });
  }
  if (isClass && schedules.length === 0) return NextResponse.json({ error: "NO_TIMES" }, { status: 400 });

  await prisma.$transaction([
    prisma.service.update({ where: { id: serviceId }, data: { bookingMode: isClass ? "CLASS" : service.bookingMode === "CLASS" ? "STAFF" : service.bookingMode, capacity } }),
    prisma.classSchedule.deleteMany({ where: { serviceId } }),
    prisma.classSchedule.createMany({
      data: schedules.map((s) => ({ businessId, serviceId, staffId: s.staffId, weekday: s.weekday, startMinute: s.startMinute })),
    }),
  ]);
  return NextResponse.json({ ok: true });
}
