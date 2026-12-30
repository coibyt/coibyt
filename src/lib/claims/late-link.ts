/** A salon that goes live after its owner was given the page in the directory is linked to it by itself. */
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { anyListing } from "@/lib/claims/listing";
import { refreshListing } from "@/lib/claims/server";
import { ensureClaims } from "@/lib/claims/setup";
import { placeName, type Listing, type Market } from "@/lib/listings";

const plain = (s: string | null | undefined) => slugify(s ?? "").replace(/-/g, "");
const digits = (s: string | null | undefined) => (s ?? "").replace(/\D/g, "").slice(-8);

/** The same salon: the same phone number, or the same name in the same city. */
export function sameSalon(b: { name: string; city: string | null; phone: string | null }, m: Market, l: Listing): boolean {
  if (digits(b.phone).length === 8 && digits(b.phone) === digits(l.phone)) return true;
  const [x, y] = [plain(b.name), plain(l.name)];
  if (x.length < 3 || y.length < 3 || !(x.includes(y) || y.includes(x))) return false;
  return !b.city || !!plain(b.city) && plain(l.address).includes(plain(b.city)) || (["vi", "en", "fi"] as const).some((g) => plain(placeName(m, m.city, g)) === plain(b.city));
}

export async function linkWaitingClaim(b: { id: string; name: string; city: string | null; phone: string | null; isDemo: boolean; owner: { email: string } }) {
  if (b.isDemo || !(await ensureClaims())) return;
  if (await prisma.listingClaim.findUnique({ where: { businessId: b.id }, select: { id: true } })) return;
  const claims = await prisma.listingClaim.findMany({ where: { status: "APPROVED", businessId: null, email: b.owner.email }, select: { id: true, listingId: true } });
  for (const c of claims) {
    const hit = anyListing(c.listingId);
    if (!hit || !sameSalon(b, hit.m, hit.l)) continue;
    await prisma.listingClaim.updateMany({ where: { id: c.id, status: "APPROVED", businessId: null }, data: { businessId: b.id, linkedAt: new Date() } });
    refreshListing(c.listingId);
    return;
  }
}
