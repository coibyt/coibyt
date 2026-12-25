import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { MARKETS, profilePath } from "@/lib/listings";
import { findPlaces } from "@/lib/restaurants/data";
import { placePath, reviewId } from "@/lib/restaurants/types";
import { loadFleas } from "@/lib/flea/data";
import { fleaName, fleaPath, fleaReviewId } from "@/lib/flea/types";
import { loadImports } from "@/lib/imports/data";
import { importName } from "@/lib/imports/names";
import { importPath, importReviewId } from "@/lib/imports/types";
import { loadAllStores } from "@/lib/groceries/data";
import { shopReviewId, storeName, storePath } from "@/lib/groceries/types";
import { ReportHandledButton } from "@/components/listings/report-handled-button";
import { adminOnly } from "@/lib/admin-only";

export const dynamic = "force-dynamic";

/** Admin: salons that visitors of the directory say have closed. */
export default async function AdminListingReportsPage() {
  await adminOnly();
  const [open, withPhoto] = await Promise.all([
    prisma.listingReport.findMany({
      where: { handledAt: null },
      select: { id: true, listingId: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 500,
    }),
    prisma.listingReport.findMany({ where: { handledAt: null, photo: { not: null } }, select: { id: true }, take: 500, orderBy: { createdAt: "desc" } }),
  ]);
  const food = new Map((await findPlaces(open.map((r) => r.listingId).filter((id) => id.startsWith("food:")).map((id) => id.slice(5)))).map((p) => [reviewId(p.id), { name: p.name, address: p.address, phone: p.phone, href: placePath(p), link: "Xem trang nhà hàng" }]));
  for (const s of await loadAllStores()) food.set(shopReviewId(s.id), { name: storeName(s), address: s.address, phone: s.phone, href: storePath(s), link: "Xem trang siêu thị" });
  for (const s of await loadFleas()) food.set(fleaReviewId(s.id), { name: fleaName(s), address: s.address, phone: s.phone, href: fleaPath(s), link: "Xem trang chợ đồ cũ" });
  for (const s of await loadImports()) food.set(importReviewId(s.id), { name: importName(s), address: s.address, phone: s.phone, href: importPath(s), link: "Xem trang cửa hàng" });
  const photoIds = new Set(withPhoto.map((r) => r.id));
  const groups = new Map<string, typeof open>();
  for (const r of open) groups.set(r.listingId, [...(groups.get(r.listingId) ?? []), r]);
  const date = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Helsinki" });

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Báo tiệm đóng cửa</h1>
      <p className="mt-1 text-sm text-ink-500">Khách xem trang tiệm báo rằng tiệm đã đóng cửa. Tiệm vẫn hiện trên website cho đến khi được gỡ.</p>
      {groups.size === 0 && <p className="mt-6 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-500">Chưa có báo cáo nào cần xem.</p>}
      <ul className="mt-6 space-y-4">
        {[...groups].map(([listingId, reports]) => {
          const market = Object.values(MARKETS).find((m) => m.listings.some((l) => l.id === listingId));
          const place = food.get(listingId);
          const salon = market?.listings.find((l) => l.id === listingId) ?? place;
          const photos = reports.filter((r) => photoIds.has(r.id));
          return (
            <li key={listingId} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
              <p className="font-bold text-ink-900">{salon?.name ?? listingId}</p>
              {salon && <p className="mt-0.5 text-sm text-ink-500">{[salon.address, salon.phone].filter(Boolean).join(" · ")}</p>}
              <p className="mt-2 text-sm text-ink-700">
                {reports.length} lượt báo, mới nhất {date.format(reports[0].createdAt)}
              </p>
              {photos.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {photos.map((r) => (
                    <a key={r.id} href={`/api/admin/listing-reports/${r.id}`} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/api/admin/listing-reports/${r.id}`} alt="Ảnh khách gửi" loading="lazy" className="h-28 w-28 rounded-xl object-cover" />
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <ReportHandledButton id={reports[0].id} />
                {market && salon && (
                  <Link href={profilePath(market, listingId)} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-700 underline">
                    Xem trang tiệm
                  </Link>
                )}
                {place && (
                  <Link href={place.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-700 underline">
                    {place.link}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
