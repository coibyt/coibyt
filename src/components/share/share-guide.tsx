"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { shareStrings } from "@/lib/share/strings";

/** Where each part of the page starts in the film, in seconds, in the order of `guideParts`. */
const STARTS = {
  fi: [5.3, 10.6, 22.0, 28.0, 34.8, 46.3, 57.2, 66.7, 86.7, 93.4],
  en: [4.4, 10.0, 20.1, 25.9, 31.5, 41.6, 51.2, 59.4, 77.4, 83.0],
  vi: [4.8, 10.8, 21.4, 27.3, 33.1, 43.9, 55.0, 63.9, 80.4, 85.2],
};
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

/** Three short steps and a film of this very page in use (vertical, with sound and captions);
 * a tap on a part jumps to it. */
export function ShareGuide({ locale }: { locale: string }) {
  const s = shareStrings(locale);
  const lang = locale === "vi" || locale === "fi" ? locale : "en";
  const film = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(-1);
  const starts = STARTS[lang];
  const jump = (at: number) => {
    const v = film.current;
    if (!v) return;
    v.scrollIntoView({ behavior: "smooth", block: "center" });
    const go = () => {
      v.currentTime = at;
    };
    if (v.readyState >= 1) go();
    else v.addEventListener("loadedmetadata", go, { once: true });
    v.play().catch(() => {});
  };
  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{s.guideTitle}</h2>
      <ol className="mt-4 space-y-3">
        {s.guideSteps.map((text, i) => (
          <li key={i} className="flex items-start gap-3 text-[16px] leading-snug text-ink-800">
            <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-700 text-sm font-bold text-white">{i + 1}</span>
            <span className="pt-1">{text}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid items-start gap-5 sm:grid-cols-[300px_1fr]">
        <video
          ref={film}
          controls
          playsInline
          preload="none"
          poster={`/share/share-howto-cover-${lang}.jpg`}
          src={`/share/share-howto-${lang}.mp4`}
          aria-label={s.guideVideo}
          onTimeUpdate={(e) => {
            const at = e.currentTarget.currentTime;
            setNow(starts.reduce((k, x, i) => (at >= x ? i : k), -1));
          }}
          className="mx-auto aspect-[9/16] w-full max-w-[360px] rounded-3xl bg-primary-900 object-cover shadow-card"
        />
        <div>
          <p className="text-[15px] font-bold text-ink-900">{s.guideWatch}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-1">
            {s.guideParts.map((name, i) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => jump(starts[i])}
                  className={`flex min-h-[48px] w-full items-center gap-2 rounded-2xl px-3 py-2 text-left text-sm font-semibold leading-tight ring-1 ${now === i ? "bg-primary-700 text-white ring-primary-700" : "bg-ink-50 text-ink-800 ring-ink-100"}`}
                >
                  <Play aria-hidden className="h-4 w-4 shrink-0" />
                  <span className="flex-1">{name}</span>
                  <span className="text-xs tabular-nums opacity-70">{clock(starts[i])}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
