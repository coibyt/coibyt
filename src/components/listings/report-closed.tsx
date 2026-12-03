"use client";

import { useState } from "react";
import { trackListing } from "@/components/listings/track-link";

const TEXT = {
  vi: { ask: "Tiệm này đã đóng cửa? Báo cho chúng tôi", thanks: "Cảm ơn bạn. Chúng tôi sẽ kiểm tra lại tiệm này." },
  en: { ask: "Has this salon closed? Let us know", thanks: "Thank you. We'll check this salon." },
  fi: { ask: "Onko salonki lopettanut? Ilmoita meille", thanks: "Kiitos. Tarkistamme tämän salongin tiedot." },
} as const;

/** Counts "closed:<listing id>". A report hides nothing by itself. */
export function ReportClosed({ id, lang }: { id: string; lang: "vi" | "en" | "fi" }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <p role="status" className="mt-4 text-sm font-medium text-[#8a6a2a]">
        {TEXT[lang].thanks}
      </p>
    );
  return (
    <button
      type="button"
      onClick={() => {
        trackListing(`closed:${id}`);
        setSent(true);
      }}
      className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-600 hover:border-[#b08a3e] hover:text-ink-900"
    >
      {TEXT[lang].ask}
    </button>
  );
}
