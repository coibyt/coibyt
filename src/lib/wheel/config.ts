/** The lucky wheel's settings (owner, 2026-12-16): prizes, odds, stock, dates,
 * when it shows and what a referral gives. Saved as the platform setting
 * "luckyWheel"; everything starts switched off. No database code here, so the
 * admin form and the wheel itself can share it. */
import { l3, type L3 } from "@/lib/academy/types";
import { wheelStyleId, type WheelStyleId } from "@/lib/wheel/styles";

/** "none" is the slice without a prize ("better luck next time"). */
export type PrizeKind = "coupon" | "course" | "pro" | "again" | "cash" | "none";
export const PRIZE_KINDS: PrizeKind[] = ["coupon", "course", "pro", "again", "cash", "none"];

export interface Prize {
  id: string;
  kind: PrizeKind;
  name: L3;
  /** Chance in percent; the prizes that are on add up to 100. */
  odds: number;
  /** How many there are; null = no limit. */
  stock: number | null;
  on: boolean;
  /** coupon: percent off · pro: months · cash: whole euros · otherwise unused. */
  value: number;
}

export interface TopPrize {
  from: number;
  to: number;
  euros: number;
  /** Study card: one course of your choice, or all of them, for a year. */
  card: "one" | "all" | "none";
}

/** Texts the admin can write over (owner, 2026-12-16). Empty in a language = the built-in text of that language. */
export const WHEEL_TEXTS = { title: 80, intro: 300, email: 60, consent: 400, send: 40, who: 300, rulesTitle: 60, rulesText: 5000, moreRules: 2000 } as const;
export type WheelTextKey = keyof typeof WHEEL_TEXTS;
export type WheelTexts = Record<WheelTextKey, L3>;
const NO_TEXTS = Object.fromEntries(Object.keys(WHEEL_TEXTS).map((k) => [k, l3("", "", "")])) as WheelTexts;

/** How the prize comes out after the wheel has stopped. */
export type Opening = "egg" | "box" | "none";
export const OPENINGS: Opening[] = ["egg", "box", "none"];
/** How slowly the last slices pass: degrees of the turn that go at a crawl. */
export const CRAWL = { 1: 0, 2: 140, 3: 300 } as const;
export type Suspense = keyof typeof CRAWL;

export interface WheelConfig {
  on: boolean;
  opening: Opening;
  /** Music and sounds; a visitor can always switch them off. */
  sound: boolean;
  spinSeconds: number;
  suspense: Suspense;
  /** Which look the wheel and the prize card have. */
  style: WheelStyleId;
  /** Turns each person gets; every prize they win is theirs. */
  spins: number;
  /** First and last day, Helsinki time (yyyy-mm-dd). */
  from: string;
  to: string;
  /** Only people in Finland (device time zone Europe/Helsinki) can enter. */
  finlandOnly: boolean;
  showTimer: boolean;
  seconds: number;
  showExit: boolean;
  exitSeconds: number;
  /** Days until it opens by itself again after someone closed it. */
  againDays: number;
  prizes: Prize[];
  inviteEmail: boolean;
  inviteMinutes: number;
  /** A study card for every n friends. */
  friendsPerCard: number;
  top: TopPrize[];
  texts: WheelTexts;
}

export const MAX_SPINS = 10;

export const DEFAULT_WHEEL: WheelConfig = {
  on: false,
  style: "royal",
  opening: "egg",
  sound: true,
  spinSeconds: 10,
  suspense: 3,
  spins: 1,
  from: "2027-01-01",
  to: "2027-01-31",
  finlandOnly: true,
  showTimer: true,
  seconds: 45,
  showExit: true,
  exitSeconds: 10,
  againDays: 7,
  prizes: [
    { id: "half", kind: "coupon", name: l3("Giảm 50% một khóa học", "50% off one course", "50 % alennus yhdestä kurssista"), odds: 40, stock: null, on: true, value: 50 },
    { id: "course", kind: "course", name: l3("Tặng một khóa học", "One free course", "Yksi ilmainen kurssi"), odds: 20, stock: null, on: true, value: 0 },
    { id: "pro1", kind: "pro", name: l3("Pro miễn phí 1 tháng", "Pro free for 1 month", "Pro ilmaiseksi 1 kk"), odds: 20, stock: null, on: true, value: 1 },
    { id: "again", kind: "again", name: l3("Quay thêm lần nữa", "Spin again", "Pyöräytä uudelleen"), odds: 18, stock: null, on: true, value: 0 },
    { id: "pro12", kind: "pro", name: l3("Pro miễn phí 1 năm", "Pro free for 1 year", "Pro ilmaiseksi 1 vuosi"), odds: 1.5, stock: 20, on: true, value: 12 },
    { id: "cash30", kind: "cash", name: l3("Tiền mặt 30 €", "30 € in cash", "30 € rahana"), odds: 0.4, stock: 3, on: true, value: 30 },
    { id: "cash70", kind: "cash", name: l3("Tiền mặt 70 €", "70 € in cash", "70 € rahana"), odds: 0.1, stock: 1, on: true, value: 70 },
  ],
  inviteEmail: true,
  inviteMinutes: 10,
  friendsPerCard: 5,
  top: [
    { from: 1, to: 1, euros: 70, card: "all" },
    { from: 2, to: 2, euros: 30, card: "all" },
    { from: 3, to: 3, euros: 20, card: "all" },
    { from: 4, to: 10, euros: 10, card: "one" },
  ],
  texts: NO_TEXTS,
};

const num = (v: unknown, fallback: number, min: number, max: number) => {
  const n = Number(v);
  return v !== null && v !== "" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const int = (v: unknown, fallback: number, min: number, max: number) => Math.round(num(v, fallback, min, max));
const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);
const date = (v: unknown, fallback: string) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : fallback);
const text = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 60) : "");

const cleanTexts = (raw: unknown) => {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<WheelTextKey, Partial<L3>>>;
  return Object.fromEntries(
    (Object.entries(WHEEL_TEXTS) as [WheelTextKey, number][]).map(([k, max]) => {
      const one = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, max) : "");
      return [k, l3(one(r[k]?.vi), one(r[k]?.en), one(r[k]?.fi))];
    }),
  ) as WheelTexts;
};

export const openingOf = (v: unknown): Opening => OPENINGS.find((o) => o === v) ?? DEFAULT_WHEEL.opening;

/** Any stored or posted value turned into complete, safe settings. */
export function cleanWheel(raw: unknown): WheelConfig {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<keyof WheelConfig, unknown>>;
  const d = DEFAULT_WHEEL;
  const seen = new Set<string>();
  const prizes = Array.isArray(r.prizes)
    ? (r.prizes as Partial<Prize>[]).slice(0, 12).flatMap((p): Prize[] => {
        const id = String(p?.id ?? "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
        const kind = PRIZE_KINDS.find((k) => k === p?.kind);
        const vi = text(p?.name?.vi);
        const name = { vi, en: text(p?.name?.en) || vi, fi: text(p?.name?.fi) || text(p?.name?.en) || vi };
        if (!id || seen.has(id) || !kind || !vi) return [];
        seen.add(id);
        const max = kind === "coupon" ? 99 : kind === "pro" ? 24 : 1000;
        return [{ id, kind, name, odds: Math.round(num(p?.odds, 0, 0, 100) * 100) / 100, stock: p?.stock == null ? null : int(p.stock, 0, 0, 100000), on: bool(p?.on, true), value: int(p?.value, 0, 0, max) }];
      })
    : d.prizes;
  const top = Array.isArray(r.top)
    ? (r.top as Partial<TopPrize>[]).slice(0, 10).map((t): TopPrize => {
        const from = int(t?.from, 1, 1, 100);
        return { from, to: int(t?.to, from, from, 100), euros: int(t?.euros, 0, 0, 1000), card: t?.card === "all" || t?.card === "one" ? t.card : "none" };
      })
    : d.top;
  return {
    on: bool(r.on, d.on),
    style: wheelStyleId(r.style),
    opening: openingOf(r.opening),
    sound: bool(r.sound, d.sound),
    spinSeconds: int(r.spinSeconds, d.spinSeconds, 4, 20),
    suspense: int(r.suspense, d.suspense, 1, 3) as Suspense,
    spins: int(r.spins, d.spins, 1, MAX_SPINS),
    from: date(r.from, d.from),
    to: date(r.to, d.to),
    finlandOnly: bool(r.finlandOnly, d.finlandOnly),
    showTimer: bool(r.showTimer, d.showTimer),
    seconds: int(r.seconds, d.seconds, 5, 900),
    showExit: bool(r.showExit, d.showExit),
    exitSeconds: int(r.exitSeconds, d.exitSeconds, 0, 300),
    againDays: int(r.againDays, d.againDays, 1, 90),
    prizes,
    inviteEmail: bool(r.inviteEmail, d.inviteEmail),
    inviteMinutes: int(r.inviteMinutes, d.inviteMinutes, 0, 1440),
    friendsPerCard: int(r.friendsPerCard, d.friendsPerCard, 1, 100),
    top,
    texts: cleanTexts(r.texts),
  };
}

export const oddsTotal = (c: WheelConfig) => Math.round(c.prizes.filter((p) => p.on).reduce((n, p) => n + p.odds, 0) * 100) / 100;

export type WheelProblem = "ODDS" | "NO_SAFE_PRIZE" | "DATES" | "VALUE";

/** Why these settings can't be switched on yet, or null. */
export function wheelProblem(c: WheelConfig): WheelProblem | null {
  if (Math.abs(oddsTotal(c) - 100) > 0.001) return "ODDS";
  // Every turn must be able to stop somewhere, also when the limited prizes are gone and after "spin again".
  if (!c.prizes.some((p) => p.on && p.odds > 0 && p.stock === null && p.kind !== "again")) return "NO_SAFE_PRIZE";
  if (c.to < c.from) return "DATES";
  if (c.prizes.some((p) => p.on && p.value < 1 && (p.kind === "coupon" || p.kind === "pro" || p.kind === "cash"))) return "VALUE";
  return null;
}

/** The wheel has a slice without a prize, so it must not promise that every spin wins. */
export const canLose = (prizes: { kind: PrizeKind; odds: number; on?: boolean }[]) => prizes.some((p) => p.kind === "none" && p.odds > 0 && p.on !== false);

/** Today in Helsinki, yyyy-mm-dd. */
export const helsinkiDay = (d = new Date()) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Helsinki" }).format(d);

export const wheelRunning = (c: WheelConfig, day = helsinkiDay()) => c.on && day >= c.from && day <= c.to;

/** Picks one prize by its odds among those given. `roll` is 0…1. */
export function pickPrize<P extends { odds: number }>(prizes: P[], roll: number): P | null {
  const total = prizes.reduce((n, p) => n + p.odds, 0);
  if (total <= 0) return null;
  let at = roll * total;
  for (const p of prizes) {
    at -= p.odds;
    if (at < 0) return p;
  }
  return prizes[prizes.length - 1];
}

/** What the browser may know. */
export interface PublicWheel {
  style: WheelStyleId;
  opening: Opening;
  sound: boolean;
  spinSeconds: number;
  suspense: Suspense;
  spins: number;
  from: string;
  to: string;
  finlandOnly: boolean;
  showTimer: boolean;
  seconds: number;
  showExit: boolean;
  exitSeconds: number;
  againDays: number;
  prizes: { id: string; kind: PrizeKind; name: L3; odds: number; stock: number | null }[];
  friendsPerCard: number;
  top: TopPrize[];
  texts: WheelTexts;
  /** New entries are taken today. */
  running: boolean;
  /** An admin trying it out: any number of turns, nothing saved or sent. */
  preview: boolean;
}

export const publicWheel = (c: WheelConfig, preview: boolean): PublicWheel => ({
  style: c.style,
  opening: c.opening,
  sound: c.sound,
  spinSeconds: c.spinSeconds,
  suspense: c.suspense,
  spins: c.spins,
  from: c.from,
  to: c.to,
  finlandOnly: c.finlandOnly,
  showTimer: c.showTimer,
  seconds: c.seconds,
  showExit: c.showExit,
  exitSeconds: c.exitSeconds,
  againDays: c.againDays,
  prizes: c.prizes.filter((p) => p.on && p.odds > 0).map((p) => ({ id: p.id, kind: p.kind, name: p.name, odds: p.odds, stock: p.stock })),
  friendsPerCard: c.friendsPerCard,
  top: c.top,
  texts: c.texts,
  running: preview || wheelRunning(c),
  preview,
});

/** Time zones a browser in Finland reports. Windows computers set to Finnish time but another region say Kyiv,
 * because they share the zone; the rules still ask for someone living in Finland. */
export const isFinnishZone = (tz: string) => /^Europe\/(Helsinki|Mariehamn|Kiev|Kyiv)$/.test(tz);
