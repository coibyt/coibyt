"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Globe, X } from "lucide-react";
import { safeBack } from "@/lib/site-page-editors";

const KEY = "varaaai-site-back";
const LABEL = { vi: "Quay lại website", en: "Back to website", fi: "Takaisin sivustolle" };
const HINT = { vi: "Sửa xong, bấm để xem ngay trên website", en: "Done? See it on your website", fi: "Valmista? Katso sivustolla" };

/** In the dashboard, after the owner came from a page of their website
 * ("Edit this page"): a bar back to exactly that page. The address arrives as
 * ?back=/site/… and is kept for the tab, so it survives moving around the
 * dashboard until the owner goes back or closes it. */
export function BackToSite({ locale }: { locale: string }) {
  const params = useSearchParams();
  const [back, setBack] = useState<string | null>(null);

  useEffect(() => {
    const fromUrl = safeBack(params.get("back"));
    if (fromUrl) sessionStorage.setItem(KEY, fromUrl);
    setBack(fromUrl ?? safeBack(sessionStorage.getItem(KEY)));
  }, [params]);

  if (!back) return null;
  const lang = (["vi", "en", "fi"].includes(locale) ? locale : "en") as keyof typeof LABEL;
  return (
    <div className="sticky top-2 z-30 mb-4 flex items-center gap-2 rounded-2xl bg-ink-900 p-2 pl-4 text-white shadow-lg">
      <Globe className="h-4 w-4 shrink-0 text-[#e8d3a6]" />
      <span className="min-w-0 flex-1 truncate text-sm text-white/80">{HINT[lang]}</span>
      <a
        href={back}
        onClick={() => sessionStorage.removeItem(KEY)}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-bold text-ink-900 hover:bg-white/90"
      >
        <ArrowLeft className="h-4 w-4" /> {LABEL[lang]}
      </a>
      <button
        type="button"
        onClick={() => {
          sessionStorage.removeItem(KEY);
          setBack(null);
        }}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/60 hover:bg-white/10 hover:text-white"
        aria-label="✕"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
