import { NextResponse } from "next/server";
import { getClassSessions } from "@/lib/life/classes";

// Sessions of a group class (VaraaAi Life), with places left.
// GET ?serviceId=…&from=YYYY-MM-DD&days=14
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const serviceId = searchParams.get("serviceId");
  const from = searchParams.get("from");
  const days = Math.min(28, Math.max(1, Number(searchParams.get("days") ?? 14) || 14));
  if (!serviceId || !from || !/^\d{4}-\d{2}-\d{2}$/.test(from)) {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
  const sessions = await getClassSessions(serviceId, from, days);
  return NextResponse.json({
    sessions: sessions.map((s) => ({
      startsAt: s.startsAt.toISOString(),
      endsAt: s.endsAt.toISOString(),
      staffName: s.staffName,
      capacity: s.capacity,
      left: s.left,
    })),
  });
}
