import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Counts one visit to a published offer page (the page sends it once per
 * browser session). Nothing about the visitor is stored. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) return NextResponse.json({ ok: false }, { status: 400 });
  await prisma.offerPage.updateMany({ where: { id, published: true }, data: { views: { increment: 1 } } });
  return NextResponse.json({ ok: true });
}
