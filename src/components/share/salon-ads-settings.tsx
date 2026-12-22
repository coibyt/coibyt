"use client";

import { useState } from "react";

type Ads = { on: boolean; meta: string | null; google: string[] };
const T = {
  vi: {
    title: "Quảng cáo bám đuổi của tiệm",
    intro: "Khách vào trang đặt lịch, website của tiệm trên VaraaAi, mở link thẻ tích điểm hoặc link giới thiệu bạn bè và bấm đồng ý sẽ được thêm vào nhóm khách của tiệm trên Facebook, Instagram và Google. Để họ thấy quảng cáo, bạn cần có chiến dịch nhắm vào nhóm đó.",
    meta: "Mã Meta Pixel",
    google: "Mã thẻ Google (AW-…, GT-…)",
    googleHint: "Nhiều mã thì cách nhau bằng dấu phẩy.",
    on: "Bật trên các trang này",
    save: "Lưu",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    error: "Chưa lưu được. Thử lại nhé.",
    bad: "Có mã không đúng dạng nên không được lưu. Kiểm tra lại nhé.",
  },
  en: {
    title: "The salon's own remarketing ads",
    intro: "Clients who open your booking pages or website on VaraaAi, a loyalty card link or a friend's invite, and say yes, are added to the salon's audience on Facebook, Instagram and Google. To show them ads you need a campaign aimed at that audience.",
    meta: "Meta Pixel ID",
    google: "Google tag ID (AW-…, GT-…)",
    googleHint: "Separate several with commas.",
    on: "Use them on these pages",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    error: "Not saved. Please try again.",
    bad: "An ID in the wrong form was left out. Please check it.",
  },
  fi: {
    title: "Salongin omat uudelleenmarkkinointimainokset",
    intro: "Asiakkaat, jotka avaavat varaussivusi tai verkkosivusi VaraaAissa, kanta-asiakaskortin tai ystävän kutsun linkin ja antavat luvan, lisätään salongin kohderyhmään Facebookissa, Instagramissa ja Googlessa. Mainosten näyttämiseen tarvitset kampanjan, joka kohdistuu tähän ryhmään.",
    meta: "Meta-pikselin tunnus",
    google: "Google-tagin tunnus (AW-…, GT-…)",
    googleHint: "Erota useat pilkulla.",
    on: "Käytä näillä sivuilla",
    save: "Tallenna",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    error: "Ei tallennettu. Yritä uudelleen.",
    bad: "Väärän muotoinen tunnus jätettiin pois. Tarkista se.",
  },
};

export function SalonAdsSettingsForm({ initial, locale, readOnly }: { initial: Ads; locale: string; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const [on, setOn] = useState(initial.on);
  const [meta, setMeta] = useState(initial.meta ?? "");
  const [google, setGoogle] = useState(initial.google.join(", "));
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error" | "bad">("idle");
  const save = async () => {
    setState("saving");
    const res = await fetch("/api/business/share", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ads: { on, meta, google } }) }).catch(() => null);
    const kept = ((await res?.json().catch(() => null)) as { ads?: Ads } | null)?.ads;
    if (!res?.ok || !kept) return setState("error");
    const typed = google.split(/[\s,;]+/).filter(Boolean).length;
    setState((meta.trim() && !kept.meta) || typed > kept.google.length ? "bad" : "saved");
  };
  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-600">{t.intro}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink-700">
          {t.meta}
          <input value={meta} disabled={readOnly} inputMode="numeric" onChange={(e) => (setMeta(e.target.value), setState("idle"))} className="input mt-1.5" />
        </label>
        <label className="block text-sm font-semibold text-ink-700">
          {t.google}
          <input value={google} disabled={readOnly} autoCapitalize="characters" spellCheck={false} onChange={(e) => (setGoogle(e.target.value), setState("idle"))} className="input mt-1.5" />
          <span className="mt-1.5 block text-xs font-normal text-ink-500">{t.googleHint}</span>
        </label>
      </div>
      <label className="mt-4 flex min-h-[44px] items-center gap-3 text-[15px] font-semibold text-ink-800">
        <input type="checkbox" checked={on} disabled={readOnly} onChange={(e) => (setOn(e.target.checked), setState("idle"))} className="h-5 w-5 shrink-0 accent-primary-700" />
        {t.on}
      </label>
      {!readOnly && (
        <button type="button" onClick={() => void save()} disabled={state === "saving"} className="btn-primary mt-3">
          {state === "saving" ? t.saving : state === "saved" ? t.saved : t.save}
        </button>
      )}
      {(state === "error" || state === "bad") && <p role="alert" className="mt-2 text-sm font-semibold text-berry-600">{t[state]}</p>}
    </section>
  );
}
