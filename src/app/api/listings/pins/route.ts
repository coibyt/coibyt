import { NextResponse } from "next/server";
import { MARKETS, cityPins, langOf, type MarketId } from "@/lib/listings";
import { varaaaiMapBusinesses } from "@/lib/listings/varaaai-map";

// Pins for the home page map, loaded only when a visitor opens it:
// /api/listings/pins?m=fi|vn|hn&lang=vi|en|fi
export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("m") as MarketId | null;
  const m = id && id in MARKETS ? MARKETS[id] : null;
  if (!m) return NextResponse.json({ error: "unknown market" }, { status: 400 });
  const lang = langOf(url.searchParams.get("lang") ?? "vi");
  const businesses = await varaaaiMapBusinesses(m, null);
  return NextResponse.json({ pins: cityPins(m, lang), businesses }, { headers: { "Cache-Control": "public, max-age=300, s-maxage=600" } });
}
