"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, Star, X } from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { MAX_REVIEW_PHOTOS, MAX_REVIEW_VIDEO, REVIEW_STICKERS, type ReviewSticker } from "@/lib/listings/review-stickers";

type Lang = "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja" | "fr";

const TEXT = {
  vi: {
    rating: "Bạn chấm tiệm mấy sao?",
    stars: (n: number) => `${n} sao`,
    nickname: "Biệt danh",
    email: "Email",
    emailHide: "Ẩn email",
    emailShow: "Công khai email",
    review: "Nhận xét (không bắt buộc)",
    comment: "Bình luận của bạn",
    icons: "Thêm biểu tượng",
    sticker: "Chọn hình vui (không bắt buộc)",
    media: "Thêm ảnh hoặc video",
    mediaHint: "Tối đa 3 ảnh và 1 video 50 MB",
    photos: "Thêm ảnh (tối đa 3)",
    remove: "Bỏ",
    sendReview: "Đăng đánh giá",
    sendComment: "Đăng bình luận",
    sending: "Đang gửi…",
    errors: {
      RATING: "Bạn chọn số sao nhé.",
      EMPTY: "Bạn viết bình luận, chọn hình vui hoặc thêm ảnh nhé.",
      MONTH: "Email này đã đánh giá tiệm trong tháng này. Tháng sau bạn đánh giá tiếp được nhé.",
      LINK: "Biệt danh và nội dung không được chứa đường link.",
      PHOTO: "Không dùng được ảnh này. Bạn thử ảnh khác nhé.",
      VIDEO: "Không dùng được video này. Video cần là MP4, MOV hoặc WebM, tối đa 50 MB.",
      VIDEO_FULL: "Hiện chưa nhận thêm video. Bạn gửi đánh giá không kèm video nhé.",
      LATER: "Bạn gửi hơi nhiều. Bạn thử lại sau một tiếng nhé.",
      FAILED: "Chưa gửi được. Bạn thử lại nhé.",
    },
  },
  en: {
    rating: "How many stars?",
    stars: (n: number) => (n === 1 ? "1 star" : `${n} stars`),
    nickname: "Nickname",
    email: "Email",
    emailHide: "Hide my email",
    emailShow: "Show my email",
    review: "Your review (optional)",
    comment: "Your comment",
    icons: "Add an emoji",
    sticker: "Pick a sticker (optional)",
    media: "Add photos or a video",
    mediaHint: "Up to 3 photos and one 50 MB video",
    photos: "Add photos (up to 3)",
    remove: "Remove",
    sendReview: "Post review",
    sendComment: "Post comment",
    sending: "Sending…",
    errors: {
      RATING: "Please choose the stars.",
      EMPTY: "Please write a comment, pick a sticker or add a photo.",
      MONTH: "This email has already reviewed the salon this month. You can review it again next month.",
      LINK: "Nicknames and posts can't contain links.",
      PHOTO: "This photo can't be used. Please try another one.",
      VIDEO: "This video can't be used. It must be MP4, MOV or WebM, up to 50 MB.",
      VIDEO_FULL: "We can't take more videos right now. Please send your review without one.",
      LATER: "That's a lot of posts. Please try again in an hour.",
      FAILED: "It wasn't sent. Please try again.",
    },
  },
  fi: {
    rating: "Montako tähteä annat?",
    stars: (n: number) => (n === 1 ? "1 tähti" : `${n} tähteä`),
    nickname: "Nimimerkki",
    email: "Sähköposti",
    emailHide: "Piilota sähköposti",
    emailShow: "Näytä sähköposti",
    review: "Arvostelusi (valinnainen)",
    comment: "Kommenttisi",
    icons: "Lisää emoji",
    sticker: "Valitse tarra (valinnainen)",
    media: "Lisää kuvia tai video",
    mediaHint: "Enintään 3 kuvaa ja yksi 50 Mt:n video",
    photos: "Lisää kuvia (enintään 3)",
    remove: "Poista",
    sendReview: "Julkaise arvostelu",
    sendComment: "Julkaise kommentti",
    sending: "Lähetetään…",
    errors: {
      RATING: "Valitse tähdet.",
      EMPTY: "Kirjoita kommentti, valitse tarra tai lisää kuva.",
      MONTH: "Tällä sähköpostilla on jo arvosteltu salonki tässä kuussa. Voit arvostella sen uudelleen ensi kuussa.",
      LINK: "Nimimerkissä tai tekstissä ei voi olla linkkejä.",
      PHOTO: "Kuvaa ei voi käyttää. Kokeile toista kuvaa.",
      VIDEO: "Videota ei voi käyttää. Sen pitää olla MP4, MOV tai WebM, enintään 50 Mt.",
      VIDEO_FULL: "Emme voi nyt ottaa vastaan lisää videoita. Lähetä arvostelu ilman videota.",
      LATER: "Olet lähettänyt jo monta viestiä. Yritä uudelleen tunnin kuluttua.",
      FAILED: "Lähetys ei onnistunut. Yritä uudelleen.",
    },
  },
  de: {
    rating: "Wie viele Sterne geben Sie?",
    stars: (n: number) => (n === 1 ? "1 Stern" : `${n} Sterne`),
    nickname: "Spitzname",
    email: "E-Mail",
    emailHide: "E-Mail verbergen",
    emailShow: "E-Mail anzeigen",
    review: "Ihre Bewertung (optional)",
    comment: "Ihr Kommentar",
    icons: "Emoji hinzufügen",
    sticker: "Sticker auswählen (optional)",
    media: "Fotos oder ein Video hinzufügen",
    mediaHint: "Bis zu 3 Fotos und ein Video mit 50 MB",
    photos: "Fotos hinzufügen (bis zu 3)",
    remove: "Entfernen",
    sendReview: "Bewertung veröffentlichen",
    sendComment: "Kommentar veröffentlichen",
    sending: "Wird gesendet…",
    errors: {
      RATING: "Bitte wählen Sie die Sterne aus.",
      EMPTY: "Bitte schreiben Sie einen Kommentar, wählen Sie einen Sticker oder fügen Sie ein Foto hinzu.",
      MONTH: "Mit dieser E-Mail wurde der Salon diesen Monat schon bewertet. Nächsten Monat können Sie ihn wieder bewerten.",
      LINK: "Spitzname und Text dürfen keine Links enthalten.",
      PHOTO: "Dieses Foto lässt sich nicht verwenden. Bitte versuchen Sie ein anderes.",
      VIDEO: "Dieses Video lässt sich nicht verwenden. Es muss MP4, MOV oder WebM sein, höchstens 50 MB.",
      VIDEO_FULL: "Wir können gerade keine weiteren Videos annehmen. Bitte senden Sie Ihre Bewertung ohne Video.",
      LATER: "Das waren viele Beiträge. Bitte versuchen Sie es in einer Stunde noch einmal.",
      FAILED: "Das Senden hat nicht geklappt. Bitte versuchen Sie es noch einmal.",
    },
  },
  pl: {
    rating: "Ile gwiazdek przyznajesz?",
    stars: (n: number) => (n === 1 ? "1 gwiazdka" : n < 5 ? `${n} gwiazdki` : `${n} gwiazdek`),
    nickname: "Pseudonim",
    email: "E-mail",
    emailHide: "Ukryj mój e-mail",
    emailShow: "Pokaż mój e-mail",
    review: "Twoja opinia (opcjonalnie)",
    comment: "Twój komentarz",
    icons: "Dodaj emoji",
    sticker: "Wybierz naklejkę (opcjonalnie)",
    media: "Dodaj zdjęcia lub film",
    mediaHint: "Do 3 zdjęć i jeden film do 50 MB",
    photos: "Dodaj zdjęcia (do 3)",
    remove: "Usuń",
    sendReview: "Opublikuj opinię",
    sendComment: "Opublikuj komentarz",
    sending: "Wysyłanie…",
    errors: {
      RATING: "Wybierz liczbę gwiazdek.",
      EMPTY: "Napisz komentarz, wybierz naklejkę lub dodaj zdjęcie.",
      MONTH: "Z tego adresu e-mail oceniono już ten salon w tym miesiącu. Kolejną opinię można dodać w następnym miesiącu.",
      LINK: "Pseudonim i tekst nie mogą zawierać linków.",
      PHOTO: "Nie można użyć tego zdjęcia. Spróbuj z innym.",
      VIDEO: "Nie można użyć tego filmu. Wymagany format to MP4, MOV lub WebM, do 50 MB.",
      VIDEO_FULL: "W tej chwili nie możemy przyjąć więcej filmów. Wyślij opinię bez filmu.",
      LATER: "Wysłano już dużo wpisów. Spróbuj ponownie za godzinę.",
      FAILED: "Nie udało się wysłać. Spróbuj ponownie.",
    },
  },
  fr: {
    rating: "Combien d’étoiles ?",
    stars: (n: number) => (n === 1 ? "1 étoile" : `${n} étoiles`),
    nickname: "Pseudo",
    email: "E-mail",
    emailHide: "Masquer mon e-mail",
    emailShow: "Afficher mon e-mail",
    review: "Votre avis (facultatif)",
    comment: "Votre commentaire",
    icons: "Ajouter un emoji",
    sticker: "Choisir un autocollant (facultatif)",
    media: "Ajouter des photos ou une vidéo",
    mediaHint: "3 photos et une vidéo de 50 Mo au maximum",
    photos: "Ajouter des photos (3 au maximum)",
    remove: "Retirer",
    sendReview: "Publier l’avis",
    sendComment: "Publier le commentaire",
    sending: "Envoi…",
    errors: {
      RATING: "Choisissez le nombre d’étoiles.",
      EMPTY: "Écrivez un commentaire, choisissez un autocollant ou ajoutez une photo.",
      MONTH: "Cette adresse e-mail a déjà servi à donner un avis sur ce salon ce mois-ci. Vous pourrez en donner un autre le mois prochain.",
      LINK: "Le pseudo et le texte ne peuvent pas contenir de lien.",
      PHOTO: "Cette photo ne peut pas être utilisée. Essayez-en une autre.",
      VIDEO: "Cette vidéo ne peut pas être utilisée. Il faut un fichier MP4, MOV ou WebM de 50 Mo au maximum.",
      VIDEO_FULL: "Nous ne pouvons pas recevoir d’autres vidéos pour le moment. Envoyez votre avis sans vidéo.",
      LATER: "Vous avez déjà beaucoup publié. Réessayez dans une heure.",
      FAILED: "L’envoi a échoué. Réessayez.",
    },
  },
  cs: {
    rating: "Kolik hvězdiček dáte?",
    stars: (n: number) => (n === 1 ? "1 hvězdička" : n < 5 ? `${n} hvězdičky` : `${n} hvězdiček`),
    nickname: "Přezdívka",
    email: "E-mail",
    emailHide: "Skrýt můj e-mail",
    emailShow: "Zobrazit můj e-mail",
    review: "Vaše recenze (nepovinné)",
    comment: "Váš komentář",
    icons: "Přidat emoji",
    sticker: "Vyberte nálepku (nepovinné)",
    media: "Přidat fotky nebo video",
    mediaHint: "Až 3 fotky a jedno video do 50 MB",
    photos: "Přidat fotky (až 3)",
    remove: "Odebrat",
    sendReview: "Zveřejnit recenzi",
    sendComment: "Zveřejnit komentář",
    sending: "Odesílání…",
    errors: {
      RATING: "Vyberte počet hvězdiček.",
      EMPTY: "Napište komentář, vyberte nálepku nebo přidejte fotku.",
      MONTH: "Z tohoto e-mailu už byl salon tento měsíc hodnocen. Další recenzi můžete přidat příští měsíc.",
      LINK: "Přezdívka ani text nesmí obsahovat odkazy.",
      PHOTO: "Tuto fotku nejde použít. Zkuste jinou.",
      VIDEO: "Toto video nejde použít. Musí být ve formátu MP4, MOV nebo WebM a mít nejvýš 50 MB.",
      VIDEO_FULL: "Další videa teď nemůžeme přijmout. Odešlete recenzi bez videa.",
      LATER: "Odeslali jste už hodně příspěvků. Zkuste to znovu za hodinu.",
      FAILED: "Odeslání se nezdařilo. Zkuste to znovu.",
    },
  },
  th: {
    rating: "ให้กี่ดาว",
    stars: (n: number) => `${n} ดาว`,
    nickname: "ชื่อเล่น",
    email: "อีเมล",
    emailHide: "ซ่อนอีเมลของฉัน",
    emailShow: "แสดงอีเมลของฉัน",
    review: "รีวิวของคุณ (ไม่บังคับ)",
    comment: "ความคิดเห็นของคุณ",
    icons: "เพิ่มอีโมจิ",
    sticker: "เลือกสติกเกอร์ (ไม่บังคับ)",
    media: "เพิ่มรูปภาพหรือวิดีโอ",
    mediaHint: "รูปภาพไม่เกิน 3 รูป และวิดีโอ 1 ไฟล์ ไม่เกิน 50 MB",
    photos: "เพิ่มรูปภาพ (ไม่เกิน 3 รูป)",
    remove: "ลบ",
    sendReview: "โพสต์รีวิว",
    sendComment: "โพสต์ความคิดเห็น",
    sending: "กำลังส่ง…",
    errors: {
      RATING: "กรุณาเลือกจำนวนดาว",
      EMPTY: "กรุณาเขียนความคิดเห็น เลือกสติกเกอร์ หรือเพิ่มรูปภาพ",
      MONTH: "อีเมลนี้รีวิวร้านนี้แล้วในเดือนนี้ คุณรีวิวได้อีกครั้งเดือนหน้า",
      LINK: "ชื่อเล่นและข้อความต้องไม่มีลิงก์",
      PHOTO: "ใช้รูปนี้ไม่ได้ กรุณาลองรูปอื่น",
      VIDEO: "ใช้วิดีโอนี้ไม่ได้ ต้องเป็นไฟล์ MP4, MOV หรือ WebM ไม่เกิน 50 MB",
      VIDEO_FULL: "ตอนนี้ยังรับวิดีโอเพิ่มไม่ได้ กรุณาส่งรีวิวโดยไม่มีวิดีโอ",
      LATER: "คุณส่งหลายครั้งแล้ว กรุณาลองใหม่ในอีกหนึ่งชั่วโมง",
      FAILED: "ส่งไม่สำเร็จ กรุณาลองอีกครั้ง",
    },
  },
  ja: {
    rating: "星はいくつですか?",
    stars: (n: number) => `星${n}つ`,
    nickname: "ニックネーム",
    email: "メールアドレス",
    emailHide: "メールアドレスを表示しない",
    emailShow: "メールアドレスを表示する",
    review: "口コミ(任意)",
    comment: "コメント",
    icons: "絵文字を追加",
    sticker: "スタンプを選ぶ(任意)",
    media: "写真・動画を追加",
    mediaHint: "写真は3枚まで、動画は1本、50 MBまで",
    photos: "写真を追加(3枚まで)",
    remove: "削除",
    sendReview: "口コミを投稿",
    sendComment: "コメントを投稿",
    sending: "送信しています…",
    errors: {
      RATING: "星の数を選んでください。",
      EMPTY: "コメントを書くか、スタンプまたは写真を追加してください。",
      MONTH: "このメールアドレスでは今月すでに口コミが投稿されています。来月また投稿できます。",
      LINK: "ニックネームと本文にリンクは入れられません。",
      PHOTO: "この写真は使用できません。別の写真をお試しください。",
      VIDEO: "この動画は使用できません。MP4、MOV、WebM形式で50 MBまでです。",
      VIDEO_FULL: "現在、動画の追加を受け付けていません。動画なしで投稿してください。",
      LATER: "送信回数が多すぎます。1時間ほどしてからもう一度お試しください。",
      FAILED: "送信できませんでした。もう一度お試しください。",
    },
  },
} as const;
type ErrorCode = keyof (typeof TEXT)["vi"]["errors"];

/** Ready-made comments to tap: what was good (4–5 stars) or could be better (1–3). */
const PHRASES = {
  vi: {
    good: ["Làm rất đẹp", "Nhân viên thân thiện", "Sạch sẽ", "Đúng giờ", "Giá hợp lý", "Không gian đẹp", "Tư vấn kỹ", "Làm nhẹ tay"],
    bad: ["Làm chưa đẹp", "Phải chờ lâu", "Nhân viên chưa thân thiện", "Chưa sạch sẽ", "Giá hơi cao", "Không bền", "Tư vấn chưa kỹ", "Làm mạnh tay"],
    goodTitle: "Bạn ấn tượng về điều gì?",
    badTitle: "Tiệm cần cải thiện điều gì?",
  },
  en: {
    good: ["Beautiful result", "Friendly staff", "Clean", "On time", "Fair prices", "Lovely place", "Good advice", "Gentle hands"],
    bad: ["Not happy with the result", "Long wait", "Unfriendly staff", "Not clean enough", "A bit expensive", "Didn't last", "Little advice", "Too rough"],
    goodTitle: "What did you like?",
    badTitle: "What could be better?",
  },
  fi: {
    good: ["Kaunis lopputulos", "Ystävällinen palvelu", "Siisti paikka", "Aikataulu piti", "Sopiva hinta", "Viihtyisä tila", "Hyvät neuvot", "Hellävarainen käsittely"],
    bad: ["Lopputulos ei miellyttänyt", "Pitkä odotus", "Palvelu ei ollut ystävällistä", "Siisteydessä parannettavaa", "Hieman kallis", "Ei kestänyt", "Vähän neuvontaa", "Kovakourainen käsittely"],
    goodTitle: "Mistä pidit?",
    badTitle: "Mitä voisi parantaa?",
  },
  de: {
    good: ["Tolles Ergebnis", "Freundliches Team", "Sauber", "Pünktlich", "Faire Preise", "Schönes Ambiente", "Gute Beratung", "Sanfte Behandlung"],
    bad: ["Ergebnis nicht überzeugend", "Lange Wartezeit", "Nicht freundlich", "Nicht sauber genug", "Etwas teuer", "Hielt nicht lange", "Wenig Beratung", "Zu grob"],
    goodTitle: "Was hat Ihnen gefallen?",
    badTitle: "Was könnte besser sein?",
  },
  pl: {
    good: ["Świetny efekt", "Miła obsługa", "Czysto", "Punktualnie", "Uczciwa cena", "Ładne wnętrze", "Dobre doradztwo", "Delikatna praca"],
    bad: ["Efekt mnie nie przekonał", "Długie czekanie", "Mało uprzejmie", "Nie dość czysto", "Trochę drogo", "Krótko się trzymało", "Mało doradztwa", "Zbyt mocno"],
    goodTitle: "Co Ci się podobało?",
    badTitle: "Co mogłoby być lepsze?",
  },
  fr: {
    good: ["Très beau résultat", "Accueil agréable", "Propre", "À l’heure", "Prix corrects", "Joli lieu", "Bons conseils", "Gestes doux"],
    bad: ["Résultat décevant", "Longue attente", "Accueil peu aimable", "Pas assez propre", "Un peu cher", "N’a pas tenu", "Peu de conseils", "Gestes trop brusques"],
    goodTitle: "Qu’avez-vous aimé ?",
    badTitle: "Que faudrait-il améliorer ?",
  },
  cs: {
    good: ["Skvělý výsledek", "Milá obsluha", "Čisto", "Včas", "Férová cena", "Hezké prostředí", "Dobré poradenství", "Jemná práce"],
    bad: ["Výsledek mě nepřesvědčil", "Dlouhé čekání", "Málo vstřícné", "Ne dost čisté", "Trochu drahé", "Krátce vydrželo", "Málo rad", "Příliš silné"],
    goodTitle: "Co se vám líbilo?",
    badTitle: "Co by mohlo být lepší?",
  },
  th: {
    good: ["ผลงานสวย", "พนักงานเป็นมิตร", "สะอาด", "ตรงเวลา", "ราคาเหมาะสม", "บรรยากาศดี", "ให้คำแนะนำดี", "มือเบา"],
    bad: ["ผลงานยังไม่ถูกใจ", "รอนาน", "พนักงานไม่เป็นมิตร", "ไม่สะอาดพอ", "ราคาค่อนข้างสูง", "ไม่ทน", "ให้คำแนะนำน้อย", "มือหนัก"],
    goodTitle: "คุณชอบอะไร",
    badTitle: "ร้านควรปรับปรุงอะไร",
  },
  ja: {
    good: ["仕上がりがきれい", "スタッフが親切", "清潔", "時間どおり", "手頃な料金", "雰囲気がよい", "相談しやすい", "施術が丁寧"],
    bad: ["仕上がりが期待と違った", "待ち時間が長い", "接客が気になった", "清潔感が足りない", "料金が高め", "もちがよくない", "説明が少ない", "施術が痛かった"],
    goodTitle: "よかった点",
    badTitle: "改善してほしい点",
  },
} as const;

const ICONS = ["😍", "🥰", "😂", "😊", "👍", "👏", "❤️", "💖", "✨", "🌸", "💅", "💇‍♀️", "💆‍♀️", "🎉", "🙏", "😢", "😡"];
const FIELD = "mt-1 w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base font-normal text-ink-900 outline-none focus:border-[#b08a3e] focus:ring-1 focus:ring-[#b08a3e]";
const WHO = "varaaai_review_who";

class SendError extends Error {}
async function check(res: Response | null) {
  if (res?.ok) return res;
  throw new SendError((await res?.json().catch(() => null))?.error ?? "FAILED");
}

/** Sends the video in pieces and returns its id; `onProgress` gets 0–100. */
async function uploadVideo(file: File, onProgress: (p: number) => void): Promise<string> {
  const res = await check(
    await fetch("/api/listing-reviews/video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mimeType: file.type, size: file.size }),
    }).catch(() => null),
  );
  const { id, chunkSize } = (await res.json()) as { id: string; chunkSize: number };
  for (let i = 0; i * chunkSize < file.size; i++) {
    const put = () => fetch(`/api/listing-reviews/video/${id}?idx=${i}`, { method: "PUT", body: file.slice(i * chunkSize, (i + 1) * chunkSize) }).catch(() => null);
    const first = await put();
    if (!first?.ok) await check(first?.status === 400 ? first : await put());
    onProgress(Math.round((Math.min(file.size, (i + 1) * chunkSize) / file.size) * 100));
  }
  return id;
}

export function Sticker({ id, lang, small = false }: { id: string; lang: Lang; small?: boolean }) {
  const s = REVIEW_STICKERS[id as ReviewSticker];
  if (!s) return null;
  return (
    <span className="inline-flex flex-col items-center">
      <span aria-hidden className={`${small ? "text-3xl" : "text-6xl motion-safe:animate-[bounce_1.4s_ease-in-out_2]"} leading-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]`}>
        {s.emoji}
      </span>
      <span
        className={`${small ? "mt-1 text-[11px]" : "-mt-1 px-3 py-1 text-sm"} -rotate-3 whitespace-nowrap rounded-full border-2 border-white bg-[#e8d3a6] px-2 py-0.5 font-extrabold text-ink-900 shadow`}
      >
        {s[lang]}
      </span>
    </span>
  );
}

/** What changes when the review is of a website template, not a salon. */
const TEMPLATE_TEXT = {
  vi: { rating: "Bạn chấm mẫu này mấy sao?", MONTH: "Email này đã đánh giá mẫu này trong tháng này. Tháng sau bạn đánh giá tiếp được nhé." },
  en: { rating: "How many stars for this template?", MONTH: "This email has already reviewed this template this month. You can review it again next month." },
  fi: { rating: "Montako tähteä annat pohjalle?", MONTH: "Tällä sähköpostilla on jo arvosteltu tämä pohja tässä kuussa. Voit arvostella sen uudelleen ensi kuussa." },
  de: { rating: "Wie viele Sterne für diese Vorlage?", MONTH: "Mit dieser E-Mail wurde die Vorlage diesen Monat schon bewertet. Nächsten Monat können Sie sie wieder bewerten." },
  pl: { rating: "Ile gwiazdek dla tego szablonu?", MONTH: "Z tego adresu e-mail oceniono już ten szablon w tym miesiącu. Kolejną ocenę można dodać w następnym miesiącu." }, cs: { rating: "Kolik hvězdiček dáte této šabloně?", MONTH: "Z tohoto e-mailu už byla šablona tento měsíc hodnocena. Znovu ji můžete ohodnotit příští měsíc." }, th: { rating: "ให้เทมเพลตนี้กี่ดาว", MONTH: "อีเมลนี้รีวิวเทมเพลตนี้แล้วในเดือนนี้ คุณรีวิวได้อีกครั้งเดือนหน้า" }, ja: { rating: "このテンプレートに星はいくつですか?", MONTH: "このメールアドレスでは今月すでにこのテンプレートの評価が投稿されています。来月また投稿できます。" },
  fr: { rating: "Combien d’étoiles pour ce modèle ?", MONTH: "Cette adresse e-mail a déjà servi à donner un avis sur ce modèle ce mois-ci. Vous pourrez en donner un autre le mois prochain." },
} as const;

const FOOD_TEXT: Partial<Record<Lang, { rating: string; MONTH: string }>> = {
  vi: { rating: "Bạn chấm nhà hàng mấy sao?", MONTH: "Email này đã đánh giá nhà hàng trong tháng này. Tháng sau bạn đánh giá tiếp được nhé." },
  en: { rating: "How many stars?", MONTH: "This email has already reviewed the restaurant this month. You can review it again next month." },
  fi: { rating: "Montako tähteä annat?", MONTH: "Tällä sähköpostilla on jo arvosteltu tämä ravintola tässä kuussa. Voit arvostella sen uudelleen ensi kuussa." },
  pl: { rating: "Ile gwiazdek?", MONTH: "Z tego adresu e-mail dodano już w tym miesiącu opinię o tej restauracji. Kolejną możesz dodać w przyszłym miesiącu." },
  de: { rating: "Wie viele Sterne?", MONTH: "Mit dieser E-Mail wurde das Restaurant diesen Monat schon bewertet. Nächsten Monat können Sie es wieder bewerten." },
  cs: { rating: "Kolik hvězdiček?", MONTH: "Z tohoto e-mailu už byla restaurace tento měsíc hodnocena. Znovu ji můžete ohodnotit příští měsíc." },
  fr: { rating: "Combien d’étoiles ?", MONTH: "Cette adresse e-mail a déjà servi à donner un avis sur ce restaurant ce mois-ci. Vous pourrez en donner un autre le mois prochain." },
};

/** A grocery store ("shop:<id>") or second-hand place ("flea:<id>", /asian-groceries). */
const SHOP_TEXT: typeof FOOD_TEXT = {
  vi: { rating: "Bạn chấm cửa hàng mấy sao?", MONTH: "Email này đã đánh giá cửa hàng trong tháng này. Tháng sau bạn đánh giá tiếp được nhé." },
  en: { rating: "How many stars?", MONTH: "This email has already reviewed the store this month. You can review it again next month." },
  fi: { rating: "Montako tähteä annat?", MONTH: "Tällä sähköpostilla on jo arvosteltu tämä kauppa tässä kuussa. Voit arvostella sen uudelleen ensi kuussa." },
  pl: { rating: "Ile gwiazdek?", MONTH: "Z tego adresu e-mail dodano już w tym miesiącu opinię o tym sklepie. Kolejną możesz dodać w przyszłym miesiącu." },
  de: { rating: "Wie viele Sterne?", MONTH: "Mit dieser E-Mail wurde der Laden diesen Monat schon bewertet. Nächsten Monat können Sie ihn wieder bewerten." },
  cs: { rating: "Kolik hvězdiček?", MONTH: "Z tohoto e-mailu už byl obchod tento měsíc hodnocen. Znovu ho můžete ohodnotit příští měsíc." },
};

/** A new review of a salon (or a website template) or, with parentId, a comment under a review or another comment. */
export function ReviewForm({ listingId, parentId, lang, onSent }: { listingId: string; parentId?: string; lang: Lang; onSent: () => void }) {
  const base = TEXT[lang];
  const tpl = listingId.startsWith("tpl:") ? TEMPLATE_TEXT[lang] : listingId.startsWith("food:") ? FOOD_TEXT[lang] : /^(shop|flea|import):/.test(listingId) ? SHOP_TEXT[lang] : null;
  const t = tpl ? { ...base, rating: tpl.rating, errors: { ...base.errors, MONTH: tpl.MONTH } } : base;
  const text = useRef<HTMLTextAreaElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [rating, setRating] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [sticker, setSticker] = useState<ReviewSticker | null>(null);
  const [photos, setPhotos] = useState<{ blob: Blob; url: string }[]>([]);
  const [video, setVideo] = useState<{ file: File; url: string } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ErrorCode | null>(null);

  // The name and email typed last time on this device.
  useEffect(() => {
    try {
      const who = JSON.parse(localStorage.getItem(WHO) ?? "{}");
      for (const k of ["nickname", "email"]) {
        const el = form.current?.elements.namedItem(k);
        if (el instanceof HTMLInputElement && typeof who[k] === "string") el.value = who[k];
      }
    } catch {}
  }, []);

  function rate(n: number) {
    // Praise and complaints are different phrases.
    if (n >= 4 !== rating >= 4) setPicked([]);
    setRating(n);
  }

  function addIcon(icon: string) {
    const el = text.current!;
    el.setRangeText(icon, el.selectionStart, el.selectionEnd, "end");
  }

  async function add(files: File[]) {
    setError(null);
    let room = MAX_REVIEW_PHOTOS - photos.length;
    for (const f of files) {
      if (f.type.startsWith("video/")) {
        if (parentId || f.size > MAX_REVIEW_VIDEO || !/^video\/(mp4|webm|quicktime)$/.test(f.type)) setError("VIDEO");
        else setVideo({ file: f, url: URL.createObjectURL(f) });
        continue;
      }
      if (room-- <= 0) continue;
      try {
        const blob = await shrinkPhoto(f);
        const url = URL.createObjectURL(blob);
        setPhotos((p) => [...p, { blob, url }]);
      } catch {
        setError("PHOTO");
      }
    }
  }

  async function send(data: FormData) {
    if (!parentId && !rating) return setError("RATING");
    setBusy(true);
    setError(null);
    try {
      data.set("id", listingId);
      if (parentId) data.set("parentId", parentId);
      // "Làm rất đẹp, sạch sẽ" on its own line above what the visitor typed.
      const phrases = picked.map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(", ");
      data.set("comment", [phrases, String(data.get("comment") ?? "").trim()].filter(Boolean).join("\n"));
      if (sticker) data.set("sticker", sticker);
      photos.forEach((p) => data.append("photo", p.blob, "photo.jpg"));
      if (video) data.set("videoId", await uploadVideo(video.file, setProgress));
      await check(await fetch("/api/listing-reviews", { method: "POST", body: data }).catch(() => null));
      try {
        localStorage.setItem(WHO, JSON.stringify({ nickname: data.get("nickname"), email: data.get("email") }));
      } catch {}
      onSent();
    } catch (e) {
      const code = e instanceof SendError ? e.message : "FAILED";
      setError(code in t.errors ? (code as ErrorCode) : "FAILED");
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  const removeButton = (onClick: () => void) => (
    <button type="button" aria-label={t.remove} disabled={busy} onClick={onClick} className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink-900 shadow">
      <X className="h-4 w-4" aria-hidden />
    </button>
  );

  return (
    <form
      ref={form}
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void send(new FormData(e.currentTarget));
      }}
    >
      {!parentId && (
        <fieldset>
          <legend className="text-sm font-semibold">{t.rating}</legend>
          <div className="mt-1 flex">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="grid h-12 w-12 cursor-pointer place-items-center rounded-full has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#b08a3e]">
                <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => rate(n)} className="sr-only" aria-label={t.stars(n)} />
                <Star aria-hidden className={`h-8 w-8 ${n <= rating ? "fill-[#c79a3f] text-[#c79a3f]" : "text-ink-300"}`} />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!parentId && rating > 0 && (
        <fieldset>
          <legend className="text-sm font-semibold">{rating >= 4 ? PHRASES[lang].goodTitle : PHRASES[lang].badTitle}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {PHRASES[lang][rating >= 4 ? "good" : "bad"].map((x) => (
              <button
                key={x}
                type="button"
                aria-pressed={picked.includes(x)}
                onClick={() => setPicked((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]))}
                className={`min-h-[44px] rounded-full border px-4 text-sm font-medium ${
                  picked.includes(x) ? "border-[#b08a3e] bg-[#f6ecd5] text-[#6b4f1a]" : "border-ink-200 bg-white text-ink-700 hover:border-[#b08a3e]"
                }`}
              >
                {x}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div>
        <label className="block text-sm font-semibold">
          {parentId ? t.comment : t.review}
          <textarea ref={text} name="comment" maxLength={1700} rows={parentId ? 2 : 4} className={FIELD} />
        </label>
        <div role="group" aria-label={t.icons} className="mt-1 flex overflow-x-auto">
          {ICONS.map((i) => (
            <button key={i} type="button" onClick={() => addIcon(i)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl hover:bg-ink-50">
              {i}
            </button>
          ))}
        </div>
      </div>

      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">{t.sticker}</legend>
        <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
          {(Object.keys(REVIEW_STICKERS) as ReviewSticker[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={sticker === k}
              onClick={() => setSticker(sticker === k ? null : k)}
              className={`shrink-0 rounded-2xl border-2 px-3 py-2 ${sticker === k ? "border-[#b08a3e] bg-[#fdfaf2]" : "border-transparent hover:bg-ink-50"}`}
            >
              <Sticker id={k} lang={lang} small />
            </button>
          ))}
        </div>
      </fieldset>

      {(photos.length > 0 || video) && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((p) => (
            <div key={p.url} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt="" className="aspect-square w-full rounded-2xl object-cover" />
              {removeButton(() => setPhotos((all) => all.filter((x) => x !== p)))}
            </div>
          ))}
          {video && (
            <div className="relative">
              <video src={`${video.url}#t=0.1`} muted playsInline preload="metadata" className="aspect-square w-full rounded-2xl bg-black object-cover" />
              {removeButton(() => setVideo(null))}
            </div>
          )}
        </div>
      )}
      <label className="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-[#d9c48f] bg-[#fdfaf2] px-4 py-2 focus-within:ring-2 focus-within:ring-[#b08a3e]">
        <ImagePlus className="h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden />
        <span>
          <span className="block text-sm font-semibold">{parentId ? t.photos : t.media}</span>
          {!parentId && <span className="block text-xs text-ink-500">{t.mediaHint}</span>}
        </span>
        <input
          type="file"
          accept={parentId ? "image/*" : "image/*,video/mp4,video/quicktime,video/webm"}
          multiple
          disabled={busy}
          className="sr-only"
          onChange={(e) => {
            const files = [...(e.target.files ?? [])];
            e.target.value = "";
            void add(files);
          }}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          {t.nickname}
          <input name="nickname" required minLength={2} maxLength={60} autoComplete="nickname" className={FIELD} />
        </label>
        <label className="block text-sm font-semibold">
          {t.email}
          <input name="email" type="email" required maxLength={191} autoComplete="email" className={FIELD} />
        </label>
      </div>
      <div className="flex flex-wrap gap-x-6 text-sm">
        {(["0", "1"] as const).map((v) => (
          <label key={v} className="inline-flex min-h-[44px] cursor-pointer items-center gap-2">
            <input type="radio" name="emailPublic" value={v} defaultChecked={v === "0"} className="h-5 w-5 accent-[#b08a3e]" />
            {v === "0" ? t.emailHide : t.emailShow}
          </label>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {t.errors[error]}
        </p>
      )}
      <button disabled={busy} className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-white disabled:opacity-60">
        {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {busy ? `${t.sending}${progress === null ? "" : ` ${progress}%`}` : parentId ? t.sendComment : t.sendReview}
      </button>
    </form>
  );
}
