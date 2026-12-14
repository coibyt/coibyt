import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { applyNow, cleanPersonWeek, currentHoursNow, isNowChange, notifyStaffDecision, personForStaff, salonWeeks } from "@/lib/week-schedule";
import { sameWeek } from "@/lib/week-schedule-shared";

const bodySchema = z.object({ staffId: z.string().min(1).max(40), days: z.unknown(), ownerNote: z.string().trim().max(500).optional() });

/** The owner changes a staff member's current hours themselves: applied from
 * today at every branch, and the staff member is told. */
export async function POST(req: Request) {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const body = parsed.data;

  const p = await personForStaff(body.staffId);
  if (!p || p.ownerId !== access.business.ownerId) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const week = cleanPersonWeek(p, body.days);
  if (!week) return NextResponse.json({ error: "BAD_WEEK" }, { status: 400 });

  const { thisWeek } = salonWeeks(p.timezone);
  const key = { staffId_weekStart: { staffId: p.staffId, weekStart: thisWeek } };
  // Something they sent is waiting: that one is approved (or edited) instead.
  const existing = await prisma.staffWeekSchedule.findUnique({ where: key });
  if (existing?.status === "PENDING" && isNowChange(existing, p.timezone)) return NextResponse.json({ error: "PENDING" }, { status: 409 });
  const previous = (await currentHoursNow(p)).week;
  if (sameWeek(previous, week)) return NextResponse.json({ error: "SAME" }, { status: 400 });

  await applyNow(p, week);
  const session = await auth();
  // Sent and decided at the same moment = the owner's own change (isOwnerEdit).
  const at = new Date();
  const data = {
    status: "APPROVED",
    days: week as unknown as object,
    previous: previous as unknown as object,
    note: null,
    ownerNote: body.ownerNote || null,
    sentAt: at,
    decidedAt: at,
    decidedById: session?.user?.id ?? null,
    staffSeenAt: null,
  };
  const saved = await prisma.staffWeekSchedule.upsert({
    where: key,
    create: { ownerId: p.ownerId, businessId: p.businessId, staffId: p.staffId, userId: p.userId, weekStart: thisWeek, ...data },
    update: data,
  });
  await notifyStaffDecision(saved.id);
  return NextResponse.json({ ok: true });
}
