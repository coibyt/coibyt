"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { WheelPopupPreview } from "@/components/wheel/wheel-float";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { OPENINGS, type PublicWheel } from "@/lib/wheel/config";
import { WHEEL_STYLE_IDS, wheelStyle } from "@/lib/wheel/styles";

/** For admins: try every look as often as they like, and put the one they want on the wheel. */
export function WheelTrial({ wheel, locale }: { wheel: PublicWheel; locale: string }) {
  const vi = locale === "vi";
  const router = useRouter();
  const [style, setStyle] = useState(wheel.style);
  const [opening, setOpening] = useState(wheel.opening);
  const [used, setUsed] = useState(`${wheel.style} ${wheel.opening}`);
  const now = `${style} ${opening}`;
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const shown = { ...wheel, style, opening };

  const use = async () => {
    setBusy(true);
    const res = await fetch("/api/admin/lucky-wheel", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "style", id: style, opening }) }).catch(() => null);
    setBusy(false);
    if (!res?.ok) return setMsg(vi ? "Chưa lưu được. Bạn thử lại giúp nhé." : "Couldn't save. Please try again.");
    setUsed(now);
    setMsg("");
    router.refresh();
  };

  return (
    <>
      <div className="mx-auto mb-6 max-w-lg rounded-3xl bg-white p-4 shadow-card ring-1 ring-ink-100">
        <p className="font-extrabold text-ink-900">{vi ? "Chọn mẫu vòng quay" : "Choose a look"}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {WHEEL_STYLE_IDS.map((id) => {
            const t = wheelStyle(id);
            return (
              <button key={id} type="button" aria-pressed={style === id} onClick={() => setStyle(id)} className={`flex min-h-[48px] items-center justify-center rounded-2xl px-2 text-sm font-bold leading-tight ${style === id ? "outline outline-[3px] outline-offset-2 outline-primary-500" : ""}`} style={{ background: t.bg, color: t.ink }}>
                {vi ? t.name.vi : t.name.en}
              </button>
            );
          })}
        </div>
        <p className="mt-4 font-extrabold text-ink-900">{vi ? "Cách mở quà" : "How the prize opens"}</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {OPENINGS.map((o) => (
            <button key={o} type="button" aria-pressed={opening === o} onClick={() => setOpening(o)} className={`min-h-[44px] rounded-2xl px-2 text-sm font-bold ${opening === o ? "bg-primary-500 text-white" : "bg-white text-primary-700 ring-1 ring-primary-200"}`}>
              {{ egg: vi ? "Đập trứng" : "Golden egg", box: vi ? "Hộp quà" : "Gift box", none: vi ? "Hiện ngay" : "At once" }[o]}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy || used === now} onClick={() => void use()} className="min-h-[44px] rounded-full bg-primary-500 px-5 text-sm font-bold text-white disabled:bg-ink-100 disabled:text-ink-700">
            {used === now ? (vi ? "Đang dùng mẫu này" : "In use") : vi ? "Dùng mẫu này" : "Use this look"}
          </button>
          <WheelPopupPreview wheel={shown} locale={locale} label={vi ? "Xem ô tự hiện" : "See the pop-up"} />
        </div>
        <p role="status" className="text-sm font-semibold text-berry-600 [&:not(:empty)]:mt-3">
          {msg}
        </p>
      </div>
      <WheelPlay wheel={shown} locale={locale} />
    </>
  );
}
