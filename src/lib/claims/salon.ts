/** The account and the VaraaAi salon behind an approved request: the salon is opened
 * from what the directory knows and linked to its page, so the owner has nothing to connect. */
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { currencyForCountry, timezoneForSalon } from "@/lib/countries";
import { slugify } from "@/lib/slugify";
import { approveBusiness } from "@/lib/approve-business";
import { recordOwnerStart } from "@/lib/owner-start/record";
import { awardSignupBonusIfFirstBusiness } from "@/lib/vara-points";
import { anyListing } from "@/lib/claims/listing";
import { sameSalon } from "@/lib/claims/late-link";
import { missingFor, salonForClaim, type Missing } from "@/lib/claims/public";
import { refreshListing } from "@/lib/claims/server";
import { countryOf, placeName, type Listing, type Market, type ServiceSlug } from "@/lib/listings";

const CATEGORY: Record<ServiceSlug, string> = {
  ripsienpidennykset: "eyebrows-lashes",
  geelikynnet: "nails",
  hieronta: "spa-massage",
  kasvohoidot: "skincare",
  kampaamo: "hair-salon",
  parturi: "barber",
  meikkaus: "makeup",
};

/** Whether the applicant still has to choose a password: no account yet, or one nobody has confirmed. */
export async function needsPassword(email: string): Promise<boolean> {
  const u = await prisma.user.findUnique({ where: { email }, select: { emailVerified: true, isGuest: true } });
  return !u || u.isGuest || !u.emailVerified;
}

/** The applicant's account. Only called with the secret link from their email, so the address is theirs. */
export async function openAccount(claim: { email: string; name: string; phone: string; locale: string }, password: string) {
  const data = { password: await bcrypt.hash(password, 12), emailVerified: new Date(), isGuest: false };
  const { id } = await prisma.user.upsert({
    where: { email: claim.email },
    update: data,
    create: { ...data, email: claim.email, name: claim.name, phone: claim.phone, locale: claim.locale },
    select: { id: true },
  });
  // A salon they had already registered was only waiting for this address to be confirmed.
  const waiting = await prisma.business.findMany({ where: { ownerId: id, status: "PENDING" }, select: { id: true } });
  for (const b of waiting) await approveBusiness(b.id);
}

async function open(ownerId: string, m: Market, l: Listing): Promise<string> {
  const country = countryOf(m);
  const city = placeName(m, m.city, country === "VN" ? "vi" : country === "FI" ? "fi" : country === "DE" ? "de" : country === "PL" ? "pl" : country === "CZ" ? "cs" : "en");
  const wanted = [...new Set(l.services.map((s) => CATEGORY[m.services[s]]).filter(Boolean))];
  const categories = await prisma.category.findMany({ where: { slug: { in: wanted } }, select: { id: true } });
  const base = slugify(l.name) || "business";
  let slug = base;
  for (let n = 2; await prisma.business.findUnique({ where: { slug }, select: { id: true } }); n++) slug = `${base}-${n}`;
  const { id } = await prisma.business.create({
    data: {
      ownerId,
      slug,
      aiChatEnabled: true,
      name: l.name,
      // The city has its own field.
      addressLine: l.address.endsWith(` ${city}`) ? l.address.slice(0, -city.length).replace(/[\s,]+$/, "") : l.address,
      city,
      phone: l.phone,
      ...(l.lat != null && l.lng != null && !l.approx ? { lat: l.lat, lng: l.lng } : {}),
      country,
      timezone: timezoneForSalon(country, city) ?? "Asia/Ho_Chi_Minh",
      defaultCurrency: currencyForCountry(country),
      status: "APPROVED",
      approvedAt: new Date(),
      categories: { create: categories.map((c) => ({ categoryId: c.id })) },
    },
    select: { id: true },
  });
  await prisma.user.updateMany({ where: { id: ownerId, role: "CUSTOMER" }, data: { role: "BUSINESS_OWNER" } });
  await awardSignupBonusIfFirstBusiness(ownerId).catch((err) => console.error("[claims] sign-up bonus", err));
  await recordOwnerStart(ownerId, "claim", null);
  return id;
}

export type Linked = { name: string; slug: string; missing: Missing[] };

/** Links the applicant's salon to the page they were approved for, opening one if they have none.
 * Null when there is no confirmed account yet, or their salons are all different ones: then they choose. */
export async function linkApproved(claimId: string): Promise<Linked | null> {
  const claim = await prisma.listingClaim.findUnique({ where: { id: claimId }, select: { status: true, listingId: true, email: true, businessId: true } });
  const hit = claim && anyListing(claim.listingId);
  if (!claim || !hit || claim.status !== "APPROVED") return null;
  let id = claim.businessId;
  if (!id) {
    const user = await prisma.user.findUnique({ where: { email: claim.email }, select: { id: true, isGuest: true, emailVerified: true } });
    if (!user || user.isGuest || !user.emailVerified) return null;
    const own = await prisma.business.findMany({
      where: { ownerId: user.id, isDemo: false },
      select: { id: true, name: true, city: true, phone: true, status: true, listingClaim: { select: { id: true } } },
      orderBy: { createdAt: "asc" },
    });
    id = own.find((b) => b.status === "APPROVED" && !b.listingClaim && sameSalon(b, hit.m, hit.l))?.id ?? null;
    if (!id && own.length) return null;
    id ??= await open(user.id, hit.m, hit.l);
    try {
      await prisma.listingClaim.updateMany({ where: { id: claimId, status: "APPROVED", businessId: null }, data: { businessId: id, linkedAt: new Date() } });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return null;
      throw err;
    }
    refreshListing(claim.listingId);
  }
  const b = await salonForClaim(id);
  return b && { name: b.name, slug: b.slug, missing: missingFor(b) };
}
