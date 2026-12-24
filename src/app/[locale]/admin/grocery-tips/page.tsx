import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { TipButtons } from "@/components/groceries/tip-buttons";
import { adminOnly } from "@/lib/admin-only";
import { loadAllStores } from "@/lib/groceries/data";
import { GOODS } from "@/lib/groceries/names";
import { TIP_PREFIX, readTip } from "@/lib/groceries/tips";
import { shopTipId, storeName, storePath } from "@/lib/groceries/types";
import { DAYS } from "@/lib/restaurants/strings";

export const dynamic = "force-dynamic";

/** Admin: what visitors say they saw in the Asian grocery stores. Shown on the site only once approved. */
export default async function AdminGroceryTipsPage() {
  await adminOnly();
  const where = { listingId: { startsWith: TIP_PREFIX } };
  const [pending, done] = await Promise.all([
    prisma.listingReview.findMany({ where: { ...where, status: "PENDING" }, orderBy: { createdAt: "asc" }, take: 200 }),
    prisma.listingReview.findMany({ where: { ...where, status: { not: "PENDING" } }, orderBy: { createdAt: "desc" }, take: 50 }),
  ]);
  const stores = new Map((await loadAllStores()).map((s) => [shopTipId(s.id), s]));
  const date = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Helsinki" });
  const list = (rows: typeof pending, empty: string) =>
    rows.length === 0 ? (
      <p className="mt-3 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-500">{empty}</p>
    ) : (
      <ul className="mt-3 space-y-4">
        {rows.map((r) => {
          const s = stores.get(r.listingId);
          const tip = readTip(r.comment);
          return (
            <li key={r.id} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
              {s ? <Link href={storePath(s)} className="font-bold text-ink-900 underline-offset-2 hover:underline">{storeName(s)}</Link> : <p className="font-bold text-ink-900">{r.listingId}</p>}
              <p className="mt-1 text-sm text-ink-500">{[s?.address, date.format(r.createdAt), r.status === "VISIBLE" ? "Đang hiện" : r.status === "HIDDEN" ? "Đã bỏ" : null].filter(Boolean).join(" · ")}</p>
              {tip && (
                <ul className="mt-2 list-disc pl-5 text-sm text-ink-800">
                  {tip.goods.length > 0 && <li>Có bán: {tip.goods.map((g) => GOODS[g].vi).join("; ")}</li>}
                  {tip.fresh != null && <li>Hàng tươi về: {DAYS.vi[tip.fresh]}</li>}
                  {tip.vietnamese && <li>Có nhân viên nói tiếng Việt</li>}
                  {tip.note && <li className="break-words">Ghi thêm: {tip.note}</li>}
                </ul>
              )}
              <TipButtons id={r.id} status={r.status} />
            </li>
          );
        })}
      </ul>
    );
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Siêu thị châu Á: tin khách góp</h1>
      <p className="mt-1 text-sm text-ink-500">Khách cho biết cửa hàng có bán gì. Bạn duyệt thì thông tin mới hiện trên trang và trong bộ lọc, chậm nhất sau một giờ.</p>
      <h2 className="mt-6 text-lg font-bold text-ink-900">Chờ duyệt</h2>
      {list(pending, "Không có tin nào chờ duyệt.")}
      <h2 className="mt-10 text-lg font-bold text-ink-900">Đã xem</h2>
      {list(done, "Chưa có tin nào.")}
    </div>
  );
}
