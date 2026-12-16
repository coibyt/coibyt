"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

const IN = "mt-1 block min-h-[44px] w-full rounded-xl border border-ink-200 bg-white px-3 text-base text-ink-900";
const LB = "block text-[13px] font-semibold text-ink-700";

export interface CodeRow {
  id: string;
  code: string;
  courseId: string;
  percentOff: number;
  months: number | null;
  maxUses: number;
  uses: number;
  until: string | null;
  expired: boolean;
  active: boolean;
  note: string | null;
}

const EMPTY = { code: "", percentOff: "20", courseId: "all", maxUses: "100", until: "", months: "", note: "" };

/** Admin › Học viện trả phí: discount codes and gift codes for the courses. */
export function CourseCodes({ codes, courses, vi }: { codes: CodeRow[]; courses: { id: string; name: string }[]; vi: boolean }) {
  const L = (a: string, b: string) => (vi ? a : b);
  const router = useRouter();
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const gift = Number(f.percentOff) === 100;
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  const scope = (id: string, percentOff: number) =>
    id === "any"
      ? L("một khóa tự chọn", "one course of their choice")
      : id === "all"
        ? percentOff === 100
          ? L("mở tất cả khóa học", "opens all the courses")
          : L("khóa nào cũng được, cả trọn bộ", "any course, or all of them together")
        : (courses.find((c) => c.id === id)?.name ?? id);

  const send = async (method: string, body: unknown) => {
    setBusy(true);
    const res = await fetch("/api/admin/course-codes", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { code?: string; error?: string } | null;
    setBusy(false);
    if (res?.ok) router.refresh();
    return { ok: !!res?.ok, data };
  };
  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await send("POST", { ...f, percentOff: Number(f.percentOff), maxUses: Number(f.maxUses), months: gift && f.months ? Number(f.months) : null });
    setMsg(
      r.ok
        ? { ok: true, text: L(`Đã tạo mã ${r.data?.code}.`, `Code ${r.data?.code} is ready.`) }
        : { ok: false, text: r.data?.error === "TAKEN" ? L("Mã này đã có. Chọn mã khác giúp nhé.", "That code exists already. Pick another one.") : L("Chưa tạo được. Mã dùng chữ không dấu, số và dấu gạch, từ 4 ký tự; ngày hết hạn phải ở tương lai.", "Couldn't make it. Use letters, numbers and dashes, at least 4 characters, and a future end date.") },
    );
    if (r.ok) setF(EMPTY);
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{L("Mã giảm giá và mã quà", "Discount and gift codes")}</h2>
      <p className="mt-1 text-[15px] text-ink-700">{L("Học viên nhập mã ở trang Khóa học của tôi. Giảm 100% là mã quà: mở khóa học ngay, không phải trả tiền.", "Learners enter the code under My courses. 100% makes it a gift: the course opens at once, with nothing to pay.")}</p>
      <form onSubmit={create} className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className={LB}>
          {L("Giảm bao nhiêu %", "Percent off")}
          <input type="number" required min={1} max={100} value={f.percentOff} onChange={set("percentOff")} className={IN} />
        </label>
        <label className={LB}>
          {L("Mã (để trống thì máy tự đặt)", "Code (empty = made for you)")}
          <input value={f.code} onChange={(e) => setF((x) => ({ ...x, code: e.target.value.toUpperCase() }))} maxLength={40} autoComplete="off" placeholder="TET2027" className={IN} />
        </label>
        <label className={LB}>
          {L("Dùng cho", "Works on")}
          <select value={f.courseId} onChange={set("courseId")} className={IN}>
            {["all", "any"].map((id) => (
              <option key={id} value={id}>
                {scope(id, Number(f.percentOff))}
              </option>
            ))}
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className={LB}>
          {L("Dùng được mấy lượt", "How many times")}
          <input type="number" required min={1} max={100000} value={f.maxUses} onChange={set("maxUses")} className={IN} />
        </label>
        <label className={LB}>
          {L("Hết hạn sau ngày (để trống là không hết hạn)", "Last day (empty = never expires)")}
          <input type="date" value={f.until} onChange={set("until")} className={IN} />
        </label>
        {gift && (
          <label className={LB}>
            {L("Học trong mấy tháng (để trống là mãi)", "Months (empty = for good)")}
            <input type="number" min={1} max={60} value={f.months} onChange={set("months")} className={IN} />
          </label>
        )}
        <label className={LB}>
          {L("Ghi chú riêng của bạn", "Your own note")}
          <input value={f.note} onChange={set("note")} maxLength={190} className={IN} />
        </label>
        <div className="flex items-end">
          <button type="submit" disabled={busy} className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-primary-500 px-5 text-sm font-bold text-white transition hover:bg-primary-600 disabled:opacity-50">
            {L("Tạo mã", "Make the code")}
          </button>
        </div>
      </form>
      <p role="status" className={`text-[15px] font-semibold [&:not(:empty)]:mt-3 ${msg?.ok ? "text-emerald-700" : "text-berry-600"}`}>
        {msg?.text}
      </p>
      {codes.length > 0 && (
        <ul className="mt-4 divide-y divide-ink-100 border-t border-ink-100">
          {codes.map((c) => (
            <li key={c.id} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px] ${c.active && !c.expired ? "" : "opacity-60"}`}>
              <span className="min-w-0 flex-1 basis-60">
                <b className="break-all">{c.code}</b> · {c.percentOff === 100 ? L("mã quà", "gift") : `−${c.percentOff}%`}
                <span className="block text-sm text-ink-700">
                  {scope(c.courseId, c.percentOff)} · {L(`đã dùng ${c.uses}/${c.maxUses}`, `used ${c.uses}/${c.maxUses}`)}
                  {c.months ? ` · ${L(`học ${c.months} tháng`, `${c.months} months`)}` : ""}
                  {c.until ? ` · ${c.expired ? L("đã hết hạn", "expired") : L("đến", "until")} ${c.until}` : ""}
                  {c.note ? ` · ${c.note}` : ""}
                </span>
              </span>
              <button type="button" disabled={busy} onClick={() => void send("PATCH", { id: c.id, active: !c.active })} className={`min-h-[40px] text-sm font-bold underline underline-offset-4 disabled:opacity-50 ${c.active ? "text-berry-600" : "text-primary-700"}`}>
                {c.active ? L("Dừng mã", "Stop") : L("Mở lại", "Turn on")}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
