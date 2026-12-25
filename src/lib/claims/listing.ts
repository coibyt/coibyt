import { MARKETS, ownWebsite, type Listing, type Market } from "@/lib/listings";

/** A directory salon of any country, by its id. */
export function anyListing(id: string): { m: Market; l: Listing } | null {
  for (const m of Object.values(MARKETS)) {
    const l = m.listings.find((x) => x.id === id);
    if (l) return { m, l };
  }
  return null;
}

/** Sites where salons have only a page of their own: an address there says nothing about the salon. */
const SHARED = /(^|\.)(facebook|instagram|tiktok|linktr|google|wixsite|business|timma|phorest|treatwell|fresha|booksy|planity|varaaheti|vello|gmail|outlook|hotmail|yahoo|icloud)\.[a-z.]+$/;

/** The domain of the salon's own website, which its staff's email addresses would end in. */
export function siteDomain(l: Listing): string | null {
  const site = ownWebsite(l);
  if (!site) return null;
  try {
    const host = new URL(site).hostname.toLowerCase().replace(/^www\./, "");
    return SHARED.test(host) ? null : host;
  } catch {
    return null;
  }
}

/** Whether an email address belongs to the salon's own website. */
export function sameDomain(email: string, l: Listing): boolean {
  const site = siteDomain(l);
  const mail = email.split("@").at(-1)?.toLowerCase();
  if (!site || !mail || SHARED.test(mail)) return false;
  return mail === site || mail.endsWith(`.${site}`) || site.endsWith(`.${mail}`);
}
