import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";
import { PLAN_SINCE } from "@/lib/website-plan-constants";

/** An own domain is a paid Pro feature: it is connected and served only
 * while the website plan is paid (a Stripe payment or a gift code, not the
 * free trial), or for websites from before the plan (Pro for good). A plan
 * paid for one branch covers the owner's others. */
const PLAN = { createdAt: true, landingPage: { select: { planUntil: true, planCode: true } } } as const;
export const DOMAIN_PLAN_SELECT = { ...PLAN, owner: { select: { businesses: { where: { isDemo: false }, select: PLAN } } } } as const;
type Plan = { createdAt: Date; landingPage: { planUntil: Date | null; planCode: string | null } | null };

export function domainPlanOk(business: Plan & { owner: { businesses: Plan[] } }, now = new Date()) {
  const landing = business.landingPage;
  if (!landing) return false;
  const all = [business, ...business.owner.businesses];
  if (!landing.planUntil && all.some((b) => b.createdAt < PLAN_SINCE)) return true;
  return all.some(({ landingPage: l }) => !!l?.planUntil && l.planUntil > now && !!l.planCode);
}

export async function businessDomainPlanOk(businessId: string) {
  const business = await prisma.business.findUnique({ where: { id: businessId }, select: DOMAIN_PLAN_SELECT });
  return !!business && domainPlanOk(business);
}

/** Tells the VaraaAi admins to add the salon's waiting domains on the
 * hosting. Sent only once the plan is paid, so nobody does this by hand for
 * a salon that is only trying VaraaAi out. */
export async function notifyAdminsOfDomains(businessId: string) {
  const [business, domains, admins] = await Promise.all([
    prisma.business.findUnique({ where: { id: businessId }, select: { name: true } }),
    prisma.siteDomain.findMany({ where: { businessId, status: "PENDING" }, select: { hostname: true } }),
    prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } }),
  ]);
  if (!domains.length) return;
  for (const d of domains) {
    for (const a of admins) {
      await sendMail({
        to: a.email,
        subject: `Tên miền mới cần thêm vào Hostinger: ${d.hostname}`,
        html: `<p>${esc(business?.name ?? "Một tiệm")} đã thanh toán gói Pro và có tên miền <b>${esc(d.hostname)}</b> (và www.${esc(d.hostname)}).</p><p>Vào hPanel → Websites → varaaai.com → Domains → thêm làm tên miền phụ (parked/alias), rồi bấm "Kiểm tra" ở trang Admin → Website hộ.</p>`,
      }).catch(() => {});
    }
  }
}
