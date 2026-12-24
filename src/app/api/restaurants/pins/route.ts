import { NextResponse } from "next/server";
import { loadPlaces, ranked, toPin } from "@/lib/restaurants/data";

export const dynamic = "force-static";

/** Public: every restaurant of the Asian restaurant guide, as the list and the map need it. */
export async function GET() {
  return NextResponse.json(ranked(await loadPlaces()).map(toPin), { headers: { "Cache-Control": "public, max-age=3600" } });
}
