import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { applySettings, projectAccess, saveProjectData } from "@/lib/estate/manage";

/** Saves a project's settings (developer only). */
export async function PATCH(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown> & { name?: string; published?: boolean };
  const plan = applySettings(a.plan, body);
  if ("error" in plan) return NextResponse.json(plan, { status: 400 });
  await saveProjectData(a.project.id, plan);
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  if (name.length >= 2 || typeof body.published === "boolean") {
    await prisma.estateProject.update({
      where: { id: a.project.id },
      data: { ...(name.length >= 2 ? { name } : {}), ...(typeof body.published === "boolean" ? { published: body.published } : {}) },
    });
  }
  return NextResponse.json({ ok: true });
}
