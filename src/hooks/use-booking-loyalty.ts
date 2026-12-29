"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LoyaltyGlance } from "@/lib/loyalty-glance";

/** The loyalty cards of these customers, for the owner's calendar: one request
 * for all of them. Asked again when `refreshKey` changes (bookings reloaded, a
 * visit completed) and when the owner comes back to this tab, e.g. from adding
 * a point on the card's page. A failed request leaves the calendar as it is. */
export function useBookingLoyalty(enabled: boolean, customerIds: string[], refreshKey: unknown) {
  const [glances, setGlances] = useState<Record<string, LoyaltyGlance>>({});
  const latest = useRef(0);
  const ids = Array.from(new Set(customerIds)).sort().join(",");

  const reload = useCallback(async () => {
    if (!enabled || !ids) return;
    const mine = ++latest.current;
    const all = ids.split(",");
    const parts = Array.from({ length: Math.ceil(all.length / 500) }, (_, i) => all.slice(i * 500, (i + 1) * 500));
    try {
      const answers = await Promise.all(
        parts.map(async (part) => {
          const res = await fetch("/api/business/bookings/loyalty", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ customerIds: part }),
          });
          if (!res.ok) throw new Error(String(res.status));
          return ((await res.json()) as { customers: Record<string, LoyaltyGlance> }).customers;
        }),
      );
      if (mine === latest.current) setGlances(Object.assign({}, ...answers));
    } catch {
      // Points are an extra here: without them the booking still opens as usual.
    }
  }, [enabled, ids]);

  useEffect(() => {
    void reload();
  }, [reload, refreshKey]);

  useEffect(() => {
    if (!enabled) return;
    const onVisible = () => {
      if (document.visibilityState === "visible") void reload();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [enabled, reload]);

  return glances;
}
