// The guide to shops selling imported goods in Vietnam (/imported-goods/vietnam): Ho Chi Minh City and
// Hanoi only. Its own guide, next to the Asian grocery stores and never mixed with them.
// Data: src/content/imports/vn.json, from the chains' own store lists. A missing field is unknown: never guess it.
export type Lang = "vi" | "en";
export type Text2 = Record<Lang, string>;
export type CityId = "ho-chi-minh-city" | "hanoi";

export interface ImportStore {
  /** "<chain>-<branch>", also its address; "import:<id>" in reviews and reports. */
  id: string;
  /** Key of CHAINS. */
  chain: string;
  branch: string;
  city: CityId;
  /** The district before July 2025 (AREAS), which people still search by. */
  area: string;
  /** As the chain writes it: some with the old district, some with the new ward. */
  address: string;
  phone?: string;
  /** Monday to Sunday, "07:00-21:00". Always from the chain's page. */
  hours?: string[];
  lat?: number;
  lng?: number;
  /** Only the street is known, not the house. */
  approx?: boolean;
  /** Where the position comes from; missing when it is the chain's own. */
  osm?: string;
  /** The page of the chain with this address. */
  source: string;
}
/** What the list and the map need (/api/imports/pins). */
export type ImportPin = Omit<ImportStore, "phone" | "source" | "osm">;

export const IMPORT_BASE = "/imported-goods/vietnam";
/** The day the chains' pages were read. */
export const IMPORT_DAY = "2026-12-25";
export const importLang = (locale: string): Lang => (locale === "vi" ? "vi" : "en");
export const importPath = (p: Pick<ImportStore, "city" | "id">) => `${IMPORT_BASE}/${p.city}/${p.id}`;
export const importReviewId = (id: string) => `import:${id}`;
export const importEventId = (id: string) => `import-${id}`;
export const onMap = <T extends { lat?: number; lng?: number }>(p: T): p is T & { lat: number; lng: number } => p.lat !== undefined && p.lng !== undefined;

// New Year, Tết (from its eve), Hùng Kings' day, 30 April, 1 May and National Day: shops change their
// hours, so the badge says "check first".
const TET = ["2027-02-06", "2028-01-26", "2029-02-13", "2030-02-02"];
const HUNG = ["2027-04-16", "2028-04-04", "2029-04-23", "2030-04-12"];
export const VN = {
  timeZone: "Asia/Ho_Chi_Minh",
  holiday: (iso: string) => {
    const days = (d: string) => (Date.parse(iso) - Date.parse(d)) / 864e5;
    return ["01-01", "04-30", "05-01", "09-01", "09-02"].includes(iso.slice(5)) || HUNG.includes(iso) || TET.some((d) => days(d) >= -1 && days(d) <= 4);
  },
};
