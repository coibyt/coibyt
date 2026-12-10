import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { cleanPersonWeek, clearWeekChanges, currentWeek, notifyOwnerNewWeek, personForUser, salonWeeks, scheduleIsOn } from "@/lib/week-schedule";
import { sameWeek } from "@/lib/week-schedule-shared";

const bodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("keep") }),
  z.object({ action: z.literal("send"), days: z.unknown(), note: z.string().trim().max(500).optional() }),
  z.object({ action: z.literal("seen"), id: z.string().min(1).max(40) }),
]);

/** A staff member's answer for next week: keep their hours, or send new ones
 * for the owner to approve. Also closes the "approved / not approved"
 * notice ("seen"). */
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const p = await personForUser(session.user.id);
  if (!p) return NextResponse.json({ error: "NO_STAFF" }, { status: 403 });

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const body = parsed.data;

  if (body.action === "seen") {
    await prisma.staffWeekSchedule.updateMany({ where: { id: body.id, staffId: p.staffId, staffSeenAt: null }, data: { staffSeenAt: new Date() } });
    return NextResponse.json({ ok: true });
  }
  if (!(await scheduleIsOn(p.ownerId))) return NextResponse.json({ error: "OFF" }, { status: 403 });

  const { nextWeek } = salonWeeks(p.timezone);
  const key = { staffId_weekStart: { staffId: p.staffId, weekStart: nextWeek } };
  const base = { ownerId: p.ownerId, businessId: p.businessId, staffId: p.staffId, userId: p.userId, weekStart: nextWeek };
  const now = new Date();

  if (body.action === "keep") {
    const data = { status: "KEPT", days: Prisma.DbNull, previous: Prisma.DbNull, note: null, ownerNote: null, sentAt: now, decidedAt: null, decidedById: null, staffSeenAt: null };
    await prisma.staffWeekSchedule.upsert({ where: key, create: { ...base, ...data }, update: data });
    // Next week runs on the weekly schedule: day-by-day changes dragged on
    // the calendar for that week go.
    await clearWeekChanges(p, nextWeek);
    return NextResponse.json({ ok: true, status: "KEPT" });
  }

  const week = cleanPersonWeek(p, body.days);
  if (!week) return NextResponse.json({ error: "BAD_WEEK" }, { status: 400 });
  const previous = await currentWeek(p, nextWeek);
  if (sameWeek(previous, week)) return NextResponse.json({ error: "SAME" }, { status: 400 });
  const data = {
    status: "PENDING",
    days: week as unknown as object,
    previous: previous as unknown as object,
    note: body.note || null,
    ownerNote: null,
    sentAt: now,
    decidedAt: null,
    decidedById: null,
    staffSeenAt: null,
  };
  const saved = await prisma.staffWeekSchedule.upsert({ where: key, create: { ...base, ...data }, update: data });
  await notifyOwnerNewWeek(saved.id);
  return NextResponse.json({ ok: true, status: "PENDING" });
}
