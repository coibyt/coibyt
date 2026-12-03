import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

const schema = z.object({ status: z.enum(["VISIBLE", "HIDDEN"]) });

/** Shows or hides a directory review or reply. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  await prisma.listingReview.updateMany({
    where: { id: (await params).id },
    data: { status: parsed.data.status, checkedAt: new Date(), flaggedAt: null },
  });
  return NextResponse.json({ ok: true });
}
