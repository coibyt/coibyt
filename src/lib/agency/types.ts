export type AgencyLocale = "vi" | "en" | "fi";
export type MemberRole = "DIRECTOR" | "LEADER" | "SALE";
export type ListingStatus = "PENDING" | "ACTIVE" | "DEAL" | "DEPOSIT" | "SOLD" | "PAUSED" | "REJECTED" | "STALE";
export type ListingKind = "HOUSE" | "APARTMENT";
export type DealType = "SALE" | "RENT";
export type Legal = "SO_HONG" | "SO_CHUNG" | "HDMB" | "MORTGAGE" | "OTHER";
export type LeadStatus = "NEW" | "CALLED" | "VIEWING" | "WON" | "LOST";
export type LeadSource = "WEB" | "FACEBOOK" | "ZALO" | "REFERRAL" | "WALKIN";
export type DealStatus = "PENDING" | "EARNED" | "PAID";
export type SplitRole = "SOURCE" | "CLOSER" | "LEADER" | "FIRM";

export const LISTING_STATUSES: ListingStatus[] = ["PENDING", "ACTIVE", "DEAL", "DEPOSIT", "SOLD", "PAUSED", "REJECTED", "STALE"];
export const LEAD_STATUSES: LeadStatus[] = ["NEW", "CALLED", "VIEWING", "WON", "LOST"];
export const LEGALS: Legal[] = ["SO_HONG", "SO_CHUNG", "HDMB", "MORTGAGE", "OTHER"];
export const FACINGS = ["N", "S", "E", "W", "NE", "NW", "SE", "SW"] as const;
/** Statuses a visitor of the public site may see. */
export const PUBLIC_STATUSES: ListingStatus[] = ["ACTIVE", "DEAL", "DEPOSIT", "SOLD"];

export type FirmSettings = {
  /** Fixed commission split in percent of the fee; adds up to 100. */
  split: Record<SplitRole, number>;
  /** Paid to whoever brought a listing in, once a manager approves it (VND). */
  intakeBonus: number;
  /** Default months a source keeps a listing as theirs. */
  holdMonths: number;
  /** A lead nobody called within this many minutes goes to the next sales person. */
  leadTimeoutMin: number;
  /** Listings nobody re-checked with the owner for this long are hidden. */
  staleDays: number;
  /** Remind the source to call the owner again after this many days. */
  recheckDays: number;
  hotline: string;
  zalo: string;
  address: string;
  city: string;
  tagline: string;
  /** End of the free trial (ISO date), for firms made from the template. */
  trialUntil?: string;
  /** Join links for staff: token → member id. */
  invites?: Record<string, string>;
};

export const DEFAULT_SETTINGS: FirmSettings = {
  split: { SOURCE: 20, CLOSER: 40, LEADER: 5, FIRM: 35 },
  intakeBonus: 100_000,
  holdMonths: 3,
  leadTimeoutMin: 15,
  staleDays: 30,
  recheckDays: 7,
  hotline: "",
  zalo: "",
  address: "",
  city: "",
  tagline: "",
};

export type Actor = { memberId: string | null; name: string; role: MemberRole | "VISITOR"; team: string };

export type Split = { memberId: string | null; name: string; role: SplitRole; pct: number; amount: number };
