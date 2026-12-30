"use client";

import { useEffect, useState } from "react";
import { PlayCircle, Youtube } from "lucide-react";
import { trackListing } from "@/components/listings/track-link";
import type { ShopVideos } from "@/lib/shop-videos";

const S = {
  vi: { title: "Video YouTube của tiệm", play: "Phát video", note: "Video tải từ YouTube khi bạn bấm phát, YouTube có thể dùng cookie.", all: "Xem kênh YouTube" },
  en: { title: "Their videos on YouTube", play: "Play video", note: "A video loads from YouTube when you press play; YouTube may use cookies.", all: "Open the YouTube channel" },
  fi: { title: "Videot YouTubessa", play: "Toista video", note: "Video ladataan YouTubesta, kun painat toistoa. YouTube voi käyttää evästeitä.", all: "Avaa YouTube-kanava" },
  pl: { title: "Filmy na YouTube", play: "Odtwórz film", note: "Film wczytuje się z YouTube po naciśnięciu przycisku; YouTube może używać plików cookie.", all: "Otwórz kanał YouTube" },
  fr: { title: "Leurs vidéos sur YouTube", play: "Lire la vidéo", note: "La vidéo est chargée depuis YouTube quand vous la lancez ; YouTube peut utiliser des cookies.", all: "Ouvrir la chaîne YouTube" },
  de: { title: "Videos auf YouTube", play: "Video abspielen", note: "Das Video wird erst beim Abspielen von YouTube geladen; YouTube kann Cookies verwenden.", all: "YouTube-Kanal öffnen" },
  cs: { title: "Videa na YouTube", play: "Přehrát video", note: "Video se načte z YouTube až po spuštění; YouTube může používat cookies.", all: "Otevřít kanál YouTube" },
  th: { title: "วิดีโอของร้านบน YouTube", play: "เล่นวิดีโอ", note: "วิดีโอจะโหลดจาก YouTube เมื่อคุณกดเล่น YouTube อาจใช้คุกกี้", all: "เปิดช่อง YouTube" },
  ja: { title: "サロンのYouTube動画", play: "動画を再生", note: "再生ボタンを押すとYouTubeから動画が読み込まれます。YouTubeはCookieを使用する場合があります。", all: "YouTubeチャンネルを開く" },
} as const;

/** A group of the place's own videos. Nothing comes from YouTube before the visitor has agreed to cookies or pressed play. */
export function ChannelVideos({ id, lang, from }: { id: string; lang: keyof typeof S; from: ShopVideos }) {
  const [on, setOn] = useState<string | null>(null);
  const [thumbs, setThumbs] = useState(false);
  useEffect(() => {
    setThumbs(!!(window as unknown as { __varaaaiConsent?: { granted: boolean } }).__varaaaiConsent?.granted);
  }, []);
  const t = S[lang];
  return (
    <section>
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.title}</h2>
      <ul className={`mt-4 grid gap-4 ${from.videos.length > 1 ? "sm:grid-cols-2" : "max-w-2xl"}`}>
        {from.videos.map(([v, title]) => (
          <li key={v} className="min-w-0">
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 to-primary-900 ring-1 ring-ink-100">
              {on === v ? (
                <iframe src={`https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full border-0" />
              ) : (
                <button type="button" aria-label={`${t.play}: ${title}`} onClick={() => { setOn(v); trackListing(`video:${id}`); }} className="group absolute inset-0 grid w-full place-items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {thumbs && <img src={`https://i.ytimg.com/vi/${v}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-primary-900/80 text-[#e8d3a6] shadow-lg transition group-hover:scale-105">
                    <PlayCircle className="h-9 w-9" aria-hidden />
                  </span>
                </button>
              )}
            </div>
            <p className="mt-2 line-clamp-2 break-words text-sm font-semibold text-ink-900">{title}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-500">{t.note}</p>
      <a href={from.url} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-900 underline decoration-[#e8d3a6] decoration-2 underline-offset-4">
        <Youtube className="h-5 w-5 text-[#b08a3e]" aria-hidden /> {t.all}: {from.name}
      </a>
    </section>
  );
}
