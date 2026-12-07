import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { ADMIN_ACT_COOKIE } from "@/lib/current-business";
import { WebsiteRequestsAdmin } from "@/components/offers/website-requests-admin";

export const dynamic = "force-dynamic";

/** Admin › Làm website hộ: build requests, and salon domains waiting to be
 * added on the hosting. */
export default async function AdminWebsiteRequestsPage() {
  const [requests, domains, acting] = await Promise.all([
    prisma.websiteRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      include: { business: { select: { id: true, slug: true, name: true } } },
    }),
    prisma.siteDomain.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      include: { business: { select: { slug: true, name: true } } },
    }),
    (async () => (await cookies()).get(ADMIN_ACT_COOKIE)?.value ?? null)(),
  ]);
  return (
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
        business: d.business,
      }))}
    />
  );
}
