import { NextResponse } from "next/server";
import { loadPlaces, ranked, toPin } from "@/lib/restaurants/data";
import { isCity } from "@/lib/restaurants/names";
import { regionByPath } from "@/lib/restaurants/regions";

export const dynamic = "force-static";
export const generateStaticParams = () => [];

/** Public: /api/restaurants/pins/<country>[/<city>], what the list and the map need (Finland: …/pins). */
export async function GET(_: Request, { params }: { params: Promise<{ region: string; city?: string[] }> }) {
  const { region: path, city = [] } = await params;
  const region = regionByPath(path);
  if (!region || city.length > 1 || (city[0] && !isCity(city[0], region))) return NextResponse.json([], { status: 404 });
  return NextResponse.json(ranked(await loadPlaces(region, city[0])).map(toPin), { headers: { "Cache-Control": "public, max-age=3600" } });
}
