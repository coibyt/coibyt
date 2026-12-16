import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { newCourseCode, normalizeCourseCode } from "@/lib/academy/access";
import { ALL, OFFER_IDS } from "@/lib/academy/paid";

const whole = (v: unknown, min: number, max: number) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};

/** Admin: make a discount code (1–99%) or a gift code (100%): { code?, percentOff, courseId, maxUses, until?, months?, note? }. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const percentOff = whole(b.percentOff, 1, 100);
  const maxUses = whole(b.maxUses, 1, 100_000);
  const courseId = b.courseId === ALL || b.courseId === "any" ? b.courseId : OFFER_IDS.find((id) => id === b.courseId);
  const gift = percentOff === 100;
  const months = gift && b.months ? whole(b.months, 1, 60) : null;
  // Good through the whole of the chosen day in Finland.
  const expiresAt = typeof b.until === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.until) ? new Date(`${b.until}T23:59:59+02:00`) : null;
  const code = normalizeCourseCode(b.code) || newCourseCode(gift ? "QUA" : "GIAM");
  if (!percentOff || !maxUses || !courseId || (gift && b.months && !months) || !/^[A-Z0-9-]{4,40}$/.test(code) || (b.until && (!expiresAt || !(expiresAt > new Date())))) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  if (await prisma.courseCode.findUnique({ where: { code }, select: { id: true } })) return NextResponse.json({ error: "TAKEN" }, { status: 409 });
  await prisma.courseCode.create({ data: { code, courseId, percentOff, maxUses, months, expiresAt, note: typeof b.note === "string" ? b.note.trim().slice(0, 190) || null : null } });
  return NextResponse.json({ ok: true, code });
}

/** Admin: stop a code, or let it work again: { id, active }. */
export async function PATCH(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { id, active } = (await req.json().catch(() => ({}))) as { id?: unknown; active?: unknown };
  if (typeof id !== "string" || typeof active !== "boolean") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  await prisma.courseCode.update({ where: { id }, data: { active } });
  return NextResponse.json({ ok: true });
}
