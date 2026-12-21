"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { PostVars } from "@/lib/share/strings";
import { TEXT_KINDS, TEXT_LANGS, TEXT_TOKENS, cleanTexts, defaultText, fillText, textsFor, type ShareTexts, type TextKind, type TextLang } from "@/lib/share/texts";

const T = {
  vi: {
    title: "Tin nhắn khách gửi cho bạn bè",
    intro: "Đây là nội dung khách bấm chép hoặc gửi đi từ trang “Giới thiệu bạn bè” của họ. Bạn sửa được từng bài, cho từng ngôn ngữ. Ô nào để trống sẽ dùng nội dung mặc định của VaraaAi.",
    link: "Link khách gửi",
    linkText: "Mỗi khách có link riêng. Bạn bè bấm link sẽ vào trang đặt lịch của tiệm trên VaraaAi, mã giảm giá tự điền sẵn. Bài theo dịch vụ thì link mở thẳng dịch vụ đó.",
    linkAll: "Đặt lịch chung",
    linkService: "Một dịch vụ",
    lang: "Ngôn ngữ của khách",
    tokens: "Chữ trong ngoặc {} sẽ tự thay bằng thông tin thật:",
    tokenNames: { salon: "tên tiệm", service: "dịch vụ", price: "giá", address: "địa chỉ", percent: "% giảm", code: "mã của khách", link: "link của khách", video: "link video", me: "tên khách" },
    kinds: { short: "Bài ngắn", long: "Bài đầy đủ", video: "Bài kèm video", mailSubject: "Tiêu đề email", mail: "Nội dung email", sms: "Tin nhắn SMS" },
    preview: "Bạn bè sẽ thấy:",
    reset: "Dùng lại mặc định",
    own: "Đã sửa",
    needLink: "Thiếu {link}: VaraaAi sẽ tự thêm link vào cuối, vì không có link thì bạn bè đặt lịch sẽ không được tính.",
    save: "Lưu nội dung",
    saved: "Đã lưu",
    error: "Không lưu được, thử lại.",
    example: "Ví dụ với khách tên Anna, dịch vụ đầu tiên của tiệm.",
  },
  en: {
    title: "What clients send to friends",
    intro: "These are the texts clients copy or send from their “Share with friends” page. You can rewrite each one, for each language. An empty box uses VaraaAi's own wording.",
    link: "The link clients send",
    linkText: "Each client has their own link. A friend who opens it lands on your VaraaAi booking page with the discount code filled in. Posts about one service open that service directly.",
    linkAll: "General booking",
    linkService: "One service",
    lang: "Client's language",
    tokens: "Words in {} are replaced with the real details:",
    tokenNames: { salon: "salon name", service: "service", price: "price", address: "address", percent: "% off", code: "client's code", link: "client's link", video: "video link", me: "client's name" },
    kinds: { short: "Short post", long: "Full post", video: "Post with video", mailSubject: "Email subject", mail: "Email text", sms: "Text message" },
    preview: "Friends will see:",
    reset: "Use the default",
    own: "Edited",
    needLink: "No {link}: VaraaAi adds the link at the end, since without it a friend's booking would not count.",
    save: "Save texts",
    saved: "Saved",
    error: "Could not save, try again.",
    example: "Example with a client called Anna and your first service.",
  },
  fi: {
    title: "Viestit, jotka asiakas lähettää ystäville",
    intro: "Nämä tekstit asiakas kopioi tai lähettää omalta Suosittele ystävälle -sivultaan. Voit muokata jokaista tekstiä jokaisella kielellä. Tyhjä kenttä käyttää VaraaAin omaa tekstiä.",
    link: "Asiakkaan lähettämä linkki",
    linkText: "Jokaisella asiakkaalla on oma linkki. Ystävä pääsee sen kautta salongin VaraaAi-varaussivulle, ja alennuskoodi on valmiina. Palvelukohtainen teksti avaa suoraan sen palvelun.",
    linkAll: "Yleinen varaus",
    linkService: "Yksi palvelu",
    lang: "Asiakkaan kieli",
    tokens: "Sanat aaltosulkeissa {} korvautuvat oikeilla tiedoilla:",
    tokenNames: { salon: "salongin nimi", service: "palvelu", price: "hinta", address: "osoite", percent: "alennus %", code: "asiakkaan koodi", link: "asiakkaan linkki", video: "videolinkki", me: "asiakkaan nimi" },
    kinds: { short: "Lyhyt teksti", long: "Pitkä teksti", video: "Teksti videon kanssa", mailSubject: "Sähköpostin otsikko", mail: "Sähköpostin teksti", sms: "Tekstiviesti" },
    preview: "Ystävä näkee:",
    reset: "Palauta oletus",
    own: "Muokattu",
    needLink: "Ei {link}-kohtaa: VaraaAi lisää linkin loppuun, koska ilman sitä ystävän varaus ei lasketa.",
    save: "Tallenna tekstit",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut, yritä uudelleen.",
    example: "Esimerkki: asiakas Anna ja salongin ensimmäinen palvelu.",
  },
};

export type TextsExample = { salon: string; address: string; percent: number; code: string; linkAll: string; service: { name: string; price: string; link: string } | null };

export function ShareTextsEditor({ initial, locale, startLang, example, readOnly }: { initial: ShareTexts; locale: string; startLang: string; example: TextsExample; readOnly: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const router = useRouter();
  const [lang, setLang] = useState<TextLang>((TEXT_LANGS as readonly string[]).includes(startLang) ? (startLang as TextLang) : "fi");
  // Every box holds the text as it will be sent: the salon's own, or the default.
  const [texts, setTexts] = useState<Record<TextLang, Record<TextKind, string>>>(() => Object.fromEntries(TEXT_LANGS.map((l) => [l, textsFor(initial, l)])) as Record<TextLang, Record<TextKind, string>>);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const set = (k: TextKind, v: string) => {
    setTexts({ ...texts, [lang]: { ...texts[lang], [k]: v } });
    setState("idle");
  };
  const vars: PostVars = {
    salon: example.salon,
    service: example.service?.name ?? example.salon,
    price: example.service?.price ?? "",
    address: example.address,
    percent: example.percent,
    code: example.code,
    link: example.service?.link ?? example.linkAll,
    video: null,
    me: "Anna",
  };
  const save = async () => {
    setState("saving");
    const res = await fetch("/api/business/share", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ texts: cleanTexts(texts) }) }).catch(() => null);
    if (!res?.ok) return setState("error");
    setState("saved");
    router.refresh();
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{t.title}</h2>
      <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{t.intro}</p>

      <div className="mt-4 rounded-2xl bg-primary-50 px-4 py-3 text-sm text-ink-800">
        <p className="font-bold">{t.link}</p>
        <p className="mt-1">{t.linkText}</p>
        <p className="mt-2 break-all">
          {t.linkAll}: <span className="font-mono">{example.linkAll}</span>
        </p>
        {example.service && (
          <p className="mt-1 break-all">
            {t.linkService} ({example.service.name}): <span className="font-mono">{example.service.link}</span>
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-ink-600">{t.lang}:</span>
        {TEXT_LANGS.map((l) => (
          <button key={l} type="button" onClick={() => setLang(l)} className={`min-h-[40px] rounded-full px-4 text-sm font-bold ${lang === l ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700 ring-1 ring-ink-100"}`}>
            {l === "fi" ? "Suomi" : l === "en" ? "English" : "Tiếng Việt"}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-ink-600">{t.tokens}</p>
      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-700">
        {TEXT_TOKENS.map((k) => (
          <span key={k}>
            <span className="font-mono font-bold">{`{${k}}`}</span> {t.tokenNames[k]}
          </span>
        ))}
      </p>
      <p className="mt-1 text-[13px] text-ink-500">{t.example}</p>

      <div className="mt-4 space-y-6">
        {TEXT_KINDS.map((k) => {
          const value = texts[lang][k];
          const edited = value.trim() !== defaultText(lang, k).trim();
          return (
            <div key={k}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-ink-900">
                  {t.kinds[k]}
                  {edited && <span className="ml-2 rounded-full bg-[#fbf4e2] px-2 py-0.5 text-xs font-bold text-ink-800">{t.own}</span>}
                </p>
                {edited && !readOnly && (
                  <button type="button" onClick={() => set(k, defaultText(lang, k))} className="min-h-[40px] text-sm font-bold text-primary-700 underline underline-offset-4">
                    {t.reset}
                  </button>
                )}
              </div>
              {k === "mailSubject" ? (
                <input value={value} disabled={readOnly} maxLength={200} onChange={(e) => set(k, e.target.value)} className="input mt-1.5" />
              ) : (
                <textarea value={value} disabled={readOnly} maxLength={2000} rows={k === "long" ? 11 : k === "sms" ? 3 : 7} onChange={(e) => set(k, e.target.value)} className="input mt-1.5 !rounded-2xl text-[15px] leading-relaxed" />
              )}
              {k !== "mailSubject" && value.trim() && !value.includes("{link}") && <p className="mt-1 text-[13px] font-semibold text-berry-600">{t.needLink}</p>}
              <p className="mt-2 text-[13px] font-semibold text-ink-500">{t.preview}</p>
              <p className="mt-1 whitespace-pre-wrap break-words rounded-2xl bg-ink-50 px-4 py-3 text-sm text-ink-800">{fillText(value.trim() || defaultText(lang, k), vars)}</p>
            </div>
          );
        })}
      </div>

      {!readOnly && (
        <button type="button" onClick={save} disabled={state === "saving"} className="btn-primary mt-5">
          {state === "saved" ? t.saved : t.save}
        </button>
      )}
      {state === "error" && <p className="mt-2 text-sm text-berry-600">{t.error}</p>}
    </section>
  );
}
