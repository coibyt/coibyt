"use client";

import { useEffect, useRef, useState } from "react";
import { KINDS } from "@/lib/flea/names";
import type { Lang } from "@/lib/flea/types";

/** A drawn flea-market table: clothes on a rail, a lamp, a chair, books, a bicycle. */
function Stall() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" stroke="#e8d3a6" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <g opacity=".34">
        <path d="M0 182h320" strokeWidth="2.5" />
        {/* rail with clothes */}
        <path d="M14 22h132M22 22v160M138 22v160" strokeWidth="2" />
        <path d="M46 22v7l-14 9 5 10 5-3v35h22V45l5 3 5-10-14-9-7 5zM88 22v7l-9 6 4 14-8 38h32l-8-38 4-14-9-6-6 4zM122 22v8h-9l-3 58h9l4-38 4 38h9l-3-58h-11" />
        {/* lamp and picture frame */}
        <path d="M184 60l10-32h22l10 32zM205 60v26m-12 0h24M250 24h46v36h-46zM256 30h34v24h-34zM262 48l8-9 7 7 4-4 7 6" />
        {/* table with books, cup, plates */}
        <path d="M172 100h140M180 100v82M304 100v82" strokeWidth="2" />
        <path d="M184 100V88h28v12M188 88v-6h26v6M236 100V88h14v12zM250 91q7 0 7 4t-7 3M268 98h34M271 94h28M274 90h22" />
        {/* bicycle under the table */}
        <circle cx="214" cy="164" r="17" />
        <circle cx="272" cy="164" r="17" />
        <path d="M214 164l14-28h32l12 28M228 136l16 28h-30M244 164l16-28M224 130h9M260 136l-3-9h9" />
        {/* boxes */}
        <path d="M36 182v-34h46v34zM36 148l8-8h46v34l-8 8M59 148v12h8v-12M96 182v-22h32v22" />
      </g>
    </svg>
  );
}

/** A picture shown straight from the shop's own website (nothing is copied to VaraaAi).
 * Without one, or when it no longer loads: the drawn stall. */
export function FleaPhoto({ src, alt, name, kind, lang, eager = false }: { src?: string; alt: string; name: string; kind: string; lang: Lang; eager?: boolean }) {
  const [broken, setBroken] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // The picture may have failed before React was ready.
  useEffect(() => {
    if (img.current?.complete && !img.current.naturalWidth) setBroken(true);
  }, []);
  if (src && !broken)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img ref={img} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="h-full w-full bg-mist-100 object-cover" />
    );
  return (
    <div aria-hidden className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0]">
      <Stall />
      <span className="relative max-w-[78%] rounded-xl bg-[#2e1a47]/85 px-4 py-2 text-center">
        <span className="line-clamp-2 block text-sm font-semibold text-white">{name}</span>
        <span className="block text-xs text-[#e8d3a6]">{KINDS[kind].name[lang]}</span>
      </span>
    </div>
  );
}
