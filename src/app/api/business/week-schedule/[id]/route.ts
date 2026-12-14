import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { applyNow, applyWeek, cleanPersonWeek, isNowChange, notifyStaffDecision, personForStaff, salonToday, supersededNow } from "@/lib/week-schedule";
import { addDays, type Week } from "@/lib/week-schedule-shared";

const bodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve"), days: z.unknown().optional(), ownerNote: z.string().trim().max(500).optional() }),
  z.object({ action: z.literal("reject"), ownerNote: z.string().trim().max(500).optional() }),
]);

/** The owner approves a staff member's new week (as sent, or edited) or
 * turns it down. Approving writes it to every branch the person works at. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const body = parsed.data;

  const r = await prisma.staffWeekSchedule.findUnique({ where: { id } });
  if (!r || r.ownerId !== access.business.ownerId) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (r.status !== "PENDING") return NextResponse.json({ error: "NOT_PENDING" }, { status: 409 });
  const p = await personForStaff(r.staffId);
  if (!p) return NextResponse.json({ error: "NO_STAFF" }, { status: 404 });

  const session = await auth();
  const decided = { decidedAt: new Date(), decidedById: session?.user?.id ?? null, ownerNote: body.ownerNote || null, staffSeenAt: null };

  if (body.action === "reject") {
    await prisma.staffWeekSchedule.update({ where: { id }, data: { status: "REJECTED", ...decided } });
    await notifyStaffDecision(id);
    return NextResponse.json({ ok: true, status: "REJECTED" });
  }

  const week = body.days !== undefined ? cleanPersonWeek(p, body.days) : cleanPersonWeek(p, r.days as unknown as Week);
  if (!week) return NextResponse.json({ error: "BAD_WEEK" }, { status: 400 });
  const today = salonToday(p.timezone);
  const now = isNowChange(r, p.timezone);
  if (addDays(r.weekStart, 6) < today && (!now || (await supersededNow(r)))) return NextResponse.json({ error: "WEEK_PAST" }, { status: 409 });
  // Approved late, in the week itself: the days already gone stay as they were.
  if (now) await applyNow(p, week);
  else await applyWeek(p, week, r.weekStart < today ? today : r.weekStart);
  await prisma.staffWeekSchedule.update({ where: { id }, data: { status: "APPROVED", days: week as unknown as object, ...decided } });
  await notifyStaffDecision(id);
  return NextResponse.json({ ok: true, status: "APPROVED" });
}
