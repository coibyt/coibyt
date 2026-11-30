"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { ArrowRight, Play, RotateCcw, X } from "lucide-react";
import type { ExplainerVideo as Video } from "@/lib/explainer-videos";

/** Tells the Google tag that the video was started / watched to the end (plain events, not conversions). */
function measure(event: "video_start" | "video_complete", name: string) {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", event, { video_title: name });
  } catch {
    // Measuring must never break the page.
  }
}

/** A page's short explainer video (src/lib/explainer-videos.ts).
 *
 * On the page it is only a picture with a play button (`card`) or a small button (`pill`): nothing of the
 * video is downloaded until the visitor presses play. Then it opens over the page and plays with sound;
 * when it ends, one button leads on to the sign-up. */
export function ExplainerVideo({
  video,
  variant = "card",
  tone = "light",
  ctaHref,
  className = "",
}: {
  video: Video;
  variant?: "card" | "pill";
  /** `dark` for the pill on a dark background. */
  tone?: "light" | "dark";
  /** Where the end button goes: "#id" scrolls there, anything else is opened as a link. */
  ctaHref: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [ended, setEnded] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const started = useRef(false);

  function start() {
    // The player must exist inside this click, or phones refuse to play with sound.
    flushSync(() => {
      setEnded(false);
      setOpen(true);
    });
    void player.current?.play().catch(() => {});
  }

  function close() {
    player.current?.pause();
    setOpen(false);
  }

  function replay() {
    setEnded(false);
    const v = player.current;
    if (!v) return;
    v.currentTime = 0;
    void v.play().catch(() => {});
  }

  // No page scroll behind the player; Escape closes it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        player.current?.pause();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const frame = video.vertical
    ? "aspect-[9/16] h-[min(calc(100vh-5.5rem),calc((100vw-1.5rem)*16/9))] supports-[height:100dvh]:h-[min(calc(100dvh-5.5rem),calc((100vw-1.5rem)*16/9))]"
    : "aspect-video w-[min(calc(100vw-1.5rem),64rem,calc((100vh-5.5rem)*16/9))]";

  return (
    <>
      {variant === "card" ? (
        <button
          type="button"
          onClick={start}
          aria-label={`${video.play}: ${video.title}`}
          className={`group relative block w-full overflow-hidden rounded-[2rem] bg-[#1f182d] text-left shadow-[0_36px_70px_-34px_rgba(31,24,45,0.85)] ring-1 ring-[#e8d3a6]/70 transition hover:ring-[#e8d3a6] ${className}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={video.poster}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:aspect-video"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#1f182d] via-[#1f182d]/35 to-[#1f182d]/5" />
          <span className="absolute left-1/2 top-[33%] flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#f3dfae] via-[#d9b25c] to-[#b08a3e] text-[#1f182d] shadow-[0_18px_40px_-10px_rgba(176,138,62,0.95)] transition group-hover:scale-105 sm:h-24 sm:w-24">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#e8d3a6]/45 [animation-duration:2.4s]" />
            <Play className="relative h-7 w-7 translate-x-0.5 fill-current sm:h-9 sm:w-9" />
          </span>
          <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8d3a6]/40 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#e8d3a6] backdrop-blur">
              <Play className="h-3 w-3 fill-current" />
              {video.eyebrow}
            </span>
            <span className="mt-2 block text-lg font-bold leading-snug text-white sm:text-2xl">{video.title}</span>
            <span className="mt-1 block text-xs leading-relaxed text-white/75 sm:text-sm">{video.sub}</span>
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={start}
          className={`group inline-flex max-w-full items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-left text-sm font-bold transition ${
            tone === "dark"
              ? "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/15"
              : "bg-white text-[#7a1d55] shadow-[0_10px_24px_-14px_rgba(163,21,95,0.7)] ring-1 ring-[#f3c4dd] hover:ring-[#e0559b]"
          } ${className}`}
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f3dfae] via-[#d9b25c] to-[#b08a3e] text-[#1f182d]">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#e8d3a6]/50 [animation-duration:2.4s]" />
            <Play className="relative h-3.5 w-3.5 translate-x-px fill-current" />
          </span>
          <span className="min-w-0">{video.watch}</span>
        </button>
      )}

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[150] flex animate-fade-in items-center justify-center bg-[#120c1c]/90 px-3 pb-3 pt-14 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={video.close}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              className={`relative overflow-hidden rounded-[1.75rem] bg-black shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-[#e8d3a6]/45 ${frame}`}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={player}
                src={video.src}
                controls
                playsInline
                preload="auto"
                className="h-full w-full bg-black object-contain"
                onPlay={() => {
                  setEnded(false);
                  if (!started.current) {
                    started.current = true;
                    measure("video_start", video.name);
                  }
                }}
                onEnded={() => {
                  setEnded(true);
                  measure("video_complete", video.name);
                }}
              >
                {video.captions && <track kind="captions" src={video.captions} srcLang={video.lang} label={video.lang.toUpperCase()} />}
              </video>
              {ended && (
                <div className="absolute inset-0 flex animate-fade-in flex-col items-center justify-center gap-4 bg-[#1a1326]/88 p-6 text-center backdrop-blur-sm">
                  <a
                    href={ctaHref}
                    onClick={(e) => {
                      close();
                      if (!ctaHref.startsWith("#")) return;
                      e.preventDefault();
                      document.querySelector(ctaHref)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e3c06e] via-[#c99a3f] to-[#b08a3e] px-7 py-4 text-base font-bold text-[#1f182d] shadow-[0_18px_36px_-14px_rgba(185,133,45,0.95)] transition hover:brightness-105"
                  >
                    {video.cta}
                    <ArrowRight className="h-5 w-5" />
                  </a>
                  <button type="button" onClick={replay} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 hover:text-white">
                    <RotateCcw className="h-4 w-4" />
                    {video.replay}
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
