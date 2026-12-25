import { prisma } from "@/lib/prisma";
import { getTranslations } from "next-intl/server";
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, format } from "date-fns";
import { AdminBusinessActions } from "@/components/admin-business-actions";
import { AdminBusinessAnalyticsFilter } from "@/components/admin-business-analytics-filter";
import { formatMoney } from "@/lib/money";
import { adminOnly } from "@/lib/admin-only";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { adminDay, daysAgo } from "@/lib/admin-dates";
import { ensureOwnerStart } from "@/lib/owner-start/setup";
import { sourceName } from "@/lib/owner-start/source";
import { profileChecklists } from "@/lib/profile-completeness";
import { STATUS_COLORS, STATUS_NAMES } from "@/lib/business-status";

type Preset = "day" | "week" | "month" | "custom";

/** Admin analytics are allowed anywhere within the last year — a custom
 * range is clamped into that window even if the query string is tampered
 * with. */
function resolveRange(preset: Preset, from: string | undefined, to: string | undefined) {
  const now = new Date();
  const oneYearAgo = subDays(now, 365);

  if (preset === "custom" && from && to) {
    const f = new Date(`${from}T00:00:00`);
    const t = new Date(`${to}T23:59:59.999`);
    return {
      gte: f < oneYearAgo ? oneYearAgo : f,
      lte: t > now ? now : t,
    };
  }
  if (preset === "week") {
    return { gte: startOfWeek(now, { weekStartsOn: 1 }), lte: endOfWeek(now, { weekStartsOn: 1 }) };
  }
  if (preset === "month") {
    return { gte: startOfMonth(now), lte: endOfMonth(now) };
  }
  return { gte: startOfDay(now), lte: endOfDay(now) };
}

export default async function AdminAllBusinessesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ preset?: string; from?: string; to?: string }>;
}) {
  await adminOnly();
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations("admin");

  const preset: Preset =
    sp.preset === "week" || sp.preset === "month" || sp.preset === "custom" ? sp.preset : "day";
  const range = resolveRange(preset, sp.from, sp.to);

  const businesses = await prisma.business.findMany({
    include: {
      owner: { select: { name: true, email: true } },
      referredByAffiliate: { select: { name: true } },
      referredByOwner: { select: { name: true } },
      _count: { select: { services: { where: { active: true } }, bookings: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  const businessIds = businesses.map((b) => b.id);

  const [viewCounts, bookingCounts, revenueSums, profiles, starts] = await Promise.all([
    prisma.businessPageView.groupBy({
      by: ["businessId"],
      where: { businessId: { in: businessIds }, createdAt: { gte: range.gte, lte: range.lte } },
      _count: true,
    }),
    prisma.booking.groupBy({
      by: ["businessId"],
      where: { businessId: { in: businessIds }, startsAt: { gte: range.gte, lte: range.lte } },
      _count: true,
    }),
    prisma.booking.groupBy({
      by: ["businessId", "currency"],
      where: {
        businessId: { in: businessIds },
        status: "COMPLETED",
        startsAt: { gte: range.gte, lte: range.lte },
      },
      _sum: { priceCents: true },
    }),
    profileChecklists(businessIds),
    ensureOwnerStart().then((ok) => (ok ? prisma.ownerStart.findMany({ select: { userId: true, source: true, createdAt: true } }) : [])),
  ]);
  const startByOwner = new Map(starts.map((s) => [s.userId, s]));

  const viewsByBusiness = new Map(viewCounts.map((v) => [v.businessId, v._count]));
  const bookingsByBusiness = new Map(bookingCounts.map((b) => [b.businessId, b._count]));
  const revenueByBusiness = new Map<string, { currency: string; cents: number }[]>();
  for (const r of revenueSums) {
    const list = revenueByBusiness.get(r.businessId) ?? [];
    list.push({ currency: r.currency, cents: r._sum.priceCents ?? 0 });
    revenueByBusiness.set(r.businessId, list);
  }

  const today = format(new Date(), "yyyy-MM-dd");
  const oneYearAgoStr = format(subDays(new Date(), 365), "yyyy-MM-dd");

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-ink-900">{t("allBusinesses")}</h1>
        <AdminBusinessAnalyticsFilter
          locale={locale}
          preset={preset}
          from={sp.from ?? oneYearAgoStr}
          to={sp.to ?? today}
          minDate={oneYearAgoStr}
          maxDate={today}
        />
      </div>
      <p className="mb-4 text-sm text-ink-500">{businesses.length} salon, mới nhất ở trên. Bấm vào một salon để xem chi tiết.</p>
      <ul className="space-y-4">
        {businesses.map((b) => {
          const revenue = revenueByBusiness.get(b.id) ?? [];
          const pct = profiles.get(b.id)?.pct ?? 0;
          // The source belongs to the owner's sign-up, so only to the salon made with it.
          const start = startByOwner.get(b.ownerId);
          const source = b.referredByAffiliate
            ? `Giới thiệu: ${b.referredByAffiliate.name}`
            : b.referredByOwner
              ? `Chủ salon giới thiệu: ${b.referredByOwner.name}`
              : start && Math.abs(+start.createdAt - +b.createdAt) < 60_000
                ? sourceName(start.source)
                : null;
          const facts: [string, string | number][] = [
            ["Dịch vụ", b._count.services],
            ["Tổng lịch hẹn", b._count.bookings],
            [`${t("businessAnalytics.views")} *`, viewsByBusiness.get(b.id) ?? 0],
            [`${t("businessAnalytics.bookings")} *`, bookingsByBusiness.get(b.id) ?? 0],
            [
              `${t("businessAnalytics.revenue")} *`,
              revenue.length === 0 ? formatMoney(0, b.defaultCurrency, locale) : revenue.map((r) => formatMoney(r.cents, r.currency, locale)).join(", "),
            ],
          ];
          return (
            <li key={b.id} className="overflow-hidden rounded-2xl border border-ink-100 bg-white">
              <Link href={`/admin/businesses/${b.id}`} className="block p-4 transition hover:bg-mist-50 sm:p-5">
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block break-words text-base font-bold text-ink-900">{b.name}</span>
                    <span className="mt-0.5 block break-words text-sm text-ink-500">
                      {b.owner.name} · {b.owner.email}
                    </span>
                  </span>
                  <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-ink-300" />
                </span>
                <span className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className={`rounded-full px-2.5 py-1 ${STATUS_COLORS[b.status]}`}>{STATUS_NAMES[b.status]}</span>
                  <span className="rounded-full bg-[#f6efe1] px-2.5 py-1 text-[#75592a]">
                    Đăng ký {adminDay(b.createdAt)} ({daysAgo(b.createdAt)})
                  </span>
                  <span className="rounded-full bg-mist-100 px-2.5 py-1 text-ink-700">{[b.city, b.country].filter(Boolean).join(", ")}</span>
                  {source && <span className="rounded-full bg-primary-50 px-2.5 py-1 text-primary-700">{source}</span>}
                  {b.isDemo && <span className="rounded-full bg-mist-100 px-2.5 py-1 text-ink-500">Salon mẫu</span>}
                </span>
                <span className="mt-4 flex items-center gap-3">
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-mist-100">
                    <span className="block h-full rounded-full bg-[#c9a96e]" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="text-xs font-bold text-ink-700">Hồ sơ {pct}%</span>
                </span>
                <span className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-5">
                  {facts.map(([label, value]) => (
                    <span key={label} className="min-w-0">
                      <span className="block text-xs text-ink-400">{label}</span>
                      <span className="block break-words text-sm font-bold text-ink-900">{value}</span>
                    </span>
                  ))}
                </span>
              </Link>
              <div className="border-t border-ink-100 px-4 py-3 sm:px-5">
                <AdminBusinessActions id={b.id} name={b.name} status={b.status} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-ink-400">* Trong khoảng thời gian đang chọn ở trên. Dịch vụ và tổng lịch hẹn tính từ ngày đăng ký.</p>
    </div>
  );
}
