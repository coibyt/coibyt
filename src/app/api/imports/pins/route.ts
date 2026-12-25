import { NextResponse } from "next/server";
import { loadImports, rankedImports, toImportPin } from "@/lib/imports/data";

export const dynamic = "force-static";

/** Public: every store of the imported goods guide, for the list and the map. */
export async function GET() {
  return NextResponse.json(rankedImports(await loadImports()).map(toImportPin), { headers: { "Cache-Control": "public, max-age=3600" } });
}
