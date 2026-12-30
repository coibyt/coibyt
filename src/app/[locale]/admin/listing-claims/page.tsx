import { Link } from "@/i18n/navigation";
import { AdminClaimActions } from "@/components/claims/admin-claim-actions";
import { adminOnly } from "@/lib/admin-only";
import { claimCode } from "@/lib/claims/code";
import { anyListing, sameDomain, siteDomain } from "@/lib/claims/listing";
import { missingFor } from "@/lib/claims/public";
import { tidyClaims } from "@/lib/claims/server";
import { ensureClaims } from "@/lib/claims/setup";
import { profilePath } from "@/lib/listings";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const ROLE: Record<string, string> = { OWNER: "Chủ tiệm", MANAGER: "Quản lý", AGENT: "Người được ủy quyền" };
const METHOD: Record<string, string> = { EMAIL: "email trùng website", PHONE: "gọi số của tiệm", PAPER: "giấy tờ" };
const STATUS: Record<string, string> = { PENDING: "Chờ duyệt", ASKED: "Đang chờ trả lời", APPROVED: "Đã duyệt", REJECTED: "Đã từ chối", REVOKED: "Đã gỡ quyền" };
const MISSING = { address: "địa chỉ", hours: "giờ mở cửa", services: "dịch vụ có giá", staff: "nhân viên làm dịch vụ" };
const select = {
  id: true, listingId: true, name: true, role: true, email: true, phone: true, note: true, proofType: true, status: true, confirmedAt: true,
  question: true, answer: true, method: true, reason: true, decidedAt: true, createdAt: true,
  business: { select: { name: true, slug: true, addressLine: true, city: true, phone: true, status: true, _count: { select: { hours: true } }, services: { where: { active: true }, select: { priceCents: true, _count: { select: { staff: { where: { staff: { active: true } } } } } } } } },
} as const;

/** Admin: who asks for a directory salon's page, and who has one. */
export default async function AdminListingClaimsPage() {
  await adminOnly();
  if (!(await ensureClaims())) return <p className="text-ink-700">Chưa đọc được danh sách đơn. Bạn tải lại trang nhé.</p>;
  await tidyClaims();
  const [open, approved, closed, unconfirmed] = await Promise.all([
    prisma.listingClaim.findMany({ where: { status: { in: ["PENDING", "ASKED"] } }, select, orderBy: { confirmedAt: "asc" }, take: 200 }),
    prisma.listingClaim.findMany({ where: { status: "APPROVED" }, select, orderBy: { decidedAt: "desc" }, take: 300 }),
    prisma.listingClaim.findMany({ where: { status: { in: ["REJECTED", "REVOKED"] } }, select, orderBy: { decidedAt: "desc" }, take: 50 }),
    prisma.listingClaim.count({ where: { status: "NEW" } }),
  ]);
  const owners = await prisma.listingClaim.findMany({ where: { approvedFor: { in: open.map((c) => c.listingId) } }, select: { listingId: true, name: true } });
  const accounts = new Set(
    (await prisma.user.findMany({ where: { email: { in: [...open, ...approved].map((c) => c.email) }, isGuest: false }, select: { email: true } })).map((u) => u.email.toLowerCase()),
  );
  const date = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Helsinki" });
  const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

  const list = (rows: typeof open, empty: string) =>
    rows.length === 0 ? (
      <p className="mt-3 rounded-2xl border border-ink-100 bg-white p-6 text-sm text-ink-500">{empty}</p>
    ) : (
      <ul className="mt-3 space-y-4">
        {rows.map((c) => {
          const hit = anyListing(c.listingId);
          const waiting = c.status === "PENDING" || c.status === "ASKED";
          const same = !!hit && sameDomain(c.email, hit.l);
          const domain = hit && siteDomain(hit.l);
          const rivals = waiting ? open.filter((x) => x.listingId === c.listingId && x.id !== c.id).length : 0;
          const owner = waiting ? owners.find((o) => o.listingId === c.listingId) : null;
          const missing = c.business ? missingFor(c.business) : [];
          return (
            <li key={c.id} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                {hit ? (
                  <Link href={profilePath(hit.m, c.listingId)} className="min-w-0 break-words text-lg font-bold text-ink-900 underline-offset-2 hover:underline">
                    {hit.l.name}
                  </Link>
                ) : (
                  <p className="break-words text-lg font-bold text-ink-900">{c.listingId} (không còn trong danh bạ)</p>
                )}
                <span className="text-sm font-semibold text-ink-600">{STATUS[c.status]}</span>
              </div>
              {hit && <p className="break-words text-sm text-ink-500">{hit.l.address}</p>}
              {owner && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">Trang này đã có chủ: {owner.name}. Muốn duyệt đơn này, bạn phải gỡ quyền người đó trước.</p>}
              {rivals > 0 && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">Có {rivals} người khác cũng đang xin trang này. Chỉ duyệt người chứng minh được.</p>}
              <dl className="mt-3 grid grid-cols-1 gap-x-4 text-sm text-ink-900 sm:grid-cols-[150px_minmax(0,1fr)] [&>dd]:pb-2 [&>dt]:text-xs [&>dt]:leading-5">
                <dt className="text-ink-500">Người xin</dt>
                <dd className="break-words">{c.name} · {ROLE[c.role] ?? c.role}</dd>
                <dt className="text-ink-500">Email (đã xác nhận)</dt>
                <dd className="break-words">
                  <a href={`mailto:${c.email}`} className="underline">{c.email}</a>
                  <span className={`block font-semibold ${same ? "text-teal-700" : "text-[#8a6a2a]"}`}>{same ? "Trùng tên miền website của tiệm" : domain ? `Khác tên miền website của tiệm (${domain})` : "Tiệm không có website riêng để so"}</span>
                </dd>
                <dt className="text-ink-500">Tài khoản</dt>
                <dd>{accounts.has(c.email) ? "Đã có" : "Chưa có"}</dd>
                <dt className="text-ink-500">Số người xin đưa</dt>
                <dd className="break-words">{c.phone}</dd>
                <dt className="text-ink-500">Số công khai của tiệm</dt>
                <dd>{hit?.l.phone ? <a href={tel(hit.l.phone)} className="font-semibold underline">{hit.l.phone}</a> : "Không có"}</dd>
                <dt className="text-ink-500">Mã đơn</dt>
                <dd className="font-semibold tracking-wider">{claimCode(c.id)}</dd>
                {c.note && (<><dt className="text-ink-500">Lời nhắn</dt><dd className="whitespace-pre-line break-words">{c.note}</dd></>)}
                {c.proofType && (<><dt className="text-ink-500">Giấy tờ</dt><dd><a href={`/api/admin/listing-claims/${c.id}`} target="_blank" rel="noopener" className="font-semibold underline">Mở {c.proofType === "application/pdf" ? "PDF" : "ảnh"}</a></dd></>)}
                {c.question && (<><dt className="text-ink-500">Bạn đã hỏi</dt><dd className="whitespace-pre-line break-words">{c.question}</dd></>)}
                {c.answer && (<><dt className="text-ink-500">Họ trả lời</dt><dd className="whitespace-pre-line break-words font-semibold">{c.answer}</dd></>)}
                {c.method && (<><dt className="text-ink-500">Đã kiểm tra bằng</dt><dd>{METHOD[c.method] ?? c.method}</dd></>)}
                {c.reason && (<><dt className="text-ink-500">Lý do</dt><dd className="whitespace-pre-line break-words">{c.reason}</dd></>)}
                {c.status === "APPROVED" && (
                  <>
                    <dt className="text-ink-500">Gian hàng đã gắn</dt>
                    <dd className="break-words">
                      {c.business ? (
                        <>
                          <Link href={`/b/${c.business.slug}`} className="font-semibold underline">{c.business.name}</Link>
                          <span className="block text-ink-500">{[c.business.addressLine, c.business.city, c.business.phone].filter(Boolean).join(" · ")}</span>
                          <span className="block">{c.business.status !== "APPROVED" ? "Chưa hiện: gian hàng đang tạm ngưng" : missing.length ? `Chưa hiện, còn thiếu: ${missing.map((m) => MISSING[m]).join(", ")}` : "Đang hiện trên trang tiệm"}</span>
                        </>
                      ) : "Chưa gắn: họ chưa có tài khoản, hoặc đang có tiệm khác và cần tự chọn"}
                    </dd>
                  </>
                )}
                <dt className="text-ink-500">Thời gian</dt>
                <dd>{date.format(c.decidedAt ?? c.confirmedAt ?? c.createdAt)}</dd>
              </dl>
              {waiting && hit?.l.phone && <p className="mt-3 text-sm text-ink-500">Khi gọi, hãy dùng số công khai của tiệm và hỏi mã đơn, đừng gọi số người xin đưa.</p>}
              <AdminClaimActions id={c.id} status={c.status} linked={!!c.business} sameDomain={same} paper={!!c.proofType} />
            </li>
          );
        })}
      </ul>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900">Nhận trang tiệm</h1>
      <p className="mt-1 text-sm text-ink-500">Người của tiệm xin quản lý trang trong danh bạ. Khi bạn duyệt, họ nhận email báo và email hướng dẫn, gian hàng VaraaAi được mở và gắn vào trang tự động. Phần đặt lịch hiện khi họ đã điền giờ mở cửa, dịch vụ có giá và nhân viên, chậm nhất sau một giờ.</p>
      {unconfirmed > 0 && <p className="mt-2 text-sm text-ink-500">Có {unconfirmed} đơn chưa xác nhận email. Các đơn đó tự xóa sau 7 ngày.</p>}
      <h2 className="mt-6 text-lg font-bold text-ink-900">Chờ duyệt</h2>
      {list(open, "Không có đơn nào chờ duyệt.")}
      <h2 className="mt-10 text-lg font-bold text-ink-900">Đang quản lý trang</h2>
      {list(approved, "Chưa có tiệm nào được duyệt.")}
      <h2 className="mt-10 text-lg font-bold text-ink-900">Đã từ chối hoặc gỡ quyền</h2>
      {list(closed, "Chưa có đơn nào.")}
    </div>
  );
}
