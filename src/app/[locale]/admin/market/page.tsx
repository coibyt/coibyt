import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { adminOnly } from "@/lib/admin-only";
import { AdminAdButtons } from "@/components/market/admin-ad-buttons";
import { countryName, isTrade } from "@/lib/market/shared";
import { marketStrings } from "@/lib/market/strings";

export const dynamic = "force-dynamic";

/** Admin: approve, refuse or delete the ads on Salon Market. */
export default async function AdminMarketPage() {
  await adminOnly();
  const include = { photos: { select: { id: true }, orderBy: { sort: "asc" as const } } };
  const [todo, rest] = await Promise.all([
    prisma.marketAd.findMany({ where: { OR: [{ status: "PENDING" }, { flaggedAt: { not: null } }] }, include, orderBy: [{ flaggedAt: "desc" }, { updatedAt: "asc" }], take: 100 }),
    prisma.marketAd.findMany({ where: { status: { not: "PENDING" }, flaggedAt: null }, include, orderBy: { updatedAt: "desc" }, take: 60 }),
  ]);
  const s = marketStrings("vi");
  const now = new Date();
  const date = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Helsinki" });
  const list = (ads: typeof todo) => (
    <ul className="mt-4 space-y-4">
      {ads.map((a) => {
        const state = a.status === "LIVE" && a.expiresAt && a.expiresAt < now ? "EXPIRED" : a.status;
        return (
          <li key={a.id} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-ink-500">
              {a.flaggedAt && <span className="mr-2 rounded-full bg-red-100 px-2.5 py-1 text-red-800">Có người báo sai</span>}
              {s.manage.status[state]} · {s.intents[`${a.kind}.${a.intent}`]} · {isTrade(a.trade) ? s.trades[a.trade] : a.trade} · {a.city}, {countryName(a.country, "vi")}
            </p>
            <h2 className="mt-1.5 break-words text-lg font-bold text-ink-900">{a.title}</h2>
            {a.price && <p className="mt-1 font-semibold text-ink-900">{a.price}</p>}
            <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-relaxed text-ink-700">{a.body}</p>
            {a.photos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {a.photos.map((p) => (
                  <a key={p.id} href={`/api/market/photo/${p.id}`} target="_blank" rel="noopener">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/market/photo/${p.id}`} alt="Ảnh trong tin" loading="lazy" className="h-28 w-28 rounded-xl object-cover" />
                  </a>
                ))}
              </div>
            )}
            <p className="mt-3 break-words text-sm text-ink-700">
              {[a.contactName, a.salonName, a.phone, `${a.email}${a.showEmail ? " (hiện trên tin)" : " (không hiện)"}`].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-1 text-sm text-ink-500">Gửi {date.format(a.createdAt)}{state === "LIVE" && a.expiresAt ? `, hiện đến ${date.format(a.expiresAt)}` : ""}</p>
            {state === "LIVE" && <Link href={`/market/${a.id}`} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold underline">Xem trên web</Link>}
            <AdminAdButtons id={a.id} seen={a.updatedAt.toISOString()} status={a.status} flagged={!!a.flaggedAt} />
          </li>
        );
      })}
    </ul>
  );
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Salon Market: duyệt tin</h1>
      <p className="mt-1 text-sm text-ink-500">Tin chỉ hiện sau khi bạn duyệt, trong 45 ngày. Người đăng nhận email khi tin được duyệt hoặc không được duyệt.</p>
      {todo.length === 0 ? <p className="mt-6 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-500">Không có tin nào chờ duyệt.</p> : list(todo)}
      {rest.length > 0 && (
        <>
          <h2 className="mt-10 text-xl font-bold text-ink-900">Tin đã xử lý</h2>
          {list(rest)}
        </>
      )}
    </div>
  );
}
