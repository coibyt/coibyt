"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const LABELS: Record<string, { open: string; close: string }> = {
  vi: { open: "Chat với tiệm", close: "Đóng chat" },
  en: { open: "Chat with us", close: "Close chat" },
  fi: { open: "Keskustele kanssamme", close: "Sulje keskustelu" },
};

/** The salon's VaraaAi chat on its own website: a floating button that opens
 * the embeddable chat (/embed/<slug>/chat). The AI assistant answers when the
 * owner has it on; otherwise the message waits in the salon's inbox. The
 * chat only loads on first open, so it costs nothing until it's used. */
export function SiteChatBubble({ slug, locale, raised }: { slug: string; locale: string; raised: boolean }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const t = LABELS[locale] ?? LABELS.en;

  return (
    <div className={`fixed right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6 ${raised ? "bottom-28" : "bottom-5"}`}>
      {loaded && (
        <div
          className={`origin-bottom-right overflow-hidden rounded-3xl border border-lp-line bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] transition-all duration-300 ${
            open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
          }`}
        >
          <iframe
            src={`/embed/${slug}/chat?locale=${locale}`}
            title={t.open}
            className="block h-[min(34rem,calc(100vh-12rem))] w-[min(22.5rem,calc(100vw-2rem))] border-0"
          />
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen((o) => !o);
        }}
        aria-label={open ? t.close : t.open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink shadow-[0_18px_40px_-14px_rgb(var(--lp-accent)/0.9)] transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
