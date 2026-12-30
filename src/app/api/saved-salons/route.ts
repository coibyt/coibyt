import { NextResponse } from "next/server";
import { MARKETS, langOf, serviceName, type Listing, type Market } from "@/lib/listings";
import { lowestPrices } from "@/lib/listings/lowest-prices";

let byId: Map<string, { m: Market; l: Listing }> | null = null;

export interface SavedNow {
  id: string;
  currency: Market["currency"];
  services: { id: string; name: string; from: number | null }[];
}

/** Public — today's lowest prices of the salons a visitor saved, for the comparison at /saved. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const lang = langOf(q.get("lang") ?? "en");
  byId ??= new Map(Object.values(MARKETS).flatMap((m) => m.listings.map((l) => [l.id, { m, l }] as const)));
  const salons: SavedNow[] = (q.get("ids") ?? "").split(",").slice(0, 40).flatMap((id) => {
    const x = byId!.get(id);
    if (!x) return [];
    const low = lowestPrices(x.l);
    return [{ id, currency: x.m.currency, services: x.l.services.map((s) => ({ id: s, name: serviceName(x.m, s, lang), from: low[s] ?? null })) }];
  });
  return NextResponse.json({ salons }, { headers: { "Cache-Control": "public, max-age=600" } });
}
