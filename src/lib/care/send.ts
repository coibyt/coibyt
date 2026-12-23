import { prisma } from "@/lib/prisma";
import { localeForCountry } from "@/lib/countries";
import { sendMail } from "@/lib/mailer";
import { aftercareEmail, careWeeks } from "./mail";
import { readCareSettings, rebookAutoEnabled, serviceCareKinds, type CareKind } from "./kinds";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
/** The reminder goes out a few days before the usual time, so there is still a free slot. */
const REMIND_DAYS_BEFORE = 4;
/** A regular customer is not sent the same advice at every visit. */
const REPEAT_DAYS = 60;

export const isDeliverable = (email: string | null | undefined) => !!email && !/@(walkin|guest)\.varaaai\.com$/i.test(email);

const serviceSelect = { select: { name: true, careKind: true, category: { select: { slug: true } } } } as const;
const bookingSelect = {
  id: true, startsAt: true, locale: true, customerId: true, businessId: true, rebookReminderAt: true, rebookReminderSentAt: true,
  service: serviceSelect,
  extraServices: { select: { service: serviceSelect } },
  customer: { select: { name: true, email: true, marketingOptOut: true } },
  business: {
    select: {
      ownerId: true, name: true, slug: true, country: true, logoUrl: true, addressLine: true, city: true, phone: true,
      aftercareOn: true, rebookAutoOn: true, careSettings: true,
    },
  },
} as const;

type Svc = { name: string; careKind: string | null; category: { slug: string } | null };
/** Every kind of treatment in the visit, the main service's first. */
export const visitCareKinds = (b: { service: Svc; extraServices: { service: Svc | null }[] }): CareKind[] => [
  ...new Set([b.service, ...b.extraServices.flatMap((e) => (e.service ? [e.service] : []))].flatMap(serviceCareKinds)),
];

/** Cron: two hours after a visit ended, sends the aftercare email and sets the
 * "book again" reminder (src/lib/recurring.ts sends that one). Each visit is
 * looked at once; visits that ended over 14 hours ago are left alone, so
 * nothing old goes out after a stop. */
export async function sendAftercare(now = new Date()) {
  const due = await prisma.booking.findMany({
    where: {
      status: { in: ["CONFIRMED", "COMPLETED"] },
      notificationEmailsEnabled: true,
      careCheckedAt: null,
      endsAt: { lte: new Date(now.getTime() - 2 * HOUR), gte: new Date(now.getTime() - 14 * HOUR) },
      business: { isDemo: false, vertical: "BEAUTY", status: "APPROVED" },
    },
    select: bookingSelect,
    orderBy: { endsAt: "asc" },
    take: 60,
  });
  let sent = 0;
  for (const b of due) {
    // Claimed first, so two overlapping cron runs never send twice.
    const claim = await prisma.booking.updateMany({ where: { id: b.id, careCheckedAt: null }, data: { careCheckedAt: now } });
    if (claim.count !== 1 || !isDeliverable(b.customer.email)) continue;
    const settings = readCareSettings(b.business.careSettings);
    const kinds = visitCareKinds(b).filter((k) => !settings[k]?.off);
    if (!kinds.length) continue;
    try {
      if (rebookAutoEnabled(b.business) && !b.customer.marketingOptOut && !b.rebookReminderAt && !b.rebookReminderSentAt) {
        const days = Math.max(3, careWeeks(kinds[0], settings) * 7 - REMIND_DAYS_BEFORE);
        await prisma.booking.update({ where: { id: b.id }, data: { rebookReminderAt: new Date(b.startsAt.getTime() + days * DAY) } });
      }
      if (!b.business.aftercareOn) continue;
      const fresh = await notSentLately(b, kinds, now);
      if (!fresh.length) continue;
      const mail = aftercareEmail({ locale: b.locale ?? localeForCountry(b.business.country), customerName: b.customer.name, salon: b.business, kinds: fresh.slice(0, 3), settings });
      await sendMail({ to: b.customer.email, fromName: b.business.name, ...mail });
      sent++;
      // The mail is out: a failed note here must not send it again.
      await prisma.booking.update({ where: { id: b.id }, data: { aftercareSentAt: now } }).catch((err) => console.error("[care] sentAt", b.id, err));
    } catch (err) {
      console.error("[care] aftercare", b.id, err);
      // The next run tries again, until the visit is too old.
      await prisma.booking.update({ where: { id: b.id }, data: { careCheckedAt: null } }).catch(() => {});
    }
  }
  return sent;
}

async function notSentLately(b: { id: string; customerId: string; business: { ownerId: string } }, kinds: CareKind[], now: Date) {
  const before = await prisma.booking.findMany({
    where: { customerId: b.customerId, id: { not: b.id }, business: { ownerId: b.business.ownerId }, aftercareSentAt: { gte: new Date(now.getTime() - REPEAT_DAYS * DAY) } },
    select: { service: serviceSelect, extraServices: { select: { service: serviceSelect } } },
  });
  const known = new Set(before.flatMap(visitCareKinds));
  return kinds.filter((k) => !known.has(k));
}
