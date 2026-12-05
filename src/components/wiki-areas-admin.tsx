"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, ExternalLink, Loader2, Newspaper, Pause, Play, Send, Trash2 } from "lucide-react";
import type { AreaSchedule } from "@/lib/wiki-areas/schedule";
import { AREA_HUB_SLUG, type AreaLocale } from "@/lib/wiki-areas/types";

interface Row {
  id: string;
  locale: string;
  slug: string;
  title: string;
  publishAt: string | null;
}

const LANG: Record<string, string> = { vi: "Tiếng Việt", fi: "Tiếng Phần Lan", en: "Tiếng Anh" };
const when = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("vi-VN", { weekday: "short", day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Helsinki" }).format(new Date(iso)) : "Chưa có lịch";
const href = (r: Row) => `${r.locale === "vi" ? "" : `/${r.locale}`}/wiki/${AREA_HUB_SLUG[r.locale as AreaLocale] ?? "khu-vuc"}/${r.slug}`;

/** Admin › Bài viết theo khu vực (Vietnamese, like the rest of admin). */
export function WikiAreasAdmin({ schedule, queued, published, publishedCount }: { schedule: AreaSchedule; queued: Row[]; published: Row[]; publishedCount: number }) {
  const router = useRouter();
  const [s, setS] = useState(schedule);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function call(key: string, url: string, init: RequestInit, ok: string) {
    setBusy(key);
    setMsg(null);
    const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } }).catch(() => null);
    setBusy(null);
    setMsg(res?.ok ? ok : "Không lưu được, vui lòng thử lại.");
    if (res?.ok) router.refresh();
  }
  const saveSchedule = (next: AreaSchedule) => {
    setS(next);
    return call("schedule", "/api/admin/wiki-areas", { method: "PUT", body: JSON.stringify(next) }, "Đã lưu lịch đăng. Các bài đang chờ đã được xếp lại ngày đăng.");
  };

  const max = s.mode === "week" ? 21 : 10;
  const last = queued.at(-1)?.publishAt ?? null;
  const stat = (label: string, value: string, sub?: string) => (
    <div className="card">
      <p className="text-xs font-bold text-ink-400">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-ink-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-ink-400">{sub}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold text-ink-900">
          <Newspaper className="h-5 w-5 text-[#c99a3f]" /> Bài viết theo khu vực
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Bài viết &quot;Làm đẹp theo khu vực&quot; trên Wiki. Bài được viết sẵn và xếp vào hàng chờ, rồi tự đăng lên theo lịch bên dưới. Danh sách tiệm trong mỗi bài luôn lấy từ danh bạ salon mới nhất.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stat("Đang chờ đăng", String(queued.length))}
        {stat("Đã đăng", String(publishedCount))}
        {stat("Lịch đăng", s.paused ? "Tạm dừng" : `${s.count} bài/${s.mode === "week" ? "tuần" : "ngày"}`)}
        {stat("Hàng chờ hết vào", last ? new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Europe/Helsinki" }).format(new Date(last)) : "—", queued[0]?.publishAt ? `Bài kế tiếp: ${when(queued[0].publishAt)}` : undefined)}
      </div>

      <section className="card space-y-4">
        <p className="flex items-center gap-2 font-bold text-ink-900">
          <CalendarClock className="h-4 w-4 text-[#c99a3f]" /> Lịch tự động đăng
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-sm font-semibold text-ink-700">
            Số bài
            <input type="number" min={1} max={max} value={s.count} onChange={(e) => setS({ ...s, count: Math.min(max, Math.max(1, Number(e.target.value) || 1)) })} className="input mt-1 w-24" />
          </label>
          <label className="text-sm font-semibold text-ink-700">
            Mỗi
            <select value={s.mode} onChange={(e) => { const mode = e.target.value as AreaSchedule["mode"]; setS({ ...s, mode, count: Math.min(s.count, mode === "week" ? 21 : 10) }); }} className="input mt-1 w-32">
              <option value="week">tuần</option>
              <option value="day">ngày</option>
            </select>
          </label>
          <button type="button" disabled={busy !== null} onClick={() => saveSchedule(s)} className="btn btn-primary">
            {busy === "schedule" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Lưu lịch đăng"}
          </button>
          <button type="button" disabled={busy !== null} onClick={() => saveSchedule({ ...s, paused: !s.paused })} className="btn btn-outline inline-flex items-center gap-1.5">
            {s.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {s.paused ? "Tiếp tục đăng" : "Tạm dừng đăng"}
          </button>
        </div>
        <p className="text-xs text-ink-400">
          {s.mode === "week" ? "Theo tuần: bài được chia đều trong tuần, đăng lúc 9:00 sáng (giờ Phần Lan). Ví dụ 3 bài/tuần = thứ Hai, thứ Tư, thứ Sáu." : "Theo ngày: bài được chia đều từ 8:00 đến 20:00 (giờ Phần Lan)."}
        </p>
        {msg && <p className="text-sm font-semibold text-primary-600">{msg}</p>}
      </section>

      <section className="card">
        <p className="font-bold text-ink-900">Hàng chờ ({queued.length})</p>
        {queued.length === 0 ? (
          <p className="mt-3 text-sm text-ink-400">Hàng chờ đang trống.</p>
        ) : (
          <ol className="mt-3 divide-y divide-ink-100">
            {queued.map((r, i) => (
              <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className="w-6 text-sm font-bold tabular-nums text-ink-400">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-ink-900">{r.title}</span>
                  <span className="text-xs text-ink-400">{LANG[r.locale] ?? r.locale} · {when(r.publishAt)}</span>
                </span>
                <button type="button" disabled={busy !== null} onClick={() => call(r.id, "/api/admin/wiki-areas", { method: "POST", body: JSON.stringify({ id: r.id, action: "now" }) }, "Đã đăng bài. Trang Wiki cập nhật trong vòng 5 phút.")} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-primary-600 ring-1 ring-primary-100 hover:bg-primary-50">
                  {busy === r.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Đăng ngay
                </button>
                <button type="button" disabled={busy !== null} onClick={() => confirm(`Xóa bài "${r.title}" khỏi hàng chờ?`) && call(r.id, `/api/admin/wiki-areas?id=${encodeURIComponent(r.id)}`, { method: "DELETE" }, "Đã xóa bài khỏi hàng chờ.")} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-red-600 ring-1 ring-red-100 hover:bg-red-50">
                  <Trash2 className="h-3.5 w-3.5" /> Xóa
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="card">
        <p className="font-bold text-ink-900">Đã đăng gần đây</p>
        {published.length === 0 ? (
          <p className="mt-3 text-sm text-ink-400">Chưa có bài nào được đăng.</p>
        ) : (
          <ul className="mt-3 divide-y divide-ink-100">
            {published.map((r) => (
              <li key={r.id} className="flex items-center gap-3 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-ink-900">{r.title}</span>
                  <span className="text-xs text-ink-400">{LANG[r.locale] ?? r.locale} · {when(r.publishAt)}</span>
                </span>
                <a href={href(r)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-primary-600">
                  Xem <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
