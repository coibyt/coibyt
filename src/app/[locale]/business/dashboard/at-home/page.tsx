import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { AtHomeManager } from "@/components/life/at-home-manager";

// At-home services (VaraaAi Life, docs/LIFE-PLAN.md): which services are
// done at the customer's address, and the next visits with their addresses.
export default async function AtHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const access = await getBusinessAccess();
  if (!access) return null;
  if (!access.isOwner && !access.permissions.services) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const { business } = access;
  const now = new Date();
  const [services, visits] = await Promise.all([
    prisma.service.findMany({
      where: { businessId: business.id, active: true, bookingMode: "STAFF" },
      select: { id: true, name: true, durationMin: true, atCustomerAddress: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.booking.findMany({
      where: {
        businessId: business.id,
        customerAddress: { not: null },
        startsAt: { gte: now, lt: new Date(now.getTime() + 14 * 86400000) },
        status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] },
      },
      select: {
        id: true,
        startsAt: true,
        customerAddress: true,
        service: { select: { name: true } },
        staff: { select: { name: true } },
        customer: { select: { name: true, phone: true } },
      },
      orderBy: { startsAt: "asc" },
      take: 200,
    }),
  ]);
  return (
    <AtHomeManager
      locale={locale}
      timezone={business.timezone}
      canEdit={!access.viewOnlyEverywhere}
      services={services.map((s) => ({ id: s.id, name: s.name, durationMin: s.durationMin, atHome: s.atCustomerAddress }))}
      visits={visits.map((v) => ({
        id: v.id,
        startsAt: v.startsAt.toISOString(),
        address: v.customerAddress ?? "",
        serviceName: v.service.name,
        staffName: v.staff?.name ?? null,
        name: v.customer.name,
        phone: access.canViewCustomerContactInfo ? v.customer.phone : null,
      }))}
    />
  );
}
