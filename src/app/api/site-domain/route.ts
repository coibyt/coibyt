import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeHostname } from "@/lib/site-domains";

/** Public: which salon website a custom domain shows (used by the middleware). */
export async function GET(req: Request) {
  const host = normalizeHostname(new URL(req.url).searchParams.get("host") ?? "");
  if (!host) return NextResponse.json({ slug: null });
  const row = await prisma.siteDomain.findUnique({
    where: { hostname: host },
    select: { status: true, business: { select: { slug: true, status: true } } },
  });
  const slug = row && row.status === "ACTIVE" && row.business.status === "APPROVED" ? row.business.slug : null;
  return NextResponse.json({ slug }, { headers: { "Cache-Control": "public, max-age=60" } });
}
