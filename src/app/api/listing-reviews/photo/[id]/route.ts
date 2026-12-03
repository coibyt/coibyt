import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

/** A review's photo: public once the review is shown, before that only for the admin. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const p = await prisma.listingReviewPhoto.findUnique({
    where: { id: (await params).id },
    select: { data: true, review: { select: { status: true } } },
  });
  if (!p || (p.review.status !== "VISIBLE" && !(await requireAdmin()))) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return new NextResponse(Buffer.from(p.data), {
    headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=3600" },
  });
}
