"use client";

import { useEffect, useRef, useState } from "react";
import type { SalonAdsPage } from "@/lib/salon-ads";
import { CONSENT_SAVED_EVENT, storedConsent, type ConsentChoice } from "@/lib/consent";
import { salonAdsKey, salonTagsOrigin } from "@/lib/salon-ads-consent";

const T = {
  vi: {
    text: (s: string) => `${s} muốn dùng cookie của Meta và Google để hiện quảng cáo của tiệm cho bạn trên Facebook, Instagram và Google. Bạn đồng ý không?`,
    yes: "Đồng ý",
    no: "Không, cảm ơn",
    settings: "Cài đặt cookie",
  },
  en: {
    text: (s: string) => `${s} would like to use Meta and Google cookies to show you the salon's ads on Facebook, Instagram and Google. Is that OK?`,
    yes: "Yes, that's OK",
    no: "No, thanks",
    settings: "Cookie settings",
  },
  fi: {
    text: (s: string) => `${s} haluaisi käyttää Metan ja Googlen evästeitä näyttääkseen sinulle salongin mainoksia Facebookissa, Instagramissa ja Googlessa. Sopiiko tämä?`,
    yes: "Sopii",
    no: "Ei kiitos",
    settings: "Evästeasetukset",
  },
};

/** One salon's ad tags on a page its client opened, only after a yes that names the salon.
 * `withBanner`: the page also has VaraaAi's own cookie card; while that one is asking, it
 * mentions the salon too (data-salon-ads) and its answer counts for both, so nobody is asked twice. */
export function SalonAds({ id, name, from, locale, withBanner }: { id: string; name: string; from: SalonAdsPage; locale: string; withBanner: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let mine: string | null = null;
    try {
      mine = localStorage.getItem(salonAdsKey(id));
    } catch {
      return; // Storage blocked: the answer could not be kept, so nothing loads.
    }
    if (mine === "yes" || mine === "no") setAnswer(mine);
    else {
      const general = storedConsent();
      if (general === "all" || (general === null && !withBanner)) setAsk(true);
    }
    const onSaved = (e: Event) => keep((e as CustomEvent<ConsentChoice>).detail === "all" ? "yes" : "no");
    if (withBanner) window.addEventListener(CONSENT_SAVED_EVENT, onSaved);
    return () => window.removeEventListener(CONSENT_SAVED_EVENT, onSaved);
    function keep(a: "yes" | "no") {
      try {
        localStorage.setItem(salonAdsKey(id), a);
      } catch {}
      setAnswer(a);
      setAsk(false);
    }
  }, [id, withBanner]);

  // A booking made on this page (booking-widget.tsx): the frame tells the tags.
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const onBooked = (e: Event) => {
      const d = (e as CustomEvent<{ valueCents: number; currency: string }>).detail;
      frame.current?.contentWindow?.postMessage({ type: "salon-booked", value: Math.round(d.valueCents) / 100, currency: d.currency }, salonTagsOrigin());
    };
    window.addEventListener("varaaai:booking", onBooked);
    return () => window.removeEventListener("varaaai:booking", onBooked);
  }, []);

  const decide = (a: "yes" | "no") => {
    try {
      localStorage.setItem(salonAdsKey(id), a);
    } catch {}
    setAnswer(a);
    setAsk(false);
  };

  return (
    <>
      <span hidden data-salon-ads={name} />
      {answer === "yes" && <iframe ref={frame} data-salon-tags src={`${salonTagsOrigin()}/api/salon-tags?b=${id}&from=${from}`} title="" aria-hidden tabIndex={-1} referrerPolicy="no-referrer" className="hidden" />}
      {!withBanner && answer && !ask && (
        <p className="pb-6 text-center text-xs text-ink-500">
          <button type="button" onClick={() => setAsk(true)} className="min-h-[44px] px-3 underline underline-offset-2">
            {t.settings}
          </button>
        </p>
      )}
      {ask && (
        <div role="dialog" aria-label={t.settings} className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-3xl border border-ink-100 bg-white p-5 text-left shadow-2xl">
          <p className="text-sm leading-relaxed text-ink-800">{t.text(name)}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {(["no", "yes"] as const).map((a) => (
              <button key={a} type="button" onClick={() => decide(a)} className="min-h-[48px] rounded-full border-2 border-[#3b1d2e] px-3 text-sm font-bold text-[#3b1d2e]">
                {t[a]}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
