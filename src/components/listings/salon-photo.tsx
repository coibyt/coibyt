"use client";

import { useEffect, useRef, useState } from "react";

// A picture on a directory salon's card, shown from the salon's own pages (nothing is copied to
// VaraaAi): the preview picture its website publishes (tools/og_photos.py), or else the header of
// its public Facebook page through Facebook's official page embed (cover photo, name, followers).
// The Facebook header loads only while the card is near the screen, so a long list stays light.
const ALT = {
  vi: (n: string) => `Ảnh từ website của ${n}`,
  en: (n: string) => `Picture from ${n}'s website`,
  fi: (n: string) => `Kuva salongin ${n} verkkosivuilta`,
  de: (n: string) => `Bild von der Website von ${n}`,
  pl: (n: string) => `Zdjęcie ze strony salonu ${n}`,
  cs: (n: string) => `Obrázek z webu salonu ${n}`,
  th: (n: string) => `รูปภาพจากเว็บไซต์ของ ${n}`,
  ja: (n: string) => `${n}の公式サイトの画像`,
} as const;
const FB_LOCALE = { vi: "vi_VN", en: "en_GB", fi: "fi_FI", de: "de_DE", pl: "pl_PL", cs: "cs_CZ", th: "th_TH" , ja: "ja_JP"} as const;

export function SalonPhoto({
  name,
  photo,
  facebook,
  lang,
  tall = false,
}: {
  name: string;
  photo?: string | null;
  facebook?: string | null;
  lang: keyof typeof ALT;
  /** Taller picture for the salon's own page. */
  tall?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [near, setNear] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(() => {
      if (el.clientWidth) setWidth(Math.max(180, Math.min(500, el.clientWidth)));
    });
    size.observe(el);
    const seen = new IntersectionObserver((entries) => setNear(entries.some((e) => e.isIntersecting)), { rootMargin: "500px" });
    seen.observe(el);
    return () => {
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  if (photo && !broken) {
    return (
      <div ref={box} className="mb-3 overflow-hidden rounded-2xl bg-mist-100">
        {/* eslint-disable-next-line @next/next/no-img-element -- shown from the salon's own website, not copied */}
        <img
          src={photo}
          alt={ALT[lang](name)}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className={`w-full object-cover ${tall ? "h-56 sm:h-72" : "h-44"}`}
        />
      </div>
    );
  }
  if (!facebook) return null;
  const q = new URLSearchParams({
    href: facebook,
    tabs: "",
    width: String(width),
    height: "240",
    small_header: "false",
    adapt_container_width: "true",
    hide_cta: "true",
    locale: FB_LOCALE[lang],
  });
  return (
    <div ref={box} className="mb-3 h-[122px] w-full max-w-[500px] overflow-hidden rounded-2xl bg-mist-100">
      {near && width > 0 && (
        <iframe
          title={`${name} – Facebook`}
          src={`https://www.facebook.com/plugins/page.php?${q}`}
          width={width}
          height={240}
          tabIndex={-1}
          aria-hidden
          // A picture only: taps go to the card's own links.
          className="pointer-events-none block border-0"
        />
      )}
    </div>
  );
}
