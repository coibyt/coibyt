import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { checkSiteDomain } from "@/lib/site-domain-check";

const STATUSES = ["NEW", "IN_PROGRESS", "DONE", "CANCELLED"];

/** Admin: change a request's status / note / linked salon, or check a domain. */
export async function PATCH(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const b = (await req.json().catch(() => ({}))) as { id?: string; status?: string; adminNote?: string; businessSlug?: string; checkDomainId?: string };
  if (b.checkDomainId) return NextResponse.json(await checkSiteDomain(b.checkDomainId));
  const data: Record<string, unknown> = {};
  if (b.status && STATUSES.includes(b.status)) data.status = b.status;
  if (typeof b.adminNote === "string") data.adminNote = b.adminNote.slice(0, 4000);
  if (typeof b.businessSlug === "string") {
    const biz = b.businessSlug.trim() ? await prisma.business.findUnique({ where: { slug: b.businessSlug.trim() }, select: { id: true } }) : null;
    if (b.businessSlug.trim() && !biz) return NextResponse.json({ error: "SALON_NOT_FOUND" }, { status: 404 });
    data.businessId = biz?.id ?? null;
  }
  await prisma.websiteRequest.update({ where: { id: b.id ?? "" }, data });
  return NextResponse.json({ ok: true });
}
