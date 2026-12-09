/** Shared shapes of the Estate portal (estate.varaaai.com). */

export type LotStatus = "AVAILABLE" | "HOLD" | "PENDING" | "SOLD" | "LOCKED";
export type EstateRole = "CUSTOMER" | "SALES" | "ACCOUNTANT" | "OWNER";
export type Facing = "N" | "S" | "E" | "W";
export type LotKind = "VILLA" | "TOWNHOUSE" | "SHOPHOUSE";
export type EstateLocale = "vi" | "en" | "fi";

export type Zone = {
  key: string;
  name: string;
  kind: LotKind;
  color: string;
  /** Short description per language. */
  text: Record<EstateLocale, string>;
  /** Closed zones are grey on the map until the developer opens them. */
  open: boolean;
  /** Price change set by the developer, in percent (e.g. 3 = +3%). */
  priceAdjust: number;
};

export type Amenity = { key: string; x: number; y: number; w: number; h: number; kind: "park" | "lake" | "school" | "club" | "mall" | "plaza" | "sport" };

export type ProjectData = {
  tagline: Record<EstateLocale, string>;
  intro: Record<EstateLocale, string>;
  location: Record<EstateLocale, string>;
  developer: string;
  totalArea: string;
  handover: Record<EstateLocale, string>;
  legal: Record<EstateLocale, string>;
  zones: Zone[];
  holdMinutes: number;
  /** Deposit per lot kind, in VND. */
  deposit: Record<LotKind, number>;
  bank: { bin: string; account: string; holder: string; bankName: string; demo: boolean };
  /** Percent off for paying 95% at once, and per lot when buying 2+ lots. */
  discounts: { fast: number; multi: number };
  /** Payment rounds: percent of the price and days after signing (-1 = with the pink book). */
  schedule: { pct: number; days: number }[];
  /** Plan canvas size; decor is drawn by the project's map component. */
  canvas: { w: number; h: number };
  amenities: Amenity[];
};

/** A lot as the browser sees it; private fields are only filled for staff. */
export type LotView = {
  id: string;
  code: string;
  zone: string;
  block: string;
  kind: LotKind;
  x: number;
  y: number;
  w: number;
  h: number;
  area: number;
  frontage: number;
  depth: number;
  facing: Facing;
  corner: boolean;
  price: number;
  status: LotStatus;
  holdUntil: string | null;
  salesId: string | null;
  salesName: string | null;
  customerName: string | null;
  customerPhone: string | null;
  customerIdNo: string | null;
  hasReceipt: boolean;
  receiptId: string | null;
};

export type EventView = { id: string; type: string; lotCode: string | null; actor: string; detail: string | null; at: string };

export type Actor = { role: EstateRole; id: string; name: string };
