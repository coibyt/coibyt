import { prisma } from "@/lib/prisma";

/** A project's plan picture or cover photo (public, like the project page). */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const img = await prisma.estateImage.findUnique({ where: { id }, select: { imageData: true, imageMimeType: true } });
  if (!img) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(img.imageData), { headers: { "Content-Type": img.imageMimeType, "Cache-Control": "public, max-age=31536000, immutable" } });
}
