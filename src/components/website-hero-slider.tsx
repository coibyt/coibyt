"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useMarket, type Market } from "@/components/website-market";
import { CalendarCheck, ChevronLeft, ChevronRight, Gift, MessageCircle, Sparkles, Star } from "lucide-react";

type Slide = {
  bg: string;
  eyebrow: string;
  title: [string, string, string]; // before, gold italic, after
  sub: string;
  main: string;
  side: string;
  chip: "booking" | "ai" | "rating";
};

const IMG = "/website-previews";
const BG = "/website-hero";

const SLIDES: Record<string, Slide[]> = {
  vi: [
    {
      bg: `${BG}/1.jpg`,
      eyebrow: "Website cho tiệm làm đẹp",
      title: ["Website ", "sang trọng", " cho tiệm của bạn"],
      sub: "Chọn một mẫu, gõ tên tiệm là xong. Ảnh đẹp, dịch vụ, giá và đặt lịch online đã có sẵn.",
      main: `${IMG}/velvet-hair-atelier.jpg`,
      side: `${IMG}/aurelia-beauty-saigon.jpg`,
      chip: "rating",
    },
    {
      bg: `${BG}/2.jpg`,
      eyebrow: "Đặt lịch online 24/7",
      title: ["Khách tự ", "đặt lịch", ", cả khi bạn đang bận"],
      sub: "Khách chọn dịch vụ, thợ, ngày giờ còn trống ngay trên website. Lịch hẹn vào thẳng VaraaAi.",
      main: `${IMG}/lumiere-spa-hanoi.jpg`,
      side: `${IMG}/velvet-hair-atelier.jpg`,
      chip: "booking",
    },
    {
      bg: `${BG}/3.jpg`,
      eyebrow: "Trợ lý AI trên website",
      title: ["AI ", "trả lời khách", " thay bạn"],
      sub: "Khách hỏi giá, hỏi dịch vụ lúc nửa đêm, trợ lý AI trả lời ngay và mời khách đặt lịch.",
      main: `${IMG}/aurelia-beauty-saigon.jpg`,
      side: `${IMG}/lumiere-spa-hanoi.jpg`,
      chip: "ai",
    },
  ],
  en: [
    {
      bg: `${BG}/1.jpg`,
      eyebrow: "Websites for beauty salons",
      title: ["A ", "luxurious", " website for your salon"],
      sub: "Pick a template, type your salon's name, done. Beautiful photos, services, prices and online booking are already in.",
      main: `${IMG}/velvet-hair-atelier-helsinki.jpg`,
      side: `${IMG}/aurelia-beauty-lounge.jpg`,
      chip: "rating",
    },
    {
      bg: `${BG}/2.jpg`,
      eyebrow: "Online booking 24/7",
      title: ["Clients ", "book themselves", ", even when you're busy"],
      sub: "They pick the service, the specialist and a free time right on your website. Bookings land straight in VaraaAi.",
      main: `${IMG}/lumiere-spa-skin.jpg`,
      side: `${IMG}/velvet-hair-atelier-helsinki.jpg`,
      chip: "booking",
    },
    {
      bg: `${BG}/3.jpg`,
      eyebrow: "AI assistant on your website",
      title: ["AI ", "answers clients", " for you"],
      sub: "Questions about prices and services at midnight? The AI assistant answers at once and invites the client to book.",
      main: `${IMG}/aurelia-beauty-lounge.jpg`,
      side: `${IMG}/lumiere-spa-skin.jpg`,
      chip: "ai",
    },
  ],
  fi: [
    {
      bg: `${BG}/1.jpg`,
      eyebrow: "Verkkosivut kauneussalongeille",
      title: ["", "Tyylikkäät", " verkkosivut salongillesi"],
      sub: "Valitse pohja, kirjoita salongin nimi, valmis. Kauniit kuvat, palvelut, hinnat ja ajanvaraus ovat valmiina.",
      main: `${IMG}/velvet-hair-atelier-helsinki.jpg`,
      side: `${IMG}/aurelia-beauty-lounge.jpg`,
      chip: "rating",
    },
    {
      bg: `${BG}/2.jpg`,
      eyebrow: "Ajanvaraus 24/7",
      title: ["Asiakkaat ", "varaavat itse", ", vaikka olet kiireinen"],
      sub: "Palvelu, tekijä ja vapaa aika valitaan suoraan sivuiltasi. Varaukset tulevat suoraan VaraaAihin.",
      main: `${IMG}/lumiere-spa-skin.jpg`,
      side: `${IMG}/velvet-hair-atelier-helsinki.jpg`,
      chip: "booking",
    },
    {
      bg: `${BG}/3.jpg`,
      eyebrow: "AI-avustaja sivuillasi",
      title: ["AI ", "vastaa asiakkaille", " puolestasi"],
      sub: "Kysymyksiä hinnoista keskiyöllä? AI-avustaja vastaa heti ja kutsuu asiakkaan varaamaan.",
      main: `${IMG}/aurelia-beauty-lounge.jpg`,
      side: `${IMG}/lumiere-spa-skin.jpg`,
      chip: "ai",
    },
  ],
};

const CHIPS: Record<string, Record<Slide["chip"], [string, string]>> = {
  vi: { booking: ["Lịch hẹn mới", "Nối mi · 14:30 hôm nay"], ai: ["Trợ lý AI", "“Dạ, gội đầu dưỡng sinh 250k ạ”"], rating: ["5.0 ★★★★★", "Khách yêu thích"] },
  en: { booking: ["New booking", "Lash lift · 14:30 today"], ai: ["AI assistant", "“Our head spa is €45”"], rating: ["5.0 ★★★★★", "Loved by clients"] },
  fi: { booking: ["Uusi varaus", "Ripsikohotus · 14:30 tänään"], ai: ["AI-avustaja", "“Päähieronta maksaa 45 €”"], rating: ["5.0 ★★★★★", "Asiakkaiden suosikki"] },
};

const CHIP_ICON = { booking: CalendarCheck, ai: MessageCircle, rating: Star };

/** The /website page's hero: three rotating banners, each a dark luxury photo
 * with the pitch on the left and real template screenshots in device frames
 * on the right; the free offer and the call to action stay underneath. */
export function WebsiteHeroSlider({
  locale,
  freeBadge,
  freeLines,
  cta,
  codeBanner,
}: {
  locale: string;
  freeBadge: string;
  /** The line under the free offer, per market (prices follow the template tab). */
  freeLines: Record<Market, string>;
  cta: string;
  codeBanner: string | null;
}) {
  const slides = SLIDES[locale] ?? SLIDES.en;
  const chips = CHIPS[locale] ?? CHIPS.en;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const market = useMarket();

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <section
      className="relative isolate overflow-hidden bg-[#140d1c] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* Backgrounds, cross-fading */}
      {slides.map((s, n) => (
        <div key={s.bg} aria-hidden className={`absolute inset-0 -z-10 transition-opacity duration-[1200ms] ${n === i ? "opacity-100" : "opacity-0"}`}>
          <Image src={s.bg} alt="" fill priority={n === 0} sizes="100vw" className={`object-cover ${n === i ? "animate-[heroZoom_9s_ease-out_forwards]" : ""}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#140d1c] via-[#140d1c]/85 to-[#140d1c]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140d1c] via-transparent to-[#140d1c]/40" />
        </div>
      ))}
      <style>{`@keyframes heroZoom{from{transform:scale(1.08)}to{transform:scale(1)}}`}</style>

      <div className="container relative max-w-6xl pb-10 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* Text */}
          <div className="relative min-h-[15.5rem] min-w-0 sm:min-h-[14rem] lg:min-h-[19rem]">
            {slides.map((s, n) => (
              <div
                key={s.eyebrow}
                aria-hidden={n !== i}
                className={`absolute inset-0 text-center transition-all duration-700 lg:text-left ${n === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
              >
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#e8d3a6]">
                  <span className="h-px w-8 bg-[#e8d3a6]/70" />
                  {s.eyebrow}
                </p>
                <h1 className="mx-auto mt-4 max-w-xl text-[2.15rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:mx-0 lg:text-[3.4rem]">
                  {s.title[0]}
                  <span className="bg-gradient-to-r from-[#f6e3b4] via-[#e0b968] to-[#c99a3f] bg-clip-text font-serif italic text-transparent">{s.title[1]}</span>
                  {s.title[2]}
                </h1>
                <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Devices */}
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[34rem] min-w-0">
            {slides.map((s, n) => {
              const ChipIcon = CHIP_ICON[s.chip];
              const [chipTitle, chipText] = chips[s.chip];
              return (
                <div key={s.eyebrow} aria-hidden className={`absolute inset-0 transition-all duration-[900ms] ${n === i ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
                  {/* Laptop-style browser */}
                  <div className="absolute left-0 top-0 w-[86%] overflow-hidden rounded-2xl border border-white/15 bg-[#1c1426] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                      <span className="ml-2 h-3.5 flex-1 rounded-full bg-white/10" />
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={s.main} alt="" fill sizes="(min-width:1024px) 460px, 80vw" className="object-cover object-top" />
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="absolute bottom-0 right-0 w-[34%] rounded-[1.6rem] border-[5px] border-[#2a2034] bg-[#2a2034] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-[#e8d3a6]/30">
                    <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem]">
                      <Image src={s.side} alt="" fill sizes="180px" className="object-cover object-[12%_0%]" />
                    </div>
                  </div>
                  {/* Floating chip */}
                  <div className="absolute bottom-[12%] left-[4%] flex max-w-[60%] items-center gap-2.5 rounded-2xl border border-white/20 bg-white/90 px-3 py-2.5 text-ink-900 shadow-xl backdrop-blur sm:px-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d9b25c] to-[#b9852d] text-white">
                      <ChipIcon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-extrabold">{chipTitle}</span>
                      <span className="block truncate text-[11px] text-ink-500">{chipText}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Offer + CTA, always visible */}
        <div className="mt-10 flex flex-col items-center gap-5 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#mau"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e9c77a] via-[#c99a3f] to-[#a87a2a] px-8 py-4 text-base font-bold text-white shadow-[0_18px_36px_-14px_rgba(201,154,63,0.95)] transition hover:brightness-110"
            >
              <Sparkles className="h-5 w-5" />
              {cta}
            </a>
            <div className="text-center sm:text-left">
              <p className="flex items-center justify-center gap-2 font-extrabold text-[#f3e2b8] sm:justify-start">
                <Gift className="h-4 w-4" />
                {freeBadge}
              </p>
              <p className="text-xs text-white/60">{freeLines[market?.market ?? "vn"]}</p>
            </div>
          </div>

          {/* Slide controls */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="‹" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" />
            </button>
            {slides.map((s, n) => (
              <button
                key={s.eyebrow}
                type="button"
                onClick={() => setI(n)}
                aria-label={`${n + 1}`}
                className={`h-1.5 rounded-full transition-all ${n === i ? "w-8 bg-[#e8d3a6]" : "w-3 bg-white/30 hover:bg-white/50"}`}
              />
            ))}
            <button type="button" onClick={() => go(1)} aria-label="›" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {codeBanner && (
          <p className="mx-auto mt-6 w-fit max-w-full rounded-full bg-emerald-400/20 px-5 py-2 text-center text-sm font-semibold text-emerald-100">✓ {codeBanner}</p>
        )}
      </div>
    </section>
  );
}
