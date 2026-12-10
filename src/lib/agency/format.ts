import { shortMoney } from "@/lib/estate/money";
import type { AgencyLocale } from "./types";

export const agencyBase = (slug: string) => `/estate/agency/${slug}`;

export function imageSrc(img: { id: string; url: string | null }) {
  return img.url ?? `/api/estate/agency/image/${img.id}`;
}

/** "9,8 tỷ" for a sale, "16 triệu/tháng" for a rent. */
export function priceLabel(l: { price: bigint | number; deal: string }, locale: AgencyLocale, perMonth: string) {
  const v = shortMoney(Number(l.price), locale);
  return l.deal === "RENT" ? `${v}${perMonth}` : v;
}

/** The public address: street, ward, district. The house number stays private. */
export function publicAddress(l: { street: string; ward: string; district: string; city: string }) {
  return [l.street, l.ward, l.district, l.city].filter(Boolean).join(", ");
}

export function fullAddress(l: { houseNo: string; street: string; ward: string; district: string; city: string }) {
  return [l.houseNo, l.street, l.ward, l.district, l.city].filter(Boolean).join(", ");
}

export const daysSince = (d: Date) => Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400_000));

export function maskPhone(p: string) {
  const d = p.replace(/\D/g, "");
  return d.length < 6 ? "•••" : `${d.slice(0, 4)} ••• ${d.slice(-3)}`;
}

export const withLocale = (href: string, locale: AgencyLocale) => (locale === "vi" ? href : `${href}${href.includes("?") ? "&" : "?"}locale=${locale}`);
