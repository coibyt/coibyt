"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Gift, Loader2, Plus } from "lucide-react";

export type AdminWebsiteCode = {
  id: string;
  code: string;
  months: number;
  maxUses: number | null;
  uses: number;
  expiresAt: string | null;
  active: boolean;
  note: string | null;
};

const FIELD = "rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-primary-400";

const ERRORS: Record<string, string> = {
  INVALID_CODE: "Mã chỉ gồm chữ, số, - và _ (3–40 ký tự).",
  INVALID_MONTHS: "Số tháng từ 1 đến 36.",
  INVALID_USES: "Số lượt phải lớn hơn 0.",
  INVALID_DATE: "Ngày hết hạn không đúng.",
  EXISTS: "Mã này đã có.",
};

/** Admin › gift codes for the self-serve website plan (/website?ma=CODE). */
export function WebsiteCodesAdmin({ codes }: { codes: AdminWebsiteCode[] }) {
  const router = useRouter();
  const [form, setForm] = useState({ code: "", months: "12", maxUses: "", expiresAt: "", note: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/admin/website-codes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { error?: string } | null;
    setBusy(false);
    if (!res?.ok) return setError((data?.error && ERRORS[data.error]) || "Có lỗi, thử lại.");
    setForm({ code: "", months: "12", maxUses: "", expiresAt: "", note: "" });
    router.refresh();
  }

  async function toggle(c: AdminWebsiteCode) {
    await fetch("/api/admin/website-codes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: c.id, active: !c.active }),
    }).catch(() => null);
    router.refresh();
  }

  return (
    <section className="mb-10 rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fdf9f0] to-white p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
        <Gift className="h-5 w-5 text-[#b08a3e]" />
        Mã quà tặng website
      </h2>
      <p className="mt-1 text-sm text-ink-500">
        Đưa vào quảng cáo dạng link <span className="font-mono">varaaai.com/website?ma=MÃ</span>: mã được điền sẵn, tiệm dùng website miễn phí số tháng của mã. Không có mã thì được dùng thử 30 ngày.
      </p>

      <form onSubmit={create} className="mt-4 grid gap-2 sm:grid-cols-[1.2fr_0.6fr_0.7fr_0.9fr_1.4fr_auto]">
        <input required placeholder="Mã, ví dụ WEB2027" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className={`${FIELD} font-mono`} />
        <input type="number" min={1} max={36} required title="Số tháng miễn phí" value={form.months} onChange={(e) => setForm({ ...form, months: e.target.value })} className={FIELD} />
        <input type="number" min={1} placeholder="Số lượt" title="Để trống = không giới hạn" value={form.maxUses} onChange={(e) => setForm({ ...form, maxUses: e.target.value })} className={FIELD} />
        <input type="date" title="Hết hạn (để trống = không hết hạn)" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} className={FIELD} />
        <input placeholder="Ghi chú (quảng cáo nào)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className={FIELD} />
        <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          Tạo mã
        </button>
      </form>
      <p className="mt-1 text-[11px] text-ink-400">Ô 2: số tháng miễn phí · Ô 3: số lượt dùng tối đa (trống = không giới hạn) · Ô 4: ngày hết hạn (trống = không hết hạn)</p>
      {error && <p className="mt-2 text-sm text-berry-500">{error}</p>}

      {codes.length > 0 && (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-ink-400">
              <tr>
                <th className="py-2 pr-3">Mã</th>
                <th className="py-2 pr-3">Tháng</th>
                <th className="py-2 pr-3">Đã dùng</th>
                <th className="py-2 pr-3">Hết hạn</th>
                <th className="py-2 pr-3">Ghi chú</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {codes.map((c) => (
                <tr key={c.id} className={`border-t border-ink-100 ${c.active ? "" : "opacity-50"}`}>
                  <td className="py-2.5 pr-3 font-mono font-bold text-ink-900">{c.code}</td>
                  <td className="py-2.5 pr-3">{c.months}</td>
                  <td className="py-2.5 pr-3">
                    {c.uses}
                    {c.maxUses != null && ` / ${c.maxUses}`}
                  </td>
                  <td className="py-2.5 pr-3">{c.expiresAt ? new Date(c.expiresAt).toLocaleDateString("vi-VN") : "—"}</td>
                  <td className="py-2.5 pr-3 text-ink-500">{c.note ?? ""}</td>
                  <td className="py-2.5 text-right">
                    <button type="button" onClick={() => toggle(c)} className="rounded-full px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50">
                      {c.active ? "Tắt" : "Bật"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
