"use client";

import { useState } from "react";

type Mail = { confirm: boolean; review: boolean };
const T = {
  vi: {
    title: "Lời mời trong email gửi khách",
    intro: "Mỗi khách thấy lời mời nhiều nhất 60 ngày một lần ở mỗi loại email, và có link để tắt. Không gửi cho khách đã từ chối quảng cáo. Khi chạy thử, chỉ bạn và người thử thấy.",
    confirm: "Email xác nhận đặt lịch",
    confirmNote: "Một khung nhỏ ở cuối email.",
    review: "Email xin đánh giá, 1 ngày sau buổi làm",
    reviewNote: "Cả tấm thẻ mời, nằm dưới phần đánh giá.",
    error: "Chưa lưu được. Thử lại nhé.",
    saved: "Đã lưu",
  },
  en: {
    title: "The invitation in clients' emails",
    intro: "Each client sees it at most once in 60 days in each kind of email, with a link to stop it. Clients who said no to marketing never get it. During the trial only you and the testers see it.",
    confirm: "Booking confirmation",
    confirmNote: "A small box at the end of the email.",
    review: "Review request, 1 day after the visit",
    reviewNote: "The whole invitation card, below the rating.",
    error: "Not saved. Please try again.",
    saved: "Saved",
  },
  fi: {
    title: "Kutsu asiakkaiden sähköposteissa",
    intro: "Asiakas näkee kutsun enintään kerran 60 päivässä kummassakin viestissä, ja sen voi lopettaa linkistä. Markkinoinnin kieltäneet eivät saa sitä. Kokeilun aikana sen näkevät vain sinä ja testaajat.",
    confirm: "Varausvahvistus",
    confirmNote: "Pieni laatikko viestin lopussa.",
    review: "Arviopyyntö päivä käynnin jälkeen",
    reviewNote: "Koko kutsukortti arvion alla.",
    error: "Ei tallennettu. Yritä uudelleen.",
    saved: "Tallennettu",
  },
};

/** The owner's two switches; each saves at once. */
export function ShareMailSwitches({ initial, locale, readOnly }: { initial: Mail; locale: string; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const [mail, setMail] = useState(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const flip = async (k: keyof Mail) => {
    const before = mail;
    const next = { ...mail, [k]: !mail[k] };
    setMail(next);
    setState("saving");
    const res = await fetch("/api/business/share", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mail: next }) }).catch(() => null);
    if (!res?.ok) setMail(before);
    setState(res?.ok ? "saved" : "error");
  };
  const row = (k: keyof Mail, label: string, note: string) => (
    <button type="button" role="switch" aria-checked={mail[k]} disabled={readOnly || state === "saving"} onClick={() => void flip(k)} className="flex min-h-[60px] w-full items-center justify-between gap-4 py-3 text-left">
      <span>
        <span className="block text-[15px] font-semibold text-ink-900">{label}</span>
        <span className="block text-sm text-ink-600">{note}</span>
      </span>
      <span aria-hidden className={`relative h-8 w-14 shrink-0 rounded-full transition ${mail[k] ? "bg-sage-600" : "bg-ink-200"}`}>
        <span className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${mail[k] ? "translate-x-6" : ""}`} />
      </span>
    </button>
  );
  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-600">{t.intro}</p>
      <div className="mt-2 divide-y divide-ink-100">
        {row("confirm", t.confirm, t.confirmNote)}
        {row("review", t.review, t.reviewNote)}
      </div>
      <p aria-live="polite" className={`min-h-[20px] text-sm font-semibold ${state === "error" ? "text-berry-600" : "text-sage-700"}`}>
        {state === "error" ? t.error : state === "saved" ? t.saved : ""}
      </p>
    </section>
  );
}
