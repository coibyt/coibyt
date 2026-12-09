import { prisma } from "@/lib/prisma";
import type { EstateRole, ProjectData } from "./types";

/** The project and role an invite token belongs to. Tokens live in the
 * project's data, so making a new link cancels the old one. */
export async function findInvite(token: string) {
  if (!/^[A-Za-z0-9_-]{10,40}$/.test(token)) return null;
  const projects = await prisma.estateProject.findMany({ where: { isDemo: false, data: { contains: token } } });
  for (const project of projects) {
    const plan = JSON.parse(project.data) as ProjectData;
    const role = (Object.entries(plan.invites ?? {}).find(([, t]) => t === token)?.[0] ?? null) as EstateRole | null;
    if (role) return { project, role, plan };
  }
  return null;
}
