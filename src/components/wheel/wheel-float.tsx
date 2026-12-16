"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { inFinland, readWheel, writeWheel } from "@/components/wheel/store";
import { useAutoOpen } from "@/components/wheel/use-auto-open";
import type { PublicWheel } from "@/lib/wheel/config";
import { wheelStrings } from "@/lib/wheel/strings";

// Never over someone's booking, payment, sign-in or work, nor on the wheel's own pages.
const HIDE = [/^\/(b|booking|auth|admin|business|account|loyalty|loyalty-lite|support|waitlist|invoice|invite|privacy|terms|vong-quay|qua|help|salon-check)(\/|$)/, /^\/academy\/khoa-hoc-cua-toi/];
const DAY = 864e5;

/** Opens it at the top: the browser scrolls to what it focuses. */
const openDialog = (d: HTMLDialogElement | null) => {
  if (!d || d.open) return;
  d.showModal();
  requestAnimationFrame(() => d.scrollTo(0, 0));
};

/** The gift button on public pages, and the wheel that opens by itself once: after a while, or when the visitor is about to leave. */
export function WheelFloat({ wheel, locale }: { wheel: PublicWheel; locale: string }) {
  const s = wheelStrings(locale);
  const path = usePathname();
  const hidden = HIDE.some((re) => re.test(path));
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => setReady(!wheel.finlandOnly || inFinland()), [wheel.finlandOnly]);

  const show = useCallback(() => {
    setOpen(true);
    writeWheel({ shownAt: Date.now() });
    openDialog(dialog.current);
  }, []);

  const played = useCallback(() => {
    const m = readWheel();
    return !!(m.joined || m.token || (m.shownAt && Date.now() - m.shownAt < wheel.againDays * DAY));
  }, [wheel.againDays]);
  useAutoOpen({ enabled: !hidden && ready, rules: wheel, done: played, open: show });

  if (hidden || !ready) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => (readWheel().token ? window.location.assign(`${locale === "vi" ? "" : `/${locale}`}/vong-quay`) : show())}
        aria-label={s.open}
        title={s.open}
        className="fixed bottom-4 left-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] shadow-[0_10px_28px_-8px_rgba(31,24,45,0.55)] ring-2 ring-white transition-[transform,bottom] duration-300 hover:scale-105 print:hidden sm:bottom-6 sm:left-6 [[data-install-bar]_&]:bottom-24"
      >
        <GiftIcon />
      </button>
      <WheelDialog dialogRef={dialog} onClose={() => setOpen(false)} label={s.close}>
        {open && <WheelPlay wheel={wheel} locale={locale} inPopup />}
      </WheelDialog>
    </>
  );
}

function WheelDialog({ dialogRef, children, onClose, label }: { dialogRef: React.RefObject<HTMLDialogElement | null>; children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <dialog
      ref={dialogRef as React.RefObject<HTMLDialogElement>}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      aria-labelledby="wheel-title"
      className="m-auto max-h-[calc(100dvh-20px)] w-[min(440px,calc(100vw-20px))] overflow-y-auto overscroll-contain rounded-[28px] bg-white p-0 backdrop:bg-[#120c1c]/80"
    >
      <button type="button" onClick={() => dialogRef.current?.close()} aria-label={label} className="sticky top-3 z-20 float-right -mb-14 mr-3 mt-3 grid h-11 w-11 place-items-center rounded-full bg-[#1f182d]/80 text-white ring-1 ring-white/40 hover:bg-[#1f182d]">
        <X className="h-5 w-5" />
      </button>
      {children}
    </dialog>
  );
}

/** Opens the pop-up by hand, for an admin looking at it while the wheel is off. */
export function WheelPopupPreview({ wheel, locale, label }: { wheel: PublicWheel; locale: string; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          openDialog(dialog.current);
        }}
        className="mx-auto flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-primary-700 ring-1 ring-primary-200"
      >
        {label}
      </button>
      <WheelDialog dialogRef={dialog} onClose={() => setOpen(false)} label={wheelStrings(locale).close}>
        {open && <WheelPlay wheel={wheel} locale={locale} inPopup />}
      </WheelDialog>
    </>
  );
}

const GiftIcon = () => (
  <svg viewBox="0 0 34 34" className="h-8 w-8" aria-hidden>
    <path d="M3 11h28v7H3z" fill="#624f89" />
    <path d="M5 18h24v13H5z" fill="#513f74" />
    <path d="M14.5 11h5v20h-5z" fill="#fff" />
    <path d="M17 11C9 11 8 3 12.5 3S17 11 17 11zm0 0c8 0 9-8 4.5-8S17 11 17 11z" fill="none" stroke="#624f89" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);
