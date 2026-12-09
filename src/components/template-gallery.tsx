"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type GalleryShot = { src: string; caption: string; phone?: boolean };

/** The template's pictures: a cover (desktop and phone side by side), then
 * one screenshot per page of the demo. Swipe on phones, arrows and
 * thumbnails everywhere. */
export function TemplateGallery({ name, tagline, shots, coverLabel }: { name: string; tagline: string; shots: GalleryShot[]; coverLabel: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const home = shots.find((s) => !s.phone)?.src;
  const phone = shots.find((s) => s.phone)?.src;
  const slides = [{ src: home ?? shots[0]?.src ?? "", caption: coverLabel, cover: true }, ...shots.map((s) => ({ ...s, cover: false }))];

  function go(i: number) {
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const el = track.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
    setAt(n);
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-ink-100">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            setAt(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, i) => (
            <figure key={i} className="relative aspect-[16/10] w-full shrink-0 snap-center overflow-hidden">
              {s.cover ? (
                <div className="absolute inset-0 bg-gradient-to-br from-[#fbf3e4] via-[#f6ecf6] to-[#e9e1f5]">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#e8d3a6]/60 blur-3xl" />
                  <div className="absolute inset-x-[6%] top-[7%] text-center">
                    <p className="truncate font-serif text-lg font-semibold leading-tight text-ink-900 sm:text-4xl">{name}</p>
                    <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#b08a3e] sm:text-sm">{tagline}</p>
                  </div>
                  {s.src && (
                    <div className="absolute bottom-[-8%] right-[7%] w-[64%] overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5">
                      <div className="flex gap-1 border-b border-ink-100 bg-ink-50 px-2 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt={`${name}: ${coverLabel}`} className="aspect-[16/10] w-full object-cover object-top" />
                    </div>
                  )}
                  {phone && (
                    <div className="absolute bottom-[-4%] left-[16%] w-[18%] overflow-hidden rounded-[14px] border-[3px] border-ink-900 bg-ink-900 shadow-2xl sm:rounded-[20px] sm:border-[5px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={phone} alt="" className="aspect-[9/17] w-full rounded-[10px] object-cover object-top sm:rounded-[15px]" />
                    </div>
                  )}
                </div>
              ) : s.phone ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f4eee4] to-[#ece6f3]">
                  <div className="h-[92%] overflow-hidden rounded-[18px] border-[5px] border-ink-900 bg-ink-900 shadow-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={`${name}: ${s.caption}`} loading="lazy" className="h-full w-auto rounded-[13px] object-cover object-top" />
                  </div>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.src} alt={`${name}: ${s.caption}`} loading={i < 2 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover object-top" />
              )}
              {!s.cover && <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink-900/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{s.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-ink-900/70 px-2.5 py-1 text-xs font-bold text-white tabular-nums">
          {at + 1}/{slides.length}
        </span>
        {at > 0 && (
          <button type="button" aria-label="‹" onClick={() => go(at - 1)} className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-lg sm:grid">
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {at < slides.length - 1 && (
          <button type="button" aria-label="›" onClick={() => go(at + 1)} className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-lg sm:grid">
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            aria-label={s.caption}
            onClick={() => go(i)}
            className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-xl ring-2 transition sm:w-24 ${i === at ? "ring-primary-600" : "opacity-70 ring-transparent hover:opacity-100"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" loading="lazy" className={`h-full w-full object-cover object-top ${s.cover ? "scale-110 blur-[0.3px]" : ""}`} />
            {s.cover && <span className="absolute inset-0 bg-gradient-to-br from-[#e8d3a6]/40 to-transparent" />}
          </button>
        ))}
      </div>
    </div>
  );
}
