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

/** Flips a business to APPROVED and runs the side effects that go with it —
 * shared between the admin's manual approve action and automatic approval
 * once the owner verifies their email, so both paths behave identically. */
export async function approveBusiness(businessId: string) {
  const business = await prisma.business.update({
    where: { id: businessId },
    data: { status: "APPROVED", approvedAt: new Date() },
    include: { owner: { select: { name: true, email: true, locale: true } } },
  });

  // Tried Loyalty Lite with this email: its stamp card and customers move in.
  await importLiteSalon(business.owner.email, businessId).catch((err) => console.error("[approve] importLiteSalon", err));

  // Its page in the salon directory was already given to this owner: booking shows there too.
  await linkWaitingClaim(business).catch((err) => console.error("[approve] linkWaitingClaim", err));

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
