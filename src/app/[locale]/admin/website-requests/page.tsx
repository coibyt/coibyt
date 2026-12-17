import { DOMAIN_PLAN_SELECT, domainPlanOk } from "@/lib/site-domain-plan";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { ADMIN_ACT_COOKIE } from "@/lib/current-business";
import { WebsiteRequestsAdmin } from "@/components/offers/website-requests-admin";
import { WebsiteCodesAdmin } from "@/components/website-codes-admin";
import { adminOnly } from "@/lib/admin-only";

export const dynamic = "force-dynamic";

/** Admin › Làm website hộ: build requests, and salon domains waiting to be
 * added on the hosting. */
export default async function AdminWebsiteRequestsPage() {
  await adminOnly();
  const [requests, domains, acting, codes] = await Promise.all([
    prisma.websiteRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      include: { business: { select: { id: true, slug: true, name: true } } },
    }),
    prisma.siteDomain.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      include: { business: { select: { slug: true, name: true, ...DOMAIN_PLAN_SELECT } } },
    }),
    (async () => (await cookies()).get(ADMIN_ACT_COOKIE)?.value ?? null)(),
    prisma.websiteGiftCode.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
  ]);
  return (
    <>
    <WebsiteCodesAdmin
      codes={codes.map((c) => ({
        id: c.id,
        code: c.code,
        months: c.months,
        maxUses: c.maxUses,
        uses: c.uses,
        expiresAt: c.expiresAt?.toISOString() ?? null,
        active: c.active,
        note: c.note,
      }))}
    />
    <WebsiteRequestsAdmin
      actingBusinessId={acting}
      requests={requests.map((r) => ({
        id: r.id,
        package: r.package,
        name: r.name,
        email: r.email,
        phone: r.phone,
        salonName: r.salonName,
        city: r.city,
        locale: r.locale,
        message: r.message,
        status: r.status,
        adminNote: r.adminNote,
        createdAt: r.createdAt.toISOString(),
        business: r.business,
      }))}
      domains={domains.map((d) => ({
        id: d.id,
        hostname: d.hostname,
        status: d.status,
        createdAt: d.createdAt.toISOString(),
        paid: domainPlanOk(d.business),
        business: { slug: d.business.slug, name: d.business.name },
      }))}
    />
    </>
  );
}
