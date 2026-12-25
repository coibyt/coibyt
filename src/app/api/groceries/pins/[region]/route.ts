import { NextResponse } from "next/server";
import { loadStores, rankedStores, toStorePin } from "@/lib/groceries/data";
import { shopRegionByPath } from "@/lib/groceries/regions";
import { approvedTips, withTips } from "@/lib/groceries/tips";

export const revalidate = 3600;
export const generateStaticParams = () => [];

/** Public: every store of a big country, as its front page's list and map need them (regions.ts: lazyPins). */
export async function GET(_: Request, { params }: { params: Promise<{ region: string }> }) {
  const region = shopRegionByPath((await params).region);
  if (!region?.lazyPins) return NextResponse.json([], { status: 404 });
  const [stores, tips] = await Promise.all([loadStores(region), approvedTips()]);
  return NextResponse.json(rankedStores(stores).map((p) => toStorePin(withTips(p, tips))), { headers: { "Cache-Control": "public, max-age=3600" } });
}
