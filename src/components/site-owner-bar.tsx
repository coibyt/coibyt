"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, MousePointerClick, PenLine } from "lucide-react";
import { EmailVerifyBanner } from "@/components/email-verify-banner";
import { SiteInlineEditor } from "@/components/site-inline-editor";
import { editHref, siteEditPageFromPath, SITE_PAGE_EDITORS, pageLabel, type SiteEditPage } from "@/lib/site-page-editors";

const EDIT = { vi: "Sửa trang này", en: "Edit this page", fi: "Muokkaa tätä sivua" };
const INLINE = { vi: "Sửa trực tiếp", en: "Edit on page", fi: "Muokkaa sivulla" };
const ADMIN = { vi: "Trang quản trị", en: "Dashboard", fi: "Hallinta" };
const HINT = { vi: "Bạn đang xem website của tiệm mình (chỉ bạn thấy thanh này)", en: "You're viewing your own website (only you see this bar)", fi: "Katselet omaa sivustoasi (vain sinä näet tämän palkin)" };

/** Top of a salon website, only for its signed-in owner: "Edit website", and
 * while their email is unverified the red verify reminder. Visitors see nothing. */
export function SiteOwnerBar({ slug, locale }: { slug: string; locale: string }) {
  const [state, setState] = useState<{ owner: boolean; verified?: boolean; email?: string } | null>(null);
  const [home, setHome] = useState(false);
  const [page, setPage] = useState<SiteEditPage>("home");
  const [here, setHere] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    let live = true;
    fetch(`/api/site/owner-bar?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => live && setState(d))
      .catch(() => {});
    // Editing right on the page works on the home page (its own words and photos).
    const path = window.location.pathname.replace(/\/$/, "");
    const isHome = path === `/site/${slug}` || path === "";
    setHome(isHome);
    setPage(siteEditPageFromPath(slug, path));
    setHere(window.location.pathname + window.location.search.replace(/([?&])edit=1(&|$)/, "$1").replace(/[?&]$/, ""));
    // "Edit" on the home page in the dashboard's page list opens the editor here.
    if (isHome && new URLSearchParams(window.location.search).get("edit") === "1") {
      setEditing(true);
      // Saving reloads the page; without the flag it doesn't reopen the editor.
      const url = new URL(window.location.href);
      url.searchParams.delete("edit");
      window.history.replaceState(null, "", url.toString());
    }
    return () => {
      live = false;
    };
  }, [slug]);

  if (!state?.owner) return null;
  const lang = (["vi", "en", "fi"].includes(locale) ? locale : "en") as keyof typeof EDIT;
  return (
    <div className="relative z-50 space-y-2 bg-ink-900 px-4 py-2.5">
      {!state.verified && state.email && <EmailVerifyBanner locale={lang} email={state.email} />}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span className="text-xs text-white/70">{HINT[lang]}</span>
        {home ? (
          <div className="flex items-center gap-2 sm:shrink-0">
            <a
              href={`/${lang}/business/dashboard/website?back=${encodeURIComponent(here)}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/40 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 sm:flex-none"
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              {ADMIN[lang]}
            </a>
            <button
              type="button"
              onClick={() => setEditing(true)}
              disabled={editing}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-900 hover:bg-white/90 disabled:opacity-60 sm:flex-none"
            >
              <MousePointerClick className="h-4 w-4" />
              {INLINE[lang]}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:shrink-0">
            <a
              href={`/${lang}/business/dashboard/website?back=${encodeURIComponent(here)}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/40 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 sm:flex-none"
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              {ADMIN[lang]}
            </a>
            <a
              href={editHref(lang, page, here)}
              title={pageLabel(lang, SITE_PAGE_EDITORS[page].what)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-900 hover:bg-white/90 sm:flex-none"
            >
              <PenLine className="h-4 w-4" />
              {EDIT[lang]}
            </a>
          </div>
        )}
      </div>
      {editing && <SiteInlineEditor slug={slug} lang={lang} onExit={() => setEditing(false)} />}
    </div>
  );
}
