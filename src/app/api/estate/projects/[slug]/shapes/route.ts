import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectAccess } from "@/lib/estate/manage";

/** Saves where lots sit on the plan picture: "x,y,w,h,angle" in canvas
 * units, or "0,0,0,0" to take a lot off the plan. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { shapes?: { id: string; shape: string }[] };
  const { w, h } = a.plan.canvas;
  for (const s of (body.shapes ?? []).slice(0, 3000)) {
    const n = String(s.shape).split(",").map(Number);
    if (n.length < 4 || n.length > 5 || n.some((v) => !Number.isFinite(v))) continue;
    const [x, y, sw, sh, ang = 0] = n;
    if (x < -w || y < -h || x > 2 * w || y > 2 * h || sw < 0 || sh < 0 || sw > w || sh > h) continue;
    const shape = [x, y, sw, sh, ((ang % 360) + 360) % 360].map((v) => Math.round(v * 10) / 10).join(",");
    await prisma.estateLot.updateMany({ where: { id: s.id, projectId: a.project.id }, data: { shape } });
  }
  return NextResponse.json({ ok: true });
}
