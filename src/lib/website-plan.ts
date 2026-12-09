import { prisma } from "@/lib/prisma";
import { notifyAdminsOfDomains } from "@/lib/site-domain-plan";

/** The self-serve website plan sold on /website: free forever, PRO for a
 * price (see website-plan-constants.ts). A gift code adds PRO months; with
 * no code a new website gets PRO for TRIAL_DAYS, then stays on FREE. */
import { FOUNDING_CODE_PREFIX, FOUNDING_SLOTS, TRIAL_DAYS, websiteTier, type WebsiteTier } from "@/lib/website-plan-constants";
export * from "@/lib/website-plan-constants";

export type CodeError = "NOT_FOUND" | "USED_UP" | "EXPIRED" | "ALREADY_USED";

export function normalizeCode(code: string) {
  return code.trim().toUpperCase().replace(/\s+/g, "");
}

/** A gift code that can still be used, or why not. */
export async function checkGiftCode(raw: string): Promise<{ ok: true; months: number; code: string } | { ok: false; error: CodeError }> {
  const code = normalizeCode(raw);
  if (!code) return { ok: false, error: "NOT_FOUND" };
  const row = await prisma.websiteGiftCode.findUnique({ where: { code } });
  if (!row || !row.active) return { ok: false, error: "NOT_FOUND" };
  if (row.expiresAt && row.expiresAt < new Date()) return { ok: false, error: "EXPIRED" };
  if (row.maxUses != null && row.uses >= row.maxUses) return { ok: false, error: "USED_UP" };
  return { ok: true, months: row.months, code };
}

function addMonths(from: Date, months: number) {
  const d = new Date(from);
  d.setMonth(d.getMonth() + months);
  return d;
}

/** Puts the salon's website on the plan: a gift code adds its months (from
 * today, or from the current end if that is later); with no code a new plan
 * gets the trial. Returns the new end date. */
export async function startWebsitePlan(businessId: string, rawCode: string | null | undefined): Promise<{ ok: true; until: Date; months: number | null } | { ok: false; error: CodeError }> {
  const landing = await prisma.landingPage.upsert({
    where: { businessId },
    update: {},
    create: { businessId },
    select: { id: true, planUntil: true, planCode: true },
  });
  const now = new Date();

  if (rawCode && normalizeCode(rawCode)) {
    const check = await checkGiftCode(rawCode);
    if (!check.ok) return check;
    if (landing.planCode === check.code) return { ok: false, error: "ALREADY_USED" };
    const base = landing.planUntil && landing.planUntil > now ? landing.planUntil : now;
    const until = addMonths(base, check.months);
    await prisma.$transaction([
      prisma.websiteGiftCode.update({ where: { code: check.code }, data: { uses: { increment: 1 } } }),
      prisma.landingPage.update({ where: { id: landing.id }, data: { planUntil: until, planCode: check.code } }),
    ]);
    // Paid now: an own domain added during the trial can be connected.
    await notifyAdminsOfDomains(businessId).catch(() => {});
    return { ok: true, until, months: check.months };
  }

  if (landing.planUntil) return { ok: true, until: landing.planUntil, months: null };
  const until = new Date(now.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  await prisma.landingPage.update({ where: { id: landing.id }, data: { planUntil: until } });
  return { ok: true, until, months: null };
}

/** How many founding-price seats are still open (salons on a FOUNDER… code count as taken). */
export async function foundingSeatsLeft(): Promise<number> {
  const taken = await prisma.landingPage.count({ where: { planCode: { startsWith: FOUNDING_CODE_PREFIX } } });
  return Math.max(0, FOUNDING_SLOTS - taken);
}

/** The salon's website plan tier (LEGACY when it never joined the self-serve plan). */
export async function businessWebsiteTier(businessId: string): Promise<WebsiteTier> {
  const landing = await prisma.landingPage.findUnique({ where: { businessId }, select: { planUntil: true } });
  return websiteTier(landing?.planUntil);
}
