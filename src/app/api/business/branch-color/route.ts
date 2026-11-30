import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isBranchColorId } from "@/lib/branch-colors";

const schema = z.object({
  businessId: z.string().cuid(),
  // A colour id, "none", or null = automatic.
  color: z.string().refine(isBranchColorId).nullable(),
});

/** Settings › Branches: the owner picks a branch's colour in the dashboard. */
export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const { count } = await prisma.business.updateMany({
    where: { id: parsed.data.businessId, ownerId: session.user.id },
    data: { branchColor: parsed.data.color },
  });
  if (!count) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
