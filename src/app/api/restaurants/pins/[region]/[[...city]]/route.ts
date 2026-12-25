import { NextResponse } from "next/server";
import { loadPlaces, placesIn, placesNear, ranked, sumsOf, toPin } from "@/lib/restaurants/data";
import { COUNTRIES, cityName, isCity } from "@/lib/restaurants/names";
import { regionByPath, type Region } from "@/lib/restaurants/regions";
import type { Scope } from "@/lib/restaurants/titles";

export const dynamic = "force-static";
export const generateStaticParams = () => [];

const scopeOf = (part: string, region: Region): Scope | null =>
  isCity(part, region) ? { city: part } : Object.hasOwn(COUNTRIES, part) ? { country: part } : part === "buffet" ? { buffet: true } : part === "lunch" && region.lunch ? { lunch: true } : part === "halal" && region.halal ? { halal: true } : null;

/** Public: what the list and the map need (Finland: …/pins).
 *   …/pins/<country>[/<city | kitchen | buffet | lunch | halal>]   the restaurants
 *   …/pins/<country>/near/<lat>,<lng>                      those around a point, in steps of half a degree
 *   …/pins/<country>/cities                                [slug, name, restaurants, lat, lng] of every city */
export async function GET(_: Request, { params }: { params: Promise<{ region: string; city?: string[] }> }) {
  const { region: path, city: parts = [] } = await params;
  const region = regionByPath(path);
  const send = (d: unknown) => NextResponse.json(d, { headers: { "Cache-Control": "public, max-age=3600" } });
  const none = () => NextResponse.json([], { status: 404 });
  if (!region) return none();
  const [a, b] = parts.map(decodeURIComponent);
  if (!a) return send(ranked(await loadPlaces(region)).map(toPin));
  if (a === "near" && b && parts.length === 2) {
    const [lat, lng] = b.split(",").map(Number);
    // Only the points the page asks for, near the country, so that the cache can't be filled with others.
    if (b !== `${lat},${lng}` || (lat * 2) % 1 || (lng * 2) % 1 || Math.abs(lat - region.center[0]) > 8 || Math.abs(lng - region.center[1]) > 10) return none();
    return send(ranked(await placesNear(region, lat, lng)).map(toPin));
  }
  if (parts.length > 1) return none();
  if (a === "cities") return send(Object.entries((await sumsOf(region)).cities).map(([c, x]) => [c, cityName(c, region), x.n, Number(x.lat.toFixed(3)), Number(x.lng.toFixed(3))]));
  const scope = scopeOf(a, region);
  return scope ? send(ranked(await placesIn(region, scope)).map(toPin)) : none();
}
