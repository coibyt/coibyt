import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { normalizeCode } from "@/lib/website-plan";

/** Admin: create a website gift code. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const code = normalizeCode(typeof body.code === "string" ? body.code : "");
  if (!/^[A-Z0-9_-]{3,40}$/.test(code)) return NextResponse.json({ error: "INVALID_CODE" }, { status: 400 });
  const months = Math.round(Number(body.months ?? 12));
  if (!Number.isFinite(months) || months < 1 || months > 36) return NextResponse.json({ error: "INVALID_MONTHS" }, { status: 400 });
  const maxUses = body.maxUses === "" || body.maxUses == null ? null : Math.round(Number(body.maxUses));
  if (maxUses != null && (!Number.isFinite(maxUses) || maxUses < 1)) return NextResponse.json({ error: "INVALID_USES" }, { status: 400 });
  const expiresAt = typeof body.expiresAt === "string" && body.expiresAt ? new Date(`${body.expiresAt}T23:59:59`) : null;
  if (expiresAt && Number.isNaN(expiresAt.getTime())) return NextResponse.json({ error: "INVALID_DATE" }, { status: 400 });
  if (await prisma.websiteGiftCode.findUnique({ where: { code } })) return NextResponse.json({ error: "EXISTS" }, { status: 409 });
  const row = await prisma.websiteGiftCode.create({
    data: { code, months, maxUses, expiresAt, note: typeof body.note === "string" ? body.note.slice(0, 190) || null : null },
  });
  return NextResponse.json({ code: row });
}

/** Admin: turn a code on or off: { id, active }. */
export async function PATCH(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { id?: unknown; active?: unknown };
  if (typeof body.id !== "string" || typeof body.active !== "boolean") return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const row = await prisma.websiteGiftCode.update({ where: { id: body.id }, data: { active: body.active } });
  return NextResponse.json({ code: row });
}
