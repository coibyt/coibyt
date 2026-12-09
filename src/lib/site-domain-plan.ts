import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";

/** An own domain is a paid Pro feature: it is connected and served only
 * while the website plan is paid (a Stripe payment or a gift code, not the
 * free trial), or for websites from before the plan (Pro for good). */
export function domainPlanOk(landing: { planUntil: Date | null; planCode: string | null } | null | undefined, now = new Date()) {
  if (!landing) return false;
  if (!landing.planUntil) return true;
  return landing.planUntil > now && !!landing.planCode;
}

export async function businessDomainPlanOk(businessId: string) {
  const landing = await prisma.landingPage.findUnique({ where: { businessId }, select: { planUntil: true, planCode: true } });
  return domainPlanOk(landing);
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
