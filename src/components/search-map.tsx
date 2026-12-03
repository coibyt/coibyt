"use client";

import { useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { Star } from "lucide-react";
import { SalonBanner } from "@/components/listings/salon-banner";

export interface MapBusiness {
  id: string;
  slug: string;
  name: string;
  lat: number;
  lng: number;
  minPriceCents: number | null;
  currency: string;
  coverUrl: string | null;
  avgRating: number | null;
}

/** A salon from the directory (not on VaraaAi yet): a small pin whose popup
 * links to its directory page and its own booking page. */
export interface MapPin {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  /** The salon's own booking page or website. */
  bookingUrl: string | null;
  /** Its page in the VaraaAi salon directory (site-relative). */
  infoHref: string | null;
  /** Drawn banner for the popup. */
  banner?: { area: string; services: string[]; fromPrice: string | null; fromLabel: string; refPrice?: string | null };
}

const PIN_TEXT = {
  vi: { book: "Đặt trên trang của tiệm", info: "Xem giá & đặt lịch" },
  fi: { book: "Varaa salongin sivulla", info: "Hinnat ja ajanvaraus" },
  en: { book: "Book on the salon's page", info: "Prices & booking" },
} as const;

function pinIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="
      width:14px;height:14px;border-radius:50%;
      background:#7c5cbf;border:2px solid #fff;
      box-shadow:0 1px 4px rgba(13,23,24,0.35);
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

/** A directory salon's pin: its lowest price on a purple label with a gold
 * edge (VaraaAi salons keep the dark price label), a small dot without one. */
function directoryIcon(label: string | null, active: boolean, isName = false) {
  if (!label) return pinIcon();
  if (isName && !active) {
    // No published price: the salon's name on a white label, same gold edge.
    return L.divIcon({
      className: "",
      html: `<div style="
        background:#fff;color:#4a2a72;font-weight:700;font-size:11px;
        padding:4px 8px;border-radius:999px;white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis;
        box-shadow:0 2px 6px rgba(13,23,24,0.25);border:2px solid #e8d3a6;
      ">${label.replace(/[<>&"]/g, "")}</div>`,
      iconSize: undefined,
      iconAnchor: [20, 13],
    });
  }
  return L.divIcon({
    className: "",
    html: `<div style="
      background:${active ? "#ec6a47" : "#4a2a72"};color:${active ? "#fff" : "#f3e3bd"};font-weight:700;font-size:11px;
      padding:4px 8px;border-radius:999px;white-space:nowrap;
      box-shadow:0 2px 6px rgba(13,23,24,0.3);border:2px solid ${active ? "#fff" : "#e8d3a6"};
      transform:scale(${active ? 1.15 : 1});
    ">${label}</div>`,
    iconSize: undefined,
    iconAnchor: [20, 13],
  });
}

/** Reports the map's zoom, so directory pins show their price only when the
 * map is close enough for the labels not to pile up. */
function ZoomWatch({ onZoom }: { onZoom: (z: number) => void }) {
  const map = useMapEvents({ zoomend: () => onZoom(map.getZoom()) });
  return null;
}
const PRICE_ZOOM = 14;

function trackPin(event: string) {
  try {
    const body = JSON.stringify({ tool: "listing", event });
    if (typeof navigator.sendBeacon === "function") navigator.sendBeacon("/api/tools/events", new Blob([body], { type: "application/json" }));
  } catch {
    // Counting is optional.
  }
}

function priceIcon(label: string, active = false) {
  return L.divIcon({
    className: "",
    html: `<div style="
      background:${active ? "#ec6a47" : "#0d1718"};color:#fff;font-weight:700;font-size:12px;
      padding:6px 10px;border-radius:999px;white-space:nowrap;
      box-shadow:0 2px 8px rgba(13,23,24,0.25);border:2px solid #fff;
      transform:scale(${active ? 1.15 : 1});transition:transform .15s;
    ">${label}</div>`,
    iconSize: undefined,
    iconAnchor: [20, 15],
  });
}

function userIcon() {
  return L.divIcon({
    className: "",
    html: `<div style="
      width:16px;height:16px;border-radius:50%;
      background:#4285F4;border:3px solid #fff;
      box-shadow:0 0 0 2px rgba(66,133,244,0.35), 0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

/** Centers on the customer's own location once known (so the map actually
 * shows "areas near you" rather than the whole country); otherwise falls
 * back to fitting all visible business markers. */
function FitBounds({
  businesses,
  userLocation,
  focus,
}: {
  businesses: { id: string; lat: number; lng: number }[];
  userLocation: [number, number] | null;
  /** Center on one salon (or its area) instead of fitting everything. */
  focus?: [number, number] | null;
}) {
  const map = useMap();
  useMemo(() => {
    if (focus) {
      map.setView(focus, 15);
      return;
    }
    if (userLocation) {
      map.setView(userLocation, 14);
      return;
    }
    if (businesses.length === 0) return;
    const bounds = L.latLngBounds(businesses.map((b) => [b.lat, b.lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus?.join(","), userLocation?.join(","), businesses.map((b) => b.id).join(",")]);
  return null;
}

export function SearchMap({
  businesses,
  pins = [],
  locale,
  userLocation = null,
  activeId = null,
  onMarkerClick,
  focus = null,
  focusId = null,
  className = "h-[600px] rounded-2xl border border-ink-100",
}: {
  businesses: MapBusiness[];
  pins?: MapPin[];
  locale: string;
  userLocation?: [number, number] | null;
  /** Salon to highlight — e.g. the list card under the mouse. */
  activeId?: string | null;
  onMarkerClick?: (id: string) => void;
  /** Point to center on (a salon, or its area when it has no coordinates). */
  focus?: [number, number] | null;
  /** Directory salon to highlight, with its popup open. */
  focusId?: string | null;
  className?: string;
}) {
  const center: [number, number] =
    focus ??
    userLocation ??
    (businesses.length > 0
      ? [businesses[0].lat, businesses[0].lng]
      : pins.length > 0
        ? [pins[0].lat, pins[0].lng]
        : [16.0544, 108.2022]); // Vietnam, roughly central, as a fallback
  const pt = PIN_TEXT[locale as keyof typeof PIN_TEXT] ?? PIN_TEXT.en;
  const [zoom, setZoom] = useState(focus ? 15 : 12);
  // The focused salon's card opens once, not again on every zoom.
  const openedFor = useRef<string | null>(null);

  return (
    // `isolate` keeps Leaflet's z-index 400–1000 panes under the site header.
    <div className={`isolate w-full overflow-hidden ${className}`}>
      <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds businesses={[...businesses, ...pins]} userLocation={userLocation} focus={focus} />
        <ZoomWatch onZoom={setZoom} />
        {pins.map((p) => (
          <Marker
            key={`pin-${p.id}-${p.id === focusId ? "on" : "off"}-${zoom >= PRICE_ZOOM ? "price" : "dot"}`}
            position={[p.lat, p.lng]}
            icon={
              zoom >= PRICE_ZOOM || p.id === focusId
                ? p.banner?.fromPrice
                  ? directoryIcon(`${p.banner.fromLabel} ${p.banner.fromPrice}`, p.id === focusId)
                  : directoryIcon(p.name.length > 22 ? `${p.name.slice(0, 21)}…` : p.name, p.id === focusId, true)
                : directoryIcon(null, false)
            }
            zIndexOffset={p.id === focusId ? 1000 : 0}
            eventHandlers={{
              click: () => trackPin(`map:${p.id}`),
              // The salon the map was opened for shows its card straight away.
              add: (e) => {
                if (p.id === focusId && openedFor.current !== focusId) {
                  openedFor.current = focusId;
                  setTimeout(() => e.target.openPopup(), 300);
                }
              },
            }}
          >
            <Popup>
              <div className="flex w-60 flex-col gap-1.5">
                {p.banner ? (
                  <SalonBanner name={p.name} area={p.banner.area} services={p.banner.services} fromPrice={p.banner.fromPrice} fromLabel={p.banner.fromLabel} refPrice={p.banner.refPrice} compact />
                ) : (
                  <span className="text-sm font-semibold text-ink-900">{p.name}</span>
                )}
                <span className="text-xs text-ink-500">{p.address}</span>
                {p.infoHref && (
                  <Link href={p.infoHref} className="text-xs font-semibold text-primary-700 hover:underline">
                    {pt.info} →
                  </Link>
                )}
                {p.bookingUrl && (
                  <a
                    href={p.bookingUrl}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    onClick={() => trackPin(`out:${p.id}`)}
                    className="text-xs font-semibold text-primary-700 hover:underline"
                  >
                    {pt.book} ↗
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
        {userLocation && <Marker position={userLocation} icon={userIcon()} />}
        {businesses.map((b) => (
          <Marker
            key={b.id}
            position={[b.lat, b.lng]}
            icon={priceIcon(
              b.minPriceCents !== null
                ? formatMoney(b.minPriceCents, b.currency, locale)
                : "—",
              b.id === activeId
            )}
            zIndexOffset={b.id === activeId ? 1000 : 0}
            eventHandlers={onMarkerClick ? { click: () => onMarkerClick(b.id) } : undefined}
          >
            <Popup>
              <Link href={`/b/${b.slug}`} className="flex w-48 flex-col gap-1.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-mist-100">
                  {b.coverUrl ? (
                    <Image src={b.coverUrl} alt="" fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-lg font-bold text-primary-500">
                      {b.name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="text-sm font-semibold text-ink-900">{b.name}</span>
                {b.avgRating && (
                  <span className="flex items-center gap-1 text-xs text-ink-700">
                    <Star className="h-3 w-3 fill-coral-500 text-coral-500" />
                    {b.avgRating.toFixed(1)}
                  </span>
                )}
                {b.minPriceCents !== null && (
                  <span className="text-xs text-ink-400">
                    {locale === "vi" ? "Từ " : locale === "fi" ? "Alk. " : "From "}
                    {formatMoney(b.minPriceCents, b.currency, locale)}
                  </span>
                )}
              </Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
