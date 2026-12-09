import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

/** Admin: confirm a payment and give a project Pro for some months (from
 * today, or from the end of the time it already has). */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { projectId, months } = (await req.json().catch(() => ({}))) as { projectId?: string; months?: number };
  const m = Math.round(Number(months));
  if (!projectId || !(m >= 1 && m <= 36)) return NextResponse.json({ error: "BAD" }, { status: 400 });
  const p = await prisma.estateProject.findUnique({ where: { id: projectId }, select: { planUntil: true, planPaid: true } });
  if (!p) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  // A trial's remaining days are not added on top of paid time.
  const from = p.planPaid && p.planUntil && p.planUntil > new Date() ? p.planUntil : new Date();
  const until = new Date(from);
  until.setMonth(until.getMonth() + m);
  await prisma.estateProject.update({ where: { id: projectId }, data: { planUntil: until, planPaid: true } });
  return NextResponse.json({ ok: true, until: until.toISOString() });
}
