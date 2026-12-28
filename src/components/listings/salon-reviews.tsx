"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star, X } from "lucide-react";
import { ReviewForm, Sticker } from "@/components/listings/review-form";

type Lang = "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja" | "fr";
interface Post {
  id: string;
  parentId: string | null;
  nickname: string;
  email: string | null;
  rating: number | null;
  comment: string | null;
  sticker: string | null;
  createdAt: string;
  photos: { id: string }[];
  video: { id: string } | null;
}

const TEXT = {
  vi: {
    title: "Đánh giá",
    first: "Hãy là người đầu tiên đánh giá tiệm này.",
    count: (n: number) => `${n} đánh giá`,
    stars: (n: number) => `${n} sao`,
    write: "Viết đánh giá",
    close: "Đóng",
    thanks: "Cảm ơn bạn. Đánh giá của bạn đã được đăng.",
    source: "Đánh giá do khách truy cập gửi. VaraaAi không xác minh khách đã dùng dịch vụ của tiệm. Bạn thấy nội dung sai hoặc xấu thì bấm Báo xấu.",
    reply: "Bình luận",
    flag: "Báo xấu",
    flagged: "Đã báo, cảm ơn bạn",
    photoAlt: "Ảnh khách gửi",
  },
  en: {
    title: "Reviews",
    first: "Be the first to review this salon.",
    count: (n: number) => (n === 1 ? "1 review" : `${n} reviews`),
    stars: (n: number) => (n === 1 ? "1 star" : `${n} stars`),
    write: "Write a review",
    close: "Close",
    thanks: "Thank you. Your review has been posted.",
    source: "Reviews are sent by visitors. VaraaAi doesn't verify that they have used the salon. If something is false or offensive, press Report.",
    reply: "Comment",
    flag: "Report",
    flagged: "Reported, thank you",
    photoAlt: "Photo from a visitor",
  },
  fi: {
    title: "Arvostelut",
    first: "Ole ensimmäinen, joka arvostelee tämän salongin.",
    count: (n: number) => (n === 1 ? "1 arvostelu" : `${n} arvostelua`),
    stars: (n: number) => (n === 1 ? "1 tähti" : `${n} tähteä`),
    write: "Kirjoita arvostelu",
    close: "Sulje",
    thanks: "Kiitos. Arvostelusi on julkaistu.",
    source: "Arvostelut ovat kävijöiden lähettämiä. VaraaAi ei varmista, että he ovat käyttäneet salongin palveluja. Jos sisältö on virheellistä tai asiatonta, paina Ilmoita.",
    reply: "Kommentoi",
    flag: "Ilmoita",
    flagged: "Ilmoitettu, kiitos",
    photoAlt: "Kävijän lähettämä kuva",
  },
  de: {
    title: "Bewertungen",
    first: "Bewerten Sie diesen Salon als Erste oder Erster.",
    count: (n: number) => (n === 1 ? "1 Bewertung" : `${n} Bewertungen`),
    stars: (n: number) => (n === 1 ? "1 Stern" : `${n} Sterne`),
    write: "Bewertung schreiben",
    close: "Schließen",
    thanks: "Vielen Dank. Ihre Bewertung ist veröffentlicht.",
    source: "Die Bewertungen stammen von Besuchern. VaraaAi prüft nicht, ob sie den Salon besucht haben. Ist etwas falsch oder beleidigend, tippen Sie auf Melden.",
    reply: "Kommentieren",
    flag: "Melden",
    flagged: "Gemeldet, vielen Dank",
    photoAlt: "Foto eines Besuchers",
  },
  pl: {
    title: "Opinie",
    first: "Dodaj pierwszą opinię o tym salonie.",
    count: (n: number) => (n === 1 ? "1 opinia" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? `${n} opinie` : `${n} opinii`),
    stars: (n: number) => (n === 1 ? "1 gwiazdka" : n < 5 ? `${n} gwiazdki` : `${n} gwiazdek`),
    write: "Napisz opinię",
    close: "Zamknij",
    thanks: "Dziękujemy. Twoja opinia jest już widoczna.",
    source: "Opinie pochodzą od odwiedzających stronę. VaraaAi nie sprawdza, czy byli w salonie. Jeśli coś jest nieprawdziwe lub obraźliwe, dotknij „Zgłoś”.",
    reply: "Skomentuj",
    flag: "Zgłoś",
    flagged: "Zgłoszono, dziękujemy",
    photoAlt: "Zdjęcie dodane przez odwiedzającego",
  },
  fr: {
    title: "Avis",
    first: "Soyez la première personne à donner un avis sur ce salon.",
    count: (n: number) => `${n} avis`,
    stars: (n: number) => (n === 1 ? "1 étoile" : `${n} étoiles`),
    write: "Donner mon avis",
    close: "Fermer",
    thanks: "Merci. Votre avis est en ligne.",
    source: "Les avis viennent des visiteurs. VaraaAi ne vérifie pas qu’ils sont allés dans ce salon. Si un avis est faux ou insultant, appuyez sur Signaler.",
    reply: "Commenter",
    flag: "Signaler",
    flagged: "Signalé, merci",
    photoAlt: "Photo d’un visiteur",
  },
  cs: {
    title: "Recenze",
    first: "Napište o tomto salonu první recenzi.",
    count: (n: number) => (n === 1 ? "1 recenze" : n < 5 ? `${n} recenze` : `${n} recenzí`),
    stars: (n: number) => (n === 1 ? "1 hvězdička" : n < 5 ? `${n} hvězdičky` : `${n} hvězdiček`),
    write: "Napsat recenzi",
    close: "Zavřít",
    thanks: "Děkujeme. Vaše recenze je už vidět.",
    source: "Recenze píší návštěvníci stránek. VaraaAi neověřuje, zda v salonu byli. Pokud je něco nepravdivé nebo urážlivé, klepněte na Nahlásit.",
    reply: "Komentovat",
    flag: "Nahlásit",
    flagged: "Nahlášeno, děkujeme",
    photoAlt: "Fotka přidaná návštěvníkem",
  },
  th: {
    title: "รีวิว",
    first: "เป็นคนแรกที่รีวิวร้านนี้",
    count: (n: number) => `${n} รีวิว`,
    stars: (n: number) => `${n} ดาว`,
    write: "เขียนรีวิว",
    close: "ปิด",
    thanks: "ขอบคุณ รีวิวของคุณแสดงแล้ว",
    source: "รีวิวเขียนโดยผู้เข้าชมเว็บไซต์ VaraaAi ไม่ได้ตรวจสอบว่าผู้เขียนเคยใช้บริการร้านนี้จริง หากพบข้อความเท็จหรือไม่เหมาะสม กรุณากดรายงาน",
    reply: "แสดงความคิดเห็น",
    flag: "รายงาน",
    flagged: "รายงานแล้ว ขอบคุณ",
    photoAlt: "รูปภาพจากผู้เข้าชม",
  },
  ja: {
    title: "口コミ",
    first: "このサロンの最初の口コミを書いてみませんか?",
    count: (n: number) => `${n}件の口コミ`,
    stars: (n: number) => `星${n}つ`,
    write: "口コミを書く",
    close: "閉じる",
    thanks: "ありがとうございます。口コミが掲載されました。",
    source: "口コミはVaraaAiの利用者が書いたものです。実際に来店したかどうかは確認していません。事実と異なる内容や不適切な内容は「報告」からお知らせください。",
    reply: "コメントする",
    flag: "報告",
    flagged: "報告しました。ありがとうございます。",
    photoAlt: "利用者の写真",
  },
} as const;

function Stars({ value, label, className = "h-4 w-4" }: { value: number; label: string; className?: string }) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden className={`${className} ${n <= Math.round(value) ? "fill-[#c79a3f] text-[#c79a3f]" : "text-ink-200"}`} />
      ))}
    </span>
  );
}

function Flag({ id, lang }: { id: string; lang: Lang }) {
  const [done, setDone] = useState(false);
  if (done) return <span className="text-sm text-ink-500">{TEXT[lang].flagged}</span>;
  return (
    <button
      type="button"
      className="min-h-[44px] text-sm text-ink-500 underline-offset-2 hover:underline"
      onClick={async () => setDone(await fetch(`/api/listing-reviews/${id}/flag`, { method: "POST" }).then((r) => r.ok, () => false))}
    >
      {TEXT[lang].flag}
    </button>
  );
}

/** A review or comment with everything under it. */
function Entry({ post: p, posts, depth, listingId, lang, reload }: { post: Post; posts: Post[]; depth: number; listingId: string; lang: Lang; reload: () => void }) {
  const t = TEXT[lang];
  const [replying, setReplying] = useState(false);
  const children = posts.filter((x) => x.parentId === p.id);
  return (
    <>
      <p className="min-w-0 text-sm">
        <span className="font-bold text-ink-900">{p.nickname}</span>{" "}
        <span className="text-ink-500">· {new Date(p.createdAt).toLocaleDateString(lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : lang === "de" ? "de-DE" : lang === "pl" ? "pl-PL" : lang === "cs" ? "cs-CZ" : lang === "th" ? "th-TH" : lang === "ja" ? "ja-JP" : "en-GB")}</span>
        {p.email && <span className="block truncate text-xs text-ink-500">{p.email}</span>}
      </p>
      {p.rating && <Stars value={p.rating} label={t.stars(p.rating)} />}
      {p.comment && <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-ink-700">{p.comment}</p>}
      {p.sticker && (
        <div className="mt-3">
          <Sticker id={p.sticker} lang={lang} />
        </div>
      )}
      {p.photos.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {p.photos.map((x) => (
            <a key={x.id} href={`/api/listing-reviews/photo/${x.id}`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/listing-reviews/photo/${x.id}`} alt={t.photoAlt} loading="lazy" className="h-24 w-24 rounded-2xl object-cover" />
            </a>
          ))}
        </div>
      )}
      {p.video && <video src={`/api/listing-reviews/video/${p.video.id}#t=0.1`} controls playsInline preload="metadata" className="mt-3 max-h-96 w-full max-w-sm rounded-2xl bg-black" />}
      <div className="flex items-center gap-5">
        <button type="button" aria-expanded={replying} onClick={() => setReplying(!replying)} className="min-h-[44px] text-sm font-semibold text-[#8a6a2a]">
          {t.reply}
        </button>
        <Flag id={p.id} lang={lang} />
      </div>
      {replying && (
        <div className="mb-4 rounded-2xl border border-[#e7d9b8] p-4">
          <ReviewForm
            listingId={listingId}
            parentId={p.id}
            lang={lang}
            onSent={() => {
              setReplying(false);
              reload();
            }}
          />
        </div>
      )}
      {children.length > 0 && (
        // Deeper answers stay at the same indent, so they fit on a phone.
        <ul className={`space-y-3 ${depth < 2 ? "border-l-2 border-[#e7d9b8] pl-4" : ""}`}>
          {children.map((c) => (
            <li key={c.id}>
              <Entry post={c} posts={posts} depth={depth + 1} listingId={listingId} lang={lang} reload={reload} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** What changes when the reviews are of a website template ("tpl:<slug>"). */
const TEMPLATE_TEXT = {
  vi: { first: "Hãy là người đầu tiên đánh giá mẫu website này.", source: "Đánh giá do khách truy cập gửi. Bạn thấy nội dung sai hoặc xấu thì bấm Báo xấu." },
  en: { first: "Be the first to review this website template.", source: "Reviews are sent by visitors. If something is false or offensive, press Report." },
  fi: { first: "Ole ensimmäinen, joka arvostelee tämän kotisivupohjan.", source: "Arvostelut ovat kävijöiden lähettämiä. Jos sisältö on virheellistä tai asiatonta, paina Ilmoita." },
  de: { first: "Bewerten Sie diese Website-Vorlage als Erste oder Erster.", source: "Die Bewertungen stammen von Besuchern. Ist etwas falsch oder beleidigend, tippen Sie auf Melden." },
  pl: { first: "Dodaj pierwszą opinię o tym szablonie strony.", source: "Opinie pochodzą od odwiedzających stronę. Jeśli coś jest nieprawdziwe lub obraźliwe, dotknij „Zgłoś”." }, cs: { first: "Ohodnoťte tuto šablonu webu jako první.", source: "Recenze píší návštěvníci. Pokud je něco nepravdivé nebo urážlivé, klepněte na Nahlásit." }, th: { first: "เป็นคนแรกที่รีวิวเทมเพลตเว็บไซต์นี้", source: "รีวิวเขียนโดยผู้เข้าชม หากพบข้อความเท็จหรือไม่เหมาะสม กรุณากดรายงาน" }, ja: { first: "このテンプレートの最初の評価を書いてみませんか?", source: "評価は利用者が書いたものです。事実と異なる内容や不適切な内容は「報告」からお知らせください。" },
  fr: { first: "Soyez la première personne à donner un avis sur ce modèle de site.", source: "Les avis viennent des visiteurs. Si un avis est faux ou insultant, appuyez sur Signaler." },
} as const;

/** …and when they are of a restaurant ("food:<id>", /asian-restaurants). */
const FOOD_TEXT: Partial<Record<Lang, { first: string; source: string }>> = {
  vi: { first: "Hãy là người đầu tiên đánh giá nhà hàng này.", source: "Đánh giá do khách truy cập gửi. VaraaAi không xác minh khách đã ăn ở nhà hàng. Bạn thấy nội dung sai hoặc xấu thì bấm Báo xấu." },
  en: { first: "Be the first to review this restaurant.", source: "Reviews are sent by visitors. VaraaAi doesn't verify that they have eaten at the restaurant. If something is false or offensive, press Report." },
  fi: { first: "Ole ensimmäinen, joka arvostelee tämän ravintolan.", source: "Arvostelut ovat kävijöiden lähettämiä. VaraaAi ei varmista, että he ovat syöneet ravintolassa. Jos sisältö on virheellistä tai asiatonta, paina Ilmoita." },
  pl: { first: "Dodaj pierwszą opinię o tej restauracji.", source: "Opinie pochodzą od odwiedzających stronę. VaraaAi nie sprawdza, czy autorzy jedli w tej restauracji. Jeśli coś jest nieprawdziwe lub obraźliwe, dotknij „Zgłoś”." },
  de: { first: "Schreiben Sie die erste Bewertung zu diesem Restaurant.", source: "Die Bewertungen stammen von Besuchern dieser Seite. VaraaAi prüft nicht, ob sie in diesem Restaurant gegessen haben. Ist etwas falsch oder beleidigend, tippen Sie auf „Melden“." },
  cs: { first: "Ohodnoťte tuto restauraci jako první.", source: "Recenze píší návštěvníci stránky. VaraaAi neověřuje, zda v restauraci jedli. Pokud je něco nepravdivé nebo urážlivé, klepněte na Nahlásit." },
  fr: { first: "Soyez la première personne à donner un avis sur ce restaurant.", source: "Les avis viennent des visiteurs. VaraaAi ne vérifie pas qu’ils ont mangé dans ce restaurant. Si un avis est faux ou insultant, appuyez sur Signaler." },
};

/** …and when they are of a grocery store ("shop:<id>") or second-hand place ("flea:<id>", /asian-groceries). */
const SHOP_TEXT: typeof FOOD_TEXT = {
  vi: { first: "Hãy là người đầu tiên đánh giá cửa hàng này.", source: "Đánh giá do khách truy cập gửi. VaraaAi không xác minh khách đã mua hàng ở đây. Bạn thấy nội dung sai hoặc xấu thì bấm Báo xấu." },
  en: { first: "Be the first to review this store.", source: "Reviews are sent by visitors. VaraaAi doesn't verify that they have shopped here. If something is false or offensive, press Report." },
  fi: { first: "Ole ensimmäinen, joka arvostelee tämän kaupan.", source: "Arvostelut ovat kävijöiden lähettämiä. VaraaAi ei varmista, että he ovat asioineet kaupassa. Jos sisältö on virheellistä tai asiatonta, paina Ilmoita." },
  pl: { first: "Dodaj pierwszą opinię o tym sklepie.", source: "Opinie pochodzą od odwiedzających stronę. VaraaAi nie sprawdza, czy autorzy robili tu zakupy. Jeśli coś jest nieprawdziwe lub obraźliwe, dotknij „Zgłoś”." },
  de: { first: "Schreiben Sie die erste Bewertung zu diesem Laden.", source: "Die Bewertungen stammen von Besuchern dieser Seite. VaraaAi prüft nicht, ob sie hier eingekauft haben. Ist etwas falsch oder beleidigend, tippen Sie auf „Melden“." },
  cs: { first: "Ohodnoťte tento obchod jako první.", source: "Recenze píší návštěvníci stránky. VaraaAi neověřuje, zda v obchodě nakupovali. Pokud je něco nepravdivé nebo urážlivé, klepněte na Nahlásit." },
};

/** Reviews of a directory salon or a website template. Loaded in the browser, so the page itself stays cached. */
export function SalonReviews({ id, name, lang }: { id: string; name: string; lang: Lang }) {
  const t = id.startsWith("tpl:") ? { ...TEXT[lang], ...TEMPLATE_TEXT[lang] } : id.startsWith("food:") ? { ...TEXT[lang], ...FOOD_TEXT[lang] } : /^(shop|flea|import):/.test(id) ? { ...TEXT[lang], ...SHOP_TEXT[lang] } : TEXT[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);

  const load = useCallback(async () => {
    const data = await fetch(`/api/listing-reviews?id=${encodeURIComponent(id)}`).then((r) => (r.ok ? r.json() : null), () => null);
    if (data) setPosts(data.posts);
  }, [id]);
  useEffect(() => void load(), [load]);
  useEffect(() => {
    if (writing) dialog.current?.showModal();
  }, [writing]);

  const reviews = posts.filter((p): p is Post & { rating: number } => !p.parentId && !!p.rating).reverse();
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

  return (
    <section id="danh-gia" className="scroll-mt-24">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.title}</h2>
      <div className="mt-4 rounded-3xl border border-ink-100 bg-white p-5 sm:p-6">
        {reviews.length > 0 ? (
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <div className="text-center">
              <p className="text-5xl font-extrabold text-ink-900">{average.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</p>
              <Stars value={average} label={t.stars(Math.round(average))} className="h-5 w-5" />
              <p className="text-sm text-ink-500">{t.count(reviews.length)}</p>
            </div>
            <ul className="flex-1 space-y-1.5">
              {[5, 4, 3, 2, 1].map((n) => {
                const c = reviews.filter((r) => r.rating === n).length;
                return (
                  <li key={n} className="flex items-center gap-3 text-sm text-ink-600">
                    <span className="w-8">{n} ★</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink-100">
                      <span className="block h-full rounded-full bg-[#c79a3f]" style={{ width: `${(c / reviews.length) * 100}%` }} />
                    </span>
                    <span className="w-6 text-right">{c}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="text-ink-600">{t.first}</p>
        )}

        {sent ? (
          <p role="status" className="mt-4 text-sm font-medium text-[#8a6a2a]">
            {t.thanks}
          </p>
        ) : (
          <button type="button" onClick={() => setWriting(true)} className="mt-4 inline-flex min-h-[48px] items-center rounded-full bg-ink-900 px-6 text-sm font-semibold text-white">
            {t.write}
          </button>
        )}

        {reviews.length > 0 && (
          <ul className="mt-6 divide-y divide-ink-100 border-t border-ink-100">
            {reviews.map((r) => (
              <li key={r.id} className="py-5">
                <Entry post={r} posts={posts} depth={0} listingId={id} lang={lang} reload={load} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs leading-relaxed text-ink-500">{t.source}</p>
      </div>

      {writing && (
        <dialog
          ref={dialog}
          aria-labelledby="salon-review-title"
          onClose={() => setWriting(false)}
          className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-[#e7d9b8] bg-white p-0 text-left text-ink-900 shadow-2xl backdrop:bg-black/50"
        >
          <div className="p-6 sm:p-7">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 id="salon-review-title" className="text-xl font-bold">
                  {t.write}
                </h2>
                <p className="mt-1 font-semibold text-[#8a6a2a]">{name}</p>
              </div>
              <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink-50">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <ReviewForm
              listingId={id}
              lang={lang}
              onSent={() => {
                setSent(true);
                dialog.current?.close();
                void load();
              }}
            />
          </div>
        </dialog>
      )}
    </section>
  );
}
