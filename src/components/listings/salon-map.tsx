"use client";

import { useState } from "react";
import { trackListing } from "@/components/listings/track-link";

// "Show map & Google reviews" on a directory salon card: opens Google's own
// map of the salon (its place card shows the rating, the review count and a
// link to the reviews and photos) right on the page, so a visitor can look
// before leaving for the salon's own booking page. The map loads only when
// asked for. With NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY set it uses the official
// Maps Embed API (free, needs a key); without it, Google's keyless embed.
const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;

const T = {
  fi: { show: "Näytä kartta ja Google-arvostelut", hide: "Piilota kartta", open: "Avaa Google Mapsissa" },
  en: { show: "Show map & Google reviews", hide: "Hide map", open: "Open in Google Maps" },
  vi: { show: "Xem bản đồ & đánh giá Google", hide: "Ẩn bản đồ", open: "Mở Google Maps" },
} as const;

export function SalonMap({ id, name, address, lang }: { id: string; name: string; address: string; lang: "fi" | "en" | "vi" }) {
  const [open, setOpen] = useState(false);
  const t = T[lang];
  const q = encodeURIComponent(`${name}, ${address}`);
  const src = KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${KEY}&q=${q}&language=${lang}`
    : `https://maps.google.com/maps?q=${q}&hl=${lang}&z=16&output=embed`;
  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => {
          if (!open) trackListing(`map:${id}`);
          setOpen(!open);
        }}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full bg-mist-100 px-3.5 py-1.5 text-sm font-semibold text-primary-700 hover:bg-primary-50"
      >
        <span aria-hidden>{open ? "▴" : "📍"}</span>
        {open ? t.hide : t.show}
      </button>
      {open && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-ink-100">
          <iframe
            title={`${name} – Google Maps`}
            src={src}
            className="h-72 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${q}`}
            target="_blank"
            rel="nofollow noopener noreferrer"
            onClick={() => trackListing(`gmaps:${id}`)}
            className="block bg-white px-4 py-2 text-right text-xs font-semibold text-primary-700 hover:underline"
          >
            {t.open} ↗
          </a>
        </div>
      )}
    </div>
  );
}
