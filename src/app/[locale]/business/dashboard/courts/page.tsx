import { addDays, format } from "date-fns";
import { fromZonedTime } from "date-fns-tz";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { CourtsManager } from "@/components/life/courts-manager";
import { localDate } from "@/lib/life/classes";

// Courts and rooms (VaraaAi Life, docs/LIFE-PLAN.md): the places, which
// services book them, and each place's bookings on a day.
export default async function CourtsPage({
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

  const [resources, services, bookings] = await Promise.all([
    prisma.resource.findMany({
      where: { businessId: business.id },
      select: { id: true, name: true, kind: true, active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.service.findMany({
      where: { businessId: business.id, active: true, bookingMode: { in: ["STAFF", "RESOURCE"] } },
      select: { id: true, name: true, durationMin: true, bookingMode: true, resources: { select: { resourceId: true } } },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.booking.findMany({
      where: {
        businessId: business.id,
        resourceId: { not: null },
        startsAt: { gte: dayStart, lt: dayEnd },
        status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL", "COMPLETED"] },
      },
      select: {
        id: true,
        resourceId: true,
        startsAt: true,
        endsAt: true,
        customerNote: true,
        service: { select: { name: true } },
        customer: { select: { name: true, phone: true } },
      },
      orderBy: { startsAt: "asc" },
    }),
  ]);

  return (
    <CourtsManager
      locale={locale}
      timezone={business.timezone}
      date={date}
      canEdit={!access.viewOnlyEverywhere}
      resources={resources}
      services={services.map((s) => ({
        id: s.id,
        name: s.name,
        durationMin: s.durationMin,
        isResource: s.bookingMode === "RESOURCE",
        resourceIds: s.resources.map((r) => r.resourceId),
      }))}
      bookings={bookings.map((b) => ({
        id: b.id,
        resourceId: b.resourceId!,
        startsAt: b.startsAt.toISOString(),
        endsAt: b.endsAt.toISOString(),
        note: b.customerNote,
        serviceName: b.service.name,
        name: b.customer.name,
        phone: access.canViewCustomerContactInfo ? b.customer.phone : null,
      }))}
    />
  );
}
