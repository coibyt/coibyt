"use client";

import { useEffect, useRef, useState } from "react";
import { SHOP_COUNTRIES } from "@/lib/groceries/names";

const GOLD = "#e8d3a6";

/** A drawn shelf with bottles, jars, bowls and rice bags. */
function Shelf() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <g opacity=".34">
        <path d="M0 62h320M0 176h320" strokeWidth="2.5" />
        {/* sauce bottles */}
        <path d="M22 62V30l5-8v-10h8v10l5 8v32zM22 40h18M50 62V34l5-7V18h8v9l5 7v28zM50 44h18" />
        {/* jars */}
        <path d="M84 62V38q0-5 5-5h20q5 0 5 5v24zM87 33v-7h24v7M84 46h30" />
        {/* stacked bowls */}
        <path d="M206 62h20m-26-15h32q-2 15-16 15t-16-15zm2-9h28m-30-5h32M246 62V38q0-5 5-5h16q5 0 5 5v24zm3-29v-6h20v6M284 62V30l5-8V12h8v10l5 8v32zm0-20h18" />
        {/* rice bags */}
        <path d="M20 176q-6-24 2-46l-3-10h42l-3 10q8 22 2 46zM22 130h36M31 154q9-12 18 0q-9 8-18 0z" />
        {/* leaves in a crate */}
        <path d="M246 176v-24h58v24zM246 164h58M256 152q-4-16 8-24q8 12 2 24m2 0q0-18 12-22q6 12-1 22m2 0q4-12 12-13q3 8-3 13" />
      </g>
    </svg>
  );
}

/** A picture shown straight from the store's own website (nothing is copied to VaraaAi).
 * Without one, or when it no longer loads: the drawn shelf. */
export function StorePhoto({ src, alt, name, countries, eager = false }: { src?: string; alt: string; name: string; countries: string[]; eager?: boolean }) {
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
  const own = countries.length === 1 ? SHOP_COUNTRIES[countries[0]].own : null;
  return (
    <div aria-hidden className="relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0]">
      <Shelf />
      <span className="relative mt-[8%] max-w-[76%] rounded-xl bg-[#2e1a47]/80 px-4 py-2 text-center">
        {own && <span className="block text-lg font-bold leading-tight text-[#e8d3a6]">{own}</span>}
        <span className="line-clamp-2 block text-sm font-semibold text-white">{name}</span>
      </span>
    </div>
  );
}
