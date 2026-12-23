import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { liveWhere } from "@/lib/market/server";

/** A photo of an ad that is showing; an admin also sees those still waiting. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const live = await prisma.marketAdPhoto.findFirst({ where: { id, ad: liveWhere() }, select: { data: true } });
  const photo = live ?? ((await requireAdmin()) ? await prisma.marketAdPhoto.findUnique({ where: { id }, select: { data: true } }) : null);
  if (!photo) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return new NextResponse(Buffer.from(photo.data), {
    headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": live ? "public, max-age=3600" : "private, no-store" },
  });
}
