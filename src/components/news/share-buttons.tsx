"use client";

import { useState } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";

/** Share an article: the phone's own share sheet (Zalo, Messenger…),
 * Facebook, X, LinkedIn, email and copy link. */
export function ShareButtons({ url, title, label, copyLabel, copiedLabel }: { url: string; title: string; label: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const btn = "flex h-10 w-10 items-center justify-center rounded-full bg-lp-surface text-lp-ink transition-colors hover:bg-lp-line";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-lp-ink">{label}</span>
      <button
        type="button"
        className={btn}
        aria-label={label}
        onClick={() => {
          if (navigator.share) navigator.share({ title, url }).catch(() => {});
          else window.open(`https://www.facebook.com/sharer/sharer.php?u=${u}`, "_blank", "noopener");
        }}
      >
        <Share2 className="h-4 w-4" />
      </button>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener" aria-label="Facebook">
        <span className="text-sm font-black">f</span>
      </a>
      <a className={btn} href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener" aria-label="X">
        <span className="text-sm font-black">𝕏</span>
      </a>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener" aria-label="LinkedIn">
        <span className="text-xs font-black">in</span>
      </a>
      <a className={btn} href={`mailto:?subject=${t}&body=${u}`} aria-label="Email">
        <Mail className="h-4 w-4" />
      </a>
      <button
        type="button"
        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-lp-surface px-4 text-sm font-semibold text-lp-ink hover:bg-lp-line"
        onClick={() => {
          navigator.clipboard?.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}
