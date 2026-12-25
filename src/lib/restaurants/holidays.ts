// Public holidays of each country of the guide. On these days the opening hours are "ask first".
import { auState } from "./australia";

const fixed = (iso: string, days: string[]) => days.includes(iso.slice(5));

/** Days since Easter Sunday (Good Friday is -2). */
function fromEaster(iso: string) {
  const y = Number(iso.slice(0, 4));
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return Math.round((Date.parse(`${iso}T00:00:00Z`) - Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1)) / 864e5);
}

/** Finland, with Christmas Eve and Midsummer Eve. */
export function finnishHoliday(iso: string) {
  if (fixed(iso, ["01-01", "01-06", "05-01", "12-06", "12-24", "12-25", "12-26"])) return true;
  const md = iso.slice(5);
  const wd = new Date(`${iso}T00:00:00Z`).getUTCDay();
  if ((wd === 5 && md >= "06-19" && md <= "06-25") || (wd === 6 && md >= "06-20" && md <= "06-26")) return true;
  return [-2, 0, 1, 39].includes(fromEaster(iso));
}

/** Poland: Christmas Eve is a public holiday since 2025; Easter, Pentecost and Corpus Christi move. */
export const polishHoliday = (iso: string) =>
  fixed(iso, ["01-01", "01-06", "05-01", "05-03", "08-15", "11-01", "11-11", "12-24", "12-25", "12-26"]) || [0, 1, 49, 60].includes(fromEaster(iso));

/** The Czech Republic, with Easter Sunday, when many places close too. */
export const czechHoliday = (iso: string) =>
  fixed(iso, ["01-01", "05-01", "05-08", "07-05", "07-06", "09-28", "10-28", "11-17", "12-24", "12-25", "12-26"]) || [-2, 0, 1].includes(fromEaster(iso));

/** Alsace and Moselle (Strasbourg, and the towns of départements 57, 67 and 68) also keep Good Friday and 26 December. */
const ALSACE_MOSELLE = new Set(["strasbourg", "d57", "d67", "d68"]);
export const frenchHoliday = (iso: string, area?: string) =>
  fixed(iso, ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"]) || [0, 1, 39, 49, 50].includes(fromEaster(iso)) || (!!area && ALSACE_MOSELLE.has(area) && (fixed(iso, ["12-26"]) || fromEaster(iso) === -2));

/** Holidays only some German states have: fixed days, and days after Easter (60 = Corpus Christi). */
const GERMAN_STATES: Record<string, { days: string[]; easter?: number[] }> = {
  BW: { days: ["01-06", "11-01"], easter: [60] }, BY: { days: ["01-06", "11-01"], easter: [60] }, BE: { days: ["03-08"] },
  BB: { days: ["10-31"] }, HB: { days: ["10-31"] }, HH: { days: ["10-31"] }, HE: { days: [], easter: [60] },
  MV: { days: ["03-08", "10-31"] }, NI: { days: ["10-31"] }, NW: { days: ["11-01"], easter: [60] }, RP: { days: ["11-01"], easter: [60] },
  SL: { days: ["08-15", "11-01"], easter: [60] }, SN: { days: ["10-31"] }, ST: { days: ["01-06", "10-31"] }, SH: { days: ["10-31"] }, TH: { days: ["09-20", "10-31"] },
};
const GERMAN_CITY_STATE: Record<string, string> = {
  berlin: "BE", hamburg: "HH", muenchen: "BY", nuernberg: "BY", koeln: "NW", duesseldorf: "NW", dortmund: "NW", essen: "NW",
  frankfurt: "HE", stuttgart: "BW", leipzig: "SN", dresden: "SN", bremen: "HB", hannover: "NI",
};
/** Repentance Day in Saxony: the Wednesday before 23 November. */
const repentanceDay = (iso: string) => iso.slice(5) >= "11-16" && iso.slice(5) <= "11-22" && new Date(`${iso}T12:00:00Z`).getUTCDay() === 3;
/** Germany's national holidays, with Christmas Eve and New Year's Eve, when many restaurants close early.
 * `area`: a big city, or the data file of a small town, which starts with its state ("by-1"). */
export const germanHoliday = (iso: string, area = "") => {
  const state = GERMAN_CITY_STATE[area] ?? area.match(/^([a-z]{2})(-\d+)?$/)?.[1].toUpperCase() ?? "";
  const own = GERMAN_STATES[state];
  return (
    fixed(iso, ["01-01", "05-01", "10-03", "12-24", "12-25", "12-26", "12-31", ...(own?.days ?? []), ...(area === "muenchen" ? ["08-15"] : [])]) ||
    [-2, 0, 1, 39, 49, 50, ...(own?.easter ?? [])].includes(fromEaster(iso)) ||
    (state === "SN" && repentanceDay(iso))
  );
};

/** First day of the lunar year in Vietnam (sometimes a day off the Chinese one), and the Hung Kings' day (10th of the 3rd lunar month). */
const VN_LUNAR: Record<string, [string, string]> = {
  "2026": ["2026-02-17", "2026-04-26"], "2027": ["2027-02-06", "2027-04-16"], "2028": ["2028-01-26", "2028-04-04"],
  "2029": ["2029-02-13", "2029-04-23"], "2030": ["2030-02-02", "2030-04-12"], "2031": ["2031-01-23", "2031-04-01"],
};
/** Vietnam, with 27 July and 24 November, days off since 2026/2027, and Tết from two days before New Year to the fifth day. */
export const vietnameseHoliday = (iso: string) => {
  const [tet, kings] = VN_LUNAR[iso.slice(0, 4)] ?? [];
  const day = tet ? Math.round((Date.parse(iso) - Date.parse(tet)) / 864e5) : 99;
  return fixed(iso, ["01-01", "04-30", "05-01", "07-27", "09-01", "09-02", "09-03", "11-24"]) || iso === kings || (day >= -2 && day <= 4);
};

/** The nth weekday of a month (0 = Sunday), or the last one (n = -1): nth("2027-06-14", 6, 1, 2) is the second Monday of June. */
function nth(iso: string, month: number, day: number, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  if (d.getUTCMonth() + 1 !== month || d.getUTCDay() !== day) return false;
  const date = d.getUTCDate();
  return n > 0 ? Math.ceil(date / 7) === n : date + 7 > new Date(Date.UTC(d.getUTCFullYear(), month, 0)).getUTCDate();
}
/** The Australian states' own days: [month, weekday, which one], from the states' official lists for 2026 to 2028. */
const AU_DAYS: Record<string, [number, number, number][]> = {
  nsw: [[6, 1, 2], [10, 1, 1]],
  // Friday before the AFL Grand Final (usually the last one in September), Melbourne Cup Day
  vic: [[3, 1, 2], [6, 1, 2], [9, 5, -1], [11, 2, 1]],
  qld: [[5, 1, 1], [10, 1, 1]],
  wa: [[3, 1, 1], [6, 1, 1], [9, 1, -1]],
  sa: [[3, 1, 2], [6, 1, 2], [10, 1, 1]],
  tas: [[3, 1, 2], [6, 1, 2]],
  nt: [[5, 1, 1], [6, 1, 2], [8, 1, 1]],
  act: [[3, 1, 2], [6, 1, 2], [10, 1, 1]],
  // Show days of single towns
  brisbane: [[8, 3, 2]], darwin: [[7, 5, 4]], "alice-springs": [[7, 5, 1]],
  // Royal Hobart Regatta in the south of Tasmania, Recreation Day in the north
  hobart: [[2, 1, 2]], launceston: [[11, 1, 1]], devonport: [[11, 1, 1]], burnie: [[11, 1, 1]],
};
/** Australia: national days with the weekdays given for them when they fall on a weekend, Easter, and each state's own days.
 * `area`: a big town, or the data file of a small one, which is its state. */
export const australianHoliday = (iso: string, area = "") => {
  const state = auState(area);
  const md = iso.slice(5), wd = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return (
    fixed(iso, ["01-01", "01-26", "04-25", "12-25", "12-26", ...(["qld", "sa", "nt"].includes(state) ? ["12-24"] : []), ...(["sa", "nt"].includes(state) ? ["12-31"] : [])]) ||
    (wd === 1 && ["01-02", "01-03", "01-27", "01-28"].includes(md)) ||
    ((wd === 1 || wd === 2) && (md === "12-27" || md === "12-28")) ||
    (wd === 1 && ((md === "04-26" && state !== "vic" && state !== "tas") || (md === "04-27" && (state === "wa" || state === "act")))) ||
    [-2, 0, 1, ...(state === "wa" || state === "tas" ? [] : [-1])].includes(fromEaster(iso)) ||
    (state === "act" && wd === 1 && md >= "05-27" && md <= "06-02") ||
    [...(AU_DAYS[state] ?? []), ...(AU_DAYS[area] ?? [])].some(([m, d, n]) => nth(iso, m, d, n))
  );
};
