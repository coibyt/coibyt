import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { getPaid, giftCourse, savePaid } from "@/lib/academy/access";
import { ALL, OFFER_IDS, cleanPaid } from "@/lib/academy/paid";

/** Admin: save which lessons are locked and what the courses cost. */
export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const [body, before] = [(await req.json().catch(() => null)) as unknown, await getPaid(true)];
  // The address of the moved videos and the learners' date are not the form's to change.
  const value = await savePaid({ ...cleanPaid(body), videoKey: before.videoKey, moved: before.moved, learnersAt: before.learnersAt });
  return NextResponse.json({ ok: true, on: value.on });
}

/** Admin: give someone a course: { email, courseId, months, locale }. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase().slice(0, 190) : "";
  const courseId = b.courseId === ALL ? ALL : OFFER_IDS.find((id) => id === b.courseId);
  const months = b.months == null ? null : Math.round(Number(b.months));
  if (!/^\S+@\S+\.\S{2,}$/.test(email) || !courseId || (months !== null && !(months >= 1 && months <= 60))) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const locale = b.locale === "fi" || b.locale === "en" ? b.locale : "vi";
  const r = await giftCourse({ email, courseId, months, locale, note: null });
  return NextResponse.json({ ok: true, code: r.code });
}

/** Admin: take back, or give back, a course: { id, revoked }. */
export async function PATCH(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { id, revoked } = (await req.json().catch(() => ({}))) as { id?: unknown; revoked?: unknown };
  if (typeof id !== "string" || typeof revoked !== "boolean") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  await prisma.courseGrant.update({ where: { id }, data: { revokedAt: revoked ? new Date() : null } });
  return NextResponse.json({ ok: true });
}
