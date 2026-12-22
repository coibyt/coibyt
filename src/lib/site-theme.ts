import type { CSSProperties } from "react";

/** One colour palette for a salon's public website. Every value is an
 * "R G B" triplet so Tailwind's `lp-*` colours (tailwind.config.ts) can add
 * opacity, e.g. `bg-lp-accent/10`. */
interface SiteTheme {
  /** Page background. */
  bg: string;
  /** Alternating section background. */
  surface: string;
  /** Cards. */
  card: string;
  /** Headings and strong text. */
  ink: string;
  /** Body text. */
  muted: string;
  /** Hairlines and borders. */
  line: string;
  /** Buttons, links, highlights. */
  accent: string;
  /** Text on top of `accent`. */
  accentInk: string;
  /** Thin decorative lines, stars, small ornaments. */
  gold: string;
  /** Footer and call-to-action band — always dark, with light text. */
  deep: string;
  deepInk: string;
}

export const SITE_THEMES = {
  ROSE: {
    bg: "255 251 249",
    surface: "250 240 237",
    card: "255 255 255",
    ink: "46 30 34",
    muted: "112 93 97",
    line: "236 222 219",
    accent: "176 104 116",
    accentInk: "255 255 255",
    gold: "196 152 104",
    deep: "43 27 31",
    deepInk: "250 238 235",
  },
  CHAMPAGNE: {
    bg: "252 250 245",
    surface: "245 238 226",
    card: "255 255 255",
    ink: "35 31 26",
    muted: "108 99 87",
    line: "232 223 207",
    accent: "158 122 66",
    accentInk: "255 255 255",
    gold: "184 148 88",
    deep: "36 31 24",
    deepInk: "246 239 226",
  },
  NOIR: {
    bg: "16 15 14",
    surface: "25 23 21",
    card: "32 30 27",
    ink: "246 241 232",
    muted: "180 171 158",
    line: "60 55 49",
    accent: "201 169 110",
    accentInk: "22 19 15",
    gold: "201 169 110",
    deep: "9 8 7",
    deepInk: "236 228 214",
  },
  EMERALD: {
    bg: "250 250 246",
    surface: "235 242 237",
    card: "255 255 255",
    ink: "17 39 33",
    muted: "82 101 94",
    line: "218 229 222",
    accent: "24 82 67",
    accentInk: "255 255 255",
    gold: "184 150 92",
    deep: "13 36 30",
    deepInk: "230 240 234",
  },
  LAVENDER: {
    bg: "252 251 254",
    surface: "243 239 250",
    card: "255 255 255",
    ink: "33 25 48",
    muted: "100 91 116",
    line: "229 222 240",
    accent: "98 79 137",
    accentInk: "255 255 255",
    gold: "190 156 106",
    deep: "31 24 45",
    deepInk: "240 235 250",
  },
  // Added with the 2026-12 template library: nails, barber, massage, brows & lips, pet spa.
  BLUSH: {
    bg: "255 248 248",
    surface: "252 236 238",
    card: "255 255 255",
    ink: "58 32 44",
    muted: "122 96 106",
    line: "243 222 227",
    accent: "205 108 138",
    accentInk: "255 255 255",
    gold: "201 160 120",
    deep: "58 28 42",
    deepInk: "253 236 240",
  },
  STEEL: {
    bg: "20 21 23",
    surface: "28 30 33",
    card: "36 38 42",
    ink: "240 236 228",
    muted: "165 160 152",
    line: "58 60 64",
    accent: "196 74 52",
    accentInk: "255 255 255",
    gold: "210 168 104",
    deep: "12 12 13",
    deepInk: "236 230 220",
  },
  TERRACOTTA: {
    bg: "251 246 240",
    surface: "244 232 219",
    card: "255 252 248",
    ink: "52 33 24",
    muted: "118 94 80",
    line: "232 216 200",
    accent: "168 86 52",
    accentInk: "255 255 255",
    gold: "190 140 74",
    deep: "48 28 20",
    deepInk: "246 234 222",
  },
  PEARL: {
    bg: "250 248 246",
    surface: "241 236 231",
    card: "255 255 255",
    ink: "40 34 32",
    muted: "110 101 97",
    line: "229 222 216",
    accent: "120 92 80",
    accentInk: "255 255 255",
    gold: "186 150 112",
    deep: "34 28 26",
    deepInk: "242 236 230",
  },
  SUNNY: {
    bg: "255 251 242",
    surface: "255 241 214",
    card: "255 255 255",
    ink: "38 44 56",
    muted: "96 104 118",
    line: "244 229 200",
    accent: "236 110 76",
    accentInk: "255 255 255",
    gold: "52 160 150",
    deep: "30 52 62",
    deepInk: "240 250 248",
  },
  MINT: {
    bg: "246 251 249",
    surface: "230 244 239",
    card: "255 255 255",
    ink: "24 46 44",
    muted: "86 110 106",
    line: "214 234 227",
    accent: "22 140 120",
    accentInk: "255 255 255",
    gold: "236 150 84",
    deep: "18 52 48",
    deepInk: "232 248 243",
  },
  SAND: {
    bg: "248 245 240",
    surface: "238 232 223",
    card: "255 255 255",
    ink: "26 24 22",
    muted: "112 104 96",
    line: "226 218 207",
    accent: "26 24 22",
    accentInk: "255 255 255",
    gold: "176 138 62",
    deep: "22 20 18",
    deepInk: "240 234 224",
  },
  CLOUD: {
    bg: "250 250 252",
    surface: "237 242 250",
    card: "255 255 255",
    ink: "40 48 70",
    muted: "104 112 132",
    line: "222 229 241",
    accent: "116 140 214",
    accentInk: "255 255 255",
    gold: "236 160 140",
    deep: "44 54 84",
    deepInk: "238 242 252",
  },
  AQUA: {
    bg: "248 251 252",
    surface: "234 244 247",
    card: "255 255 255",
    ink: "16 42 56",
    muted: "88 110 122",
    line: "220 233 238",
    accent: "14 140 160",
    accentInk: "255 255 255",
    gold: "246 170 80",
    deep: "12 44 58",
    deepInk: "232 246 250",
  },
  VOLT: {
    bg: "16 16 18",
    surface: "26 26 30",
    card: "32 32 36",
    ink: "245 245 240",
    muted: "170 170 176",
    line: "56 56 62",
    accent: "196 240 66",
    accentInk: "14 14 16",
    gold: "196 240 66",
    deep: "8 8 10",
    deepInk: "245 245 240",
  },
  NAVY: {
    bg: "249 248 245",
    surface: "239 237 231",
    card: "255 255 255",
    ink: "18 28 48",
    muted: "96 104 120",
    line: "224 221 212",
    accent: "28 56 120",
    accentInk: "255 255 255",
    gold: "200 160 90",
    deep: "16 26 46",
    deepInk: "240 238 230",
  },
  // Added with the 2026-12 bold layouts (Magazine, Brutal, Neon, Bento, Wave, Split, Collage).
  SAGE: {
    bg: "244 241 234",
    surface: "234 230 219",
    card: "251 249 244",
    ink: "30 33 27",
    muted: "100 104 94",
    line: "218 213 200",
    accent: "88 104 76",
    accentInk: "255 255 255",
    gold: "190 104 72",
    deep: "30 35 28",
    deepInk: "240 238 228",
  },
  ACID: {
    bg: "244 240 228",
    surface: "234 228 210",
    card: "255 253 246",
    ink: "10 10 10",
    muted: "70 68 62",
    line: "10 10 10",
    accent: "255 214 0",
    accentInk: "10 10 10",
    gold: "255 77 46",
    deep: "10 10 10",
    deepInk: "255 253 246",
  },
  NEON: {
    bg: "11 8 20",
    surface: "20 15 34",
    card: "28 22 46",
    ink: "246 242 255",
    muted: "170 160 196",
    line: "52 42 80",
    accent: "255 46 146",
    accentInk: "255 255 255",
    gold: "0 224 255",
    deep: "6 4 12",
    deepInk: "246 242 255",
  },
  FAIRWAY: {
    bg: "245 246 240",
    surface: "232 236 224",
    card: "255 255 255",
    ink: "14 32 22",
    muted: "84 100 88",
    line: "218 224 208",
    accent: "20 92 52",
    accentInk: "255 255 255",
    gold: "214 178 74",
    deep: "12 34 22",
    deepInk: "238 244 232",
  },
  OCEAN: {
    bg: "240 248 255",
    surface: "222 240 252",
    card: "255 255 255",
    ink: "8 36 64",
    muted: "76 104 130",
    line: "204 226 244",
    accent: "0 112 204",
    accentInk: "255 255 255",
    gold: "255 190 30",
    deep: "4 44 84",
    deepInk: "232 246 255",
  },
  CORAL: {
    bg: "252 251 249",
    surface: "245 240 236",
    card: "255 255 255",
    ink: "22 32 44",
    muted: "98 106 118",
    line: "232 226 220",
    accent: "240 98 74",
    accentInk: "255 255 255",
    gold: "0 140 128",
    deep: "22 32 44",
    deepInk: "246 242 238",
  },
  // Moja Beauty's own (mojabeauty.fi); also switches its fonts and layout on: src/lib/moja-brand.ts.
  MOJA: {
    bg: "251 246 243",
    surface: "242 224 218",
    card: "255 255 255",
    ink: "43 14 30",
    muted: "112 90 101",
    line: "221 210 208",
    accent: "196 29 98",
    accentInk: "255 255 255",
    gold: "148 113 60",
    deep: "43 14 30",
    deepInk: "241 226 220",
  },
} satisfies Record<string, SiteTheme>;

export type SiteThemeKey = keyof typeof SITE_THEMES;
export const SITE_THEME_KEYS = Object.keys(SITE_THEMES) as SiteThemeKey[];

/** The themes a salon can pick: one salon's own look shows only where it is already in use. */
export const pickableThemes = (current: string | null | undefined) => SITE_THEME_KEYS.filter((k) => k !== "MOJA" || k === current);

export function isSiteTheme(v: unknown): v is SiteThemeKey {
  return typeof v === "string" && v in SITE_THEMES;
}

/** CSS variables that paint the whole site in the chosen palette. */
export function siteThemeStyle(theme: string | null | undefined): CSSProperties {
  const t: SiteTheme = SITE_THEMES[isSiteTheme(theme) ? theme : "ROSE"];
  return {
    "--lp-bg": t.bg,
    "--lp-surface": t.surface,
    "--lp-card": t.card,
    "--lp-ink": t.ink,
    "--lp-muted": t.muted,
    "--lp-line": t.line,
    "--lp-accent": t.accent,
    "--lp-accent-ink": t.accentInk,
    "--lp-gold": t.gold,
    "--lp-deep": t.deep,
    "--lp-deep-ink": t.deepInk,
  } as CSSProperties;
}

/** "rgb(…)" for one palette colour — used by the dashboard's theme swatches. */
export function themeColor(theme: SiteThemeKey, key: keyof SiteTheme) {
  return `rgb(${SITE_THEMES[theme][key]})`;
}
