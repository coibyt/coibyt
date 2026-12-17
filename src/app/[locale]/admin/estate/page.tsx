import { prisma } from "@/lib/prisma";
import { estateTier } from "@/lib/estate/plan";
import { EstateAdmin } from "@/components/estate/estate-admin";
import { adminOnly } from "@/lib/admin-only";

export const dynamic = "force-dynamic";

/** Admin: every Estate project, its plan, and buttons to confirm a payment. */
export default async function AdminEstate() {
  await adminOnly();
  const projects = await prisma.estateProject.findMany({
    where: { isDemo: false },
    orderBy: { createdAt: "desc" },
    select: { id: true, slug: true, name: true, planUntil: true, planPaid: true, isDemo: true, createdAt: true, _count: { select: { lots: true } }, members: { where: { role: "OWNER" }, select: { userId: true } } },
  });
  const users = await prisma.user.findMany({ where: { id: { in: projects.flatMap((p) => p.members.map((m) => m.userId)) } }, select: { id: true, email: true, name: true } });
  const byId = new Map(users.map((u) => [u.id, u]));
  return (
    <EstateAdmin
      rows={projects.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        lots: p._count.lots,
        tier: estateTier(p),
        until: p.planUntil?.toISOString() ?? null,
        created: p.createdAt.toISOString(),
        payCode: `ESTATE ${p.id.slice(-8).toUpperCase()}`,
        owners: p.members.map((m) => byId.get(m.userId)?.email ?? m.userId),
      }))}
    />
  );
}
