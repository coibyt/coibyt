/** The prize wheel on a salon's own website (Pro plan): settings and their
 * rules. No database code here; the owner's form and the wheel share it. */
import { formatMoney, toSmallestUnit } from "@/lib/money";
import { HOLIDAY_IDS, holidayOn, type HolidayId } from "@/lib/site-game/holidays";

export const GAME_KINDS = ["percent", "amount", "gift", "none"] as const;
export type GameKind = (typeof GAME_KINDS)[number];

export interface GamePrize {
  id: string;
  kind: GameKind;
  /** percent: percent off · amount: whole units of the salon's currency. */
  value: number;
  /** gift: what the client gets, in the salon's words. */
  text: string;
  /** Chance in percent; the prizes that are on add up to 100. */
  odds: number;
  /** How many there are; null = no limit. */
  stock: number | null;
  on: boolean;
}

export interface SalonGameConfig {
  /** First and last day in the salon's time zone (yyyy-mm-dd); "" = no limit. */
  from: string;
  to: string;
  showTimer: boolean;
  seconds: number;
  showExit: boolean;
  /** Days a prize code can be used. */
  validDays: number;
  /** The salon's own conditions, shown in the rules and the prize email. */
  note: string;
  prizes: GamePrize[];
  /** Holidays on which the wheel wears that holiday's colours (owner of Moja Beauty, 2026-12-18). */
  holidays: HolidayId[];
  /** Show the wheel only on those holidays: it appears and goes by itself. */
  holidaysOnly: boolean;
  /** After the wheel stops: knock an egg open, unwrap a box, or show the prize at once. */
  opening: GameOpening;
  /** Music while it turns and when the prize comes out; visitors can turn it off. */
  sound: boolean;
  /** The salon's own booking page (its own website); "" = the VaraaAi booking page. */
  bookUrl: string;
  /** Invite friends: when `inviteNeed` friends have used their own code at the salon, the player gets `invitePercent` % off, at most `inviteMax` times. */
  invite: boolean;
  inviteNeed: number;
  invitePercent: number;
  inviteMax: number;
  /** The salon's own website, where invite links lead (with ?qua=…); "" = the VaraaAi website. */
  homeUrl: string;
}

export const GAME_OPENINGS = ["egg", "box", "none"] as const;
export type GameOpening = (typeof GAME_OPENINGS)[number];

export function defaultGame(locale: string, currency: string): SalonGameConfig {
  const gift = locale === "vi" ? "Tặng dưỡng tay" : locale === "fi" ? "Ilmainen käsihoito" : "Free hand treatment";
  const p = (id: string, kind: GameKind, value: number, odds: number, text = "", stock: number | null = null): GamePrize => ({ id, kind, value, text, odds, stock, on: true });
  return {
    from: "",
    to: "",
    showTimer: true,
    seconds: 30,
    showExit: true,
    validDays: 30,
    note: "",
    holidays: [],
    holidaysOnly: false,
    opening: "egg",
    sound: true,
    bookUrl: "",
    invite: false,
    inviteNeed: 3,
    invitePercent: 15,
    inviteMax: 3,
    homeUrl: "",
    prizes: [
      p("a", "percent", 10, 50),
      p("b", "gift", 0, 15, gift, 20),
      p("c", "percent", 20, 10, "", 20),
      p("d", "amount", currency === "VND" ? 50_000 : 5, 15),
      p("e", "percent", 50, 1, "", 1),
      p("f", "none", 0, 9),
    ],
  };
}

const num = (v: unknown, fallback: number, min: number, max: number) => {
  const n = Number(v);
  return v !== null && v !== "" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
const int = (v: unknown, fallback: number, min: number, max: number) => Math.round(num(v, fallback, min, max));
const date = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : "");
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Only a plain https address. */
const bookUrl = (v: unknown) => {
  const t = text(v, 300);
  try {
    return t && new URL(t).protocol === "https:" ? t : "";
  } catch {
    return "";
  }
};

/** Any stored or posted value turned into complete, safe settings. */
export function cleanGame(raw: unknown, fallback: SalonGameConfig): SalonGameConfig {
  if (!raw || typeof raw !== "object") return fallback;
  const r = raw as Partial<Record<keyof SalonGameConfig, unknown>>;
  const seen = new Set<string>();
  const prizes = Array.isArray(r.prizes)
    ? (r.prizes as Partial<GamePrize>[]).slice(0, 10).flatMap((p): GamePrize[] => {
        const id = String(p?.id ?? "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
        const kind = GAME_KINDS.find((k) => k === p?.kind);
        if (!id || seen.has(id) || !kind) return [];
        seen.add(id);
        return [
          {
            id,
            kind,
            value: int(p?.value, 0, 0, kind === "percent" ? 100 : 100_000_000),
            text: text(p?.text, 60),
            odds: Math.round(num(p?.odds, 0, 0, 100) * 100) / 100,
            stock: p?.stock == null ? null : int(p.stock, 0, 0, 100_000),
            on: p?.on !== false,
          },
        ];
      })
    : fallback.prizes;
  return {
    from: date(r.from),
    to: date(r.to),
    showTimer: r.showTimer !== false,
    seconds: int(r.seconds, fallback.seconds, 5, 600),
    showExit: r.showExit !== false,
    validDays: int(r.validDays, fallback.validDays, 1, 365),
    note: text(r.note, 300),
    prizes,
    holidays: Array.isArray(r.holidays) ? HOLIDAY_IDS.filter((id) => (r.holidays as unknown[]).includes(id)) : fallback.holidays,
    holidaysOnly: r.holidaysOnly === undefined ? fallback.holidaysOnly : r.holidaysOnly === true,
    // Settings saved before 2026-12-18 had none of these: those wheels keep working as they did.
    opening: GAME_OPENINGS.find((o) => o === r.opening) ?? (r.opening === undefined ? "none" : fallback.opening),
    sound: r.sound === undefined ? false : r.sound === true,
    bookUrl: bookUrl(r.bookUrl),
    invite: r.invite === true,
    inviteNeed: int(r.inviteNeed, fallback.inviteNeed, 1, 10),
    invitePercent: int(r.invitePercent, fallback.invitePercent, 5, 50),
    inviteMax: int(r.inviteMax, fallback.inviteMax, 1, 20),
    homeUrl: bookUrl(r.homeUrl),
  };
}

export const gameOdds = (c: SalonGameConfig) => Math.round(c.prizes.filter((p) => p.on).reduce((n, p) => n + p.odds, 0) * 100) / 100;

export type GameProblem = "ODDS" | "NO_SAFE_PRIZE" | "DATES" | "VALUE" | "FEW" | "NO_HOLIDAY";

/** Why these settings can't be switched on yet, or null. */
export function gameProblem(c: SalonGameConfig): GameProblem | null {
  const on = c.prizes.filter((p) => p.on);
  if (on.filter((p) => p.odds > 0).length < 2) return "FEW";
  if (Math.abs(gameOdds(c) - 100) > 0.001) return "ODDS";
  // The wheel must always have somewhere to stop, also when the limited prizes are gone.
  if (!on.some((p) => p.odds > 0 && p.stock === null)) return "NO_SAFE_PRIZE";
  if (c.from && c.to && c.to < c.from) return "DATES";
  if (c.holidaysOnly && !c.holidays.length) return "NO_HOLIDAY";
  if (on.some((p) => (p.kind === "gift" ? !p.text.trim() : p.kind !== "none" && p.value < 1))) return "VALUE";
  return null;
}

const NAMES = {
  vi: { percent: (v: number) => `Giảm ${v}%`, amount: (m: string) => `Giảm ${m}`, none: "Chúc may mắn lần sau" },
  en: { percent: (v: number) => `${v}% off`, amount: (m: string) => `${m} off`, none: "Better luck next time" },
  fi: { percent: (v: number) => `${v} % alennus`, amount: (m: string) => `${m} alennus`, none: "Ei voittoa tällä kertaa" },
};

export function prizeName(p: Pick<GamePrize, "kind" | "value" | "text">, locale: string, currency: string): string {
  const n = NAMES[locale as keyof typeof NAMES] ?? NAMES.en;
  if (p.kind === "gift") return p.text.trim();
  if (p.kind === "none") return n.none;
  if (p.kind === "percent") return n.percent(p.value);
  // Whole amounts only, so "5 €" and not "5,00 €".
  return n.amount(formatMoney(toSmallestUnit(p.value, currency), currency, locale).replace(currency === "VND" ? /$^/ : /[.,]00(?!\d)/, ""));
}

/** Today in the salon's time zone, yyyy-mm-dd. */
export function gameDay(timezone: string, now = new Date()) {
  try {
    return new Intl.DateTimeFormat("sv-SE", { timeZone: timezone }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

export function gameRunning(c: SalonGameConfig, timezone: string, now = new Date()) {
  const day = gameDay(timezone, now);
  return (!c.from || day >= c.from) && (!c.to || day <= c.to) && (!c.holidaysOnly || !!holidayOn(day, c.holidays));
}

/** Picks one by its odds among those given. `roll` is 0…1. */
export function drawPrize<T extends { odds: number }>(prizes: T[], roll: number): T | null {
  const total = prizes.reduce((n, p) => n + p.odds, 0);
  if (total <= 0) return null;
  let at = roll * total;
  for (const p of prizes) {
    at -= p.odds;
    if (at < 0) return p;
  }
  return prizes[prizes.length - 1];
}

/** What the visitor's browser may know. */
export interface PublicGame {
  slug: string;
  salon: string;
  from: string;
  to: string;
  showTimer: boolean;
  seconds: number;
  showExit: boolean;
  validDays: number;
  note: string;
  prizes: { id: string; name: string; odds: number; stock: number | null; none: boolean }[];
  bookHref: string;
  /** Today's holiday look, if the salon switched that holiday on. */
  look: HolidayId | null;
  opening: GameOpening;
  sound: boolean;
  /** Friends needed and the percent off they bring, when inviting is on. */
  invite: { need: number; percent: number } | null;
  /** On a template demo website: a try-out of the Pro feature, nothing sent or saved. */
  demo?: boolean;
}

/** `day` (yyyy-mm-dd, the salon's today) picks the holiday look. */
export function publicGame(c: SalonGameConfig, b: { slug: string; name: string; defaultCurrency: string }, locale: string, day = new Date().toISOString().slice(0, 10)): PublicGame {
  return {
    slug: b.slug,
    salon: b.name,
    from: c.from,
    to: c.to,
    showTimer: c.showTimer,
    seconds: c.seconds,
    showExit: c.showExit,
    validDays: c.validDays,
    note: c.note,
    prizes: c.prizes.filter((p) => p.on && p.odds > 0).map((p) => ({ id: p.id, name: prizeName(p, locale, b.defaultCurrency), odds: p.odds, stock: p.stock, none: p.kind === "none" })),
    bookHref: c.bookUrl || `/site/${b.slug}/booking?locale=${locale}`,
    look: holidayOn(day, c.holidays)?.id ?? null,
    opening: c.opening,
    sound: c.sound,
    invite: c.invite ? { need: c.inviteNeed, percent: c.invitePercent } : null,
  };
}
