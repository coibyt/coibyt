import { Link, redirect } from "@/i18n/navigation";
import { ProLock } from "@/components/pro-lock";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { ShareStatsView, monthLabel } from "@/components/share/share-stats";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { settleShareRewards } from "@/lib/share/server";
import { monthsBetween } from "@/lib/share/stats";
import { loadShareStats } from "@/lib/share/stats-server";
import { businessWebsiteTier } from "@/lib/website-plan";

const T = {
  vi: { title: "Thống kê giới thiệu bạn bè", back: "Về trang Giới thiệu bạn bè", intro: "Tiền tính theo báo cáo thu nhập đã duyệt; lịch chưa có báo cáo thì tính theo giá đã đặt. Lịch chạy thử không được tính.", month: "Tháng", allMonths: "Từ đầu đến nay", salon: "Tiệm", allSalons: "Tất cả tiệm", show: "Xem" },
  en: { title: "Share with friends: statistics", back: "Back to Share with friends", intro: "Income comes from approved income reports; visits without one count at the booked price. Trial bookings are left out.", month: "Month", allMonths: "Since the start", salon: "Salon", allSalons: "All salons", show: "Show" },
  fi: { title: "Suosittelun tilastot", back: "Takaisin suositteluun", intro: "Tulot lasketaan hyväksytyistä tuloraporteista; ilman raporttia käytetään varauksen hintaa. Testivarauksia ei lasketa.", month: "Kuukausi", allMonths: "Alusta asti", salon: "Salonki", allSalons: "Kaikki salongit", show: "Näytä" },
};

/** The owner's statistics for share with friends: who takes part, what it brings and costs, who invited whom. */
export default async function ShareStatsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ m?: string; b?: string }> }) {
  const { locale } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return <ProLock locale={locale} feature="share" isOwner={owned.isOwner} />;
  await settleShareRewards(owned.businessId).catch((err) => console.error("[share] settle", err));
  const d = await loadShareStats(owned.businessId, await searchParams);
  const t = T[locale as keyof typeof T] ?? T.en;
  const query = new URLSearchParams({ ...(d.filter.month ? { m: d.filter.month } : {}), ...(d.filter.branch ? { b: d.filter.branch } : {}) }).toString();

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <div>
        <Link href="/business/dashboard/marketing/share" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-700 underline underline-offset-2">
          {t.back}
        </Link>
        <h1 className="text-2xl font-extrabold text-ink-900">{t.title}</h1>
        <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-600">{t.intro}</p>
      </div>
      <form method="get" className="flex flex-wrap items-end gap-3">
        <label className="block text-sm font-semibold text-ink-700">
          {t.month}
          <select name="m" defaultValue={d.filter.month ?? ""} className="input mt-1.5">
            <option value="">{t.allMonths}</option>
            {monthsBetween(d.startMonth, d.thisMonth).reverse().map((m) => (
              <option key={m} value={m}>{monthLabel(m)}</option>
            ))}
          </select>
        </label>
        {d.branches.length > 1 && (
          <label className="block text-sm font-semibold text-ink-700">
            {t.salon}
            <select name="b" defaultValue={d.filter.branch ?? ""} className="input mt-1.5">
              <option value="">{t.allSalons}</option>
              {d.branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </label>
        )}
        <button type="submit" className="btn-primary">{t.show}</button>
      </form>
      <ShareStatsView
        stats={d.stats}
        people={d.users}
        currency={d.currency}
        locale={locale}
        filtered={{ month: !!d.filter.month, branch: !!d.filter.branch }}
        excelUrl={owned.isOwner ? (kind) => `/api/business/share/stats?kind=${kind}&locale=${locale}${query ? `&${query}` : ""}` : null}
      />
    </div>
  );
}
