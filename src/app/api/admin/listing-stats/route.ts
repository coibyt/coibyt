import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { LISTING_IDS } from "@/lib/listings";
import { STAT_KINDS } from "@/lib/listings/stat-kinds";

/** Admin — views of one directory salon's page and clicks on its links. */
export async function GET(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!LISTING_IDS.has(id)) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const count = async (since?: Date) => {
    const rows = await prisma.toolEvent.groupBy({
      by: ["event"],
      where: { tool: "listing", event: { in: STAT_KINDS.map((k) => `${k}:${id}`) }, ...(since ? { createdAt: { gte: since } } : {}) },
      _count: true,
    });
    return Object.fromEntries(rows.map((r) => [r.event.split(":")[0], r._count]));
  };
  const [month, all] = await Promise.all([count(new Date(Date.now() - 30 * 86_400_000)), count()]);
  return NextResponse.json({ month, all });
}
