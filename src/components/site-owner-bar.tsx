"use client";

import { useEffect, useState } from "react";
import { PenLine } from "lucide-react";
import { EmailVerifyBanner } from "@/components/email-verify-banner";

const EDIT = { vi: "Sửa website", en: "Edit website", fi: "Muokkaa sivustoa" };
const HINT = { vi: "Bạn đang xem website của tiệm mình", en: "You're viewing your own website", fi: "Katselet omaa sivustoasi" };

/** Top of a salon website, only for its signed-in owner: "Edit website", and
 * while their email is unverified the red verify reminder. Visitors see nothing. */
export function SiteOwnerBar({ slug, locale }: { slug: string; locale: string }) {
  const [state, setState] = useState<{ owner: boolean; verified?: boolean; email?: string } | null>(null);

  useEffect(() => {
    let live = true;
    fetch(`/api/site/owner-bar?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => live && setState(d))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [slug]);

  if (!state?.owner) return null;
  const lang = (["vi", "en", "fi"].includes(locale) ? locale : "en") as keyof typeof EDIT;
  return (
    <div className="relative z-50 space-y-2 bg-ink-900 px-4 py-2.5">
      {!state.verified && state.email && <EmailVerifyBanner locale={lang} email={state.email} />}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <span className="truncate text-xs text-white/70">{HINT[lang]}</span>
        <a
          href={`/${lang}/business/dashboard/website`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-900 hover:bg-white/90"
        >
          <PenLine className="h-4 w-4" />
          {EDIT[lang]}
        </a>
      </div>
    </div>
  );
}
