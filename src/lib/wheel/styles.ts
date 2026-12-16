/** The looks of the lucky wheel the admin can choose from (owner, 2026-12-17): colours of the panel,
 * the wheel and the prize card. No database or browser code here. */

export interface DiscTheme {
  slices: { fill: string; text: string }[];
  rim: string;
  /** Lights on the rim, taken in turn. */
  bulbs?: string[];
  /** "hub": the arrow sits on the middle button, as on the wheels at a fair. */
  pointer?: "top" | "hub";
  hub?: { fill: string; text: string };
  /** VaraaAi's V in the middle instead of a star. */
  logo?: boolean;
}

export type Deco = "none" | "fair" | "sky" | "tet" | "candy" | "night";

export interface WheelStyle {
  name: { vi: string; en: string };
  deco: Deco;
  /** Panel behind the wheel. */
  bg: string;
  /** Title and text on the panel, and the colour of codes and links. */
  ink: string;
  soft: string;
  accent: string;
  button: string;
  buttonInk: string;
  /** The prize card: picture at the top, name plate on it, and strong colour on white below. */
  banner: string;
  plate: string;
  plateInk: string;
  strong: string;
  disc: DiscTheme;
}

const W = "#ffffff";
const D = "#2a1b12";
const s = (fill: string, text = W) => ({ fill, text });

export const WHEEL_STYLES = {
  royal: {
    name: { vi: "Tím vàng", en: "Purple and gold" },
    deco: "none",
    bg: "#2f2544",
    ink: W,
    soft: "#d9cdee",
    accent: "#e8d3a6",
    button: "linear-gradient(#f3e3bd,#d9b977)",
    buttonInk: "#2f2544",
    banner: "#2f2544",
    plate: "#2f2544",
    plateInk: W,
    strong: "#624f89",
    disc: { slices: [s("#624f89"), s("#e8d3a6", "#2f2544"), s("#8b76b9"), s("#f6f1ff", "#2f2544"), s("#40325c"), s("#b08a3e")], rim: "#b08a3e", logo: true },
  },
  fair: {
    name: { vi: "Đỏ lễ hội", en: "Red festival" },
    deco: "fair",
    bg: "repeating-conic-gradient(from 0deg at 50% 46%,#cf2a2e 0 10deg,#bd1f25 10deg 20deg)",
    ink: W,
    soft: "#ffe7d1",
    accent: "#ffd95a",
    button: "linear-gradient(90deg,#ffd75e,#ffab2e)",
    buttonInk: "#5a1408",
    banner: "repeating-conic-gradient(from 0deg at 50% 100%,#f0585a 0 9deg,#e2383c 9deg 18deg)",
    plate: "#ad1016",
    plateInk: W,
    strong: "#bd1f25",
    disc: {
      slices: [s("#d92b2f"), s("#ffb53e", D), s("#1b7d35"), s("#fff4dc", D), s("#1779ba"), s("#7b3fc4")],
      rim: "#f28c1c",
      bulbs: ["#fff6c2", "#ffe04d"],
      pointer: "hub",
      hub: { fill: "#4a1030", text: "#ffd95a" },
    },
  },
  sky: {
    name: { vi: "Cầu vồng", en: "Rainbow" },
    deco: "sky",
    bg: "linear-gradient(#8fd8ff,#e2f6ff 62%,#fff6d9)",
    ink: "#12355b",
    soft: "#24486d",
    accent: "#0b4f8a",
    button: "linear-gradient(90deg,#d6246e,#b21fa0)",
    buttonInk: W,
    banner: "linear-gradient(#6ccaff,#d5f2ff)",
    plate: "#12508f",
    plateInk: W,
    strong: "#12508f",
    disc: {
      slices: [s("#d92b3a"), s("#ff9f2e", D), s("#ffd93b", D), s("#1b7d35"), s("#1779ba"), s("#6a3fc4"), s("#d6246e")],
      rim: "#ffffff",
      bulbs: ["#d6246e", "#ff9f2e", "#1779ba", "#2fa84f"],
      pointer: "hub",
      hub: { fill: "#12355b", text: W },
    },
  },
  tet: {
    name: { vi: "Tết", en: "Lunar New Year" },
    deco: "tet",
    bg: "radial-gradient(circle at 50% 44%,#c5202b,#8c0f1b 78%)",
    ink: "#ffe9b0",
    soft: "#ffe2cc",
    accent: "#ffd35c",
    button: "linear-gradient(#ffe89a,#f0b429)",
    buttonInk: "#6b0d14",
    banner: "radial-gradient(circle at 50% 100%,#e8443f,#a31320 80%)",
    plate: "#ffd35c",
    plateInk: "#7a0f17",
    strong: "#a31320",
    disc: {
      slices: [s("#c01824"), s("#ffd35c", "#6b0d14"), s("#f3687d", D), s("#fff1d0", "#6b0d14"), s("#1b7d35"), s("#ff9f2e", D)],
      rim: "#e2a521",
      bulbs: ["#fff6d8", "#d11f2c"],
      pointer: "top",
      hub: { fill: "#c01824", text: "#ffd35c" },
    },
  },
  candy: {
    name: { vi: "Kẹo ngọt", en: "Candy" },
    deco: "candy",
    bg: "linear-gradient(160deg,#ffc2dd,#ffe3ef 45%,#e3d4ff)",
    ink: "#5c1145",
    soft: "#6d2a58",
    accent: "#a3126b",
    button: "linear-gradient(90deg,#d6246e,#8f35c8)",
    buttonInk: W,
    banner: "linear-gradient(135deg,#ff8fc0,#c69bff)",
    plate: "#a3126b",
    plateInk: W,
    strong: "#a3126b",
    disc: {
      slices: [s("#d6246e"), s("#ffe3a3", "#5c1145"), s("#8f35c8"), s("#8fe3d4", "#123f3a"), s("#ff9fc7", "#5c1145"), s("#fff7fb", "#5c1145")],
      rim: "#ff6fae",
      bulbs: ["#ffffff", "#fff0a8"],
      pointer: "hub",
      hub: { fill: "#5c1145", text: W },
    },
  },
  night: {
    name: { vi: "Pháo hoa", en: "Fireworks" },
    deco: "night",
    bg: "radial-gradient(circle at 50% 42%,#33349c,#11123f 75%)",
    ink: W,
    soft: "#d4dcff",
    accent: "#6ff0ff",
    button: "linear-gradient(90deg,#ffe25c,#ff9ad1)",
    buttonInk: "#1a1247",
    banner: "radial-gradient(circle at 50% 100%,#5a3fd0,#14144a 85%)",
    plate: "#ffe25c",
    plateInk: "#1a1247",
    strong: "#3a2fa8",
    disc: {
      slices: [s("#e01e79"), s("#37d5f0", "#0d1440"), s("#6a3fe0"), s("#ffe25c", "#1a1247"), s("#14806a"), s("#ff9a3c", "#1a1247")],
      rim: "#23247a",
      bulbs: ["#6ff0ff", "#ff7ac8", "#ffe25c"],
      pointer: "hub",
      hub: { fill: "#0d1033", text: "#6ff0ff" },
    },
  },
} satisfies Record<string, WheelStyle>;

export type WheelStyleId = keyof typeof WHEEL_STYLES;
export const WHEEL_STYLE_IDS = Object.keys(WHEEL_STYLES) as WheelStyleId[];
export const wheelStyleId = (v: unknown): WheelStyleId => WHEEL_STYLE_IDS.find((id) => id === v) ?? "royal";
export const wheelStyle = (id: WheelStyleId): WheelStyle => WHEEL_STYLES[id];

/** The panel's colours as CSS variables, read by the wheel's texts and buttons. */
export const panelVars = (t: WheelStyle) =>
  ({ "--w-ink": t.ink, "--w-soft": t.soft, "--w-accent": t.accent, "--w-btn": t.button, "--w-btn-ink": t.buttonInk, background: t.bg, color: t.ink }) as React.CSSProperties;
/** The same on the white part of the prize card. */
export const cardVars = (t: WheelStyle) =>
  ({ "--w-ink": "#25202f", "--w-soft": "#4a4358", "--w-accent": t.strong, "--w-btn": t.button, "--w-btn-ink": t.buttonInk, background: "#fff", color: "#25202f" }) as React.CSSProperties;
