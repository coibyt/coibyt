"use client";

import { useEffect, useState } from "react";
import { Gift } from "lucide-react";

export interface VisitorOffer {
  percent: number;
  name: string;
  /** Last appointment day, "yyyy-MM-dd". */
  until: string;
  expired: boolean;
}

/** The offer from the salon's email this visitor clicked through, if any. */
export function useCampaignOffer(businessSlug: string, skip = false) {
  const [offer, setOffer] = useState<VisitorOffer | null>(null);
  useEffect(() => {
    if (skip) return;
    let live = true;
    fetch(`/api/bookings/campaign-offer?business=${encodeURIComponent(businessSlug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && d?.offer && setOffer(d.offer))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [businessSlug, skip]);
  return offer;
}

/** "23/12" or "23.12.", without timezone surprises. */
export function offerDay(until: string, locale: string) {
  const [, m, d] = until.split("-").map(Number);
  if (locale === "vi") return `${d}/${m}`;
  if (locale === "fi") return `${d}.${m}.`;
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${until}T12:00:00Z`));
}

export function CampaignOfferNote({ offer, locale, className = "" }: { offer: VisitorOffer; locale: string; className?: string }) {
  const day = offerDay(offer.until, locale);
  const pct = offer.percent;
  const text = offer.expired
    ? locale === "vi"
      ? [`Ưu đãi giảm ${pct}% đã hết hạn`, `Ưu đãi áp dụng đến ${day}. Bạn vẫn đặt lịch được với giá thường.`]
      : locale === "fi"
        ? [`${pct} % alennus on päättynyt`, `Etu oli voimassa ${day} asti. Voit silti varata ajan normaalihintaan.`]
        : [`The ${pct}% offer has ended`, `It was valid until ${day}. You can still book at the usual price.`]
    : locale === "vi"
      ? [`Bạn được giảm ${pct}%`, `Tự động trừ cho mọi dịch vụ, với lịch làm đến hết ${day}. Không cần nhập mã.`]
      : locale === "fi"
        ? [`Saat ${pct} % alennuksen`, `Vähennetään kaikista palveluista, kun aikasi on viimeistään ${day} Koodia ei tarvita.`]
        : [`You get ${pct}% off`, `Taken off every service for appointments up to ${day}. No code needed.`];
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl p-4 ring-1 ${
        offer.expired ? "bg-mist-50 text-ink-700 ring-ink-100" : "bg-gradient-to-r from-[#fffaf0] to-[#f8eedb] text-ink-900 ring-[#ecd9ad]"
      } ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#b08a3e] shadow-sm">
        <Gift className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-bold">{text[0]}</span>
        <span className="block text-sm text-ink-700">{text[1]}</span>
      </span>
    </div>
  );
}

/** On the salon's page and service list. */
export function CampaignOfferBanner({ businessSlug, locale, className }: { businessSlug: string; locale: string; className?: string }) {
  const offer = useCampaignOffer(businessSlug);
  return offer ? <CampaignOfferNote offer={offer} locale={locale} className={className} /> : null;
}
