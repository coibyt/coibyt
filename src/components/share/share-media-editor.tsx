"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MEDIA_KINDS, cleanMedia, type MediaKind, type ShareMedia } from "@/lib/share/media";

const T = {
  vi: {
    title: "Ảnh & video trong lời mời",
    intro: "Bạn bè bấm link sẽ thấy ảnh hoặc video này (và ảnh xem trước trong tin nhắn). Dán địa chỉ ảnh .jpg/.png và video .mp4 (ví dụ từ website của tiệm) hoặc link YouTube. Dịch vụ có ảnh riêng thì dùng ảnh riêng; ô để trống thì dùng ảnh bìa của tiệm.",
    kinds: { nails: "Móng tay", feet: "Chân / móng chân", lashes: "Nối mi", brows: "Lông mày", salon: "Chung cho tiệm" } as Record<MediaKind, string>,
    image: "Ảnh (.jpg, .png)",
    video: "Video (.mp4 hoặc YouTube)",
    save: "Lưu ảnh & video",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    error: "Không lưu được, thử lại.",
    dropped: "Địa chỉ này không dùng được (cần https, ảnh hoặc video .mp4/YouTube).",
  },
  en: {
    title: "Pictures & videos in invites",
    intro: "Friends who open the link see this picture or video (and it shows in the message preview). Paste the address of a .jpg/.png picture and an .mp4 video (for example from your own website) or a YouTube link. A service with its own photo uses that; an empty box uses your cover photo.",
    kinds: { nails: "Nails", feet: "Feet / toenails", lashes: "Lashes", brows: "Brows", salon: "The salon in general" } as Record<MediaKind, string>,
    image: "Picture (.jpg, .png)",
    video: "Video (.mp4 or YouTube)",
    save: "Save pictures & videos",
    saving: "Saving…",
    saved: "Saved",
    error: "Couldn't save, try again.",
    dropped: "This address can't be used (it needs https and a picture, or an .mp4/YouTube video).",
  },
  fi: {
    title: "Kuvat ja videot kutsussa",
    intro: "Linkin avaava ystävä näkee tämän kuvan tai videon (ja kuva näkyy viestin esikatselussa). Liitä .jpg/.png-kuvan ja .mp4-videon osoite (esim. omilta sivuiltasi) tai YouTube-linkki. Palvelu, jolla on oma kuva, käyttää sitä; tyhjä kenttä käyttää kansikuvaa.",
    kinds: { nails: "Kynnet", feet: "Jalat / varpaankynnet", lashes: "Ripset", brows: "Kulmat", salon: "Salonki yleisesti" } as Record<MediaKind, string>,
    image: "Kuva (.jpg, .png)",
    video: "Video (.mp4 tai YouTube)",
    save: "Tallenna kuvat ja videot",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut, yritä uudelleen.",
    dropped: "Osoitetta ei voi käyttää (tarvitaan https ja kuva tai .mp4/YouTube-video).",
  },
};

export function ShareMediaEditor({ initial, locale, readOnly }: { initial: ShareMedia; locale: string; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [media, setMedia] = useState<ShareMedia>(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const clean = cleanMedia(media);

  const set = (k: MediaKind, field: "image" | "video", value: string) => {
    setState("idle");
    setMedia((m) => ({ ...m, [k]: { ...m[k], [field]: value } }));
  };
  const save = async () => {
    setState("saving");
    const res = await fetch("/api/business/share", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ media: clean }) }).catch(() => null);
    if (!res?.ok) return setState("error");
    setState("saved");
    router.refresh();
  };
  const bad = (k: MediaKind, field: "image" | "video") => !!media[k]?.[field]?.trim() && !clean[k]?.[field];

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <p className="mt-1 text-sm text-ink-600">{t.intro}</p>
      <div className="mt-4 space-y-4">
        {MEDIA_KINDS.map((k) => {
          const img = clean[k]?.image;
          const vid = clean[k]?.video && /\.(mp4|webm)(\?|$)/i.test(clean[k]!.video!) ? clean[k]!.video : null;
          return (
            <div key={k} className="flex gap-3 rounded-2xl bg-ink-50/60 p-3">
              <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-100">
                {vid ? (
                  <video src={vid} poster={img} muted loop autoPlay playsInline className="h-full w-full object-cover" />
                ) : img ? (
                  // eslint-disable-next-line @next/next/no-img-element -- preview of an address the owner pasted
                  <img src={img} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <div className="text-sm font-bold text-ink-900">{t.kinds[k]}</div>
                {(["image", "video"] as const).map((f) => (
                  <label key={f} className="block">
                    <span className="text-xs text-ink-500">{t[f]}</span>
                    <input
                      type="url"
                      inputMode="url"
                      value={media[k]?.[f] ?? ""}
                      onChange={(e) => set(k, f, e.target.value)}
                      disabled={readOnly}
                      placeholder="https://"
                      className="mt-0.5 w-full rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-sm"
                    />
                    {bad(k, f) ? <span className="mt-0.5 block text-xs text-red-600">{t.dropped}</span> : null}
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {readOnly ? null : (
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={save} disabled={state === "saving"} className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">
            {state === "saving" ? t.saving : t.save}
          </button>
          {state === "saved" ? <span className="text-sm text-emerald-700">{t.saved}</span> : state === "error" ? <span className="text-sm text-red-600">{t.error}</span> : null}
        </div>
      )}
    </section>
  );
}
