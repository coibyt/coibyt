"use client";

import { useEffect } from "react";
import { trackAdsConversion, type AdsConversion } from "@/lib/ads-conversions";

/** Reports an ad conversion the first time this browser reaches the page it sits on,
 * and never again (a flag in localStorage). Renders nothing. */
export function AdsConversionOnce({ name, storageKey }: { name: AdsConversion; storageKey: string }) {
  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey)) return;
      localStorage.setItem(storageKey, String(Date.now()));
    } catch {
      // No storage (private mode): report once for this page view.
    }
    trackAdsConversion(name);
  }, [name, storageKey]);
  return null;
}
