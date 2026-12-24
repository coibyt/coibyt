"use client";

import { useEffect } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "@/i18n/navigation";
import { cityName, cuisine } from "@/lib/restaurants/names";
import { REGIONS, type RegionId } from "@/lib/restaurants/regions";
import { FOOD } from "@/lib/restaurants/strings";
import { placePath, type FoodLang, type Pin } from "@/lib/restaurants/types";

/** `href`, `sub` and `label` are for places that are not restaurants (/asian-groceries). */
type Dot = Pick<Pin, "id" | "slug" | "city" | "name" | "countries" | "lat" | "lng" | "address"> & { href?: string; sub?: string; label?: string };

function Fit({ pins, me, focus }: { pins: Dot[]; me: [number, number] | null; focus?: string }) {
  const map = useMap();
  const key = `${me?.join()}|${focus}|${pins.length}|${pins[0]?.id}|${pins.at(-1)?.id}`;
  useEffect(() => {
    const f = focus && pins.find((p) => p.id === focus);
    if (f) map.setView([f.lat, f.lng], 15);
    else if (me) map.setView(me, 13);
    else if (pins.length) map.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng])), { padding: [30, 30], maxZoom: 15 });
    // `key` stands for the pins, the position and the focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map]);
  return null;
}

export default function RestaurantMap({ pins, me = null, focus, lang, region = "FI", className = "h-full" }: { pins: Dot[]; me?: [number, number] | null; focus?: string; lang: FoodLang; region?: RegionId; className?: string }) {
  return (
    // `isolate` keeps Leaflet's panes under the site header.
    <div className={`isolate w-full overflow-hidden ${className}`}>
      <MapContainer center={REGIONS[region].center} zoom={6} preferCanvas scrollWheelZoom={!focus} className="h-full w-full">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Fit pins={pins} me={me} focus={focus} />
        {pins.map((p) => (
          <CircleMarker key={p.id} center={[p.lat, p.lng]} radius={p.id === focus ? 12 : 8} pathOptions={{ color: p.id === focus ? "#fff" : "#e8d3a6", weight: 2, fillColor: p.id === focus ? "#ec6a47" : "#4a2a72", fillOpacity: 1 }}>
            <Popup>
              <span className="block text-sm font-bold text-ink-900">{p.name}</span>
              <span className="block text-xs text-ink-500">
                {p.sub ?? cuisine(p.countries, lang)} · {p.address?.split(",")[0] ?? cityName(p.city, REGIONS[region], lang)}
              </span>
              {p.id !== focus && (
                <Link href={p.href ?? placePath(p)} className="mt-1 inline-block py-1 text-sm font-semibold underline">
                  {p.label ?? FOOD[lang].details}
                </Link>
              )}
            </Popup>
          </CircleMarker>
        ))}
        {me && <CircleMarker center={me} radius={8} pathOptions={{ color: "#fff", weight: 3, fillColor: "#4285F4", fillOpacity: 1 }} />}
      </MapContainer>
    </div>
  );
}
