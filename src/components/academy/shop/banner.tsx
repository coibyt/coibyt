"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface Slide {
  id: string;
  href: string;
  image: string;
  title: string;
  text: string;
  price: string;
}

/** The big banner: one course at a time, changing by itself until someone uses it. */
export function Banner({ slides, cta, prev, next }: { slides: Slide[]; cta: string; prev: string; next: string }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const [startX, setStartX] = useState<number | null>(null);

  useEffect(() => {
    if (held || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [held, slides.length]);

  if (!slides.length) return null;
  const show = (k: number) => {
    setHeld(true);
    setI((k + slides.length) % slides.length);
  };
  const arrow = "absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1a1326]/50 text-white backdrop-blur transition hover:bg-[#1a1326]/75 sm:flex";

  return (
    <section
      aria-roledescription="carousel"
      onTouchStart={(e) => setStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = startX === null ? 0 : e.changedTouches[0].clientX - startX;
        if (Math.abs(d) > 45) show(i + (d < 0 ? 1 : -1));
        setStartX(null);
      }}
      className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-[#1a1326] sm:aspect-[21/8] lg:aspect-[3/1]"
    >
      {slides.map((c, k) => (
        <div key={c.id} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "" : "pointer-events-none opacity-0"}`}>
          <Image src={c.image} alt="" fill priority={k === 0} sizes="(min-width: 1280px) 1250px, 100vw" className="object-cover object-[75%_center]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1326] via-[#1a1326]/55 to-transparent sm:bg-gradient-to-r sm:via-[#1a1326]/75" />
          <div className="absolute inset-x-0 bottom-0 p-5 pb-9 text-white sm:inset-y-0 sm:right-auto sm:flex sm:w-[58%] sm:flex-col sm:justify-center sm:pb-5 sm:pl-20 lg:w-1/2">
            <h2 className="text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.6rem]">{c.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-[15px] leading-snug text-white/85 sm:mt-3 sm:text-lg">{c.text}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-5">
              <Link href={c.href} tabIndex={k === i ? 0 : -1} className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-6 text-[15px] font-extrabold text-primary-900 transition hover:brightness-105">
                {cta}
              </Link>
              <span className="text-[15px] font-bold text-[#f0d9a0]">{c.price}</span>
            </p>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => show(i - 1)} aria-label={prev} className={`${arrow} left-4`}>
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" onClick={() => show(i + 1)} aria-label={next} className={`${arrow} right-4`}>
        <ChevronRight className="h-6 w-6" />
      </button>
      <div className="absolute inset-x-0 bottom-2 flex justify-center">
        {slides.map((c, k) => (
          <button key={c.id} type="button" onClick={() => show(k)} aria-label={c.title} aria-current={k === i} className="px-1 py-2">
            <span className={`block h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-[#e8d3a6]" : "w-1.5 bg-white/50"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
