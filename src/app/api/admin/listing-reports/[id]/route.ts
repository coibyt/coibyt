import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

type Ctx = { params: Promise<{ id: string }> };

/** The photo a visitor added to a report. */
export async function GET(_req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const r = await prisma.listingReport.findUnique({ where: { id: (await params).id }, select: { photo: true } });
  if (!r?.photo) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return new NextResponse(Buffer.from(r.photo), {
    headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=3600" },
  });
}

/** Marks every open report about the same salon as checked. */
export async function PATCH(_req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const r = await prisma.listingReport.findUnique({ where: { id: (await params).id }, select: { listingId: true } });
  if (!r) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  await prisma.listingReport.updateMany({ where: { listingId: r.listingId, handledAt: null }, data: { handledAt: new Date() } });
  return NextResponse.json({ ok: true });
}
