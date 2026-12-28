"use client";

import { useEffect, useRef, useState } from "react";
import { FacebookPage } from "@/components/listings/facebook-page";
import { TrackLink, trackListing } from "@/components/listings/track-link";

// The salon's own pages inside its profile, one tab each. Only the open tab
// is loaded, so the page stays fast on a phone.
export type SalonPage = {
  app: "facebook" | "tiktok" | "instagram" | "website";
  href: string;
  /** Address to show in the frame; a website that refuses frames has none. */
  src?: string;
  compact?: boolean;
  headerOnly?: boolean;
};

const NAME = { facebook: "Facebook", tiktok: "TikTok", instagram: "Instagram" } as const;
const T = {
  vi: { title: "Xem trang của tiệm", website: "Website", open: "Mở trong tab mới", noFrame: "Website của tiệm chỉ xem được trên trang riêng.", openSite: "Mở website của tiệm" },
  en: { title: "See the salon's pages", website: "Website", open: "Open in a new tab", noFrame: "The salon's website can only be viewed on its own page.", openSite: "Open the salon's website" },
  fi: { title: "Salongin omat sivut", website: "Verkkosivut", open: "Avaa uuteen välilehteen", noFrame: "Salongin verkkosivut näkyvät vain omalla sivullaan.", openSite: "Avaa salongin verkkosivut" },
  de: { title: "Seiten des Salons", website: "Website", open: "In neuem Tab öffnen", noFrame: "Die Website des Salons lässt sich nur auf ihrer eigenen Seite ansehen.", openSite: "Website des Salons öffnen" },
  pl: { title: "Strony salonu", website: "Strona www", open: "Otwórz w nowej karcie", noFrame: "Stronę tego salonu można zobaczyć tylko pod jej własnym adresem.", openSite: "Otwórz stronę salonu" }, cs: { title: "Stránky salonu", website: "Web", open: "Otevřít na nové kartě", noFrame: "Web tohoto salonu se dá zobrazit jen na jeho vlastní adrese.", openSite: "Otevřít web salonu" }, th: { title: "เพจและเว็บไซต์ของร้าน", website: "เว็บไซต์", open: "เปิดในแท็บใหม่", noFrame: "เว็บไซต์ของร้านนี้เปิดดูได้เฉพาะในหน้าของร้านเอง", openSite: "เปิดเว็บไซต์ของร้าน" }, ja: { title: "サロンのページ", website: "公式サイト", open: "新しいタブで開く", noFrame: "このサロンの公式サイトは、サイト上でのみご覧いただけます。", openSite: "公式サイトを開く" },
} as const;
const EVENT = { facebook: "fb", tiktok: "tt", instagram: "ig", website: "out" } as const;

export function SalonPages({ id, name, pages, lang }: { id: string; name: string; pages: SalonPage[]; lang: keyof typeof T }) {
  const t = T[lang];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const page = pages[active];

  // The icons on the area pages link to one tab: /tiem/<id>#xem-instagram
  useEffect(() => {
    const i = pages.findIndex((p) => location.hash === `#xem-${p.app}`);
    if (i < 0) return;
    setActive(i);
    section.current?.scrollIntoView();
    // Only on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const label = (p: SalonPage) => (p.app === "website" ? t.website : NAME[p.app]);

  function pick(i: number) {
    setActive(i);
    trackListing(`tab:${id}`);
  }

  return (
    <section ref={section} className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.title}</h2>
      {pages.length > 1 && (
        <div role="tablist" aria-label={t.title} className="mt-4 flex gap-0.5 overflow-x-auto rounded-2xl border border-[#e8d3a6] bg-white p-1 sm:w-fit">
          {pages.map((p, i) => (
            <button
              key={p.app}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`salon-tab-${p.app}`}
              aria-selected={i === active}
              aria-controls="salon-page"
              tabIndex={i === active ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!step) return;
                const next = (i + step + pages.length) % pages.length;
                pick(next);
                tabs.current[next]?.focus();
              }}
              className={`min-h-11 flex-1 shrink-0 whitespace-nowrap rounded-xl px-1.5 text-sm sm:px-4 font-bold transition-colors sm:flex-none ${
                i === active ? "bg-primary-900 text-white shadow" : "text-ink-600 hover:bg-mist-100"
              }`}
            >
              {label(p)}
            </button>
          ))}
        </div>
      )}
      <div id="salon-page" {...(pages.length > 1 ? { role: "tabpanel", "aria-labelledby": `salon-tab-${page.app}` } : {})}>
        {page.app === "website" && !page.src ? (
          <div className="mt-5 rounded-3xl border border-ink-100 bg-white p-5 text-center shadow-sm">
            <p className="text-sm text-ink-600">{t.noFrame}</p>
            <TrackLink href={page.href} event={`out:${id}`} external className="mt-3 inline-flex rounded-full bg-primary-900 px-5 py-3 text-sm font-bold text-white shadow hover:bg-primary-800">
              {t.openSite} ↗
            </TrackLink>
          </div>
        ) : (
          <>
            <FacebookPage
              key={page.app}
              id={id}
              name={name}
              href={page.href}
              compact={page.compact}
              headerOnly={page.headerOnly}
              embed={page.app !== "facebook" && page.src ? { app: page.app, src: page.src } : undefined}
              lang={lang}
            />
            <TrackLink href={page.href} event={`${EVENT[page.app]}:${id}`} external className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline">
              {t.open} ↗
            </TrackLink>
          </>
        )}
      </div>
    </section>
  );
}
