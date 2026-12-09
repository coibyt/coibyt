import { prisma } from "@/lib/prisma";
import { currentActor } from "@/lib/estate/server";

/** A transfer receipt photo: only the accountant, the developer and the
 * sales person of that deal may open it. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await prisma.estateReceipt.findUnique({ where: { id }, include: { lot: { select: { salesId: true, project: { select: { id: true, isDemo: true } } } } } });
  if (!r) return new Response("Not found", { status: 404 });
  const actor = await currentActor(r.lot.project);
  const ok = actor.role === "ACCOUNTANT" || actor.role === "OWNER" || (actor.role === "SALES" && actor.id === r.lot.salesId);
  if (!ok) return new Response("Forbidden", { status: 403 });
  return new Response(new Uint8Array(r.imageData), { headers: { "Content-Type": r.imageMimeType, "Cache-Control": "private, max-age=3600" } });
}
