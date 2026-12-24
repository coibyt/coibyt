import localFont from "next/font/local";

// A distinct display serif (Playfair Display) for headings only, so a salon's own pages (its
// website under /site and its product shop) read as a dedicated, premium
// brand page rather than "another page on VaraaAi". Apply `.variable` on a
// wrapper to make Tailwind's `font-serif` use it there.
// Served from src/fonts, one call per script: see src/fonts/sans.ts.
const vietnamese = localFont({
  src: [{ path: "../fonts/playfair-display-vietnamese.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-serif-vi",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Playfair Display" },
    { prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" },
  ],
});
const latinExt = localFont({
  src: [{ path: "../fonts/playfair-display-latin-ext.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-serif-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Playfair Display" },
    { prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" },
  ],
});
const latin = localFont({
  src: [{ path: "../fonts/playfair-display-latin.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [
    { prop: "font-family", value: "Playfair Display" },
    { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
  ],
});

export const siteSerif = { variable: `${latin.variable} ${latinExt.variable} ${vietnamese.variable}` };
