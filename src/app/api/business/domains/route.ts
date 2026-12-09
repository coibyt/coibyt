import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { normalizeHostname } from "@/lib/site-domains";
import { businessDomainPlanOk, notifyAdminsOfDomains } from "@/lib/site-domain-plan";

export async function GET() {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const [domains, paid] = await Promise.all([
    prisma.siteDomain.findMany({ where: { businessId: owned.businessId }, orderBy: { createdAt: "asc" } }),
    businessDomainPlanOk(owned.businessId),
  ]);
  return NextResponse.json({ domains, paid });
}

/** Adds a domain (PENDING until the check finds it served by us). Up to two
 * per salon. It can be added during the trial; it is connected once paid. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { hostname?: string };
  const hostname = normalizeHostname(body.hostname ?? "");
  if (!hostname) return NextResponse.json({ error: "INVALID_DOMAIN" }, { status: 400 });
  const count = await prisma.siteDomain.count({ where: { businessId: owned.businessId } });
  if (count >= 2) return NextResponse.json({ error: "LIMIT" }, { status: 400 });
  const taken = await prisma.siteDomain.findUnique({ where: { hostname } });
  if (taken) return NextResponse.json({ error: "TAKEN" }, { status: 409 });
  const domain = await prisma.siteDomain.create({ data: { businessId: owned.businessId, hostname } });

  // The domain also has to be added on the hosting by a VaraaAi admin, which
  // only happens for a paid plan; during the trial it waits for the payment.
  const paid = await businessDomainPlanOk(owned.businessId);
  if (paid) await notifyAdminsOfDomains(owned.businessId);
  return NextResponse.json({ domain, paid });
}

export async function DELETE(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  await prisma.siteDomain.deleteMany({ where: { id, businessId: owned.businessId } });
  return NextResponse.json({ ok: true });
}
