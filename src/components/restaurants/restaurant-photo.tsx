"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTRIES } from "@/lib/restaurants/names";

/** A picture shown straight from the restaurant's own website (nothing is copied to VaraaAi).
 * Without one, or when it no longer loads: a drawn plate with the kitchen's name in its own script. */
export function RestaurantPhoto({ src, alt, name, country, className = "", eager = false }: { src?: string; alt: string; name: string; country: string; className?: string; eager?: boolean }) {
  const [broken, setBroken] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // The picture may have failed before React was ready.
  useEffect(() => {
    if (img.current?.complete && !img.current.naturalWidth) setBroken(true);
  }, []);
  if (src && !broken)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img ref={img} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" onError={() => setBroken(true)} className={`h-full w-full bg-mist-100 object-cover ${className}`} />
    );
  return (
    <div aria-hidden className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-[#2e1a47] via-[#4a2a72] to-[#6b3fa0] ${className}`}>
      <span className="absolute aspect-square h-[78%] rounded-full border border-[#e8d3a6]/35" />
      <span className="absolute aspect-square h-[60%] rounded-full border border-[#e8d3a6]/20 bg-[#e8d3a6]/[0.06]" />
      <span className="relative max-w-[80%] text-center">
        <span className="block text-2xl font-bold leading-tight text-[#e8d3a6]">{COUNTRIES[country].own}</span>
        <span className="mt-1 line-clamp-2 block text-xs font-medium text-white/80">{name}</span>
      </span>
    </div>
  );
}
