"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const T = {
  vi: {
    title: "Chạy thử",
    steps: [
      "Mở trang giới thiệu của bạn và sao chép link.",
      "Gửi link cho một người bạn đã thêm vào danh sách mời thử. Họ đặt lịch bằng email đó và được giảm giá.",
      "Lịch hiện ở bảng dưới đây. Bấm “Cộng điểm thử” để giả như họ đã đến làm, không cần báo cáo thu nhập.",
      "Đặt một lịch cho chính bạn và dùng điểm thử để trả.",
      "Thử xong, hủy các lịch có chữ [THỬ / TEST] trong lịch hẹn.",
    ],
    mine: "Mở trang giới thiệu của tôi",
    invite: "Người được mời thử cũng mở trang này để có link riêng:",
    none: "Chưa có lịch thử nào.",
    give: "Cộng điểm thử",
    given: "Đã cộng điểm",
    cancelled: "Đã hủy",
    own: "Trả bằng điểm hoặc mã quà",
    error: "Chưa cộng được. Tải lại trang rồi thử lại.",
  },
  en: {
    title: "Trial",
    steps: [
      "Open your own sharing page and copy the link.",
      "Send it to someone on your test list. They book with that email and get the discount.",
      "The booking shows in the list below. Press “Give test points” to act as if they had been; no income report is needed.",
      "Book a visit for yourself and pay with the test points.",
      "When you're done, cancel the bookings marked [THỬ / TEST] in the calendar.",
    ],
    mine: "Open my sharing page",
    invite: "People you invited open this page too, to get their own link:",
    none: "No test bookings yet.",
    give: "Give test points",
    given: "Points given",
    cancelled: "Cancelled",
    own: "Paid with points or a gift code",
    error: "That didn't work. Reload the page and try again.",
  },
  fi: {
    title: "Kokeilu",
    steps: [
      "Avaa oma suosittelusivusi ja kopioi linkki.",
      "Lähetä se testaajalle, jonka lisäsit listaan. Hän varaa samalla sähköpostilla ja saa alennuksen.",
      "Varaus näkyy alla. Paina “Anna testipisteet”, niin käynti katsotaan tehdyksi ilman tuloraporttia.",
      "Varaa aika itsellesi ja maksa testipisteillä.",
      "Peru lopuksi varaukset, joissa lukee [THỬ / TEST].",
    ],
    mine: "Avaa oma suosittelusivuni",
    invite: "Myös kutsutut testaajat avaavat tämän sivun ja saavat oman linkin:",
    none: "Ei vielä testivarauksia.",
    give: "Anna testipisteet",
    given: "Pisteet annettu",
    cancelled: "Peruttu",
    own: "Maksettu pisteillä tai lahjakoodilla",
    error: "Ei onnistunut. Lataa sivu uudelleen ja yritä uudestaan.",
  },
};

export type TrialRow = { id: string; when: string; name: string; service: string; price: string; state: "GIVE" | "GIVEN" | "CANCELLED" | "OWN" };

/** The owner's guide through a test run, with the test bookings and their "friend has been" button. */
export function ShareTrial({ locale, pageUrl, rows, readOnly }: { locale: string; pageUrl: string; rows: TrialRow[]; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const give = async (bookingId: string) => {
    setBusy(bookingId);
    const res = await fetch("/api/business/share", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "trialPoints", bookingId }) }).catch(() => null);
    setBusy(null);
    setError(!res?.ok);
    if (res?.ok) router.refresh();
  };
  return (
    <section className="rounded-3xl bg-primary-50 p-5 ring-1 ring-primary-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-800">
        {t.steps.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      <a href={pageUrl} target="_blank" rel="noopener" className="btn-primary mt-4 inline-flex">
        {t.mine}
      </a>
      <p className="mt-3 break-all text-sm text-ink-700">
        {t.invite} <b>{pageUrl}</b>
      </p>
      {rows.length ? (
        <ul className="mt-4 divide-y divide-ink-100 rounded-2xl bg-white px-4">
          {rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <span className="min-w-0">
                <b className="text-ink-900">{r.name}</b> · {r.service}
                <span className="block text-ink-600">
                  {r.when} · {r.price}
                </span>
              </span>
              {r.state === "GIVE" && !readOnly ? (
                <button type="button" onClick={() => void give(r.id)} disabled={busy !== null} className="btn-primary">
                  {t.give}
                </button>
              ) : (
                <span className="font-semibold text-ink-600">{r.state === "GIVEN" ? t.given : r.state === "CANCELLED" ? t.cancelled : r.state === "OWN" ? t.own : ""}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-ink-600">{t.none}</p>
      )}
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-berry-600">{t.error}</p>}
    </section>
  );
}
