"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

type Row = { id: string; slug: string; name: string; lots: number; tier: string; until: string | null; created: string; payCode: string; owners: string[] };

export function EstateAdmin({ rows: initial }: { rows: Row[] }) {
  const [rows, setRows] = useState(initial);
  const [busy, setBusy] = useState("");
  async function give(id: string, months: number) {
    if (!confirm(`Kích hoạt Pro ${months} tháng cho dự án này?`)) return;
    setBusy(`${id}-${months}`);
    const res = await fetch("/api/admin/estate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectId: id, months }) }).catch(() => null);
    if (res?.ok) {
      const { until } = (await res.json()) as { until: string };
      setRows((r) => r.map((x) => (x.id === id ? { ...x, tier: "PRO", until } : x)));
    }
    setBusy("");
  }
  const d = (s: string | null) => (s ? new Date(s).toLocaleDateString("vi-VN") : "—");
  return (
    <div>
      <h1 className="text-2xl font-bold">VaraaAi Estate: dự án & gói Pro</h1>
      <p className="mt-1 text-sm text-ink-500">Khi nhận chuyển khoản có nội dung &quot;ESTATE …&quot;, tìm dự án có mã đó rồi bấm kích hoạt.</p>
      <div className="mt-5 grid gap-3">
        {rows.length === 0 && <p className="text-ink-500">Chưa có dự án nào.</p>}
        {rows.map((r) => (
          <div key={r.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a href={`/estate/${r.slug}`} target="_blank" rel="noopener" className="font-bold text-ink-900 hover:underline">
                {r.name}
              </a>
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${r.tier === "PRO" ? "bg-emerald-100 text-emerald-800" : r.tier === "TRIAL" ? "bg-amber-100 text-amber-800" : "bg-ink-100 text-ink-700"}`}>
                {r.tier} · đến {d(r.until)}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-500">
              {r.owners.join(", ")} · {r.lots} lô · tạo {d(r.created)} · mã CK <b className="font-mono text-ink-800">{r.payCode}</b>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 12].map((mo) => (
                <button key={mo} type="button" disabled={!!busy} onClick={() => give(r.id, mo)} className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60">
                  {busy === `${r.id}-${mo}` && <Loader2 className="h-3.5 w-3.5 animate-spin" />} + {mo} tháng Pro
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
