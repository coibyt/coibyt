import { NextResponse } from "next/server";
import { bookingDiscounts } from "@/lib/booking-discounts";
import { bearerOf } from "@/lib/discount-bearer";
import { bearerOfReport, paidByDiscount, saveSalonCovers } from "@/lib/discount-cover";
import { auth } from "@/auth";
import type { BusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { amountsFrom, bookingShareCents, canReport, incomeAccess, incomeReportSchema, PHOTO_SELECT, reportJson, reportWithPhotos, REPORTABLE_STATUSES, sameAmounts } from "@/lib/income";
import { pickAmounts, type IncomeAmounts } from "@/lib/income-math";
import { syncReportPoints } from "@/lib/share/server";
import { INCOME_KINDS, isPersonalTimeKind, personalTimeLabel } from "@/lib/personal-time";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** What a report is for — a booking, or a personal time block that can earn
 * money (Tuyển người mẫu) — as the form shows it and the report stores it.
 * Null when it doesn't exist or this person may not report it. */
async function resolveTarget(access: BusinessAccess, target: { bookingId?: string | null; extraServiceId?: string | null; timeOffId?: string | null }) {
  if (target.extraServiceId) {
    // A service of a visit that someone other than the booking's staff member did.
    const extra = await prisma.bookingExtraService.findUnique({
      where: { id: target.extraServiceId },
      include: { staff: { select: { name: true } }, booking: { include: { customer: { select: { name: true } } } } },
    });
    if (!extra || !extra.staffId || extra.staffId === extra.booking.staffId) return null;
    const booking = extra.booking;
    if (!canReport(access, { businessId: booking.businessId, staffId: extra.staffId })) return null;
    const at = extra.startsAt ?? booking.startsAt;
    return {
      key: { extraServiceId: extra.id },
      reportable: REPORTABLE_STATUSES.includes(booking.status),
      info: {
        id: extra.id,
        customerName: booking.customer.name ?? "",
        serviceName: extra.name,
        staffName: extra.staff?.name ?? null,
        startsAt: at.toISOString(),
        expectedCents: extra.priceCents,
        currency: booking.currency,
        status: booking.status,
      },
      snapshot: {
        staffId: extra.staffId,
        staffName: extra.staff?.name ?? null,
        customerName: (booking.customer.name ?? "").slice(0, 160),
        serviceName: extra.name.slice(0, 200),
        serviceAt: at,
        expectedCents: extra.priceCents,
        currency: booking.currency,
      },
    };
  }
  if (target.bookingId) {
    const booking = await prisma.booking.findUnique({
      where: { id: target.bookingId },
      include: {
        service: { select: { name: true } },
        staff: { select: { name: true } },
        customer: { select: { name: true } },
        addOns: { select: { priceCents: true } },
        extraServices: { select: { staffId: true, priceCents: true } },
      },
    });
    if (!booking || !canReport(access, booking)) return null;
    // Services another staff member did are theirs to report.
    const share = bookingShareCents(booking, booking.extraServices);
    return {
      key: { bookingId: booking.id },
      reportable: REPORTABLE_STATUSES.includes(booking.status),
      info: {
        id: booking.id,
        customerName: booking.customer.name ?? "",
        serviceName: booking.service.name,
        staffName: booking.staff?.name ?? null,
        startsAt: booking.startsAt.toISOString(),
        expectedCents: share,
        // Only when this report is for the whole visit: then the lines add up to what is due.
        price: share === booking.priceCents ? ((await bookingDiscounts([booking])).get(booking.id) ?? null) : null,
        currency: booking.currency,
        status: booking.status,
      },
      snapshot: {
        staffId: booking.staffId,
        staffName: booking.staff?.name ?? null,
        customerName: (booking.customer.name ?? "").slice(0, 160),
        serviceName: booking.service.name.slice(0, 200),
        serviceAt: booking.startsAt,
        expectedCents: share,
        currency: booking.currency,
      },
    };
  }
  if (target.timeOffId) {
    const block = await prisma.staffTimeOff.findUnique({
      where: { id: target.timeOffId },
      include: { staff: { select: { name: true, businessId: true } } },
    });
    if (!block || !isPersonalTimeKind(block.kind) || !INCOME_KINDS.includes(block.kind)) return null;
    if (!canReport(access, { businessId: block.staff.businessId, staffId: block.staffId })) return null;
    const label = personalTimeLabel(block.kind, access.business.defaultLocale);
    // Nothing is "due" for it — whatever came in is the income.
    return {
      key: { timeOffId: block.id },
      reportable: true,
      info: {
        id: block.id,
        customerName: block.reason?.trim() || label,
        serviceName: label,
        staffName: block.staff.name,
        startsAt: block.startsAt.toISOString(),
        expectedCents: 0,
        currency: access.business.defaultCurrency,
        status: "CONFIRMED",
      },
      snapshot: {
        staffId: block.staffId,
        staffName: block.staff.name,
        customerName: (block.reason?.trim() || label).slice(0, 160),
        serviceName: label.slice(0, 200),
        serviceAt: block.startsAt,
        expectedCents: 0,
        currency: access.business.defaultCurrency,
      },
    };
  }
  return null;
}

/** ?bookingId=, ?extraServiceId= or ?timeOffId= — that one's report (or null) and what is due,
 * for the report form. Otherwise the list for the Doanh thu page: every
 * report for the owner, only their own for a staff member, in [from, to]. */
export async function GET(req: Request) {
  const access = await incomeAccess();
  if (!access) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { searchParams } = new URL(req.url);

  const bookingId = searchParams.get("bookingId");
  const extraServiceId = searchParams.get("extraServiceId");
  const timeOffId = searchParams.get("timeOffId");
  if (bookingId || extraServiceId || timeOffId) {
    const target = await resolveTarget(access, { bookingId, extraServiceId, timeOffId });
    if (!target) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    const existing = await prisma.staffIncomeReport.findUnique({ where: target.key, select: { id: true } });
    const report = existing ? await reportWithPhotos(existing.id) : null;
    const session = await auth();
    return NextResponse.json({ booking: { ...target.info, bearer: bearerOf(access.business) }, report: report ? reportJson(report) : null, isOwner: access.isOwner, me: session?.user?.id ?? null });
  }

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const status = searchParams.get("status");
  const staffId = searchParams.get("staffId");
  const reports = await prisma.staffIncomeReport.findMany({
    where: {
      businessId: access.business.id,
      ...(access.isOwner ? (staffId ? { staffId } : {}) : { staffId: access.staffId }),
      ...(status === "PENDING" || status === "APPROVED" || status === "REJECTED" ? { status } : {}),
      ...(from && to && DATE_RE.test(from) && DATE_RE.test(to)
        ? { serviceAt: { gte: new Date(`${from}T00:00:00Z`), lt: new Date(new Date(`${to}T00:00:00Z`).getTime() + 86400000) } }
        : {}),
    },
    include: { photos: { select: PHOTO_SELECT, orderBy: { createdAt: "asc" } } },
    orderBy: { serviceAt: "desc" },
    take: 3000,
  });
  return NextResponse.json({ reports: reports.map(reportJson), isOwner: access.isOwner });
}

/** Saves the report for a booking or time block — new, or an edit while it's
 * still waiting for approval or after the owner sent it back (which makes it
 * wait again). Approved reports are locked until the owner un-approves, and
 * a report the owner corrected is locked for the staff member for good.
 *
 * The owner saving someone else's report is a correction: their numbers are
 * applied, the staff member's are kept in staffOriginal (shown crossed out),
 * with the owner's reason. The status stays as it was. */
export async function POST(req: Request) {
  const access = await incomeAccess();
  const session = await auth();
  if (!access || !session?.user) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });

  const parsed = incomeReportSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const d = parsed.data;

  const target = await resolveTarget(access, d);
  if (!target) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (!target.reportable) return NextResponse.json({ error: "NOT_REPORTABLE" }, { status: 409 });

  const existing = await prisma.staffIncomeReport.findUnique({ where: target.key });
  const amounts = amountsFrom(d);
  // Nothing entered: only right when points, a card or a discount paid for the whole visit.
  if (d.cashCents + d.bankCents + d.mobilePayCents + d.onlineCents + d.giftCard1Cents + d.giftCard2Cents + d.tipCents === 0 && !(target.snapshot.expectedCents === 0 && !d.timeOffId && (await paidByDiscount(d)))) {
    return NextResponse.json({ error: "EMPTY" }, { status: 400 });
  }

  // The owner correcting a report someone else sent in.
  if (existing && access.isOwner && existing.reportedById !== session.user.id) {
    const staff = (existing.staffOriginal as unknown as IncomeAmounts | null) ?? pickAmounts(existing);
    const back = sameAmounts(amounts, staff);
    const saved = await prisma.staffIncomeReport.update({
      where: { id: existing.id },
      data: {
        ...amounts,
        // Back to the staff member's numbers: no correction any more.
        staffOriginal: back ? Prisma.DbNull : (staff as unknown as Prisma.InputJsonValue),
        ownerEditNote: d.ownerEditNote || null,
        ownerEditedAt: back && !d.ownerEditNote ? null : new Date(),
        ownerEditedById: back && !d.ownerEditNote ? null : session.user.id,
      },
    });
    await saveSalonCovers(saved.id, bearerOfReport(existing));
    await syncReportPoints(saved.id);
    const full = await reportWithPhotos(saved.id);
    return NextResponse.json({ report: reportJson(full!) });
  }

  if (existing?.status === "APPROVED") return NextResponse.json({ error: "APPROVED" }, { status: 409 });
  if (existing?.staffOriginal && !access.isOwner) return NextResponse.json({ error: "OWNER_EDITED" }, { status: 409 });

  const data = { ...amounts, note: d.note || null };
  const saved = existing
    ? await prisma.staffIncomeReport.update({ where: { id: existing.id }, data: { ...data, ...target.snapshot, status: "PENDING" } })
    : await prisma.staffIncomeReport.create({
        data: { businessId: access.business.id, ...target.key, reportedById: session.user.id, ...data, ...target.snapshot },
      });
  await saveSalonCovers(saved.id, bearerOf(access.business));
  const full = await reportWithPhotos(saved.id);
  return NextResponse.json({ report: reportJson(full!) }, { status: existing ? 200 : 201 });
}
