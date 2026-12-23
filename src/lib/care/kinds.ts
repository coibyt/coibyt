/** What kind of treatment a service is, for the aftercare email and the
 * "book again" reminder. The owner can set it (Service.careKind); otherwise it
 * is read from the service's name in Vietnamese, English or Finnish. An
 * unknown service gets no kind, and so no email. */

export const CARE_KINDS = [
  "lash_ext", "lash_lift", "lash_tint", "brow_tint", "brow_lami",
  "gel", "acrylic", "manicure", "pedicure",
  "hair_color", "hair_perm", "haircut", "head_spa",
  "facial", "massage", "wax",
] as const;
export type CareKind = (typeof CARE_KINDS)[number];

/** Usual weeks until the next visit; the salon can change them. */
export const CARE_WEEKS: Record<CareKind, number> = {
  lash_ext: 3, lash_lift: 7, lash_tint: 4, brow_tint: 4, brow_lami: 7,
  gel: 4, acrylic: 3, manicure: 4, pedicure: 5,
  hair_color: 6, hair_perm: 12, haircut: 5, head_spa: 4,
  facial: 4, massage: 4, wax: 4,
};

/** Kinds where a first set and a refill are different services. */
export const REFILL_KINDS: CareKind[] = ["lash_ext", "gel", "acrylic"];
export const REFILL_NAME = /huolto|refill|infill|\bfill\b|dặm/iu;

export const isCareKind = (v: unknown): v is CareKind => CARE_KINDS.includes(v as CareKind);

const L = "(?<!\\p{L})";
const R = "(?!\\p{L})";
const re = (s: string) => new RegExp(s, "iu");

const NEW_WORK = re(`${L}(uudet|uusi|new|refill|infill|huolto|dặm|mới)`);
const REMOVAL = re(`poisto|remov|soak.?off|${L}tháo${R}|${L}gỡ (mi|móng|gel)`);
const NEVER = re(`korjaus|nail repair|sửa móng|microblad|permanent make|kestopigment|${L}pmu${R}|${L}phun${R}|${L}xăm|yoni|lingam|make-?up|meikk|trang điểm|false lash|irtorips|lesson|course|kurssi|khóa học|consult|konsult|tư vấn`);

const LASH = re(`rips|(?<!f)lash|${L}mi${R}`);
const BROW = re(`kulm|brow|${L}mày${R}`);
const LIFT = re(`kestotaiv|taivut|lift|${L}uốn${R}|${L}perm`);
const TINT = re(`värj|väri|tint|nhuộm|dye|colou?r|henna`);
const LAMI = re(`lamin|${L}lami|brow lift`);
const SET = re("pidenn|extension|huolto|refill|infill|volyym|volume|hybrid|classic|klass|nối|dặm|full set");

const TOE = re(`varpa|jalkahoi|pedi[kc]|${L}toe|${L}chân${R}(?! mày)|foot`);
const NAIL = re(`kyn(si|ne|te)|${L}nail|${L}gel${R}|geeli|kestolak|lakkaus|shellac|mani[kc]|käsihoi|hand (care|treatment)|paraff|acryl|akry|${L}móng|${L}sơn${R}|đắp bột|úp móng`);
const GEL = re(`${L}gel${R}|geeli|kestolak|lakkaus|shellac|rakenne|extension|pidenn|ombre|ombré|chrome|french|ransk|nail art|úp|vẽ|${L}sơn${R}`);
const ACRYLIC = re("acryl|akry|đắp bột|dip powder");
const PLAIN_HAND = re("mani[kc]|käsihoi|hand (care|treatment)|paraff|cắt da|chăm sóc móng|chăm sóc tay");

const HEAD = re(`head ?spa|scalp|päähieron|hiuspohj|${L}gội`);
const MASSAGE = re(`massage|hieron|mát.?xa|reflexolog|vyöhyketer|couples spa`);
const FACIAL = re(`facial|kasvo|da mặt|${L}mụn|skin ?care|${L}peel`);
const WAX = re(`${L}wax|vahaus|sokeroin|sugaring`);
const HAIR_COLOR = re("nhuộm|värj|colou?r|balayage|highlight|raidat|raidoi|vaalenn|bleach|tẩy tóc|tint");
const HAIR_PERM = re(`${L}uốn|duỗi|${L}perm|smooth|keratin|suorist|relaxer`);
const HAIRCUT = re(`${L}(hair ?)?cut|leikkaus|${L}cắt|${L}trim|shav|${L}fade|parran|${L}cạo`);

export function detectCareKinds(name: string, categorySlug?: string | null): CareKind[] {
  const n = name.normalize("NFC");
  if (NEVER.test(n) || (REMOVAL.test(n) && !NEW_WORK.test(n))) return [];
  const out: CareKind[] = [];

  const brow = BROW.test(n);
  // "eyebrow lash"-free names in the lash category ("Quick refill volume") are extensions.
  const lash = LASH.test(n) || (categorySlug === "eyebrows-lashes" && !brow && SET.test(n) && !NAIL.test(n));
  if (lash) {
    const lift = LIFT.test(n.replace(/brow lift/iu, ""));
    if (lift) out.push("lash_lift");
    else if (SET.test(n)) out.push("lash_ext");
    else out.push(TINT.test(n) ? "lash_tint" : "lash_ext");
  }
  if (brow) out.push(LAMI.test(n) ? "brow_lami" : "brow_tint");
  if (out.length) return out;

  const massage = MASSAGE.test(n);
  const head = HEAD.test(n);
  if (!massage && !head) {
    if (TOE.test(n)) return ["pedicure"];
    if (NAIL.test(n) || categorySlug === "nails") {
      if (ACRYLIC.test(n)) return ["acrylic"];
      if (GEL.test(n) || /dặm|refill|infill|huolto/iu.test(n)) return ["gel"];
      return PLAIN_HAND.test(n) ? ["manicure"] : [];
    }
  }
  if (WAX.test(n)) return ["wax"];
  if (head) out.push("head_spa");
  else if (massage) out.push("massage");
  if (FACIAL.test(n)) out.push("facial");
  if (out.length) return out;

  if (HAIR_COLOR.test(n)) return ["hair_color"];
  if (HAIR_PERM.test(n)) return ["hair_perm"];
  if (HAIRCUT.test(n)) return ["haircut"];
  return [];
}

/** The owner's choice first ("none" = no email), then the name. */
export function serviceCareKinds(s: { name: string; careKind: string | null; category?: { slug: string } | null }): CareKind[] {
  if (s.careKind === "none") return [];
  if (isCareKind(s.careKind)) return [s.careKind];
  return detectCareKinds(s.name, s.category?.slug);
}

/** Business.careSettings: per kind, the salon's own weeks, note and off switch. */
export interface CareKindSetting { off?: boolean; weeks?: number; note?: string }
export type CareSettings = Partial<Record<CareKind, CareKindSetting>>;

export function readCareSettings(json: unknown): CareSettings {
  const out: CareSettings = {};
  if (!json || typeof json !== "object" || Array.isArray(json)) return out;
  for (const k of CARE_KINDS) {
    const v = (json as Record<string, unknown>)[k];
    if (!v || typeof v !== "object") continue;
    const { off, weeks, note } = v as Record<string, unknown>;
    out[k] = {
      ...(off === true ? { off: true } : {}),
      ...(typeof weeks === "number" && weeks >= 1 && weeks <= 52 ? { weeks: Math.round(weeks) } : {}),
      ...(typeof note === "string" && note.trim() ? { note: note.trim().slice(0, 600) } : {}),
    };
  }
  return out;
}

/** Automatic "book again" reminders are advertising. Polish law asks for the
 * customer's consent first (Prawo komunikacji elektronicznej, art. 398), so
 * there the owner has to turn them on. */
const REBOOK_ASK_FIRST = ["PL"];
export const rebookAutoEnabled = (b: { rebookAutoOn: boolean | null; country: string }) => b.rebookAutoOn ?? !REBOOK_ASK_FIRST.includes(b.country);
