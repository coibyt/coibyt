import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { ADMIN_ACT_COOKIE } from "@/lib/current-business";

/** Admin opens (businessId) or leaves (no businessId) a salon's dashboard to
 * build its website — only for a salon with a request IN_PROGRESS. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const b = (await req.json().catch(() => ({}))) as { businessId?: string };
  const jar = await cookies();
  if (!b.businessId) {
    jar.delete(ADMIN_ACT_COOKIE);
    return NextResponse.json({ ok: true });
  }
  const ok = await prisma.websiteRequest.findFirst({ where: { businessId: b.businessId, status: "IN_PROGRESS" }, select: { id: true } });
  if (!ok) return NextResponse.json({ error: "NOT_IN_PROGRESS" }, { status: 400 });
  jar.set(ADMIN_ACT_COOKIE, b.businessId, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 8 * 3600 });
  return NextResponse.json({ ok: true });
}
