"use client";

import { useState } from "react";

const T = {
  vi: {
    title: "Tự động tặng thẻ tích điểm",
    body: "Khách đặt lịch hoặc tạo tài khoản sẽ tự có thẻ, kèm email chào mừng có mã QR và link xem thẻ. Khách đã có thẻ thì không nhận lại.",
    on: "Đang bật",
    off: "Đang tắt",
    noProgram: "Lưu cài đặt chương trình bên dưới trước, rồi bật công tắc này.",
    error: "Không lưu được, thử lại.",
  },
  en: {
    title: "Give every customer a loyalty card",
    body: "Customers who book or create an account get a card automatically, with a welcome email holding their QR and a link to the card. Customers who already have one aren't sent another.",
    on: "On",
    off: "Off",
    noProgram: "Save the program settings below first, then turn this on.",
    error: "Couldn't save, please try again.",
  },
  fi: {
    title: "Kanta-asiakaskortti automaattisesti",
    body: "Asiakas, joka varaa ajan tai luo tilin, saa kortin automaattisesti ja tervetulosähköpostin, jossa on QR-koodi ja linkki korttiin. Kortin jo omistavat eivät saa uutta.",
    on: "Päällä",
    off: "Pois",
    noProgram: "Tallenna ensin ohjelman asetukset alla, sitten kytke tämä päälle.",
    error: "Tallennus epäonnistui, yritä uudelleen.",
  },
} as const;

export function LoyaltyAutoToggle({ locale, initial, hasProgram, canEdit }: { locale: string; initial: boolean; hasProgram: boolean; canEdit: boolean }) {
  const t = T[locale === "fi" || locale === "en" ? locale : "vi"];
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function flip() {
    const next = !on;
    setBusy(true);
    setErr(null);
    const res = await fetch("/api/business/loyalty/auto", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ on: next }),
    });
    setBusy(false);
    if (res.ok) setOn(next);
    else setErr((await res.json().catch(() => ({}))).error === "NO_PROGRAM" ? t.noProgram : t.error);
  }

  return (
    <section className="flex items-start justify-between gap-4 rounded-2xl border border-[#e8d3a6] bg-[#fdfaf3] p-4 sm:p-5">
      <div className="min-w-0">
        <p className="font-semibold text-ink-900">🎁 {t.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.body}</p>
        {!hasProgram && <p className="mt-2 text-xs font-medium text-[#8a6a2a]">{t.noProgram}</p>}
        {err && <p className="mt-2 text-xs font-medium text-berry-500">{err}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={t.title}
        disabled={!canEdit || busy || (!hasProgram && !on)}
        onClick={flip}
        className="flex shrink-0 flex-col items-center gap-1 disabled:opacity-50"
      >
        <span className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${on ? "bg-primary-700" : "bg-ink-200"}`}>
          <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-6" : "translate-x-1"}`} />
        </span>
        <span className={`text-[11px] font-semibold ${on ? "text-primary-700" : "text-ink-400"}`}>{on ? t.on : t.off}</span>
      </button>
    </section>
  );
}
