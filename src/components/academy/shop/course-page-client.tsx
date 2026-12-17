"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { shopStrings } from "@/lib/academy/shop-strings";

/** Long text cut to a few lines until someone asks for the rest. The whole text is always in the page. */
export function ReadMore({ locale, children }: { locale: string; children: React.ReactNode }) {
  const s = shopStrings(locale);
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={open ? "" : "max-h-56 overflow-hidden [mask-image:linear-gradient(#000_65%,transparent)]"}>{children}</div>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="mt-1 min-h-[44px] text-[15px] font-bold text-primary-600 hover:underline">
        {open ? s.readLess : s.readMore}
      </button>
    </>
  );
}

/** Phones: the price and the button along the bottom once the card with the same button (`watch`, its id) is scrolled past. */
export function BuyBar({ price, note, href, label, watch }: { price: string; note: string | null; href: string; label: string; watch: string }) {
  const [on, setOn] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const card = document.getElementById(watch);
    if (!card) return;
    const seen = new IntersectionObserver(([e]) => setOn(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(card);
    return () => seen.disconnect();
  }, [watch]);
  // The floating chat and gift buttons move up while the bar is there.
  useEffect(() => {
    if (!on || !bar.current?.offsetHeight) return;
    const root = document.documentElement;
    root.dataset.installBar = "1";
    return () => {
      delete root.dataset.installBar;
    };
  }, [on]);
  return (
    <div
      ref={bar}
      inert={!on}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-popover transition-transform duration-300 lg:hidden ${on ? "" : "translate-y-full"}`}
    >
      <div className="flex items-center gap-4">
        <p className="shrink-0 leading-tight">
          <span className="block text-xl font-extrabold text-primary-600">{price}</span>
          {note && <span className="text-[13px] font-semibold text-ink-400">{note}</span>}
        </p>
        <Link href={href} className="flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-primary-500 px-4 text-[15px] font-extrabold text-white">
          {label}
        </Link>
      </div>
    </div>
  );
}
