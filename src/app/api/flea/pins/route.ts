import { NextResponse } from "next/server";
import { loadFleas, rankedFleas, toFleaPin } from "@/lib/flea/data";

export const dynamic = "force-static";

/** Public: every place of the second-hand guide, as the list and the map need it. */
export async function GET() {
  return NextResponse.json(rankedFleas(await loadFleas()).map(toFleaPin), { headers: { "Cache-Control": "public, max-age=3600" } });
}
