import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { checkSiteDomain } from "@/lib/site-domain-check";

export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { id?: string };
  const row = await prisma.siteDomain.findFirst({ where: { id: body.id ?? "", businessId: owned.businessId }, select: { id: true } });
  if (!row) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json(await checkSiteDomain(row.id));
}
