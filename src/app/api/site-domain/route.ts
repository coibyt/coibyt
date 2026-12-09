import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeHostname } from "@/lib/site-domains";
import { domainPlanOk } from "@/lib/site-domain-plan";

/** Public: which salon website a custom domain shows (used by the middleware). */
export async function GET(req: Request) {
  const host = normalizeHostname(new URL(req.url).searchParams.get("host") ?? "");
  if (!host) return NextResponse.json({ slug: null });
  const row = await prisma.siteDomain.findUnique({
    where: { hostname: host },
    select: { status: true, business: { select: { slug: true, status: true, landingPage: { select: { planUntil: true, planCode: true } } } } },
  });
  const live = row && row.status === "ACTIVE" && row.business.status === "APPROVED";
  // A connected domain whose Pro plan has ended shows a short notice page
  // (with the varaaai.com address of the website) until the salon renews.
  const ok = live && domainPlanOk(row.business.landingPage);
  return NextResponse.json({ slug: ok ? row.business.slug : null, paused: live && !ok ? row.business.slug : null }, { headers: { "Cache-Control": "public, max-age=60" } });
}
