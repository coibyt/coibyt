import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { LISTING_IDS } from "@/lib/listings";

// Likes of directory salons: one ToolEvent row per visitor and salon.
const TOOL = "listing_like";

async function count(event: string) {
  const rows = await prisma.toolEvent.findMany({ where: { tool: TOOL, event }, distinct: ["visitorId"], select: { visitorId: true } });
  return rows.length;
}

/** Public — how many visitors like a salon. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!LISTING_IDS.has(id)) return NextResponse.json({ ok: false }, { status: 400 });
  return NextResponse.json({ likes: await count(id) });
}

/** Public — like (`on`) or take the like back. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { id, on, visitorId } = body ?? {};
  if (typeof id !== "string" || !LISTING_IDS.has(id) || typeof on !== "boolean" || typeof visitorId !== "string" || !/^[\w-]{8,64}$/.test(visitorId))
    return NextResponse.json({ ok: false }, { status: 400 });
  if (!rateLimit(`listing-like:${await clientIp()}`, 60, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const mine = { tool: TOOL, event: id, visitorId };
  if (!on) await prisma.toolEvent.deleteMany({ where: mine });
  else if (!(await prisma.toolEvent.findFirst({ where: mine, select: { id: true } }))) await prisma.toolEvent.create({ data: mine });
  return NextResponse.json({ likes: await count(id) });
}
