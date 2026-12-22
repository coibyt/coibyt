import { formatInTimeZone } from "date-fns-tz";
import { otherStaffExtras } from "@/lib/income";
import { prisma } from "@/lib/prisma";
import { giftLeft, livePoints, loadShare, pointsBranches } from "@/lib/share/server";
import { shareStats, type StatFilter, type StatRows } from "@/lib/share/stats";

/** ?m=yyyy-MM and ?b=<salon> as typed in the address. */
export function statFilter(q: { m?: string | null; b?: string | null }, branchIds: string[]): StatFilter {
  return { month: q.m && /^20\d\d-(0[1-9]|1[0-2])$/.test(q.m) ? q.m : null, branch: q.b && branchIds.includes(q.b) ? q.b : null };
}

/** The owner's statistics for share with friends, all branches in one programme. Tests are left out. */
export async function loadShareStats(businessId: string, q: { m?: string | null; b?: string | null }) {
  const branches = await pointsBranches(businessId);
  const ids = branches.map((b) => b.id);
  const all = { in: ids };
  const now = new Date();
  const [business, settings, codes] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { timezone: true, defaultCurrency: true } }),
    loadShare(businessId),
    prisma.shareCode.findMany({ where: { businessId: all }, select: { id: true, userId: true, code: true, clicks: true, createdAt: true }, orderBy: { createdAt: "asc" } }),
  ]);
  const month = (d: Date) => formatInTimeZone(d, business.timezone, "yyyy-MM");
  const codeIds = codes.map((c) => c.id);
  const [days, friends, points, gifts] = await Promise.all([
    prisma.shareClickDay.findMany({ where: { shareCodeId: { in: codeIds } } }),
    prisma.shareFriend.findMany({ where: { shareCodeId: { in: codeIds } }, select: { shareCodeId: true, friendUserId: true, businessId: true, createdAt: true, firstBookingId: true }, orderBy: { createdAt: "asc" } }),
    prisma.sharePoint.findMany({ where: { businessId: all, trial: false }, select: { userId: true, kind: true, amountCents: true, bookingId: true, byReport: true, businessId: true, createdAt: true } }).then((r) => livePoints(r)),
    prisma.shareGift.findMany({ where: { businessId: all, trial: false, cancelledAt: null }, select: { id: true, amountCents: true } }),
  ]);
  const since = new Map<string, { at: Date; booking: Set<string> }>();
  for (const f of friends) {
    const s = since.get(f.friendUserId) ?? { at: f.createdAt, booking: new Set<string>() };
    s.booking.add(f.firstBookingId);
    since.set(f.friendUserId, s);
  }
  const [bookings, pointBookings, left] = await Promise.all([
    prisma.booking.findMany({
      where: { businessId: all, customerId: { in: [...since.keys()] }, shareTrial: false, OR: [{ status: "COMPLETED" }, { status: "CONFIRMED", endsAt: { lt: now } }] },
      select: { id: true, businessId: true, customerId: true, staffId: true, startsAt: true, createdAt: true, priceCents: true, shareCodeId: true, shareGiftId: true, shareDiscountCents: true, extraServices: { select: { id: true, staffId: true, priceCents: true } } },
      orderBy: { startsAt: "asc" },
    }),
    // Earned points are filed at the code's own salon; the visit says where they were earned.
    prisma.booking.findMany({ where: { id: { in: points.flatMap((p) => (p.bookingId ? [p.bookingId] : [])) } }, select: { id: true, businessId: true } }),
    Promise.all(gifts.map((g) => giftLeft(g))),
  ]);
  // Nothing from before the friend came through the link.
  const theirs = bookings.filter((b) => {
    const s = since.get(b.customerId)!;
    return s.booking.has(b.id) || b.createdAt >= s.at;
  });
  // Money taken, as approved by the owner; the booked price until every report is in.
  const extras = new Map(theirs.map((b) => [b.id, otherStaffExtras(b, b.extraServices).map((x) => x.id)]));
  const reports = await prisma.staffIncomeReport.findMany({
    where: { status: "APPROVED", OR: [{ bookingId: { in: theirs.map((b) => b.id) } }, { extraServiceId: { in: [...extras.values()].flat() } }] },
    select: { bookingId: true, extraServiceId: true, totalCents: true },
  });
  const byBooking = new Map(reports.flatMap((r) => (r.bookingId ? [[r.bookingId, r.totalCents] as const] : [])));
  const byExtra = new Map(reports.flatMap((r) => (r.extraServiceId ? [[r.extraServiceId, r.totalCents] as const] : [])));
  const taken = (b: (typeof theirs)[number]) => {
    const parts = [byBooking.get(b.id), ...extras.get(b.id)!.map((id) => byExtra.get(id))];
    return parts.some((x) => x === undefined) ? b.priceCents : parts.reduce<number>((n, x) => n + x!, 0);
  };
  const placeOf = new Map(pointBookings.map((b) => [b.id, b.businessId]));
  const thisMonth = month(now);
  const startMonth = [settings.startsOn?.slice(0, 7), codes[0] && month(codes[0].createdAt), thisMonth].filter((m): m is string => !!m && m <= thisMonth)[0];
  const rows: StatRows = {
    now,
    thisMonth,
    startMonth,
    codes: codes.map((c) => ({ id: c.id, userId: c.userId, code: c.code, clicks: c.clicks, month: month(c.createdAt) })),
    opens: days.map((d) => ({ codeId: d.shareCodeId, month: d.day.slice(0, 7), n: d.opens })),
    friends: friends.map((f) => ({ codeId: f.shareCodeId, userId: f.friendUserId, businessId: f.businessId, month: month(f.createdAt), at: f.createdAt })),
    visits: theirs.map((b) => ({ userId: b.customerId, businessId: b.businessId, month: month(b.startsAt), at: b.startsAt, cents: taken(b), discount: b.shareCodeId && !b.shareGiftId ? (b.shareDiscountCents ?? 0) : 0 })),
    points: points.map((p) => ({ userId: p.userId, kind: p.kind, cents: p.amountCents, month: month(p.createdAt), businessId: (p.bookingId && placeOf.get(p.bookingId)) || p.businessId })),
    giftsLeft: left.reduce((n, x) => n + x, 0),
  };
  const filter = statFilter(q, ids);
  const userIds = [...new Set([...codes.map((c) => c.userId), ...friends.map((f) => f.friendUserId)])];
  const users = new Map((await prisma.user.findMany({ where: { id: { in: userIds } }, select: { id: true, name: true, email: true } })).map((u) => [u.id, u]));
  return { branches, filter, users, currency: business.defaultCurrency, startMonth, thisMonth, stats: shareStats(rows, filter) };
}
