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
import { TIP_PREFIX } from "@/lib/groceries/tips";
import { shopReviewId, storeName, storePath } from "@/lib/groceries/types";
import { REVIEW_STICKERS, type ReviewSticker } from "@/lib/listings/review-stickers";
import { ReviewStatusButtons } from "@/components/listings/review-status-buttons";
import { adminOnly } from "@/lib/admin-only";

export const dynamic = "force-dynamic";

/** Admin: visitors' reviews of directory salons — hide them, and check reported ones. */
export default async function AdminListingReviewsPage() {
  await adminOnly();
  const include = { photos: { select: { id: true } }, video: { select: { id: true } }, parent: { select: { nickname: true, comment: true } } } as const;
  const [flagged, latest] = await Promise.all([
    prisma.listingReview.findMany({ where: { flaggedAt: { not: null } }, include, orderBy: { flaggedAt: "asc" }, take: 200 }),
    prisma.listingReview.findMany({ where: { flaggedAt: null, NOT: { listingId: { startsWith: TIP_PREFIX } } }, include, orderBy: { createdAt: "desc" }, take: 100 }),
  ]);
  const salons = new Map(Object.values(MARKETS).flatMap((m) => m.listings.map((l) => [l.id, { name: l.name, href: profilePath(m, l.id) }] as const)));
  for (const p of await findPlaces([...flagged, ...latest].map((r) => r.listingId).filter((id) => id.startsWith("food:")).map((id) => id.slice(5)))) salons.set(reviewId(p.id), { name: p.name, href: placePath(p) });
  for (const s of await loadAllStores()) salons.set(shopReviewId(s.id), { name: storeName(s), href: storePath(s) });
  for (const s of await loadFleas()) salons.set(fleaReviewId(s.id), { name: fleaName(s), href: fleaPath(s) });
  for (const s of await loadImports()) salons.set(importReviewId(s.id), { name: importName(s), href: importPath(s) });
  const date = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Helsinki" });

  const list = (rows: typeof flagged, empty: string) =>
    rows.length === 0 ? (
      <p className="mt-3 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-500">{empty}</p>
    ) : (
      <ul className="mt-3 space-y-4">
        {rows.map((r) => {
          const salon = salons.get(r.listingId);
          return (
            <li key={r.id} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
              {r.flaggedAt && <p className="mb-2 text-sm font-semibold text-red-700">Có người báo xấu</p>}
              {r.status === "HIDDEN" && <p className="mb-2 text-sm font-semibold text-ink-500">Đang ẩn</p>}
              {salon ? (
                <Link href={salon.href} className="font-bold text-ink-900 underline-offset-2 hover:underline">
                  {salon.name}
                </Link>
              ) : (
                <p className="font-bold text-ink-900">{r.listingId}</p>
              )}
              <p className="mt-1 break-words text-sm text-ink-500">
                {r.nickname} · {r.email} ({r.emailPublic ? "công khai" : "ẩn"}) · {date.format(r.createdAt)}
              </p>
              {r.parent && (
                <p className="mt-2 border-l-2 border-ink-200 pl-3 text-sm text-ink-500">
                  Bình luận cho {r.parent.nickname}: {r.parent.comment}
                </p>
              )}
              {r.sticker && <p className="mt-2 text-3xl">{REVIEW_STICKERS[r.sticker as ReviewSticker]?.emoji}</p>}
              {r.rating && <p className="mt-2 text-[#b08a3e]">{"★".repeat(r.rating)}</p>}
              {r.comment && <p className="mt-1 whitespace-pre-line break-words text-sm text-ink-800">{r.comment}</p>}
              {r.photos.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.photos.map((p) => (
                    <a key={p.id} href={`/api/listing-reviews/photo/${p.id}`} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/api/listing-reviews/photo/${p.id}`} alt="Ảnh khách gửi" loading="lazy" className="h-28 w-28 rounded-xl object-cover" />
                    </a>
                  ))}
                </div>
              )}
              {r.video && <video src={`/api/listing-reviews/video/${r.video.id}`} controls playsInline preload="metadata" className="mt-3 max-h-72 rounded-xl bg-black" />}
              <ReviewStatusButtons id={r.id} visible={r.status === "VISIBLE"} flagged={!!r.flaggedAt} />
            </li>
          );
        })}
      </ul>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Đánh giá tiệm</h1>
      <h2 className="mt-6 text-lg font-bold text-ink-900">Bị báo xấu</h2>
      {list(flagged, "Không có gì bị báo xấu.")}
      <h2 className="mt-10 text-lg font-bold text-ink-900">Mới nhất</h2>
      {list(latest, "Chưa có đánh giá nào.")}
    </div>
  );
}
