"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ExternalLink, Globe, Loader2, LogIn, LogOut, RefreshCw } from "lucide-react";
import { PACKAGE_PRICES, packageText, type WebsitePackage } from "@/lib/website-service";

const PLAN_LABELS: Record<string, string> = { PLAN_MONTH: "Pro theo tháng", PLAN_YEAR: "Pro theo năm", PLAN_FOUNDING: "Pro giá sáng lập (năm)" };

type Req = {
  id: string;
  package: string;
  name: string;
  email: string;
  phone: string | null;
  salonName: string;
  city: string | null;
  locale: string;
  message: string | null;
  status: string;
  adminNote: string | null;
  createdAt: string;
  business: { id: string; slug: string; name: string } | null;
};
type Dom = { id: string; hostname: string; status: string; createdAt: string; paid: boolean; business: { slug: string; name: string } };

const STATUS: Record<string, string> = { NEW: "Mới", IN_PROGRESS: "Đang làm", DONE: "Xong", CANCELLED: "Hủy" };

/** Vietnamese-only: the admin side is run by the VaraaAi team. */
export function WebsiteRequestsAdmin({ requests, domains, actingBusinessId }: { requests: Req[]; domains: Dom[]; actingBusinessId: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [checks, setChecks] = useState<Record<string, string>>({});
  const pt = packageText("vi");

  async function patch(body: Record<string, unknown>) {
    const res = await fetch("/api/admin/website-requests", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) {
      const d = await res.json().catch(() => null);
      alert(d?.error === "SALON_NOT_FOUND" ? "Không tìm thấy tiệm với slug này." : "Chưa lưu được.");
      return false;
    }
    router.refresh();
    return true;
  }

  async function act(businessId: string | null) {
    setBusy(businessId ?? "leave");
    const res = await fetch("/api/admin/act", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ businessId }) });
    setBusy(null);
    if (!res.ok) return alert("Chỉ mở được khi yêu cầu đang ở trạng thái Đang làm và đã gắn tiệm.");
    if (businessId) window.location.href = "/business/dashboard/landing";
    else router.refresh();
  }

  async function check(id: string) {
    setBusy(id);
    const res = await fetch("/api/admin/website-requests", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ checkDomainId: id }) });
    const d = await res.json().catch(() => null);
    setBusy(null);
    setChecks((c) => ({
      ...c,
      [id]: d ? `${d.served ? "Đã chạy trên máy chủ" : "Máy chủ chưa phục vụ tên miền"} · DNS ${d.dnsOk ? "đúng" : `sai (${(d.found ?? []).join(", ") || "trống"}; cần ${(d.expected ?? []).join(", ")})`}` : "Lỗi kiểm tra",
    }));
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Làm website hộ</h1>
        <p className="mt-1 text-sm text-ink-500">
          Yêu cầu từ trang /website-service và từ bảng điều khiển của tiệm. Đặt trạng thái &quot;Đang làm&quot; và gắn tiệm để mở bảng điều khiển của tiệm và dựng website hộ.
        </p>
        {actingBusinessId && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-amber-100 p-4 text-sm text-amber-900">
            Bạn đang mở bảng điều khiển của một tiệm để làm hộ.
            <Link href="/business/dashboard/landing" className="font-semibold underline">
              Tới trang website của tiệm
            </Link>
            <button type="button" onClick={() => act(null)} className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-amber-900 px-4 py-2 font-semibold text-white">
              <LogOut className="h-4 w-4" /> Thoát chế độ làm hộ
            </button>
          </div>
        )}
      </div>

      <section className="space-y-3">
        {requests.length === 0 && <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-ink-500">Chưa có yêu cầu nào.</p>}
        {requests.map((r) => {
          const pkg = (["START", "PRO", "ADS"].includes(r.package) ? r.package : "PRO") as WebsitePackage;
          const cur = r.locale === "vi" ? "VND" : "EUR";
          const [once, month] = PACKAGE_PRICES[pkg][cur];
          return (
            <article key={r.id} className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold text-ink-900">
                    {r.salonName}
                    {r.city && <span className="font-normal text-ink-500"> · {r.city}</span>}
                  </p>
                  <p className="text-sm text-ink-600">
                    {r.email && (
                      <>
                        {r.name} · <a href={`mailto:${r.email}`} className="underline">{r.email}</a> ·{" "}
                      </>
                    )}
                    {r.phone && <><a href={`tel:${r.phone}`} className="underline">{r.phone}</a> · </>}{r.locale.toUpperCase()} · {new Date(r.createdAt).toLocaleString("vi-VN")}
                  </p>
                  {r.package === "SETUP" ? (
                    <p className="mt-1 text-sm">
                      <b>Nhờ cài giúp VaraaAi (miễn phí).</b> Gọi lại, xin bảng giá; tiệm nhận lịch trong 48 giờ kể từ khi có đủ thông tin.
                    </p>
                  ) : r.package.startsWith("PLAN_") ? (
                    <p className="mt-1 text-sm">
                      Nâng cấp website <b>{PLAN_LABELS[r.package] ?? r.package}</b>. Thu tiền xong, tạo mã quà tặng cho tiệm (giá sáng lập: mã bắt đầu bằng FOUNDER).
                    </p>
                  ) : (
                    <p className="mt-1 text-sm">
                      Gói <b>{pt[pkg].name}</b>: {once.toLocaleString("vi-VN")} {cur} + {month.toLocaleString("vi-VN")} {cur}/tháng
                    </p>
                  )}
                  {r.message && <p className="mt-2 rounded-xl bg-ink-50 p-3 text-sm text-ink-700">{r.message}</p>}
                </div>
                <select value={r.status} onChange={(e) => patch({ id: r.id, status: e.target.value })} className="rounded-full border border-ink-200 px-3 py-2 text-sm font-semibold">
                  {Object.entries(STATUS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-ink-500">Tiệm:</span>
                {r.business ? (
                  <>
                    <span className="text-sm font-semibold">{r.business.name}</span>
                    <a href={`/site/${r.business.slug}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-sm text-primary-700 underline">
                      <ExternalLink className="h-3.5 w-3.5" /> website
                    </a>
                    {r.status === "IN_PROGRESS" && (
                      <button
                        type="button"
                        onClick={() => act(r.business!.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white"
                      >
                        {busy === r.business.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Mở bảng điều khiển để làm hộ
                      </button>
                    )}
                  </>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const v = (new FormData(e.currentTarget).get("slug") as string) ?? "";
                      patch({ id: r.id, businessSlug: v });
                    }}
                    className="flex gap-2"
                  >
                    <input name="slug" placeholder="slug của tiệm trên VaraaAi" className="rounded-full border border-ink-200 px-3 py-1.5 text-sm" />
                    <button className="rounded-full bg-ink-900 px-3 py-1.5 text-sm font-semibold text-white">Gắn tiệm</button>
                  </form>
                )}
              </div>
              <textarea
                defaultValue={r.adminNote ?? ""}
                placeholder="Ghi chú nội bộ (đã báo giá, đã thu tiền…)"
                onBlur={(e) => e.target.value !== (r.adminNote ?? "") && patch({ id: r.id, adminNote: e.target.value })}
                rows={2}
                className="mt-3 w-full rounded-2xl border border-ink-200 p-3 text-sm"
              />
            </article>
          );
        })}
      </section>

      <section>
        <h2 className="flex items-center gap-2 text-xl font-bold text-ink-900">
          <Globe className="h-5 w-5" /> Tên miền riêng của tiệm
        </h2>
        <p className="mt-1 text-sm text-ink-500">
          Tên miền đang chờ: vào hPanel → Websites → varaaai.com → Domains → thêm tên miền làm tên miền phụ (parked/alias) để Hostinger phục vụ và cấp SSL, rồi bấm Kiểm tra.
        </p>
        <div className="mt-3 overflow-hidden rounded-3xl border border-ink-100 bg-white">
          {domains.length === 0 && <p className="p-6 text-center text-sm text-ink-500">Chưa có tên miền nào.</p>}
          {domains.map((d) => (
            <div key={d.id} className="flex flex-wrap items-center gap-3 border-b border-ink-100 p-4 last:border-0">
              <a href={`https://${d.hostname}`} target="_blank" rel="noopener" className="font-semibold text-ink-900 underline">
                {d.hostname}
              </a>
              <span className="text-sm text-ink-500">{d.business.name}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${d.status === "ACTIVE" && d.paid ? "bg-emerald-100 text-emerald-800" : d.paid ? "bg-amber-100 text-amber-800" : "bg-ink-100 text-ink-600"}`}>
                {d.status === "ACTIVE" ? (d.paid ? "Đang chạy" : "Tạm ngừng (hết hạn Pro)") : d.paid ? "Đã thanh toán · cần thêm vào Hostinger" : "Đang dùng thử · chưa cần thêm"}
              </span>
              <button type="button" onClick={() => check(d.id)} className="ml-auto inline-flex items-center gap-1 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-semibold">
                {busy === d.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />} Kiểm tra
              </button>
              {checks[d.id] && <p className="w-full text-xs text-ink-600">{checks[d.id]}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
