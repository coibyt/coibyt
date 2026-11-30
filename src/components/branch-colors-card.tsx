"use client";

import { useState } from "react";
import { Building2, Check, ChevronDown, Loader2, Palette } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { BRANCH_COLORS, branchColorName, pickBranchColor } from "@/lib/branch-colors";

interface Row {
  id: string;
  name: string;
  /** Business.branchColor: a colour id, "none", or null = automatic. */
  stored: string | null;
}

const T = {
  vi: {
    title: "Màu của từng chi nhánh",
    sub: "Mỗi chi nhánh một màu riêng trên trang quản lý và trang Lịch hẹn — nhìn màu là biết mình đang ở chi nhánh nào. Nhân viên cũng thấy màu này.",
    auto: "Tự động",
    none: "Không màu",
    thisBranch: "Đang mở",
    saved: "Đã lưu",
    error: "Không lưu được, vui lòng thử lại.",
  },
  en: {
    title: "Each branch's colour",
    sub: "Give every branch its own colour on the dashboard and the Bookings calendar, so you can tell at a glance which branch is open. Staff see it too.",
    auto: "Automatic",
    none: "No colour",
    thisBranch: "Open now",
    saved: "Saved",
    error: "Couldn't save, please try again.",
  },
  fi: {
    title: "Toimipisteiden värit",
    sub: "Jokaiselle toimipisteelle oma väri hallintapaneelissa ja Varaukset-kalenterissa – näet yhdellä silmäyksellä, mikä toimipiste on auki. Myös henkilökunta näkee sen.",
    auto: "Automaattinen",
    none: "Ei väriä",
    thisBranch: "Auki nyt",
    saved: "Tallennettu",
    error: "Tallennus epäonnistui, yritä uudelleen.",
  },
};

/** Settings › Branches: pick each branch's colour (src/lib/branch-colors.ts). */
export function BranchColorsCard({ branches, activeId, locale }: { branches: Row[]; activeId: string; locale: string }) {
  const t = (T as Record<string, (typeof T)["vi"]>)[locale] ?? T.en;
  const router = useRouter();
  const [rows, setRows] = useState(branches);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const order = rows.map((r) => r.id);

  async function save(id: string, color: string | null) {
    const before = rows;
    setRows(rows.map((r) => (r.id === id ? { ...r, stored: color } : r)));
    setBusy(id);
    setMsg(null);
    const res = await fetch("/api/business/branch-color", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessId: id, color }),
    }).catch(() => null);
    setBusy(null);
    if (!res?.ok) {
      setRows(before);
      setMsg({ ok: false, text: t.error });
      return;
    }
    setMsg({ ok: true, text: t.saved });
    // The picker at the top of the page wears the new colour.
    router.refresh();
  }

  const chip = (selected: boolean) =>
    `relative flex h-9 items-center justify-center rounded-full text-[11px] font-bold transition ${
      selected ? "ring-2 ring-[#c99a3f] ring-offset-2" : "ring-1 ring-ink-100 hover:ring-ink-200"
    }`;

  return (
    <div className="card p-5">
      <p className="flex items-center gap-2 font-bold text-ink-900">
        <Palette className="h-4 w-4 text-[#c99a3f]" />
        {t.title}
      </p>
      <p className="mt-1 text-sm text-ink-400">{t.sub}</p>

      <ul className="mt-4 space-y-3">
        {rows.map((r) => {
          const color = pickBranchColor(r.stored, r.id, order);
          return (
            <li key={r.id} className="rounded-2xl bg-mist-50/60 p-3.5 ring-1 ring-ink-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* What the branch picker at the top of the dashboard looks like. */}
                <span
                  className={`relative inline-flex min-w-0 max-w-full items-center gap-2 rounded-full py-1 pl-1 pr-8 text-sm font-bold ${
                    color ? "text-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.6)]" : "bg-white text-ink-900 ring-1 ring-ink-100"
                  }`}
                  style={color ? { backgroundImage: `linear-gradient(120deg, ${color.main}, ${color.deep})` } : undefined}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${color ? "bg-white/20" : "bg-mist-50"}`}>
                    {busy === r.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Building2 className="h-4 w-4" />}
                  </span>
                  <span className="truncate">{r.name}</span>
                  <ChevronDown className="absolute right-3 h-4 w-4 opacity-70" />
                </span>
                {r.id === activeId && (
                  <span className="shrink-0 rounded-full bg-[#1f182d] px-2.5 py-0.5 text-[10px] font-bold text-white">{t.thisBranch}</span>
                )}
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
                {BRANCH_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={!!busy}
                    onClick={() => save(r.id, c.id)}
                    title={branchColorName(c, locale)}
                    aria-label={branchColorName(c, locale)}
                    className={chip(r.stored === c.id)}
                    style={{ backgroundImage: `linear-gradient(120deg, ${c.main}, ${c.deep})` }}
                  >
                    {r.stored === c.id && <Check className="h-4 w-4 text-white" />}
                  </button>
                ))}
                <button type="button" disabled={!!busy} onClick={() => save(r.id, null)} className={`${chip(r.stored === null)} bg-white px-1 leading-tight text-ink-700`}>
                  {t.auto}
                </button>
                <button type="button" disabled={!!busy} onClick={() => save(r.id, "none")} className={`${chip(r.stored === "none")} bg-white px-1 leading-tight text-ink-400`}>
                  {t.none}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {msg && <p className={`mt-3 text-sm font-semibold ${msg.ok ? "text-emerald-600" : "text-berry-500"}`}>{msg.text}</p>}
    </div>
  );
}
