import { prisma } from "@/lib/prisma";

/** The self-serve website plan sold on /website (owner, 2026-12-08): the
 * first year is free with a gift code from an ad, then 500k VND a year.
 * Without a code a salon can still try its website for TRIAL_DAYS. */
import { TRIAL_DAYS } from "@/lib/website-plan-constants";
export { TRIAL_DAYS, WEBSITE_PRICE_VND } from "@/lib/website-plan-constants";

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
    return { ok: true, until, months: check.months };
  }

  if (landing.planUntil) return { ok: true, until: landing.planUntil, months: null };
  const until = new Date(now.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  await prisma.landingPage.update({ where: { id: landing.id }, data: { planUntil: until } });
  return { ok: true, until, months: null };
}
