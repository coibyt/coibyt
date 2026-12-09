import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { applySettings, blankProject, trialUntil, uniqueProjectSlug } from "@/lib/estate/manage";
import { ESTATE_MAX_UNPAID } from "@/lib/estate/plan";

/** Creates a project for the signed-in user, who becomes its developer,
 * with a 14-day Pro trial. */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "SIGN_IN" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { name?: string } & Record<string, unknown>;
  const name = String(body.name ?? "").trim().slice(0, 120);
  if (name.length < 2) return NextResponse.json({ error: "NEED_NAME" }, { status: 400 });
  const unpaid = await prisma.estateProject.count({ where: { planPaid: false, isDemo: false, members: { some: { userId, role: "OWNER" } } } });
  if (unpaid >= ESTATE_MAX_UNPAID && session?.user?.role !== "ADMIN") return NextResponse.json({ error: "TOO_MANY" }, { status: 409 });
  const plan = applySettings(blankProject(name), body);
  if ("error" in plan) return NextResponse.json(plan, { status: 400 });
  const slug = await uniqueProjectSlug(name);
  const project = await prisma.estateProject.create({
    data: { slug, name, data: JSON.stringify(plan), planUntil: trialUntil(), members: { create: { userId, role: "OWNER" } } },
    select: { slug: true },
  });
  return NextResponse.json({ slug: project.slug });
}
