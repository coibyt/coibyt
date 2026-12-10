import { prisma } from "@/lib/prisma";
import { currentActor, seesOwner } from "@/lib/agency/server";
import { PUBLIC_STATUSES, type ListingStatus } from "@/lib/agency/types";

/** An uploaded listing image. House photos of a public listing are public; the
 * land title and consignment form only for the source and managers. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const img = await prisma.brokerImage.findUnique({
    where: { id },
    select: { kind: true, imageData: true, imageMimeType: true, listing: { select: { status: true, sourceId: true, firm: { select: { id: true, isDemo: true } } } } },
  });
  if (!img?.imageData) return new Response("Not found", { status: 404 });
  const open = img.kind === "PHOTO" && PUBLIC_STATUSES.includes(img.listing.status as ListingStatus);
  if (!open) {
    const actor = await currentActor(img.listing.firm);
    const ok = img.kind === "PHOTO" ? actor.role !== "VISITOR" : seesOwner(actor, img.listing);
    if (!ok) return new Response("Forbidden", { status: 403 });
  }
  return new Response(new Uint8Array(img.imageData), {
    headers: { "Content-Type": img.imageMimeType ?? "image/jpeg", "Cache-Control": open ? "public, max-age=86400" : "private, no-store" },
  });
}
