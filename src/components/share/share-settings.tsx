"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FRIEND_FLOOR, cleanShare, friendChoices, type ShareSettings } from "@/lib/share/config";

const T = {
  vi: {
    on: "Bật giới thiệu bạn bè",
    total: "Tổng ưu đãi (%)",
    totalHint: "Chia giữa bạn bè (giảm ngay lần đầu) và người giới thiệu (điểm, cộng khi bạn bè đã đến làm).",
    min: "Bạn bè được ít nhất (%)",
    def: "Mặc định bạn bè được (%)",
    split: "Cho khách tự chia phần trăm",
    repeat: "Điểm cho những lần bạn bè quay lại (%)",
    months: "Trong bao nhiêu tháng",
    save: "Lưu",
    saved: "Đã lưu",
    example: (f: number, s: number) => `Ví dụ mặc định: bạn bè giảm ${f}%, người giới thiệu nhận ${s}% thành điểm.`,
    choices: "Khách chọn được:",
  },
  en: {
    on: "Switch on share with friends",
    total: "Total reward (%)",
    totalHint: "Split between the friend (off their first visit) and the sharer (points, given once the friend has been).",
    min: "The friend gets at least (%)",
    def: "By default the friend gets (%)",
    split: "Let clients choose the split",
    repeat: "Points on the friend's later visits (%)",
    months: "For how many months",
    save: "Save",
    saved: "Saved",
    example: (f: number, s: number) => `By default: the friend gets ${f}% off, the sharer ${s}% as points.`,
    choices: "Clients can pick:",
  },
  fi: {
    on: "Suosittelu käyttöön",
    total: "Etu yhteensä (%)",
    totalHint: "Jaetaan ystävän (alennus ensikäynnistä) ja suosittelijan (pisteet, kun ystävä on käynyt) kesken.",
    min: "Ystävä saa vähintään (%)",
    def: "Oletuksena ystävä saa (%)",
    split: "Asiakas saa valita jaon",
    repeat: "Pisteet ystävän myöhemmistä käynneistä (%)",
    months: "Kuinka monta kuukautta",
    save: "Tallenna",
    saved: "Tallennettu",
    example: (f: number, s: number) => `Oletuksena: ystävä saa ${f} % alennuksen, suosittelija ${s} % pisteinä.`,
    choices: "Asiakas voi valita:",
  },
};

export function ShareSettingsForm({ initial, locale, readOnly }: { initial: ShareSettings; locale: string; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [s, setS] = useState(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const c = cleanShare(s);
  const set = (patch: Partial<ShareSettings>) => {
    setS({ ...s, ...patch });
    setState("idle");
  };
  const num = (k: keyof ShareSettings, label: string, min: number, max: number, step = 1) => (
    <label className="block text-sm font-semibold text-ink-700">
      {label}
      <input type="number" min={min} max={max} step={step} value={s[k] as number} disabled={readOnly} onChange={(e) => set({ [k]: Number(e.target.value) })} className="input mt-1.5" />
    </label>
  );
  const save = async () => {
    setState("saving");
    const res = await fetch("/api/business/share", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(c) }).catch(() => null);
    if (!res?.ok) return setState("error");
    setS(c);
    setState("saved");
    router.refresh();
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <label className="flex items-center gap-3 text-lg font-extrabold text-ink-900">
        <input type="checkbox" checked={s.on} disabled={readOnly} onChange={(e) => set({ on: e.target.checked })} className="h-6 w-6 accent-primary-700" />
        {t.on}
      </label>
      <p className="mt-2 text-sm text-ink-600">{t.totalHint}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {num("totalPercent", t.total, FRIEND_FLOOR, 50)}
        {num("friendMin", t.min, FRIEND_FLOOR, 50)}
        {num("friendDefault", t.def, FRIEND_FLOOR, 50)}
        {num("repeatPercent", t.repeat, 0, 5, 0.5)}
        {num("repeatMonths", t.months, 1, 36)}
      </div>
      <label className="mt-4 flex items-center gap-3 text-[15px] font-semibold text-ink-800">
        <input type="checkbox" checked={s.allowSplit} disabled={readOnly} onChange={(e) => set({ allowSplit: e.target.checked })} className="h-5 w-5 accent-primary-700" />
        {t.split}
      </label>
      <p className="mt-3 rounded-2xl bg-primary-50 px-4 py-3 text-sm text-ink-800">
        {t.example(c.friendDefault, c.totalPercent - c.friendDefault)}
        {c.allowSplit && ` ${t.choices} ${friendChoices(c).map((f) => `${f}/${c.totalPercent - f}`).join(", ")}.`}
      </p>
      {!readOnly && (
        <button type="button" onClick={save} disabled={state === "saving"} className="btn-primary mt-4">
          {state === "saved" ? t.saved : t.save}
        </button>
      )}
      {state === "error" && <p className="mt-2 text-sm text-berry-600">Error</p>}
    </section>
  );
}
