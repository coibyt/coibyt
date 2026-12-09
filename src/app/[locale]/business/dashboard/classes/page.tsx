import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { ClassesManager } from "@/components/life/classes-manager";
import { getClassSessions, localDate } from "@/lib/life/classes";

// Group classes (VaraaAi Life, docs/LIFE-PLAN.md): which services are classes,
// their places and weekly times, and who is booked in the coming week.
export default async function ClassesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const access = await getBusinessAccess();
  if (!access) return null;
  if (!access.isOwner && !access.permissions.services) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const { business } = access;

  const [services, staff, schedules] = await Promise.all([
    prisma.service.findMany({
      // Restaurant tables have their own page (/business/dashboard/tables).
      where: { businessId: business.id, active: true, bookingMode: { in: ["STAFF", "CLASS"] } },
      select: { id: true, name: true, durationMin: true, bookingMode: true, capacity: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.staff.findMany({ where: { businessId: business.id, active: true }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
    prisma.classSchedule.findMany({
      where: { businessId: business.id },
      select: { serviceId: true, weekday: true, startMinute: true, staffId: true },
      orderBy: [{ weekday: "asc" }, { startMinute: "asc" }],
    }),
  ]);

  const today = localDate(new Date(), business.timezone);
  const classServices = services.filter((s) => s.bookingMode === "CLASS");
  const upcoming = await Promise.all(
    classServices.map(async (s) => {
      const sessions = (await getClassSessions(s.id, today, 7)).slice(0, 12);
      const rosters = await prisma.booking.findMany({
        where: {
          serviceId: s.id,
          startsAt: { in: sessions.map((x) => x.startsAt) },
          status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"] },
        },
        select: { startsAt: true, partySize: true, customer: { select: { name: true, phone: true } } },
        orderBy: { createdAt: "asc" },
      });
      const waits = await prisma.classWaitlist.findMany({
        where: { serviceId: s.id, startsAt: { in: sessions.map((x) => x.startsAt) }, leftAt: null, bookedAt: null },
        select: { startsAt: true, name: true, places: true },
        orderBy: { createdAt: "asc" },
      });
      return {
        serviceId: s.id,
        name: s.name,
        sessions: sessions.map((x) => ({
          startsAt: x.startsAt.toISOString(),
          staffName: x.staffName,
          capacity: x.capacity,
          taken: x.taken,
          people: rosters
            .filter((r) => r.startsAt.getTime() === x.startsAt.getTime())
            .map((r) => ({
              name: r.customer.name,
              phone: access.canViewCustomerContactInfo ? r.customer.phone : null,
              places: r.partySize ?? 1,
            })),
          waiting: waits
            .filter((w) => w.startsAt.getTime() === x.startsAt.getTime())
            .map((w) => ({ name: w.name, places: w.places })),
        })),
      };
    }),
  );

  return (
    <ClassesManager
      locale={locale}
      timezone={business.timezone}
      canEdit={!access.viewOnlyEverywhere}
      services={services.map((s) => ({
        id: s.id,
        name: s.name,
        durationMin: s.durationMin,
        isClass: s.bookingMode === "CLASS",
        capacity: s.capacity,
        schedules: schedules.filter((x) => x.serviceId === s.id).map(({ weekday, startMinute, staffId }) => ({ weekday, startMinute, staffId })),
      }))}
      staff={staff}
      upcoming={upcoming}
    />
  );
}
