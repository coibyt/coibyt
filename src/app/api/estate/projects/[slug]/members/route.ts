import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newToken, projectAccess, saveProjectData } from "@/lib/estate/manage";

/** Team: make a join link for a role, or remove a member (developer only). */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { action?: string; role?: string; userId?: string };
  if (body.action === "invite") {
    const role = body.role === "ACCOUNTANT" || body.role === "OWNER" ? body.role : "SALES";
    const plan = a.plan;
    plan.invites = { ...(plan.invites ?? {}), [role]: newToken() };
    await saveProjectData(a.project.id, plan);
    return NextResponse.json({ token: plan.invites[role] });
  }
  if (body.action === "remove" && body.userId) {
    if (body.userId === a.user.id) return NextResponse.json({ error: "SELF" }, { status: 400 });
    await prisma.estateMember.deleteMany({ where: { projectId: a.project.id, userId: body.userId } });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "BAD_ACTION" }, { status: 400 });
}
