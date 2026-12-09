import { addDays, format } from "date-fns";
import { fromZonedTime } from "date-fns-tz";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { TablesManager } from "@/components/life/tables-manager";
import { localDate } from "@/lib/life/classes";

// Restaurant tables (VaraaAi Life, docs/LIFE-PLAN.md): which services are
// booked as tables, seats and party limits, and the reservations of a day.
export default async function TablesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ date?: string }>;
}) {
  const { locale } = await params;
  const access = await getBusinessAccess();
  if (!access) return null;
  if (!access.isOwner && !access.permissions.services) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const { business } = access;
  const raw = (await searchParams).date;
  const date = raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : localDate(new Date(), business.timezone);
  const dayStart = fromZonedTime(date, business.timezone);
  const dayEnd = fromZonedTime(format(addDays(new Date(`${date}T12:00:00Z`), 1), "yyyy-MM-dd"), business.timezone);

  const services = await prisma.service.findMany({
    where: { businessId: business.id, active: true, bookingMode: { in: ["STAFF", "PARTY"] } },
    select: { id: true, name: true, durationMin: true, bookingMode: true, capacity: true, maxPartySize: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  const tableIds = services.filter((s) => s.bookingMode === "PARTY").map((s) => s.id);
  const reservations = tableIds.length
    ? await prisma.booking.findMany({
        where: {
          serviceId: { in: tableIds },
          startsAt: { gte: dayStart, lt: dayEnd },
          status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL", "COMPLETED", "NO_SHOW"] },
        },
        select: {
          id: true,
          startsAt: true,
          partySize: true,
          status: true,
          customerNote: true,
          service: { select: { name: true } },
          customer: { select: { name: true, phone: true } },
        },
        orderBy: { startsAt: "asc" },
      })
    : [];

  return (
    <TablesManager
      locale={locale}
      timezone={business.timezone}
      date={date}
      canEdit={!access.viewOnlyEverywhere}
      services={services.map((s) => ({
        id: s.id,
        name: s.name,
        durationMin: s.durationMin,
        isTable: s.bookingMode === "PARTY",
        capacity: s.capacity,
        maxPartySize: s.maxPartySize,
      }))}
      reservations={reservations.map((r) => ({
        id: r.id,
        startsAt: r.startsAt.toISOString(),
        partySize: r.partySize ?? 1,
        status: r.status,
        note: r.customerNote,
        serviceName: r.service.name,
        name: r.customer.name,
        phone: access.canViewCustomerContactInfo ? r.customer.phone : null,
      }))}
    />
  );
}
