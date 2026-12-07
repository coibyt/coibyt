"use client";

import { useEffect, useState } from "react";
import { CONSENT_KEY } from "@/lib/consent";

type W = Window & {
  fbq?: ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
  _fbq?: unknown;
  ttq?: { track: (...a: unknown[]) => void; page: () => void; load: (id: string) => void };
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
};

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadMeta(id: string) {
  const w = window as W;
  if (!w.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue!.push(args);
    } as NonNullable<W["fbq"]>;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    w.fbq = n;
    w._fbq = n;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
  w.fbq!("init", id);
  w.fbq!("track", "PageView");
}

function loadTikTok(id: string) {
  const w = window as W & { TiktokAnalyticsObject?: string; ttq?: unknown };
  if (!w.ttq) {
    w.TiktokAnalyticsObject = "ttq";
    const ttq: unknown[] & Record<string, unknown> = [] as unknown as unknown[] & Record<string, unknown>;
    const methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
    for (const m of methods) ttq[m] = (...a: unknown[]) => ttq.push([m, ...a]);
    ttq.load = (e: string) => {
      const r = "https://analytics.tiktok.com/i18n/pixel/events.js";
      const any = ttq as unknown as Record<string, Record<string, unknown>>;
      any._i = any._i || {};
      any._i[e] = [] as unknown as Record<string, unknown>;
      (any._i[e] as Record<string, unknown>)._u = r;
      any._t = any._t || {};
      any._t[e] = +new Date();
      any._o = any._o || {};
      any._o[e] = {};
      addScript(`${r}?sdkid=${e}&lib=ttq`);
    };
    (w as unknown as { ttq: unknown }).ttq = ttq;
  }
  const t = (window as W).ttq!;
  t.load(id);
  t.page();
}

function loadGoogle(id: string) {
  const w = window as W;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () {
      // gtag needs the real `arguments` object.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    addScript(`https://www.googletagmanager.com/gtag/js?id=${id}`);
    w.gtag("js", new Date());
  }
  w.gtag("config", id);
}

const EU_TZ = /^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Arctic\/)/;

/** Loads the salon's own ad pixels on its offer page — only after consent for
 * visitors in Europe — counts the visit, and reports a booking to every pixel
 * when the booking form fires "varaaai:booking". */
export function OfferTracker({
  offerId,
  preview,
  metaPixelId,
  tiktokPixelId,
  googleAdsId,
  googleAdsLabel,
  contentName,
  valueCents,
  currency,
  labels,
}: {
  offerId: string;
  preview: boolean;
  metaPixelId: string | null;
  tiktokPixelId: string | null;
  googleAdsId: string | null;
  googleAdsLabel: string | null;
  contentName: string;
  valueCents: number;
  currency: string;
  labels: { text: string; accept: string; decline: string };
}) {
  const hasPixels = !!(metaPixelId || tiktokPixelId || googleAdsId);
  const [ask, setAsk] = useState(false);
  const [granted, setGranted] = useState(false);

  // Count the visit once per browser session (no cookies, no personal data).
  useEffect(() => {
    if (preview) return;
    const key = `varaaai_offer_view_${offerId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Private mode: count anyway.
    }
    fetch("/api/offers/view", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: offerId }), keepalive: true }).catch(() => {});
  }, [offerId, preview]);

  useEffect(() => {
    if (!hasPixels) return;
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(CONSENT_KEY);
    } catch {}
    let eu = true;
    try {
      eu = EU_TZ.test(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    } catch {}
    if (choice === "all" || (choice !== "necessary" && !eu)) setGranted(true);
    else if (choice !== "necessary") setAsk(true);
  }, [hasPixels]);

  useEffect(() => {
    if (!granted || preview) return;
    const value = Math.round(valueCents) / 100;
    if (metaPixelId) {
      loadMeta(metaPixelId);
      (window as W).fbq?.("track", "ViewContent", { content_name: contentName, value, currency });
    }
    if (tiktokPixelId) {
      loadTikTok(tiktokPixelId);
      (window as W).ttq?.track("ViewContent", { content_name: contentName, value, currency });
    }
    if (googleAdsId) loadGoogle(googleAdsId);

    function onBooked(e: Event) {
      const d = (e as CustomEvent<{ valueCents: number; currency: string }>).detail;
      const v = Math.round(d.valueCents) / 100;
      const w = window as W;
      try {
        w.fbq?.("track", "Schedule", { content_name: contentName, value: v, currency: d.currency });
        w.ttq?.track("SubmitForm", { content_name: contentName, value: v, currency: d.currency });
        if (googleAdsId && googleAdsLabel)
          w.gtag?.("event", "conversion", { send_to: `${googleAdsId}/${googleAdsLabel}`, value: v, currency: d.currency, transport_type: "beacon" });
      } catch {
        // Measuring must never break a booking.
      }
    }
    window.addEventListener("varaaai:booking", onBooked);
    return () => window.removeEventListener("varaaai:booking", onBooked);
  }, [granted, preview, metaPixelId, tiktokPixelId, googleAdsId, googleAdsLabel, contentName, valueCents, currency]);

  function decide(all: boolean) {
    try {
      localStorage.setItem(CONSENT_KEY, all ? "all" : "necessary");
    } catch {}
    setAsk(false);
    setGranted(all);
  }

  if (!ask) return null;
  return (
    <div className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-md rounded-2xl border border-lp-line bg-lp-card p-4 text-sm text-lp-ink shadow-2xl sm:bottom-6">
      <p className="text-lp-muted">{labels.text}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide(false)} className="flex-1 rounded-full border border-lp-line py-2 font-semibold">
          {labels.decline}
        </button>
        <button type="button" onClick={() => decide(true)} className="flex-1 rounded-full bg-lp-accent py-2 font-semibold text-lp-accent-ink">
          {labels.accept}
        </button>
      </div>
    </div>
  );
}
