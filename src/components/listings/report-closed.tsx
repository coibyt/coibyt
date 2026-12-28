"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Loader2, X } from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";

const TEXT = {
  vi: {
    ask: "Tiệm này đã đóng cửa? Báo cho chúng tôi",
    title: "Tiệm này đã đóng cửa?",
    body: "Bạn xác nhận tiệm này không còn hoạt động nữa? Chúng tôi sẽ kiểm tra trước khi gỡ tiệm.",
    add: "Thêm ảnh (không bắt buộc)",
    hint: "Ví dụ: ảnh cửa tiệm hoặc bảng thông báo",
    remove: "Bỏ ảnh",
    cancel: "Không, quay lại",
    confirm: "Đúng, gửi báo cáo",
    sending: "Đang gửi…",
    badPhoto: "Không mở được ảnh này. Bạn thử ảnh khác nhé.",
    failed: "Chưa gửi được. Bạn thử lại sau nhé.",
    thanks: "Cảm ơn bạn. Chúng tôi sẽ kiểm tra lại tiệm này.",
  },
  en: {
    ask: "Has this salon closed? Let us know",
    title: "Has this salon closed?",
    body: "Can you confirm that this salon is no longer in business? We'll check before removing it.",
    add: "Add a photo (optional)",
    hint: "For example the shopfront or a notice on the door",
    remove: "Remove photo",
    cancel: "No, go back",
    confirm: "Yes, send report",
    sending: "Sending…",
    badPhoto: "This photo can't be opened. Please try another one.",
    failed: "The report wasn't sent. Please try again later.",
    thanks: "Thank you. We'll check this salon.",
  },
  fi: {
    ask: "Onko salonki lopettanut? Ilmoita meille",
    title: "Onko salonki lopettanut?",
    body: "Vahvistatko, että salonki ei ole enää toiminnassa? Tarkistamme asian ennen kuin poistamme sen.",
    add: "Lisää kuva (valinnainen)",
    hint: "Esimerkiksi liikkeen julkisivu tai ilmoitus ovessa",
    remove: "Poista kuva",
    cancel: "Ei, takaisin",
    confirm: "Kyllä, lähetä ilmoitus",
    sending: "Lähetetään…",
    badPhoto: "Kuvaa ei voi avata. Kokeile toista kuvaa.",
    failed: "Ilmoitusta ei voitu lähettää. Yritä myöhemmin uudelleen.",
    thanks: "Kiitos. Tarkistamme tämän salongin tiedot.",
  },
  de: {
    ask: "Hat dieser Salon geschlossen? Sagen Sie uns Bescheid",
    title: "Hat dieser Salon geschlossen?",
    body: "Können Sie bestätigen, dass es diesen Salon nicht mehr gibt? Wir prüfen das, bevor wir ihn entfernen.",
    add: "Foto hinzufügen (optional)",
    hint: "Zum Beispiel die Ladenfront oder ein Aushang an der Tür",
    remove: "Foto entfernen",
    cancel: "Nein, zurück",
    confirm: "Ja, Meldung senden",
    sending: "Wird gesendet…",
    badPhoto: "Dieses Foto lässt sich nicht öffnen. Bitte versuchen Sie ein anderes.",
    failed: "Die Meldung wurde nicht gesendet. Bitte versuchen Sie es später noch einmal.",
    thanks: "Vielen Dank. Wir prüfen diesen Salon.",
  },
  pl: {
    ask: "Ten salon już nie działa? Daj nam znać",
    title: "Czy ten salon został zamknięty?",
    body: "Czy możesz potwierdzić, że tego salonu już nie ma? Sprawdzimy to, zanim go usuniemy.",
    add: "Dodaj zdjęcie (opcjonalnie)",
    hint: "Na przykład witryna salonu albo kartka na drzwiach",
    remove: "Usuń zdjęcie",
    cancel: "Nie, wróć",
    confirm: "Tak, wyślij zgłoszenie",
    sending: "Wysyłanie…",
    badPhoto: "Nie można otworzyć tego zdjęcia. Spróbuj z innym.",
    failed: "Zgłoszenie nie zostało wysłane. Spróbuj ponownie później.",
    thanks: "Dziękujemy. Sprawdzimy ten salon.",
  },
  fr: {
    ask: "Ce salon a fermé ? Dites-le-nous",
    title: "Ce salon a-t-il fermé ?",
    body: "Confirmez-vous que ce salon n’existe plus ? Nous vérifierons avant de le retirer.",
    add: "Ajouter une photo (facultatif)",
    hint: "Par exemple la vitrine ou une affiche sur la porte",
    remove: "Retirer la photo",
    cancel: "Non, revenir",
    confirm: "Oui, envoyer",
    sending: "Envoi…",
    badPhoto: "Cette photo ne s’ouvre pas. Essayez-en une autre.",
    failed: "Le signalement n’est pas parti. Réessayez plus tard.",
    thanks: "Merci. Nous allons vérifier ce salon.",
  },
  cs: {
    ask: "Salon už nefunguje? Dejte nám vědět",
    title: "Je tento salon zavřený?",
    body: "Můžete potvrdit, že tento salon už neexistuje? Než ho odstraníme, ověříme to.",
    add: "Přidat fotku (nepovinné)",
    hint: "Třeba výlohu salonu nebo oznámení na dveřích",
    remove: "Odebrat fotku",
    cancel: "Ne, zpět",
    confirm: "Ano, odeslat",
    sending: "Odesílání…",
    badPhoto: "Tuto fotku nejde otevřít. Zkuste jinou.",
    failed: "Hlášení se nepodařilo odeslat. Zkuste to později.",
    thanks: "Děkujeme. Salon prověříme.",
  },
  th: {
    ask: "ร้านนี้ปิดไปแล้วใช่ไหม แจ้งเราได้",
    title: "ร้านนี้ปิดกิจการแล้วหรือไม่",
    body: "คุณยืนยันได้ไหมว่าร้านนี้ไม่มีแล้ว เราจะตรวจสอบก่อนลบออก",
    add: "เพิ่มรูปภาพ (ไม่บังคับ)",
    hint: "เช่น หน้าร้าน หรือป้ายประกาศที่ประตู",
    remove: "ลบรูปภาพ",
    cancel: "ไม่ใช่ กลับ",
    confirm: "ใช่ ส่งข้อมูล",
    sending: "กำลังส่ง…",
    badPhoto: "เปิดรูปนี้ไม่ได้ กรุณาลองรูปอื่น",
    failed: "ส่งไม่สำเร็จ กรุณาลองใหม่ภายหลัง",
    thanks: "ขอบคุณ เราจะตรวจสอบร้านนี้",
  },
  ja: {
    ask: "このサロンは閉店していますか?お知らせください",
    title: "このサロンは閉店しましたか?",
    body: "このサロンがもう営業していないことを確認できますか?削除する前に、こちらでも確認します。",
    add: "写真を追加(任意)",
    hint: "例:店舗の外観、入口の閉店のお知らせ",
    remove: "写真を削除",
    cancel: "いいえ、戻る",
    confirm: "はい、送信する",
    sending: "送信しています…",
    badPhoto: "この写真を開けませんでした。別の写真をお試しください。",
    failed: "送信できませんでした。しばらくしてからもう一度お試しください。",
    thanks: "ありがとうございます。このサロンを確認します。",
  },
} as const;

/** What changes for a restaurant ("food:<id>"). */
const FOOD_TEXT: Partial<Record<keyof typeof TEXT, Partial<Record<keyof (typeof TEXT)["vi"], string>>>> = {
  vi: { ask: "Báo quán đã đóng cửa", title: "Quán này đã đóng cửa?", body: "Bạn xác nhận quán này không còn hoạt động nữa? Chúng tôi sẽ kiểm tra trước khi gỡ quán.", hint: "Ví dụ: ảnh cửa quán hoặc bảng thông báo", thanks: "Cảm ơn bạn. Chúng tôi sẽ kiểm tra lại quán này." },
  en: { ask: "Report this restaurant as closed", title: "Has this restaurant closed?", body: "Can you confirm that this restaurant is no longer in business? We'll check before removing it.", hint: "For example the front of the restaurant or a notice on the door", thanks: "Thank you. We'll check this restaurant." },
  fi: { ask: "Ilmoita, että ravintola on lopettanut", title: "Onko ravintola lopettanut?", body: "Vahvistatko, että ravintola ei ole enää toiminnassa? Tarkistamme asian ennen kuin poistamme sen.", hint: "Esimerkiksi julkisivu tai ilmoitus ovessa", thanks: "Kiitos. Tarkistamme tämän ravintolan tiedot." },
  pl: { ask: "Zgłoś, że restauracja jest zamknięta", title: "Czy ta restauracja została zamknięta?", body: "Czy potwierdzasz, że ta restauracja już nie działa? Sprawdzimy to, zanim ją usuniemy.", hint: "Na przykład wejście do lokalu lub kartka na drzwiach", thanks: "Dziękujemy. Sprawdzimy tę restaurację." },
  de: { ask: "Restaurant als geschlossen melden", title: "Hat dieses Restaurant geschlossen?", body: "Können Sie bestätigen, dass es dieses Restaurant nicht mehr gibt? Wir prüfen das, bevor wir es entfernen.", hint: "Zum Beispiel der Eingang oder ein Zettel an der Tür", thanks: "Danke. Wir prüfen dieses Restaurant." },
  cs: { ask: "Nahlásit, že je restaurace zavřená", title: "Skončila tato restaurace?", body: "Potvrzujete, že tato restaurace už nefunguje? Než ji odstraníme, ověříme to.", hint: "Například vchod nebo oznámení na dveřích", thanks: "Děkujeme. Restauraci ověříme." },
  fr: { ask: "Signaler que ce restaurant est fermé", title: "Ce restaurant a-t-il fermé ?", body: "Confirmez-vous que ce restaurant n’existe plus ? Nous vérifierons avant de le retirer.", hint: "Par exemple la façade ou une affiche sur la porte", thanks: "Merci. Nous allons vérifier ce restaurant." },
};

/** …and for a grocery store ("shop:<id>") or second-hand place ("flea:<id>"). */
const SHOP_TEXT: typeof FOOD_TEXT = {
  vi: { ask: "Báo đã đóng cửa", title: "Cửa hàng này đã đóng cửa?", body: "Bạn xác nhận cửa hàng này không còn hoạt động nữa? Chúng tôi sẽ kiểm tra trước khi gỡ.", hint: "Ví dụ: ảnh mặt tiền hoặc bảng thông báo", thanks: "Cảm ơn bạn. Chúng tôi sẽ kiểm tra lại cửa hàng này." },
  en: { ask: "Report this store as closed", title: "Has this store closed?", body: "Can you confirm that this store is no longer in business? We'll check before removing it.", hint: "For example the shopfront or a notice on the door", thanks: "Thank you. We'll check this store." },
  fi: { ask: "Ilmoita, että kauppa on lopettanut", title: "Onko kauppa lopettanut?", body: "Vahvistatko, että kauppa ei ole enää toiminnassa? Tarkistamme asian ennen kuin poistamme sen.", hint: "Esimerkiksi julkisivu tai ilmoitus ovessa", thanks: "Kiitos. Tarkistamme tämän kaupan tiedot." },
  pl: { ask: "Zgłoś, że sklep jest zamknięty", title: "Czy ten sklep został zamknięty?", body: "Czy potwierdzasz, że ten sklep już nie działa? Sprawdzimy to, zanim go usuniemy.", hint: "Na przykład wejście do sklepu lub kartka na drzwiach", thanks: "Dziękujemy. Sprawdzimy ten sklep." },
  de: { ask: "Laden als geschlossen melden", title: "Hat dieser Laden geschlossen?", body: "Können Sie bestätigen, dass es diesen Laden nicht mehr gibt? Wir prüfen das, bevor wir ihn entfernen.", hint: "Zum Beispiel der Eingang oder ein Zettel an der Tür", thanks: "Danke. Wir prüfen diesen Laden." },
  cs: { ask: "Nahlásit, že je obchod zavřený", title: "Skončil tento obchod?", body: "Potvrzujete, že tento obchod už nefunguje? Než ho odstraníme, ověříme to.", hint: "Například vchod nebo cedule na dveřích", thanks: "Děkujeme. Obchod prověříme." },
};

/** Asks the visitor to confirm, with an optional photo. A report hides nothing
 * by itself: it goes to /admin/listing-reports. */
export function ReportClosed({ id, name, lang }: { id: string; name: string; lang: "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja" | "fr" }) {
  const t = { ...TEXT[lang], ...(id.startsWith("food:") ? FOOD_TEXT[lang] : /^(shop|flea|import):/.test(id) ? SHOP_TEXT[lang] : {}) };
  const dialog = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => () => void (photo && URL.revokeObjectURL(photo.url)), [photo]);

  async function choose(file: File | undefined) {
    if (!file) return;
    setError(null);
    try {
      const blob = await shrinkPhoto(file);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
    } catch {
      setError(t.badPhoto);
    }
  }

  async function send() {
    setBusy(true);
    setError(null);
    const form = new FormData();
    form.set("id", id);
    if (photo) form.set("photo", photo.blob, "photo.jpg");
    const ok = await fetch("/api/listing-report", { method: "POST", body: form }).then((r) => r.ok, () => false);
    setBusy(false);
    if (!ok) return setError(t.failed);
    dialog.current?.close();
    setSent(true);
  }

  if (sent)
    return (
      <p role="status" className="mt-4 text-sm font-medium text-[#8a6a2a]">
        {t.thanks}
      </p>
    );
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-600 hover:border-[#b08a3e] hover:text-ink-900"
      >
        {t.ask}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="report-closed-title"
        onClick={(e) => e.target === dialog.current && !busy && dialog.current.close()}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-[#e7d9b8] bg-white p-0 text-left text-ink-900 shadow-2xl backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-7">
          <h2 id="report-closed-title" className="text-xl font-bold">
            {t.title}
          </h2>
          <p className="mt-1 font-semibold text-[#8a6a2a]">{name}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">{t.body}</p>

          {photo ? (
            <div className="relative mt-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt="" className="max-h-56 w-full rounded-2xl object-cover" />
              <button
                type="button"
                aria-label={t.remove}
                disabled={busy}
                onClick={() => setPhoto(null)}
                className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-ink-900 shadow"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
          ) : (
            <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-[#d9c48f] bg-[#fdfaf2] p-4 focus-within:ring-2 focus-within:ring-[#b08a3e]">
              <Camera className="h-6 w-6 shrink-0 text-[#b08a3e]" aria-hidden />
              <span>
                <span className="block text-sm font-semibold">{t.add}</span>
                <span className="block text-xs text-ink-500">{t.hint}</span>
              </span>
              <input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => choose(e.target.files?.[0])} />
            </label>
          )}

          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
            <button
              type="button"
              disabled={busy}
              onClick={send}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {busy ? t.sending : t.confirm}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => dialog.current?.close()}
              className="min-h-[48px] flex-1 rounded-full border border-ink-200 bg-white px-5 text-sm font-semibold text-ink-700"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
