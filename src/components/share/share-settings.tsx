"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FRIEND_FLOOR, cleanShare, friendChoices, shareStage, type ShareSettings } from "@/lib/share/config";

const T = {
  vi: {
    title: "Chương trình đang",
    off: "Tắt",
    trial: "Chạy thử",
    open: "Mở",
    stage: {
      OFF: "Đang tắt: không ai thấy chương trình.",
      TRIAL: "Đang chạy thử: chỉ bạn và những người được mời thử bên dưới dùng được.",
      SCHEDULED: (d: string) => `Đã hẹn mở ngày ${d}. Trước ngày đó chỉ bạn và người được mời thử dùng được.`,
      OPEN: (d: string) => `Đang mở cho tất cả khách. Tính điểm cho các lần đến làm từ ngày ${d}.`,
    },
    openAsk: "Mở chương trình cho tất cả khách? Điểm và mã quà dùng để thử sẽ bị xóa.",
    startsOn: "Tính điểm từ ngày",
    startsHint: "Để trống thì lấy ngày bạn bấm Mở. Chọn ngày sắp tới thì chương trình tự mở vào ngày đó. Những lần đến làm trước ngày này không có điểm.",
    testers: "Người được mời thử (email)",
    testersHint: "Mỗi email một dòng, tối đa 20. Đó phải là email họ dùng khi đặt lịch. Khách cũ vẫn thử được.",
    byReport: "Chỉ cộng điểm khi báo cáo thu nhập đã được duyệt",
    byReportOn: "Điểm tính theo số tiền thực thu trong báo cáo, không tính tiền tip. Chưa có báo cáo được duyệt thì chưa có điểm; bỏ duyệt thì điểm cũng mất.",
    byReportOff: "Điểm được cộng khi lịch được đánh dấu hoàn thành, hoặc 48 giờ sau giờ hẹn nếu không bị hủy hay khách không đến.",
    total: "Tổng ưu đãi (%)",
    totalHint: "Chia giữa bạn bè (giảm ngay lần đầu) và người giới thiệu (điểm, cộng khi bạn bè đã đến làm).",
    whoNew: "Bạn bè phải là khách mới: chưa có lịch hẹn, chưa có trong danh sách email và chưa có thẻ tích điểm ở tiệm nào của bạn (so theo email và số điện thoại).",
    min: "Bạn bè được ít nhất (%)",
    def: "Mặc định bạn bè được (%)",
    split: "Cho khách tự chia phần trăm",
    repeat: "Điểm cho những lần bạn bè quay lại (%)",
    months: "Trong bao nhiêu tháng",
    save: "Lưu cài đặt",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    unsaved: "Có thay đổi chưa lưu.",
    errors: {
      FORBIDDEN: "Chưa lưu được: chỉ chủ salon mới đổi được cài đặt này.",
      PRO_REQUIRED: "Chưa lưu được: tiệm cần gói Pro.",
      NETWORK: "Chưa lưu được. Kiểm tra mạng rồi thử lại.",
    },
    example: (f: number, s: number) => `Ví dụ mặc định: bạn bè giảm ${f}%, người giới thiệu nhận ${s}% thành điểm.`,
    choices: "Khách chọn được:",
  },
  en: {
    title: "The programme is",
    off: "Off",
    trial: "Trial",
    open: "Open",
    stage: {
      OFF: "Off: nobody sees the programme.",
      TRIAL: "Trial: only you and the people you invite below can use it.",
      SCHEDULED: (d: string) => `Opens on ${d}. Until then only you and the people you invited can use it.`,
      OPEN: (d: string) => `Open to all clients. Visits from ${d} earn points.`,
    },
    openAsk: "Open the programme to all clients? The test points and test gift codes will be deleted.",
    startsOn: "Count visits from",
    startsHint: "Leave empty to use the day you press Open. With a later day the programme opens by itself on that day. Visits before it earn no points.",
    testers: "People invited to test (email)",
    testersHint: "One email per line, up to 20: the email they book with. Regular clients can test too.",
    byReport: "Points only when the income report is approved",
    byReportOn: "Points follow the money actually taken in the report, tips left out. No approved report, no points; if the approval is taken back, so are the points.",
    byReportOff: "Points are given when the visit is marked done, or 48 hours after it unless it was cancelled or a no-show.",
    total: "Total reward (%)",
    totalHint: "Split between the friend (off their first visit) and the sharer (points, given once the friend has been).",
    whoNew: "The friend must be new: no booking, not in your email list and no loyalty card at any of your salons (checked by email and phone number).",
    min: "The friend gets at least (%)",
    def: "By default the friend gets (%)",
    split: "Let clients choose the split",
    repeat: "Points on the friend's later visits (%)",
    months: "For how many months",
    save: "Save settings",
    saving: "Saving…",
    saved: "Saved",
    unsaved: "You have unsaved changes.",
    errors: {
      FORBIDDEN: "Not saved: only the salon owner can change this.",
      PRO_REQUIRED: "Not saved: the salon needs the Pro plan.",
      NETWORK: "Not saved. Check your connection and try again.",
    },
    example: (f: number, s: number) => `By default: the friend gets ${f}% off, the sharer ${s}% as points.`,
    choices: "Clients can pick:",
  },
  fi: {
    title: "Ohjelman tila",
    off: "Pois",
    trial: "Kokeilu",
    open: "Avoinna",
    stage: {
      OFF: "Pois käytöstä: kukaan ei näe ohjelmaa.",
      TRIAL: "Kokeilu: vain sinä ja alla kutsumasi testaajat voitte käyttää sitä.",
      SCHEDULED: (d: string) => `Avautuu ${d}. Siihen asti vain sinä ja kutsumasi testaajat voitte käyttää sitä.`,
      OPEN: (d: string) => `Avoinna kaikille asiakkaille. Pisteitä saa käynneistä ${d} alkaen.`,
    },
    openAsk: "Avataanko ohjelma kaikille asiakkaille? Testipisteet ja testilahjakoodit poistetaan.",
    startsOn: "Pisteet käynneistä alkaen",
    startsHint: "Jos jätät tyhjäksi, päivä on se, jona avaat ohjelman. Tulevana päivänä ohjelma avautuu itsestään. Aiemmista käynneistä ei saa pisteitä.",
    testers: "Kutsutut testaajat (sähköposti)",
    testersHint: "Yksi osoite riville, enintään 20: osoite, jolla he varaavat. Myös kanta-asiakkaat voivat testata.",
    byReport: "Pisteet vasta, kun tuloraportti on hyväksytty",
    byReportOn: "Pisteet lasketaan raportin todellisista tuloista ilman tippejä. Ilman hyväksyttyä raporttia ei pisteitä; jos hyväksyntä perutaan, pisteetkin poistuvat.",
    byReportOff: "Pisteet annetaan, kun käynti merkitään tehdyksi, tai 48 tunnin kuluttua, ellei sitä peruttu tai jätetty väliin.",
    total: "Etu yhteensä (%)",
    totalHint: "Jaetaan ystävän (alennus ensikäynnistä) ja suosittelijan (pisteet, kun ystävä on käynyt) kesken.",
    whoNew: "Ystävän on oltava uusi asiakas: ei varausta, ei sähköpostilistallasi eikä kanta-asiakaskorttia missään salongissasi (tarkistetaan sähköpostista ja puhelinnumerosta).",
    min: "Ystävä saa vähintään (%)",
    def: "Oletuksena ystävä saa (%)",
    split: "Asiakas saa valita jaon",
    repeat: "Pisteet ystävän myöhemmistä käynneistä (%)",
    months: "Kuinka monta kuukautta",
    save: "Tallenna asetukset",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    unsaved: "Tallentamattomia muutoksia.",
    errors: {
      FORBIDDEN: "Ei tallennettu: vain omistaja voi muuttaa tätä.",
      PRO_REQUIRED: "Ei tallennettu: salonki tarvitsee Pro-paketin.",
      NETWORK: "Ei tallennettu. Tarkista yhteys ja yritä uudelleen.",
    },
    example: (f: number, s: number) => `Oletuksena: ystävä saa ${f} % alennuksen, suosittelija ${s} % pisteinä.`,
    choices: "Asiakas voi valita:",
  },
};

type Mode = "OFF" | "TRIAL" | "OPEN";

/** The three-step switch saves at once (with whatever else is on the form); the rest has its own button. */
export function ShareSettingsForm({ initial, locale, readOnly, today }: { initial: ShareSettings; locale: string; readOnly: boolean; today: string }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [s, setS] = useState(initial);
  const [testers, setTesters] = useState(initial.testers.join("\n"));
  const [state, setState] = useState<"idle" | "dirty" | "saving" | "saved">("idle");
  const [error, setError] = useState<keyof typeof t.errors | null>(null);
  const c = cleanShare(s);
  const stage = shareStage(s, today);
  const mode: Mode = s.on ? "OPEN" : s.trial ? "TRIAL" : "OFF";
  const day = (d: string | null) => {
    const [y, m, dd] = (d ?? today).split("-").map(Number);
    return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, dd)));
  };
  const set = (patch: Partial<ShareSettings>) => {
    setS({ ...s, ...patch });
    setState("dirty");
    setError(null);
  };
  const num = (k: "totalPercent" | "friendMin" | "friendDefault" | "repeatPercent" | "repeatMonths", label: string, min: number, max: number, step = 1) => (
    <label className="block text-sm font-semibold text-ink-700">
      {label}
      <input type="number" min={min} max={max} step={step} value={s[k]} disabled={readOnly} onChange={(e) => set({ [k]: Number(e.target.value) })} className="input mt-1.5" />
    </label>
  );
  const save = async (next: ShareSettings) => {
    setState("saving");
    setError(null);
    const body = cleanShare({ ...next, testers: testers.split(/[\s,;]+/) });
    const res = await fetch("/api/business/share", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { settings?: ShareSettings; error?: string } | null;
    if (!res?.ok || !data?.settings) {
      setState("dirty");
      return setError(data?.error === "FORBIDDEN" || data?.error === "PRO_REQUIRED" ? data.error : "NETWORK");
    }
    setS(data.settings);
    setTesters(data.settings.testers.join("\n"));
    setState("saved");
    router.refresh();
  };
  const choose = (m: Mode) => {
    if (m === mode || state === "saving") return;
    if (m === "OPEN" && !window.confirm(t.openAsk)) return;
    void save({ ...s, on: m === "OPEN", trial: m === "TRIAL" });
  };
  const status = stage === "SCHEDULED" || stage === "OPEN" ? t.stage[stage](day(s.startsOn)) : t.stage[stage];

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 id="share-stage" className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <div role="radiogroup" aria-labelledby="share-stage" className="mt-3 grid max-w-md grid-cols-3 gap-1 rounded-2xl bg-ink-100 p-1">
        {(["OFF", "TRIAL", "OPEN"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            disabled={readOnly || state === "saving"}
            onClick={() => choose(m)}
            className={`min-h-[48px] rounded-xl px-2 text-[15px] font-bold transition ${mode === m ? (m === "OPEN" ? "bg-sage-600 text-white shadow-card" : m === "TRIAL" ? "bg-primary-700 text-white shadow-card" : "bg-white text-ink-900 shadow-card") : "text-ink-600"}`}
          >
            {m === "OFF" ? t.off : m === "TRIAL" ? t.trial : t.open}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-[15px] font-semibold text-ink-800">
        {state === "saving" ? t.saving : status}
      </p>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-berry-600">{t.errors[error]}</p>}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink-700">
          {t.startsOn}
          <input type="date" value={s.startsOn ?? ""} disabled={readOnly} onChange={(e) => set({ startsOn: e.target.value || null })} className="input mt-1.5" />
          <span className="mt-1.5 block text-xs font-normal leading-relaxed text-ink-500">{t.startsHint}</span>
        </label>
        <label className="block text-sm font-semibold text-ink-700">
          {t.testers}
          <textarea
            rows={3}
            value={testers}
            disabled={readOnly}
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) => {
              setTesters(e.target.value);
              setState("dirty");
              setError(null);
            }}
            className="input mt-1.5"
          />
          <span className="mt-1.5 block text-xs font-normal leading-relaxed text-ink-500">{t.testersHint}</span>
        </label>
      </div>

      <label className="mt-5 flex items-center gap-3 text-[15px] font-semibold text-ink-800">
        <input type="checkbox" checked={s.byReport} disabled={readOnly} onChange={(e) => set({ byReport: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
        {t.byReport}
      </label>
      <p className="mt-1.5 text-sm text-ink-600">{s.byReport ? t.byReportOn : t.byReportOff}</p>

      <p className="mt-5 text-sm text-ink-600">{t.totalHint}</p>
      <p className="mt-2 text-sm text-ink-600">{t.whoNew}</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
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
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => void save(s)} disabled={state === "saving"} className="btn-primary">
            {state === "saving" ? t.saving : state === "saved" ? t.saved : t.save}
          </button>
          {state === "dirty" && <span className="text-sm font-semibold text-ink-600">{t.unsaved}</span>}
        </div>
      )}
    </section>
  );
}
