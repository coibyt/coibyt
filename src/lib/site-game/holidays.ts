/** Holiday looks of a salon's prize wheel and their days (owner of Moja Beauty, 2026-12-18):
 * on a holiday the salon has switched on, the wheel takes that holiday's colours, and it can
 * show only on those days. Days that move are worked out per year. No database or browser code here. */
import type { CSSProperties } from "react";
import type { DiscTheme } from "@/lib/wheel/styles";

export const HOLIDAY_IDS = ["tet", "laskiainen", "valentine", "women", "easter", "vappu", "mother", "midsummer", "halloween", "father", "blackweek", "christmas", "independence", "newyear"] as const;
export type HolidayId = (typeof HOLIDAY_IDS)[number];
type L3 = { vi: string; en: string; fi: string };

export interface HolidayLook {
  id: HolidayId;
  name: L3;
  /** The line above the wheel's title. */
  kick: L3;
  disc: DiscTheme;
  /** Panel colours, hex. */
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  /** Falling on the panel. */
  deco: string[];
  /** Wins when two holidays share a day; otherwise the shorter one does. */
  prio?: number;
  /** First and last day in a year (UTC midnights), or null. */
  days: (y: number) => [Date, Date] | null;
}

const d = (y: number, m: number, day: number) => new Date(Date.UTC(y, m - 1, day));
const add = (t: Date, n: number) => new Date(t.getTime() + n * 864e5);

/** Easter Sunday, Gregorian calendar (anonymous algorithm). */
export function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, e = Math.floor(b / 4), f = b % 4, g = Math.floor((b + 8) / 25), h = Math.floor((b - g + 1) / 3);
  const i = (19 * a + b - e - h + 15) % 30, k = Math.floor(c / 4), l = c % 4, m = (32 + 2 * f + 2 * k - i - l) % 7, n = Math.floor((a + 11 * i + 22 * m) / 451);
  return d(y, Math.floor((i + m - 7 * n + 114) / 31), ((i + m - 7 * n + 114) % 31) + 1);
}
/** The n-th weekday (0 = Sunday) of a month. */
const nth = (y: number, m: number, wd: number, n: number) => {
  const first = d(y, m, 1);
  return add(first, ((wd - first.getUTCDay() + 7) % 7) + (n - 1) * 7);
};
/** Midsummer Eve: the Friday from 19 to 25 June. */
const midsummer = (y: number) => {
  for (let i = 19; i <= 25; i++) if (d(y, 6, i).getUTCDay() === 5) return d(y, 6, i);
  return d(y, 6, 19);
};
/** Lunar New Year, from the published calendar. */
const TET: Record<number, [number, number]> = { 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8] };

const s = (fill: string, text = "#ffffff") => ({ fill, text });
const disc = (slices: { fill: string; text: string }[], rim: string, hub: string): DiscTheme => ({ slices, rim, hub: { fill: hub, text: "#ffffff" }, bulbs: ["#ffffff"] });
const l3 = (vi: string, en: string, fi: string): L3 => ({ vi, en, fi });

export const HOLIDAYS: Record<HolidayId, HolidayLook> = {
  tet: { id: "tet", name: l3("Tết Nguyên Đán", "Lunar New Year", "Kuukalenterin uusivuosi"), kick: l3("Chúc mừng năm mới", "Happy Lunar New Year", "Onnellista kuuvuotta"),
    disc: disc([s("#c8102e"), s("#ffd23f", "#7a0a17"), s("#9e0b22"), s("#fff4d6", "#c8102e"), s("#e2462f"), s("#ffd23f", "#7a0a17")], "#f5b700", "#7a0a17"),
    bg: "#fff7e8", ink: "#5a0a12", muted: "#8a5a50", accent: "#c8102e", accentInk: "#ffffff", deco: ["🏮", "🌸", "🧧"], prio: 1,
    days: (y) => { const t = TET[y]; if (!t) return null; const day = d(y, t[0], t[1]); return [add(day, -7), add(day, 3)]; } },
  laskiainen: { id: "laskiainen", name: l3("Laskiainen", "Shrovetide", "Laskiainen"), kick: l3("Vòng quay Laskiainen", "Shrovetide prize wheel", "Laskiaisen lahjapyörä"),
    disc: disc([s("#3d7bb5"), s("#ffffff", "#24507a"), s("#8cc0e8", "#123a5c"), s("#ffffff", "#24507a"), s("#24507a"), s("#ffe8a3", "#24507a")], "#c7dff2", "#24507a"),
    bg: "#f3f8fc", ink: "#123a5c", muted: "#4f6b82", accent: "#24507a", accentInk: "#ffffff", deco: ["❄", "🛷"],
    days: (y) => { const t = add(easter(y), -49); return [add(t, -5), add(t, 2)]; } },
  valentine: { id: "valentine", name: l3("Valentine", "Valentine's Day", "Ystävänpäivä"), kick: l3("Vòng quay Valentine", "Valentine's prize wheel", "Ystävänpäivän lahjapyörä"),
    disc: disc([s("#d6336c"), s("#ffe3ec", "#a61e4d"), s("#a61e4d"), s("#ffffff", "#d6336c"), s("#f06595"), s("#ffe3ec", "#a61e4d")], "#f8a5c2", "#a61e4d"),
    bg: "#fff5f8", ink: "#5c0f2e", muted: "#8c5068", accent: "#d6336c", accentInk: "#ffffff", deco: ["💕", "❤", "💗"],
    days: (y) => [d(y, 2, 7), d(y, 2, 14)] },
  women: { id: "women", name: l3("Quốc tế Phụ nữ 8/3", "Women's Day", "Naistenpäivä"), kick: l3("Mừng ngày 8/3", "Happy Women's Day", "Hyvää naistenpäivää"),
    disc: disc([s("#7b4fa0"), s("#fff3a6", "#5a3478"), s("#b18bd1", "#2e1745"), s("#ffffff", "#7b4fa0"), s("#5a3478"), s("#ffe066", "#5a3478")], "#ffd43b", "#5a3478"),
    bg: "#faf6fd", ink: "#2e1745", muted: "#6a5580", accent: "#7b4fa0", accentInk: "#ffffff", deco: ["🌼", "💐", "✿"],
    days: (y) => [d(y, 3, 4), d(y, 3, 8)] },
  easter: { id: "easter", name: l3("Phục sinh", "Easter", "Pääsiäinen"), kick: l3("Vòng quay Phục sinh", "Easter prize wheel", "Pääsiäisen lahjapyörä"),
    disc: disc([s("#f7d84a", "#5b4a00"), s("#a8d5a2", "#1f4d1a"), s("#f4a6c6", "#6b1840"), s("#c3b5f0", "#33246b"), s("#fffbe6", "#5b4a00"), s("#8fd3e8", "#0f4d5e")], "#7cb36b", "#5b8a4a"),
    bg: "#fffdf3", ink: "#3d3500", muted: "#6d6640", accent: "#5b8a4a", accentInk: "#ffffff", deco: ["🐣", "🌷", "🥚"],
    days: (y) => { const e = easter(y); return [add(e, -7), add(e, 1)]; } },
  vappu: { id: "vappu", name: l3("Lễ Vappu 1/5", "May Day", "Vappu"), kick: l3("Vui lễ Vappu!", "Happy May Day!", "Hauskaa vappua!"),
    disc: disc([s("#e63946"), s("#ffd60a", "#5c2b00"), s("#1d70b8"), s("#ffffff", "#e63946"), s("#2a9d8f"), s("#ffd60a", "#1d3557")], "#1d3557", "#1d3557"),
    bg: "#fffdf5", ink: "#1d3557", muted: "#56627a", accent: "#e63946", accentInk: "#ffffff", deco: ["🎈", "🎉", "🥂"],
    days: (y) => [d(y, 4, 24), d(y, 5, 1)] },
  mother: { id: "mother", name: l3("Ngày của Mẹ", "Mother's Day", "Äitienpäivä"), kick: l3("Mừng Ngày của Mẹ", "Happy Mother's Day", "Hyvää äitienpäivää"),
    disc: disc([s("#e07a8f"), s("#fff0f3", "#9d3c55"), s("#9d3c55"), s("#ffffff", "#e07a8f"), s("#c95b75"), s("#fde2e8", "#9d3c55")], "#f2c1cc", "#9d3c55"),
    bg: "#fff8fa", ink: "#5a1f30", muted: "#8a5a68", accent: "#c95b75", accentInk: "#ffffff", deco: ["🌷", "💐", "🌸"],
    days: (y) => { const t = nth(y, 5, 0, 2); return [add(t, -6), t]; } },
  midsummer: { id: "midsummer", name: l3("Hạ chí (Juhannus)", "Midsummer", "Juhannus"), kick: l3("Vui lễ Hạ chí!", "Happy Midsummer!", "Hyvää juhannusta!"),
    disc: disc([s("#2d6a4f"), s("#ffffff", "#2d6a4f"), s("#40916c"), s("#ffe66d", "#2d4a22"), s("#1b4965"), s("#d8f3dc", "#1b4332")], "#95d5b2", "#1b4332"),
    bg: "#f6fbf7", ink: "#1b4332", muted: "#4d6b5a", accent: "#2d6a4f", accentInk: "#ffffff", deco: ["🌿", "☀", "🌼"],
    days: (y) => { const t = midsummer(y); return [add(t, -6), add(t, 1)]; } },
  halloween: { id: "halloween", name: l3("Halloween", "Halloween", "Halloween"), kick: l3("Vòng quay Halloween", "Spooky prize wheel", "Kauhean hyvä lahjapyörä"),
    disc: disc([s("#ff7518", "#1a0e24"), s("#1a0e24", "#ff9a3c"), s("#6a2c91"), s("#ffb347", "#1a0e24"), s("#2b1640", "#c7f464"), s("#ff7518", "#1a0e24")], "#6a2c91", "#1a0e24"),
    bg: "#1d1328", ink: "#f8eedd", muted: "#c9b8d6", accent: "#ff7518", accentInk: "#1a0e24", deco: ["🎃", "🦇", "👻"],
    days: (y) => [d(y, 10, 24), d(y, 10, 31)] },
  father: { id: "father", name: l3("Ngày của Cha", "Father's Day", "Isänpäivä"), kick: l3("Mừng Ngày của Cha", "Happy Father's Day", "Hyvää isänpäivää"),
    disc: disc([s("#264653"), s("#e9f1f3", "#264653"), s("#2a6f97"), s("#f4a261", "#3b1f0b"), s("#1d3d4c"), s("#e9f1f3", "#264653")], "#a7c4d0", "#264653"),
    bg: "#f5f9fa", ink: "#1d3d4c", muted: "#55707c", accent: "#2a6f97", accentInk: "#ffffff", deco: ["👔", "☕"],
    days: (y) => { const t = nth(y, 11, 0, 2); return [add(t, -6), t]; } },
  blackweek: { id: "blackweek", name: l3("Black Friday", "Black Week", "Black Week"), kick: l3("Vòng quay Black Friday", "Black Week prize wheel", "Black Week -lahjapyörä"),
    disc: disc([s("#111111", "#f5c518"), s("#f5c518", "#111111"), s("#2b2b2b"), s("#f5c518", "#111111"), s("#111111"), s("#3a3a3a", "#f5c518")], "#f5c518", "#111111"),
    bg: "#141414", ink: "#f5f5f5", muted: "#bdbdbd", accent: "#f5c518", accentInk: "#111111", deco: ["★"],
    days: (y) => { const t = nth(y, 11, 5, 4); return [add(t, -4), add(t, 3)]; } },
  christmas: { id: "christmas", name: l3("Giáng sinh (Noel)", "Christmas", "Joulu"), kick: l3("Vòng quay Giáng sinh", "Christmas prize wheel", "Joulun lahjapyörä"),
    disc: disc([s("#b3121f"), s("#fdf6ec", "#1f3d2b"), s("#1f5c3a"), s("#f4d58d", "#5c1a10"), s("#7d0c16"), s("#fdf6ec", "#b3121f")], "#d4a84b", "#1f3d2b"),
    bg: "#fdf6ec", ink: "#3a1a12", muted: "#7a5a4a", accent: "#b3121f", accentInk: "#ffffff", deco: ["❄", "✦", "❅"],
    days: (y) => [d(y, 12, 1), d(y, 12, 26)] },
  independence: { id: "independence", name: l3("Quốc khánh Phần Lan", "Finnish Independence Day", "Itsenäisyyspäivä"), kick: l3("Mừng Quốc khánh Phần Lan", "Happy Independence Day", "Hyvää itsenäisyyspäivää"),
    disc: disc([s("#002f6c"), s("#ffffff", "#002f6c"), s("#3a6fb5"), s("#ffffff", "#002f6c"), s("#0d4a94"), s("#dbe7f6", "#002f6c")], "#c9d6e8", "#002f6c"),
    bg: "#f4f8fd", ink: "#0c2340", muted: "#4d6380", accent: "#002f6c", accentInk: "#ffffff", deco: ["❄", "🕯"],
    days: (y) => [d(y, 12, 4), d(y, 12, 6)] },
  newyear: { id: "newyear", name: l3("Năm mới", "New Year", "Uusivuosi"), kick: l3("Vòng quay Năm mới", "New Year prize wheel", "Uuden vuoden lahjapyörä"),
    disc: disc([s("#141a33"), s("#e9c46a", "#141a33"), s("#2b3a67"), s("#f2f2f2", "#141a33"), s("#3d2c5e"), s("#c0c7d6", "#141a33")], "#e9c46a", "#141a33"),
    bg: "#f7f5ef", ink: "#141a33", muted: "#5a5f73", accent: "#2b3a67", accentInk: "#ffffff", deco: ["✨", "🎆", "✦"],
    days: (y) => [d(y, 12, 27), d(y + 1, 1, 6)] },
};

export const isHoliday = (v: unknown): v is HolidayId => typeof v === "string" && (HOLIDAY_IDS as readonly string[]).includes(v);
const iso = (t: Date) => t.toISOString().slice(0, 10);

/** The holiday of `day` (yyyy-mm-dd) among those switched on, or null. */
export function holidayOn(day: string, on: readonly HolidayId[]): HolidayLook | null {
  const t = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(t.getTime())) return null;
  const y = t.getUTCFullYear();
  let best: HolidayLook | null = null;
  let len = Infinity;
  for (const id of on) {
    const h = HOLIDAYS[id];
    for (const yy of [y - 1, y]) {
      const w = h.days(yy);
      if (!w || t < w[0] || t > w[1]) continue;
      const n = w[1].getTime() - w[0].getTime() - (h.prio ?? 0) * 1e12;
      if (n < len) [best, len] = [h, n];
    }
  }
  return best;
}

/** Each holiday's days in a year, in date order (for the owner's list). */
export function holidayDays(year: number): { id: HolidayId; from: string; to: string }[] {
  return HOLIDAY_IDS.flatMap((id) => {
    const w = HOLIDAYS[id].days(year);
    return w ? [{ id, from: iso(w[0]), to: iso(w[1]) }] : [];
  }).sort((a, b) => a.from.localeCompare(b.from));
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

/** The site's --lp-* colours for a holiday, over the salon's own. */
export function holidayStyle(h: HolidayLook): CSSProperties {
  return {
    "--lp-bg": rgb(h.bg),
    "--lp-surface": rgb(h.bg),
    "--lp-card": rgb(h.bg === "#141414" || h.bg === "#1d1328" ? "#2a2233" : "#ffffff"),
    "--lp-ink": rgb(h.ink),
    "--lp-muted": rgb(h.muted),
    "--lp-accent": rgb(h.accent),
    "--lp-accent-ink": rgb(h.accentInk),
    "--lp-gold": rgb(h.disc.rim),
    "--lp-deep": rgb(h.disc.hub?.fill ?? h.accent),
    "--lp-deep-ink": "255 255 255",
  } as CSSProperties;
}
