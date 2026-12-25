// Public holidays of each country of the guide. On these days the opening hours are "ask first".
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
