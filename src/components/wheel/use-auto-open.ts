"use client";

import { useEffect } from "react";
import { consentNeedsAsking } from "@/lib/consent";

export interface AutoOpenRules {
  showTimer: boolean;
  seconds: number;
  showExit: boolean;
  exitSeconds: number;
}

/** Opens a pop-up once by itself: after a while on the page, or when the visitor is about to leave. */
export function useAutoOpen({ enabled, rules, done, open }: { enabled: boolean; rules: AutoOpenRules; /** True when this visitor must not see it by itself (again). */ done: () => boolean; open: () => void }) {
  const { showTimer, seconds, showExit, exitSeconds } = rules;
  useEffect(() => {
    if (!enabled) return;
    const start = Date.now();
    let off = false;
    const auto = () => {
      if (off || done()) return;
      // Not while the cookie question waits, another window is open, or someone is typing, chatting or watching.
      const el = document.activeElement;
      const typing = el instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(el.tagName);
      // A silent video is decoration (the top of a salon's website).
      const playing = Array.from(document.querySelectorAll("video")).some((v) => !v.paused && !v.muted);
      if (typing || playing || consentNeedsAsking() || document.querySelector("dialog[open],[aria-modal=true]")) return;
      off = true;
      open();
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
  }, [enabled, done, open, showTimer, seconds, showExit, exitSeconds]);
}
