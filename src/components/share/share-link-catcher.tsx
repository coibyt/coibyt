"use client";

import { useEffect } from "react";

/** On a page opened from a sharer's link (?r=<key>): remembers the link for 30 days, so the
 * friend still gets the code if they book later or from another page, and counts the visit
 * for the sharer once a day. Renders nothing. */
export function ShareLinkCatcher({ businessId, linkKey }: { businessId: string; linkKey: string }) {
  useEffect(() => {
    document.cookie = `varaaai_share_${businessId}=${encodeURIComponent(linkKey)}; path=/; max-age=${30 * 86400}; SameSite=Lax`;
    const mark = `varaaai_share_seen_${linkKey}`;
    try {
      if (Date.now() - Number(localStorage.getItem(mark) ?? 0) < 86400_000) return;
      localStorage.setItem(mark, String(Date.now()));
    } catch {
      // Storage blocked: still count it.
    }
    fetch("/api/share/click", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: linkKey }), keepalive: true }).catch(() => {});
  }, [businessId, linkKey]);
  return null;
}
