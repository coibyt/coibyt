"use client";

import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { clock } from "@/lib/video/clock";

type Props = { src: string; poster: string; captions: string; title: string; chapters: { t: number; title: string }[]; heading: string; jump: string };

/** The film with its chapter list: a click on a chapter plays from there. `#t=45` in the address opens at that second. */
export function VideoPlayer({ src, poster, captions, title, chapters, heading, jump }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  const play = (t: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = t;
    void v.play().catch(() => {});
    v.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useEffect(() => {
    const m = /[#&]t=(\d+)/.exec(window.location.hash);
    if (m && ref.current) ref.current.currentTime = Number(m[1]);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-7">
      <div className="overflow-hidden rounded-2xl bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-[#e8d3a6]/40 sm:rounded-3xl">
        <video ref={ref} controls playsInline preload="none" poster={poster} aria-label={title} className="aspect-video w-full">
          <source src={src} type="video/mp4" />
          {/* The film already shows its words on screen, so the track is there for whoever turns it on. */}
          <track kind="captions" src={captions} srcLang="vi" label="Tiếng Việt" />
        </video>
      </div>
      <nav aria-label={heading} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10 sm:rounded-3xl sm:p-4 lg:max-h-[28rem] lg:overflow-y-auto lg:[scrollbar-color:rgba(255,255,255,0.3)_transparent] lg:[scrollbar-width:thin]">
        <h2 className="px-2 pb-2 pt-1 text-sm font-extrabold text-[#e8d3a6]">{heading}</h2>
        <ol lang="vi">
          {chapters.map((c) => (
            <li key={c.t}>
              <button type="button" onClick={() => play(c.t)} aria-label={`${c.title}. ${jump.replace("{t}", clock(c.t))}`} className="group flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left text-[15px] leading-snug text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8d3a6]">
                <span className="flex w-[4.25rem] shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[#e8d3a6]">
                  <Play className="h-3 w-3 fill-current" aria-hidden />
                  {clock(c.t)}
                </span>
                {c.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
