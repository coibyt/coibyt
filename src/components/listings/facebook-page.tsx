"use client";

import { useEffect, useRef, useState } from "react";
import { trackListing } from "@/components/listings/track-link";

// The salon's own Facebook page inside its profile (Facebook's official page
// embed: photos, posts, phone). Facebook sets cookies, so without consent to
// them it loads only when the visitor asks for it.
const S = {
  vi: { show: "Xem trang Facebook của tiệm", note: "Nội dung tải từ Facebook và có thể dùng cookie của Facebook." },
  en: { show: "Show the salon's Facebook page", note: "Loads from Facebook, which may use cookies." },
  fi: { show: "Näytä salongin Facebook-sivu", note: "Sisältö ladataan Facebookista, joka voi käyttää evästeitä." },
} as const;

export function FacebookPage({ id, name, href, compact, headerOnly, lang }: { id: string; name: string; href: string; compact?: boolean; headerOnly?: boolean; lang: keyof typeof S }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    // Facebook draws the page between 180 and 500 px wide.
    const measure = () => setWidth(Math.max(180, Math.min(500, Math.floor(box.current?.clientWidth ?? 340))));
    measure();
    window.addEventListener("resize", measure);
    const consent = (window as unknown as { __varaaaiConsent?: { granted: boolean } }).__varaaaiConsent;
    if (consent?.granted) setAsked(true);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // headerOnly: photo, phone and follow button without the posts, for pages not checked one by one.
  const height = compact ? 132 : headerOnly ? 300 : 640;
  const q = new URLSearchParams({
    href,
    tabs: compact || headerOnly ? "" : "timeline",
    width: String(width),
    height: String(height),
    adapt_container_width: "true",
    locale: lang === "vi" ? "vi_VN" : lang === "fi" ? "fi_FI" : "en_US",
  });

  return (
    <div ref={box} className="mt-5 w-full max-w-[500px]">
      {asked && width > 0 ? (
        <iframe
          title={`${name} – Facebook`}
          src={`https://www.facebook.com/plugins/page.php?${q}`}
          width={width}
          height={height}
          loading="lazy"
          className={`block max-w-full rounded-3xl border-0 ${headerOnly ? "" : "bg-white shadow-sm"}`}
          allow="encrypted-media; picture-in-picture; web-share"
        />
      ) : (
        <div className="rounded-3xl border border-ink-100 bg-white p-5 text-center shadow-sm">
          <button
            type="button"
            onClick={() => {
              setAsked(true);
              trackListing(`fbshow:${id}`);
            }}
            className="rounded-full bg-primary-900 px-5 py-3 text-sm font-bold text-white shadow hover:bg-primary-800"
          >
            {S[lang].show}
          </button>
          <p className="mt-2 text-xs text-ink-500">{S[lang].note}</p>
        </div>
      )}
    </div>
  );
}
