import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { sendPushToUser } from "@/lib/push";
import { SITE_URL } from "@/lib/email/ui";
import { activeStaffPeriod, groupStaffHours } from "@/lib/staff-hours";
import { weekAskEmail, weekDecisionEmail, weekOwnerEmail } from "@/lib/email/week-schedule-email";
import { addDays, changedDays, cleanWeek, WEEK_ORDER, type Week, type WeekBooking } from "@/lib/week-schedule-shared";

/** Weekly schedule (owner's request, 2026-12-10). When the owner turns it on
 * (Business.weeklyScheduleOn, all branches at once), every staff member with
 * a login is asked each Monday for NEXT week's working hours: keep the ones
 * they have (no approval needed) or send new ones. A new week waits for the
 * owner; once approved it becomes the person's schedule from that Monday on,
 * at every branch they work at (one StaffHours period per branch row). No
 * answer by Sunday simply means the schedule stays as it is.
 *
 * They can also ask to change the hours they have NOW (owner's request,
 * 2026-12-14). That request sits on the row of the week it was sent in, and
 * once approved applies from that very day on (see isNowChange). */

export const WEEK_SCHEDULE_PATH = "/business/dashboard/schedule";
const HOUR = 60 * 60 * 1000;

export function salonToday(tz: string) {
  return formatInTimeZone(new Date(), tz, "yyyy-MM-dd");
}

/** The Monday of the week `date` falls in. */
export function mondayOf(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return addDays(date, -((wd + 6) % 7));
}

/** This week's and next week's Mondays, salon time. */
export function salonWeeks(tz: string) {
  const today = salonToday(tz);
  const thisWeek = mondayOf(today);
  return { today, thisWeek, nextWeek: addDays(thisWeek, 7) };
}

export interface Person {
  /** The row with the login (Staff.userId); requests hang off it. */
  staffId: string;
  userId: string;
  name: string;
  businessId: string;
  ownerId: string;
  timezone: string;
  /** Staff.syncBranchHours: the same hours at every branch, so shifts carry
   * no branch of their own (they use the login row's). */
  sync: boolean;
  rows: { id: string; businessId: string; businessName: string }[];
}

const personSelect = {
  id: true,
  name: true,
  userId: true,
  businessId: true,
  branchGroup: true,
  syncBranchHours: true,
  business: { select: { name: true, ownerId: true, timezone: true, createdAt: true } },
} satisfies Prisma.StaffSelect;

async function toPerson(s: Prisma.StaffGetPayload<{ select: typeof personSelect }> | null): Promise<Person | null> {
  // The owner's own column on the calendar isn't asked to report to themselves.
  if (!s?.userId || s.userId === s.business.ownerId) return null;
  const siblings = s.branchGroup
    ? await prisma.staff.findMany({
        where: { branchGroup: s.branchGroup, active: true, business: { ownerId: s.business.ownerId } },
        select: { id: true, businessId: true, business: { select: { name: true, createdAt: true } } },
      })
    : [];
  const rows = (siblings.length ? siblings : [{ id: s.id, businessId: s.businessId, business: s.business }])
    .sort((a, b) => a.business.createdAt.getTime() - b.business.createdAt.getTime())
    .map((r) => ({ id: r.id, businessId: r.businessId, businessName: r.business.name }));
  return {
    staffId: s.id,
    userId: s.userId,
    name: s.name,
    businessId: s.businessId,
    ownerId: s.business.ownerId,
    timezone: s.business.timezone,
    sync: s.syncBranchHours && rows.length > 1,
    rows,
  };
}

export async function personForUser(userId: string) {
  return toPerson(await prisma.staff.findFirst({ where: { userId, active: true }, select: personSelect }));
}

export async function personForStaff(staffId: string) {
  return toPerson(await prisma.staff.findFirst({ where: { id: staffId, active: true }, select: personSelect }));
}

/** The branches a shift can name: just the login row's when hours are synced. */
export function shiftBranches(p: Person) {
  return p.sync ? [p.businessId] : p.rows.map((r) => r.businessId);
}

export function cleanPersonWeek(p: Person, raw: unknown) {
  return cleanWeek(raw, shiftBranches(p));
}

export async function scheduleIsOn(ownerId: string) {
  return (await prisma.business.count({ where: { ownerId, weeklyScheduleOn: true } })) > 0;
}

/** The person's hours as they stand for the week starting `weekStart`, from
 * each branch row's StaffHours (or that salon's opening hours when the row
 * has none for the day). */
/** A change made for a few days only — dragging hours on the calendar makes a
 * one-day period. The weekly schedule is what remains without them. */
function isShortChange(period: { validFrom: string | null; validUntil: string | null }): boolean {
  if (!period.validFrom || !period.validUntil) return false;
  return period.validUntil < addDays(period.validFrom, 7);
}

/** The person's weekly schedule for that week: the one the owner set or
 * approved, without the day-by-day changes dragged on the calendar. This is
 * what "Giữ lịch cũ" keeps. */
export async function currentWeek(p: Person, weekStart: string): Promise<Week> {
  const rows = p.sync ? p.rows.filter((r) => r.id === p.staffId) : p.rows;
  const [hours, salonHours] = await Promise.all([
    prisma.staffHours.findMany({ where: { staffId: { in: rows.map((r) => r.id) } } }),
    prisma.businessHours.findMany({ where: { businessId: { in: rows.map((r) => r.businessId) } } }),
  ]);
  const week: Week = WEEK_ORDER.map((weekday) => ({ weekday, shifts: [] }));
  for (const r of rows) {
    const periods = groupStaffHours(hours.filter((h) => h.staffId === r.id)).filter((x) => !isShortChange(x));
    week.forEach((day, i) => {
      const date = addDays(weekStart, i);
      const period = activeStaffPeriod(periods, date);
      const windows = (period ? period.windows : salonHours.filter((h) => h.businessId === r.businessId)).filter(
        (w) => w.weekday === day.weekday && w.closeMinute > w.openMinute,
      );
      for (const w of windows) day.shifts.push({ businessId: p.sync ? p.businessId : r.businessId, open: w.openMinute, close: w.closeMinute });
    });
  }
  for (const d of week) d.shifts.sort((a, b) => a.open - b.open);
  return week;
}

/** Writes an approved week as each branch row's schedule from `from` (a
 * YYYY-MM-DD in that week) on: earlier periods end the day before, and the
 * one-off changes inside that week make way for it. A branch where the person
 * has no shift gets an empty day so nobody can book them there. */
/** "Giữ lịch cũ": next week runs on the weekly schedule, so the day-by-day
 * changes dragged on the calendar for that week are removed. */
export async function clearWeekChanges(p: Person, weekStart: string) {
  const rows = await prisma.staffHours.findMany({
    where: { staffId: { in: p.rows.map((r) => r.id) }, validFrom: { gte: weekStart, lte: addDays(weekStart, 6) }, validUntil: { not: null } },
    select: { id: true, validFrom: true, validUntil: true },
  });
  const ids = rows.filter(isShortChange).map((r) => r.id);
  if (ids.length) await prisma.staffHours.deleteMany({ where: { id: { in: ids } } });
}

/** A request to change the hours in force, not next week's: next week's are
 * always sent before their Monday, these in the week they're filed under. */
export function isNowChange(r: { weekStart: string; sentAt: Date | null }, tz: string) {
  return !!r.sentAt && formatInTimeZone(r.sentAt, tz, "yyyy-MM-dd") >= r.weekStart;
}

/** The owner changed the hours themselves (nothing was sent for approval):
 * such a row is filed as sent and decided at the same moment. */
export function isOwnerEdit(r: { status: string; sentAt: Date | null; decidedAt: Date | null }) {
  return r.status === "APPROVED" && !!r.sentAt && r.sentAt.getTime() === r.decidedAt?.getTime();
}

/** How far ahead a change of the current hours looks for bookings. */
const NOW_BOOKING_DAYS = 28;

/** The hours in force from today on: days of this week already gone show
 * what they'll be next time. `laterFrom` is the day another schedule already
 * takes over (next week's, approved earlier), which a change leaves alone. */
export async function currentHoursNow(p: Person): Promise<{ week: Week; laterFrom: string | null; bookingDays: number }> {
  const { today, thisWeek } = salonWeeks(p.timezone);
  const future = await prisma.staffHours.findMany({
    where: { staffId: { in: p.rows.map((r) => r.id) }, validFrom: { gt: today } },
    select: { validFrom: true, validUntil: true },
  });
  const laterFrom = future.filter((x) => !isShortChange(x)).map((x) => x.validFrom!).sort()[0] ?? null;
  const [thisOne, following] = await Promise.all([currentWeek(p, thisWeek), currentWeek(p, addDays(thisWeek, 7))]);
  const week = thisOne.map((d, i) => {
    const date = addDays(thisWeek, i);
    return date < today && (!laterFrom || addDays(date, 7) < laterFrom) ? following[i] : d;
  });
  let bookingDays = NOW_BOOKING_DAYS;
  if (laterFrom) while (bookingDays > 1 && addDays(today, bookingDays) > laterFrom) bookingDays--;
  return { week, laterFrom, bookingDays };
}

/** Writes an approved change of the current hours, from today on. A schedule
 * already set to start later stays, and so do one-off changes on the
 * calendar for the weekdays that aren't changing. */
export async function applyNow(p: Person, week: Week) {
  const { today, thisWeek } = salonWeeks(p.timezone);
  const weekEnd = addDays(thisWeek, 6);
  const changed = changedDays((await currentHoursNow(p)).week, week);
  const rows = await prisma.staffHours.findMany({
    where: { staffId: { in: p.rows.map((r) => r.id) }, OR: [{ validUntil: null }, { validUntil: { gte: today } }] },
  });
  const touches = (from: string, until: string) => {
    for (let d = from < today ? today : from; d <= until; d = addDays(d, 1)) {
      if (changed.has(new Date(`${d}T00:00:00Z`).getUTCDay())) return true;
    }
    return false;
  };
  const drop: string[] = [];
  const end: string[] = [];
  const create: Prisma.StaffHoursCreateManyInput[] = [];
  for (const h of rows) {
    const from = h.validFrom ?? "";
    const short = isShortChange(h);
    const keep = short && !touches(from, h.validUntil!);
    if (from > today) {
      if (short && !keep && from <= weekEnd) drop.push(h.id);
    } else if (from === today) {
      if (!keep) drop.push(h.id);
    } else {
      end.push(h.id);
      // Started earlier and still running: carry it on over the new schedule.
      if (keep) create.push({ staffId: h.staffId, weekday: h.weekday, openMinute: h.openMinute, closeMinute: h.closeMinute, validFrom: today, validUntil: h.validUntil });
    }
  }
  for (const r of p.rows) create.push(...scheduleRows(p, r, week, today));
  await prisma.$transaction([
    prisma.staffHours.deleteMany({ where: { id: { in: drop } } }),
    prisma.staffHours.updateMany({ where: { id: { in: end } }, data: { validUntil: addDays(today, -1) } }),
    prisma.staffHours.createMany({ data: create }),
  ]);
}

/** One branch row's StaffHours for a week, from `from` on. */
function scheduleRows(p: Person, r: Person["rows"][number], week: Week, from: string) {
  const windows = week.flatMap((d) =>
    d.shifts
      .filter((s) => p.sync || s.businessId === r.businessId)
      .map((s) => ({ weekday: d.weekday, openMinute: s.open, closeMinute: s.close })),
  );
  // A period needs a row to exist; an empty window keeps every day closed.
  return (windows.length ? windows : [{ weekday: 1, openMinute: 0, closeMinute: 0 }]).map((w) => ({
    ...w,
    staffId: r.id,
    validFrom: from,
    validUntil: null,
  }));
}

export async function applyWeek(p: Person, week: Week, from: string) {
  const weekEnd = addDays(mondayOf(from), 6);
  const dayBefore = addDays(from, -1);
  const ops: Prisma.PrismaPromise<unknown>[] = [];
  for (const r of p.rows) {
    const data = scheduleRows(p, r, week, from);
    ops.push(
      prisma.staffHours.deleteMany({ where: { staffId: r.id, validFrom: { gte: from, lte: weekEnd } } }),
      prisma.staffHours.updateMany({
        where: {
          staffId: r.id,
          AND: [{ OR: [{ validFrom: null }, { validFrom: { lt: from } }] }, { OR: [{ validUntil: null }, { validUntil: { gte: from } }] }],
        },
        data: { validUntil: dayBefore },
      }),
      prisma.staffHours.createMany({ data }),
    );
  }
  await prisma.$transaction(ops);
}

/** The person's live bookings in the week, or the `days` days from that date
 * (never before now), in salon time, for spotting the ones a new week leaves
 * without them. */
export async function weekBookings(p: Person, weekStart: string, days = 7): Promise<WeekBooking[]> {
  const tzOf = new Map<string, string>();
  const businesses = await prisma.business.findMany({ where: { id: { in: p.rows.map((r) => r.businessId) } }, select: { id: true, timezone: true } });
  for (const b of businesses) tzOf.set(b.id, b.timezone);
  const start = fromZonedTime(`${weekStart}T00:00:00`, p.timezone);
  const end = fromZonedTime(`${addDays(weekStart, days)}T00:00:00`, p.timezone);
  const now = new Date();
  const list = await prisma.booking.findMany({
    where: {
      staffId: { in: p.rows.map((r) => r.id) },
      status: { in: ["CONFIRMED", "PENDING_APPROVAL", "PENDING_PAYMENT"] },
      startsAt: { gte: now > start ? now : start, lt: end },
    },
    select: { id: true, businessId: true, startsAt: true, endsAt: true, customer: { select: { name: true } }, service: { select: { name: true } } },
    orderBy: { startsAt: "asc" },
    take: 200,
  });
  return list.map((b) => {
    const tz = tzOf.get(b.businessId) ?? p.timezone;
    const min = (d: Date) => Number(formatInTimeZone(d, tz, "H")) * 60 + Number(formatInTimeZone(d, tz, "m"));
    const date = formatInTimeZone(b.startsAt, tz, "yyyy-MM-dd");
    const sameDay = formatInTimeZone(b.endsAt, tz, "yyyy-MM-dd") === date;
    return {
      id: b.id,
      businessId: p.sync ? p.businessId : b.businessId,
      weekday: Number(formatInTimeZone(b.startsAt, tz, "i")) % 7,
      date,
      start: min(b.startsAt),
      end: sameDay ? min(b.endsAt) : 1440,
      customerName: b.customer?.name ?? "",
      serviceName: b.service?.name ?? "",
    };
  });
}

function branchNames(p: Person) {
  return Object.fromEntries(p.rows.map((r) => [r.businessId, r.businessName]));
}

async function salonBrand(businessId: string) {
  const b = await prisma.business.findUnique({ where: { id: businessId }, select: { name: true, logoUrl: true, city: true } });
  return { name: b?.name ?? "VaraaAi", logoUrl: b?.logoUrl ?? null, city: b?.city ?? null };
}

/** A new week is waiting: email + push to the owner. Never throws. */
export async function notifyOwnerNewWeek(requestId: string) {
  try {
    const r = await prisma.staffWeekSchedule.findUnique({ where: { id: requestId } });
    if (!r) return;
    const [p, owner] = await Promise.all([
      personForStaff(r.staffId),
      prisma.user.findUnique({ where: { id: r.ownerId }, select: { id: true, email: true, locale: true } }),
    ]);
    if (!p || !owner) return;
    const mail = weekOwnerEmail({
      locale: owner.locale || "vi",
      salon: await salonBrand(p.businessId),
      staffName: p.name,
      weekStart: r.weekStart,
      note: r.note,
      days: (r.days as unknown as Week) ?? [],
      previous: (r.previous as unknown as Week) ?? [],
      branchNames: p.rows.length > 1 && !p.sync ? branchNames(p) : null,
      now: isNowChange(r, p.timezone),
      url: `${SITE_URL}${WEEK_SCHEDULE_PATH}`,
    });
    await sendMail({ to: owner.email, subject: mail.subject, html: mail.html }).catch((e) => console.error("[week-schedule] owner mail", e));
    await sendPushToUser(owner.id, { title: mail.subject, body: mail.pushBody, url: WEEK_SCHEDULE_PATH, tag: `week-${r.id}`, urgent: true });
  } catch (e) {
    console.error("[week-schedule] notify owner", e);
  }
}

/** The owner approved or turned down a week: email + push to the staff
 * member. Never throws. */
export async function notifyStaffDecision(requestId: string) {
  try {
    const r = await prisma.staffWeekSchedule.findUnique({ where: { id: requestId } });
    if (!r || (r.status !== "APPROVED" && r.status !== "REJECTED")) return;
    const [p, user] = await Promise.all([
      personForStaff(r.staffId),
      prisma.user.findUnique({ where: { id: r.userId }, select: { id: true, email: true, locale: true } }),
    ]);
    if (!p || !user) return;
    const mail = weekDecisionEmail({
      locale: user.locale || "vi",
      salon: await salonBrand(p.businessId),
      staffName: p.name,
      weekStart: r.weekStart,
      approved: r.status === "APPROVED",
      byOwner: isOwnerEdit(r),
      ownerNote: r.ownerNote,
      days: (r.days as unknown as Week) ?? [],
      branchNames: p.rows.length > 1 && !p.sync ? branchNames(p) : null,
      now: isNowChange(r, p.timezone),
      url: `${SITE_URL}${WEEK_SCHEDULE_PATH}`,
    });
    await sendMail({ to: user.email, subject: mail.subject, html: mail.html }).catch((e) => console.error("[week-schedule] staff mail", e));
    await sendPushToUser(user.id, { title: mail.subject, body: mail.pushBody, url: WEEK_SCHEDULE_PATH, tag: `week-${r.id}` });
  } catch (e) {
    console.error("[week-schedule] notify staff", e);
  }
}

function isDaytime(tz: string) {
  const hour = Number(formatInTimeZone(new Date(), tz, "H"));
  return hour >= 9 && hour < 21;
}

/** Called by the reminders cron. During the week, each staff member with a
 * login at a salon that has it on is asked once for next week (email +
 * push); from Wednesday, anyone still silent gets one reminder. Each send is
 * claimed in the database first, so overlapping runs never double up. */
export async function sendWeekScheduleAsks() {
  const owners = await prisma.business.findMany({ where: { weeklyScheduleOn: true }, select: { ownerId: true }, distinct: ["ownerId"] });
  let sent = 0;
  for (const { ownerId } of owners) {
    const logins = await prisma.staff.findMany({
      where: { active: true, userId: { not: null }, business: { ownerId, status: "APPROVED" } },
      select: { id: true },
    });
    for (const l of logins) {
      const p = await personForStaff(l.id);
      if (!p || !isDaytime(p.timezone)) continue;
      const { nextWeek } = salonWeeks(p.timezone);
      const isoDay = Number(formatInTimeZone(new Date(), p.timezone, "i"));
      const existing = await prisma.staffWeekSchedule.findUnique({ where: { staffId_weekStart: { staffId: p.staffId, weekStart: nextWeek } } });
      let reminder = false;
      if (!existing) {
        const created = await prisma.staffWeekSchedule
          .create({
            data: { ownerId, businessId: p.businessId, staffId: p.staffId, userId: p.userId, weekStart: nextWeek, status: "ASKED", askedAt: new Date() },
          })
          .catch(() => null);
        if (!created) continue;
      } else if (
        existing.status === "ASKED" &&
        !existing.remindedAt &&
        isoDay >= 3 &&
        (!existing.askedAt || existing.askedAt.getTime() < Date.now() - 20 * HOUR)
      ) {
        const claimed = await prisma.staffWeekSchedule.updateMany({ where: { id: existing.id, remindedAt: null }, data: { remindedAt: new Date() } });
        if (claimed.count === 0) continue;
        reminder = true;
      } else continue;

      const user = await prisma.user.findUnique({ where: { id: p.userId }, select: { email: true, locale: true } });
      if (!user) continue;
      const mail = weekAskEmail({
        locale: user.locale || "vi",
        salon: await salonBrand(p.businessId),
        staffName: p.name,
        weekStart: nextWeek,
        reminder,
        url: `${SITE_URL}${WEEK_SCHEDULE_PATH}`,
      });
      await sendMail({ to: user.email, subject: mail.subject, html: mail.html })
        .then(() => sent++)
        .catch((e) => console.error("[week-schedule] ask mail", p.staffId, e));
      await sendPushToUser(p.userId, { title: mail.subject, body: mail.pushBody, url: WEEK_SCHEDULE_PATH, tag: "week-ask", urgent: true });
    }
  }
  return sent;
}

// ── Page data ──────────────────────────────────────────────────────────

type Req = Awaited<ReturnType<typeof prisma.staffWeekSchedule.findFirst>> & {};

function requestView(r: Req) {
  return {
    id: r.id,
    weekStart: r.weekStart,
    status: r.status as "ASKED" | "KEPT" | "PENDING" | "APPROVED" | "REJECTED",
    days: (r.days as unknown as Week | null) ?? null,
    previous: (r.previous as unknown as Week | null) ?? null,
    note: r.note,
    ownerNote: r.ownerNote,
    byOwner: isOwnerEdit(r),
    sentAt: r.sentAt?.toISOString() ?? null,
    decidedAt: r.decidedAt?.toISOString() ?? null,
  };
}
export type WeekRequestView = ReturnType<typeof requestView>;

function branchOptions(p: Person) {
  return p.sync ? [{ id: p.businessId, name: "" }] : p.rows.map((r) => ({ id: r.businessId, name: r.businessName }));
}

/** What the staff member's page shows. */
export async function staffWeekPage(p: Person) {
  const { today, thisWeek, nextWeek } = salonWeeks(p.timezone);
  const hours = await currentHoursNow(p);
  const [current, request, bookings, history, recent, nowBookings] = await Promise.all([
    currentWeek(p, nextWeek),
    prisma.staffWeekSchedule.findUnique({ where: { staffId_weekStart: { staffId: p.staffId, weekStart: nextWeek } } }),
    weekBookings(p, nextWeek),
    prisma.staffWeekSchedule.findMany({
      where: { staffId: p.staffId, weekStart: { lt: nextWeek }, status: { not: "ASKED" } },
      orderBy: { weekStart: "desc" },
      take: 9,
    }),
    // The latest request up to this week: shown with the current hours when
    // it's a change of those.
    prisma.staffWeekSchedule.findFirst({
      where: { staffId: p.staffId, weekStart: { lte: thisWeek }, status: { in: ["PENDING", "APPROVED", "REJECTED"] } },
      orderBy: { weekStart: "desc" },
    }),
    weekBookings(p, today, hours.bookingDays),
  ]);
  const nowRequest = recent && isNowChange(recent, p.timezone) && (recent.status === "PENDING" || recent.weekStart === thisWeek) ? recent : null;
  return {
    now: { week: hours.week, laterFrom: hours.laterFrom, request: nowRequest ? requestView(nowRequest) : null, bookings: nowBookings },
    weekStart: nextWeek,
    current,
    request: request ? requestView(request) : null,
    bookings,
    history: history.filter((h) => h.id !== nowRequest?.id).slice(0, 8).map(requestView),
    branches: branchOptions(p),
    sync: p.sync,
  };
}

/** A waiting change of the current hours that a newer request has replaced. */
export async function supersededNow(r: { staffId: string; weekStart: string }) {
  return (await prisma.staffWeekSchedule.count({ where: { staffId: r.staffId, weekStart: { gt: r.weekStart }, status: { in: ["PENDING", "APPROVED"] } } })) > 0;
}

/** What the owner's board shows: requests waiting, and everyone's answer for
 * next week. */
export async function ownerWeekBoard(ownerId: string) {
  const logins = await prisma.staff.findMany({
    where: { active: true, userId: { not: null }, business: { ownerId } },
    select: { id: true },
    orderBy: { name: "asc" },
  });
  const people = (await Promise.all(logins.map((l) => personForStaff(l.id)))).filter((p): p is Person => !!p);
  const ids = people.map((p) => p.staffId);
  const weeks = new Map(people.map((p) => [p.staffId, salonWeeks(p.timezone)]));
  const requests = ids.length
    ? await prisma.staffWeekSchedule.findMany({ where: { ownerId, staffId: { in: ids } }, orderBy: { weekStart: "desc" }, take: 400 })
    : [];

  const pending: (WeekRequestView & {
    staffId: string;
    name: string;
    branches: { id: string; name: string }[];
    sync: boolean;
    now: boolean;
    laterFrom: string | null;
    bookings: WeekBooking[];
  })[] = [];
  for (const r of requests) {
    if (r.status !== "PENDING") continue;
    const p = people.find((x) => x.staffId === r.staffId)!;
    const now = isNowChange(r, p.timezone);
    const { today } = weeks.get(p.staffId)!;
    // A week already over can't be applied; it just drops off the list. A
    // change of the current hours stays until something newer replaces it.
    if (addDays(r.weekStart, 6) < today && (!now || (await supersededNow(r)))) continue;
    const hours = now ? await currentHoursNow(p) : null;
    pending.push({
      ...requestView(r),
      staffId: p.staffId,
      name: p.name,
      branches: branchOptions(p),
      sync: p.sync,
      now,
      laterFrom: hours?.laterFrom ?? null,
      bookings: hours ? await weekBookings(p, today, hours.bookingDays) : await weekBookings(p, r.weekStart),
    });
  }
  pending.sort((a, b) => (a.sentAt ?? "").localeCompare(b.sentAt ?? ""));

  const team = await Promise.all(
    people.map(async (p) => {
      const { nextWeek } = weeks.get(p.staffId)!;
      const r = requests.find((x) => x.staffId === p.staffId && x.weekStart === nextWeek);
      const status = (r?.status ?? "ASKED") as WeekRequestView["status"];
      return {
        staffId: p.staffId,
        name: p.name,
        branchNames: p.rows.map((x) => x.businessName),
        weekStart: nextWeek,
        status,
        requestId: r?.id ?? null,
        // Tapping the name shows the week: the hours in force, and the new
        // ones next to them while they wait for approval.
        week: await currentWeek(p, nextWeek),
        sent: status === "PENDING" ? ((r?.days as unknown as Week | null) ?? null) : null,
        branches: branchOptions(p),
      };
    }),
  );

  // The hours in force now, which the owner can change on the spot.
  const thisWeek = await Promise.all(
    people.map(async (p) => {
      const hours = await currentHoursNow(p);
      const waiting = pending.find((x) => x.staffId === p.staffId && x.weekStart <= weeks.get(p.staffId)!.thisWeek);
      return {
        staffId: p.staffId,
        name: p.name,
        branchNames: p.rows.map((x) => x.businessName),
        weekStart: weeks.get(p.staffId)!.thisWeek,
        week: hours.week,
        laterFrom: hours.laterFrom,
        pendingId: waiting?.id ?? null,
        sent: waiting?.days ?? null,
        branches: branchOptions(p),
        sync: p.sync,
        bookings: await weekBookings(p, weeks.get(p.staffId)!.today, hours.bookingDays),
      };
    }),
  );

  return { on: await scheduleIsOn(ownerId), pending, thisWeek, team };
}

/** For the Telegram reminder: people with a login at these branches (and,
 * when given, these staff rows) who haven't answered for next week yet. */
export async function unansweredForNextWeek(ownerId: string, businessIds: string[], only: string[] | null) {
  const logins = await prisma.staff.findMany({
    where: { active: true, userId: { not: null }, business: { ownerId } },
    select: { id: true },
  });
  const people = (await Promise.all(logins.map((l) => personForStaff(l.id)))).filter((p): p is Person => !!p);
  const mine = people.filter(
    (p) => p.rows.some((r) => businessIds.includes(r.businessId)) && (!only || p.rows.some((r) => only.includes(r.id))),
  );
  if (mine.length === 0) return { week: null as string | null, people: [] as Person[] };
  const week = salonWeeks(mine[0].timezone).nextWeek;
  const answered = await prisma.staffWeekSchedule.findMany({
    where: { staffId: { in: mine.map((p) => p.staffId) }, weekStart: week, status: { not: "ASKED" } },
    select: { staffId: true },
  });
  const done = new Set(answered.map((a) => a.staffId));
  return { week, people: mine.filter((p) => !done.has(p.staffId)).sort((a, b) => a.name.localeCompare(b.name)) };
}

export type WeekBanner =
  | { kind: "owner"; n: number }
  | { kind: "ask"; week: string }
  | { kind: "pending"; week: string }
  | { kind: "approved" | "rejected" | "changed"; week: string; id: string };

/** The notice at the top of every dashboard page, if any. */
export async function weekScheduleBanner(userId: string, isOwner: boolean, business: { ownerId: string; timezone: string }): Promise<WeekBanner | null> {
  if (isOwner) {
    if (!(await scheduleIsOn(business.ownerId))) return null;
    const { today } = salonWeeks(business.timezone);
    const waiting = await prisma.staffWeekSchedule.findMany({
      where: { ownerId: business.ownerId, status: "PENDING" },
      select: { staffId: true, weekStart: true, sentAt: true },
    });
    let n = 0;
    for (const r of waiting) {
      if (r.weekStart >= addDays(today, -6) || (isNowChange(r, business.timezone) && !(await supersededNow(r)))) n++;
    }
    return n > 0 ? { kind: "owner", n } : null;
  }
  const p = await personForUser(userId);
  if (!p || !(await scheduleIsOn(p.ownerId))) return null;
  const { thisWeek, nextWeek } = salonWeeks(p.timezone);
  const now = await prisma.staffWeekSchedule.findUnique({ where: { staffId_weekStart: { staffId: p.staffId, weekStart: thisWeek } } });
  // The owner changed their hours: that comes before anything else.
  if (now && isOwnerEdit(now) && !now.staffSeenAt) return { kind: "changed", week: thisWeek, id: now.id };
  const r = await prisma.staffWeekSchedule.findUnique({ where: { staffId_weekStart: { staffId: p.staffId, weekStart: nextWeek } } });
  if (!r || r.status === "ASKED") return { kind: "ask", week: nextWeek };
  if (r.status === "PENDING") return { kind: "pending", week: nextWeek };
  if (now?.status === "PENDING" && isNowChange(now, p.timezone)) return { kind: "pending", week: thisWeek };
  const decided = await prisma.staffWeekSchedule.findFirst({
    where: { staffId: p.staffId, status: { in: ["APPROVED", "REJECTED"] }, staffSeenAt: null, decidedAt: { gt: new Date(Date.now() - 14 * 24 * HOUR) } },
    orderBy: { decidedAt: "desc" },
  });
  return decided ? { kind: decided.status === "APPROVED" ? "approved" : "rejected", week: decided.weekStart, id: decided.id } : null;
}
