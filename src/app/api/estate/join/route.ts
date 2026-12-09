import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ESTATE_FREE_LIMITS, estatePro } from "@/lib/estate/plan";
import { findInvite } from "@/lib/estate/invite";

/** Joins a project with the role of the invite link. */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "SIGN_IN" }, { status: 401 });
  const { token } = (await req.json().catch(() => ({}))) as { token?: string };
  const found = await findInvite(String(token ?? ""));
  if (!found) return NextResponse.json({ error: "BAD_LINK" }, { status: 404 });
  const { project, role } = found;
  const existing = await prisma.estateMember.findUnique({ where: { projectId_userId: { projectId: project.id, userId } } });
  if (existing?.role === "OWNER") return NextResponse.json({ slug: project.slug });
  if (role === "SALES" && !estatePro(project) && !existing) {
    const sales = await prisma.estateMember.count({ where: { projectId: project.id, role: "SALES" } });
    if (sales >= ESTATE_FREE_LIMITS.sales) return NextResponse.json({ error: "FREE_LIMIT", max: ESTATE_FREE_LIMITS.sales }, { status: 402 });
  }
  await prisma.estateMember.upsert({
    where: { projectId_userId: { projectId: project.id, userId } },
    create: { projectId: project.id, userId, role },
    update: { role },
  });
  return NextResponse.json({ slug: project.slug });
}
