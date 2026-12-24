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

/** Alsace and Moselle (Strasbourg and the towns of the guide there) also keep Good Friday and 26 December. */
const ALSACE_MOSELLE = new Set("strasbourg|horbourg-wihr|geispolsheim|metz|jouy-aux-arches|thionville|saint-louis|illzach|augny|cernay|terville|haguenau|grosbliederstroff|wittenheim|colmar|mutzig|hauconcourt|surbourg|wissembourg|creutzwald".split("|"));
export const frenchHoliday = (iso: string, city?: string) =>
  fixed(iso, ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"]) || [0, 1, 39, 49, 50].includes(fromEaster(iso)) || (!!city && ALSACE_MOSELLE.has(city) && (fixed(iso, ["12-26"]) || fromEaster(iso) === -2));

/** Holidays only some states have, by city. */
const GERMAN_CITY_DAYS: Record<string, string[]> = { berlin: ["03-08"], hamburg: ["10-31"] };
/** Germany's national holidays, with Christmas Eve and New Year's Eve, when many restaurants close early. */
export const germanHoliday = (iso: string, city = "") =>
  fixed(iso, ["01-01", "05-01", "10-03", "12-24", "12-25", "12-26", "12-31", ...(GERMAN_CITY_DAYS[city] ?? [])]) || [-2, 0, 1, 39, 49, 50].includes(fromEaster(iso));
