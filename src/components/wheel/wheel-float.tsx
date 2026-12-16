"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { inFinland, readWheel, writeWheel } from "@/components/wheel/store";
import { consentNeedsAsking } from "@/lib/consent";
import type { PublicWheel } from "@/lib/wheel/config";
import { wheelStrings } from "@/lib/wheel/strings";

// Never over someone's booking, payment, sign-in or work, nor on the wheel's own pages.
const HIDE = [/^\/(b|booking|auth|admin|business|account|loyalty|loyalty-lite|support|waitlist|invoice|invite|privacy|terms|vong-quay|qua|help|salon-check)(\/|$)/, /^\/academy\/khoa-hoc-cua-toi/];
const DAY = 864e5;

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
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  const { showTimer, seconds, showExit, exitSeconds, againDays } = wheel;
  useEffect(() => {
    if (hidden || !ready) return;
    const start = Date.now();
    let off = false;
    const auto = () => {
      const m = readWheel();
      if (off || m.joined || m.token || (m.shownAt && Date.now() - m.shownAt < againDays * DAY)) return;
      // Not while the cookie question waits, another window is open, or someone is typing.
      const el = document.activeElement;
      const typing = el instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
      const playing = Array.from(document.querySelectorAll("video")).some((v) => !v.paused);
      if (typing || playing || consentNeedsAsking() || document.querySelector("dialog[open],[aria-modal=true]")) return;
      off = true;
      show();
    };
    const leaving = () => {
      if (showExit && Date.now() - start > exitSeconds * 1000) auto();
    };
    const timer = showTimer
      ? setInterval(() => {
          if (document.visibilityState === "visible" && Date.now() - start > seconds * 1000) auto();
        }, 1000)
      : undefined;
    // Computer: the mouse goes out through the top. Phone: coming back to the tab, or a quick scroll up.
    const out = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) leaving();
    };
    const back = () => {
      if (document.visibilityState === "visible") leaving();
    };
    let y0 = window.scrollY;
    let t0 = 0;
    const scroll = () => {
      const now = Date.now();
      if (now - t0 < 90) return;
      if (y0 - window.scrollY > 260 && window.scrollY < 500 && now - t0 < 400) leaving();
      y0 = window.scrollY;
      t0 = now;
    };
    document.addEventListener("mouseout", out);
    document.addEventListener("visibilitychange", back);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      off = true;
      clearInterval(timer);
      document.removeEventListener("mouseout", out);
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("scroll", scroll);
    };
  }, [hidden, ready, show, showTimer, seconds, showExit, exitSeconds, againDays]);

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
      className="m-auto max-h-[calc(100dvh-20px)] w-[min(440px,calc(100vw-20px))] overflow-y-auto overscroll-contain rounded-[28px] bg-[#2f2544] p-0 backdrop:bg-[#120c1c]/80"
    >
      <button type="button" onClick={() => dialogRef.current?.close()} aria-label={label} className="sticky top-3 z-10 float-right -mb-14 mr-3 mt-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25">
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
          dialog.current?.showModal();
        }}
        className="mx-auto mb-6 flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-primary-700 ring-1 ring-primary-200"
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
