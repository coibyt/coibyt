import { prisma } from "@/lib/prisma";
import { brandOf } from "@/lib/share/config";
import { pointsBranches, saveSharedSetting, sharedSetting } from "@/lib/share/server";

/** The salon's own ad tags (Meta Pixel, Google tag) on its pages here: the loyalty card, the
 * card's invite, a friend's invite (/r/…), its website and its booking pages. Never on /embed,
 * which sits inside the salon's own site and its own tags. They let the salon show its
 * ads again to people who opened them. One setting for all the owner's branches, and nothing
 * loads until the visitor says yes to this salon's ads (src/components/salon-ads.tsx). */
export type SalonAdsSettings = { on: boolean; meta: string | null; google: string[] };
export type SalonAdsPage = "card" | "card-invite" | "friend-invite" | "salon" | "booking";
export const SALON_ADS_PAGES: SalonAdsPage[] = ["card", "card-invite", "friend-invite", "salon", "booking"];

const key = (businessId: string) => `salonAds:${businessId}`;

/** Ids go into a script, so only the exact shapes the ad networks use get through. */
export function cleanSalonAds(raw: unknown): SalonAdsSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as { on?: unknown; meta?: unknown; google?: unknown };
  const meta = String(r.meta ?? "").trim();
  const google = (Array.isArray(r.google) ? r.google : String(r.google ?? "").split(/[\s,;]+/)).map((x) => String(x).trim().toUpperCase());
  return {
    on: r.on === true,
    meta: /^\d{6,20}$/.test(meta) ? meta : null,
    google: [...new Set(google.filter((x) => /^(AW-\d{6,15}|GT-[A-Z0-9]{5,15}|G-[A-Z0-9]{6,15})$/.test(x)))].slice(0, 4),
  };
}

export async function loadSalonAds(businessId: string): Promise<SalonAdsSettings> {
  const row = await sharedSetting(key, businessId);
  try {
    return cleanSalonAds(row ? JSON.parse(row.value) : null);
  } catch {
    return cleanSalonAds(null);
  }
}
export async function saveSalonAds(businessId: string, raw: unknown) {
  const s = cleanSalonAds(raw);
  await saveSharedSetting(key, businessId, s);
  return s;
}

/** What a page needs to ask for consent and load the tags; null when the salon has none on.
 * Never breaks the page. */
export async function salonAdsFor(businessId: string): Promise<{ id: string; name: string } | null> {
  try {
    const s = await loadSalonAds(businessId);
    if (!s.on || (!s.meta && !s.google.length)) return null;
    const branches = await pointsBranches(businessId);
    if (!branches.length) return null;
    // One answer for all branches, kept under the oldest one.
    return { id: branches[0].id, name: (branches.length > 1 && brandOf(branches.map((b) => b.name)).brand) || branches[0].name };
  } catch (err) {
    console.error("[salon ads]", err);
    return null;
  }
}

export const salonExists = async (id: string) => !!(await prisma.business.findFirst({ where: { id, isDemo: false, status: "APPROVED" }, select: { id: true } }));
