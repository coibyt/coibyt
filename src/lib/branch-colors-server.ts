import { prisma } from "@/lib/prisma";
import { pickBranchColor } from "@/lib/branch-colors";

/** The colour of every branch of this owner, oldest first. Owners with a
 * single branch get none: there is nothing to tell apart. */
export async function ownerBranchColors(ownerId: string) {
  const all = await prisma.business.findMany({
    where: { ownerId },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, branchColor: true },
  });
  const order = all.map((b) => b.id);
  return all.map((b) => ({
    id: b.id,
    name: b.name,
    stored: b.branchColor,
    color: all.length > 1 ? pickBranchColor(b.branchColor, b.id, order) : null,
  }));
}
