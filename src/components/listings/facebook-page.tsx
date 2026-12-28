"use client";

import { useEffect, useRef, useState } from "react";
import { trackListing } from "@/components/listings/track-link";

// The salon's own Facebook, TikTok or Instagram page (their official embeds:
// photos, posts, phone) or website inside its profile. They set cookies, so without consent to
// them it loads only when the visitor asks for it.
const S = {
  vi: { show: "Xem trang Facebook của tiệm", note: "Nội dung tải từ Facebook và có thể dùng cookie của Facebook." },
  en: { show: "Show the salon's Facebook page", note: "Loads from Facebook, which may use cookies." },
  fi: { show: "Näytä salongin Facebook-sivu", note: "Sisältö ladataan Facebookista, joka voi käyttää evästeitä." },
  de: { show: "Facebook-Seite des Salons anzeigen", note: "Der Inhalt wird von Facebook geladen, das Cookies verwenden kann." },
  pl: { show: "Pokaż stronę salonu na Facebooku", note: "Treść wczytuje się z Facebooka, który może używać plików cookie." }, cs: { show: "Zobrazit facebookovou stránku salonu", note: "Obsah se načítá z Facebooku, který může používat cookies." }, th: { show: "ดูเพจ Facebook ของร้าน", note: "เนื้อหาโหลดจาก Facebook ซึ่งอาจใช้คุกกี้" }, ja: { show: "サロンのFacebookページを表示", note: "内容はFacebookから読み込まれ、Cookieが使用される場合があります。" },
  fr: { show: "Afficher la page Facebook du salon", note: "Le contenu vient de Facebook, qui peut utiliser des cookies." },
} as const;
const SITE = {
  vi: { show: "Xem website của tiệm", note: "Nội dung tải từ website của tiệm và có thể dùng cookie." },
  en: { show: "Show the salon's website", note: "Loads from the salon's website, which may use cookies." },
  fi: { show: "Näytä salongin verkkosivut", note: "Sisältö ladataan salongin verkkosivuilta, jotka voivat käyttää evästeitä." },
  de: { show: "Website des Salons anzeigen", note: "Der Inhalt wird von der Website des Salons geladen, die Cookies verwenden kann." },
  pl: { show: "Pokaż stronę internetową salonu", note: "Treść wczytuje się ze strony salonu, która może używać plików cookie." }, cs: { show: "Zobrazit web salonu", note: "Obsah se načítá z webu salonu, který může používat cookies." }, th: { show: "ดูเว็บไซต์ของร้าน", note: "เนื้อหาโหลดจากเว็บไซต์ของร้าน ซึ่งอาจใช้คุกกี้" }, ja: { show: "サロンの公式サイトを表示", note: "内容はサロンのサイトから読み込まれ、Cookieが使用される場合があります。" },
  fr: { show: "Afficher le site du salon", note: "Le contenu vient du site du salon, qui peut utiliser des cookies." },
} as const;

/** For a restaurant (id "food-…"). */
const FOOD: Partial<Record<keyof typeof S, { show: string; loading: string }>> = {
  vi: { show: "Xem trang Facebook của quán", loading: "Đang tải trang của quán…" },
  en: { show: "Show the restaurant's Facebook page", loading: "Loading the restaurant's page…" },
  fi: { show: "Näytä ravintolan Facebook-sivu", loading: "Ladataan ravintolan sivua…" },
  pl: { show: "Pokaż stronę restauracji na Facebooku", loading: "Wczytywanie strony restauracji…" },
  de: { show: "Facebook-Seite des Restaurants zeigen", loading: "Seite des Restaurants wird geladen…" },
  cs: { show: "Zobrazit facebookovou stránku restaurace", loading: "Načítání stránky restaurace…" },
  fr: { show: "Afficher la page Facebook du restaurant", loading: "Chargement de la page du restaurant…" },
};

/** For a grocery store (id "shop-…"). */
const SHOP: typeof FOOD = {
  vi: { show: "Xem trang Facebook của cửa hàng", loading: "Đang tải trang của cửa hàng…" },
  en: { show: "Show the store's Facebook page", loading: "Loading the store's page…" },
  fi: { show: "Näytä kaupan Facebook-sivu", loading: "Ladataan kaupan sivua…" },
  pl: { show: "Pokaż stronę sklepu na Facebooku", loading: "Wczytywanie strony sklepu…" },
  de: { show: "Facebook-Seite des Ladens zeigen", loading: "Seite des Ladens wird geladen…" },
  cs: { show: "Zobrazit facebookovou stránku obchodu", loading: "Načítání stránky obchodu…" },
};

const LOADING = { vi: "Đang tải trang của tiệm…", en: "Loading the salon's page…", fi: "Ladataan salongin sivua…", de: "Seite des Salons wird geladen…", pl: "Wczytywanie strony salonu…", cs: "Načítání stránky salonu…", th: "กำลังโหลดเพจของร้าน…", ja: "サロンのページを読み込んでいます…", fr: "Chargement de la page du salon…" } as const;

export function FacebookPage({ id, name, href, compact, headerOnly, embed, lang }: { id: string; name: string; href: string; compact?: boolean; headerOnly?: boolean; embed?: { app: "tiktok" | "instagram" | "website"; src: string }; lang: keyof typeof S }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [asked, setAsked] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Facebook draws the page between 180 and 500 px wide.
    const el = box.current;
    const watch = new ResizeObserver(() => {
      if (el?.clientWidth) setWidth(Math.max(180, Math.min(500, el.clientWidth)));
    });
    if (el) watch.observe(el);
    const consent = (window as unknown as { __varaaaiConsent?: { granted: boolean } }).__varaaaiConsent;
    if (consent?.granted) setAsked(true);
    return () => watch.disconnect();
  }, []);

  // headerOnly: photo, phone and follow button without the posts, for pages not checked one by one.
  const height = embed ? { tiktok: 520, instagram: 400, website: 640 }[embed.app] : compact ? 132 : headerOnly ? 300 : 640;
  const q = new URLSearchParams({
    href,
    tabs: compact || headerOnly ? "" : "timeline",
    width: String(width),
    height: String(height),
    adapt_container_width: "true",
    locale: lang === "vi" ? "vi_VN" : lang === "fi" ? "fi_FI" : lang === "de" ? "de_DE" : lang === "pl" ? "pl_PL" : lang === "cs" ? "cs_CZ" : lang === "th" ? "th_TH" : lang === "ja" ? "ja_JP" : "en_US",
  });

  const site = embed?.app === "website";
  const app = embed ? { tiktok: "TikTok", instagram: "Instagram", website: "Website" }[embed.app] : "Facebook";
  const named = (text: string) => text.replaceAll("Facebook", app);
  const food = id.startsWith("food-") ? FOOD[lang] : id.startsWith("shop-") ? SHOP[lang] : undefined;
  const text = site ? SITE[lang] : { ...S[lang], ...(food ? { show: food.show } : {}) };

  return (
    <div ref={box} className={`mt-5 w-full ${site ? "" : "max-w-[500px]"}`}>
      {asked && width > 0 ? (
        <div className="relative">
        {!loaded && (
          <p role="status" className="pointer-events-none absolute inset-x-0 top-16 z-10 animate-pulse text-center text-sm font-medium text-ink-500">
            {food?.loading ?? LOADING[lang]}
          </p>
        )}
        <iframe
          onLoad={() => setLoaded(true)}
          title={`${name} – ${app}`}
          src={embed ? embed.src : `https://www.facebook.com/plugins/page.php?${q}`}
          width={site ? "100%" : width}
          height={height}
          // The salon's website may not take over this tab; a tap may still open a new one.
          {...(site ? { sandbox: "allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox", referrerPolicy: "strict-origin-when-cross-origin" as const } : {})}
          loading="lazy"
          className={`block max-w-full rounded-3xl border-0 ${headerOnly ? "" : "bg-white shadow-sm"}`}
          allow="encrypted-media; picture-in-picture; web-share"
        />
        </div>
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
            {named(text.show)}
          </button>
          <p className="mt-2 text-xs text-ink-500">{named(text.note)}</p>
        </div>
      )}
    </div>
  );
}
