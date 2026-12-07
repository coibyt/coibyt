import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Public: the photo a salon uploaded for an offer page. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const image = await prisma.offerImage.findUnique({ where: { offerPageId: id } });
  if (!image) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return new NextResponse(new Uint8Array(image.data), {
    headers: { "Content-Type": image.mimeType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
