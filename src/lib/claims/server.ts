import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { anyListing } from "@/lib/claims/listing";
import { profilePath } from "@/lib/listings";

const DAY = 24 * 60 * 60_000;

/** Shows a change on the salon's page now. Hostinger runs several copies of the app, so
 * the others may keep the old page until it is an hour old. */
export function refreshListing(listingId: string) {
  const hit = anyListing(listingId);
  if (!hit) return;
  const path = profilePath(hit.m, listingId);
  revalidatePath(path);
  for (const l of ["vi", "en", "fi", "de", "pl", "cs", "th", "ja"]) revalidatePath(`/${l}${path}`);
}

/** Personal data isn't kept longer than the form promises. */
export async function tidyClaims() {
  await prisma.listingClaim.deleteMany({
    where: {
      OR: [
        { status: "NEW", createdAt: { lt: new Date(Date.now() - 7 * DAY) } },
        { status: { in: ["REJECTED", "REVOKED"] }, decidedAt: { lt: new Date(Date.now() - 90 * DAY) } },
      ],
    },
  });
}

/** Requests waiting for the admin; 0 when the table can't be read, so the admin menu always opens. */
export async function waitingClaims() {
  try {
    return await prisma.listingClaim.count({ where: { status: "PENDING" } });
  } catch {
    return 0;
  }
}
