import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { StaysManager } from "@/components/life/stays-manager";
import { stayStart, todayIn } from "@/lib/life/stays";

// Pet hotel (VaraaAi Life, docs/LIFE-PLAN.md): which services are stays,
// pets per night, and who is in, arriving and leaving on a day.
export default async function StaysPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ date?: string }> }) {
  const { locale } = await params;
  const access = await getBusinessAccess();
  if (!access) return null;
  if (!access.isOwner && !access.permissions.services) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const { business } = access;
  const tz = business.timezone;
  const raw = (await searchParams).date;
  const date = raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : todayIn(tz);
  const at = stayStart(date, tz);
  const dayStart = new Date(at.getTime() - 12 * 3600 * 1000);
  const dayEnd = new Date(at.getTime() + 12 * 3600 * 1000);

  const services = await prisma.service.findMany({
    where: { businessId: business.id, active: true, bookingMode: { in: ["STAFF", "STAY"] } },
    select: { id: true, name: true, priceCents: true, currency: true, bookingMode: true, capacity: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  const stayIds = services.filter((s) => s.bookingMode === "STAY").map((s) => s.id);
  const rows = stayIds.length
    ? await prisma.booking.findMany({
        where: {
          serviceId: { in: stayIds },
          status: { in: ["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL", "COMPLETED"] },
          startsAt: { lt: dayEnd },
          endsAt: { gte: dayStart },
        },
        select: {
          id: true,
          startsAt: true,
          endsAt: true,
          partySize: true,
          customerNote: true,
          service: { select: { name: true } },
          customer: { select: { name: true, phone: true } },
        },
        orderBy: { startsAt: "asc" },
      })
    : [];
  const kind = (r: (typeof rows)[number]) =>
    r.startsAt >= dayStart && r.startsAt < dayEnd ? "in" : r.endsAt >= dayStart && r.endsAt < dayEnd ? "out" : r.startsAt <= at && r.endsAt > at ? "stay" : null;

  return (
    <StaysManager
      locale={locale}
      date={date}
      canEdit={!access.viewOnlyEverywhere}
      services={services.map((s) => ({ id: s.id, name: s.name, isStay: s.bookingMode === "STAY", capacity: s.capacity, priceCents: s.priceCents, currency: s.currency }))}
      guests={rows
        .map((r) => ({
          id: r.id,
          kind: kind(r),
          checkIn: r.startsAt.toISOString(),
          checkOut: r.endsAt.toISOString(),
          pets: r.partySize ?? 1,
          note: r.customerNote,
          serviceName: r.service.name,
          name: r.customer.name,
          phone: access.canViewCustomerContactInfo ? r.customer.phone : null,
        }))
        .filter((g): g is typeof g & { kind: "in" | "out" | "stay" } => g.kind !== null)}
      timezone={tz}
    />
  );
}
