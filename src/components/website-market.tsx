"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/** Which market the /website page shows: Vietnamese templates and prices in
 * đồng, or European ones in euros. The template tabs switch it, and the
 * prices on the page follow. */
export type Market = "vn" | "eu";

const Ctx = createContext<{ market: Market; setMarket: (m: Market) => void } | null>(null);

export function MarketProvider({ initial, children }: { initial: Market; children: ReactNode }) {
  const [market, setMarket] = useState<Market>(initial);
  return <Ctx.Provider value={{ market, setMarket }}>{children}</Ctx.Provider>;
}

/** The page's market, or null outside a MarketProvider. */
export function useMarket() {
  return useContext(Ctx);
}

/** Shows its children only while the page is on this market. */
export function ForMarket({ market, children }: { market: Market; children: ReactNode }) {
  const ctx = useContext(Ctx);
  return ctx?.market === market ? <>{children}</> : null;
}
