import { prisma } from "@/lib/prisma";
import { sendMail, businessReadyEmail } from "@/lib/mailer";
import { geocodeAddress } from "@/lib/geocode";
import { linkWaitingClaim } from "@/lib/claims/late-link";
import { importLiteSalon } from "@/lib/loyalty-lite";

const COUNTRY_NAMES: Record<string, string> = {
  VN: "Vietnam",
  FI: "Finland",
  PL: "Poland",
  DE: "Germany",
  KH: "Cambodia",
  TH: "Thailand",
};

const withOwner = { owner: { select: { name: true, email: true, locale: true, emailVerified: true } } } as const;

/** What an email address brings along: the Loyalty Lite stamp card with its
 * customers, and the page in the salon directory given to that address. Only
 * once the address is verified, or typing someone else's would be enough to
 * take their data. Runs when the salon opens and again when the owner verifies. */
export async function linkEmailData(businessId: string) {
  const business = await prisma.business.findUnique({ where: { id: businessId }, include: withOwner });
  if (!business?.owner.emailVerified) return;
  await importLiteSalon(business.owner.email, businessId).catch((err) => console.error("[approve] importLiteSalon", err));
  await linkWaitingClaim(business).catch((err) => console.error("[approve] linkWaitingClaim", err));
}

/** Opens the owner's salons still waiting from before sign-up opened them by
 * itself (owner's decision, 2027-01-02). Rejected and suspended ones stay shut. */
export async function openWaitingSalons(ownerId: string) {
  const waiting = await prisma.business.findMany({ where: { ownerId, status: "PENDING" }, select: { id: true } });
  for (const b of waiting) await approveBusiness(b.id);
  return waiting.length;
}

/** Flips a business to APPROVED and runs the side effects that go with it —
 * shared between sign-up and the admin's manual approve action. Two calls at
 * once run them (and send the email) only once. */
export async function approveBusiness(businessId: string) {
  const { count } = await prisma.business.updateMany({
    where: { id: businessId, status: { not: "APPROVED" } },
    data: { status: "APPROVED", approvedAt: new Date() },
  });
  const business = await prisma.business.findUniqueOrThrow({ where: { id: businessId }, include: withOwner });
  if (!count) return business;

  await linkEmailData(businessId);

  // Best-effort — a missing/unresolvable address just means the business
  // won't show up on the map yet, it doesn't block approval either way.
  // Only reached when the owner skipped the apply form's address-autocomplete
  // suggestions, since picking one already sets lat/lng directly.
  if (business.lat === null && business.addressLine && business.city) {
    const countryName = COUNTRY_NAMES[business.country] ?? "Vietnam";
    const coords = await geocodeAddress(business.addressLine, business.city, countryName);
    if (coords) {
      await prisma.business.update({
        where: { id: businessId },
        data: { lat: coords.lat, lng: coords.lng },
      });
    }
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";
  const email = businessReadyEmail({
    ownerName: business.owner.name,
    businessName: business.name,
    dashboardUrl: `${siteUrl}/business/dashboard`,
    guideUrl: `${siteUrl}${business.owner.locale === "vi" ? "" : `/${business.owner.locale}`}/business/start`,
    locale: business.owner.locale,
  });
  // The salon is already approved at this point, so a mail-server hiccup
  // must not turn the whole request into an error.
  try {
    await sendMail({ to: business.owner.email, ...email });
  } catch (err) {
    console.error("[approveBusiness] ready email failed", err);
  }

  return business;
}
