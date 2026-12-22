"use client";

import { useEffect } from "react";
import { isGiftCode } from "@/lib/share/gift-designs";

/** On a page opened from a sharer's link (?r=<key>): remembers the link for 30 days, so the
 * friend still gets the code if they book later or from another page, and counts the visit
 * for the sharer once a day. The code is good at every branch, so each one remembers it; a gift
 * card is kept apart from a friend's code, so neither pushes the other out. Renders nothing. */
export function ShareLinkCatcher({ businessIds, linkKey }: { businessIds: string[]; linkKey: string }) {
  const ids = businessIds.join(",");
  useEffect(() => {
    const gift = isGiftCode(linkKey);
    for (const id of ids.split(",")) document.cookie = `varaaai_${gift ? "gift" : "share"}_${id}=${encodeURIComponent(linkKey)}; path=/; max-age=${30 * 86400}; SameSite=Lax`;
    if (gift) return;
    const mark = `varaaai_share_seen_${linkKey}`;
    try {
      if (Date.now() - Number(localStorage.getItem(mark) ?? 0) < 86400_000) return;
      localStorage.setItem(mark, String(Date.now()));
    } catch {
      // Storage blocked: still count it.
    }
    fetch("/api/share/click", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: linkKey }), keepalive: true }).catch(() => {});
  }, [ids, linkKey]);
  return null;
}
