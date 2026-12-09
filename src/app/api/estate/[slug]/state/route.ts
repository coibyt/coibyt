import { NextResponse } from "next/server";
import { currentActor, loadProject, projectState } from "@/lib/estate/server";

export const dynamic = "force-dynamic";

/** Live state of a project's lots, polled every few seconds by every screen. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const actor = await currentActor(project);
  if (!project.published && actor.role === "CUSTOMER") return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const state = await projectState(project.id, actor);
  return NextResponse.json(
    { ...state, zones: project.plan.zones, actor: { role: actor.role, id: actor.id, name: actor.name } },
    { headers: { "Cache-Control": "no-store" } },
  );
}
