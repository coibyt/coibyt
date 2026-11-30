/** Each branch's colour in the dashboard, so an owner with several branches
 * sees at a glance which one is open: the branch picker at the top of every
 * dashboard page and the bookings calendar wear it. Stored as
 * Business.branchColor: one of these ids, "none", or null = automatic (the
 * owner's branches take the colours in order, oldest first). */
export interface BranchColor {
  id: string;
  /** The picker and the calendar's top edge. */
  main: string;
  /** The darker end of the picker's gradient. */
  deep: string;
  /** Tinted backgrounds (the calendar's header row). */
  soft: string;
  /** Borders. */
  ring: string;
  name: { vi: string; en: string; fi: string };
}

export const BRANCH_COLORS: BranchColor[] = [
  { id: "plum", main: "#5b3d8f", deep: "#35215a", soft: "#f3eefb", ring: "#d6c8ee", name: { vi: "Tím mận", en: "Plum", fi: "Luumu" } },
  { id: "ocean", main: "#1f6fa3", deep: "#103f62", soft: "#eaf4fb", ring: "#b9d9ef", name: { vi: "Xanh biển", en: "Ocean", fi: "Meri" } },
  { id: "rose", main: "#b23a68", deep: "#6f1d3e", soft: "#fcedf3", ring: "#f0c0d3", name: { vi: "Hồng đào", en: "Rose", fi: "Ruusu" } },
  { id: "emerald", main: "#1d7a5a", deep: "#0c4a35", soft: "#e9f7f1", ring: "#b3e1cc", name: { vi: "Xanh ngọc", en: "Emerald", fi: "Smaragdi" } },
  { id: "gold", main: "#a87b2c", deep: "#644612", soft: "#fbf4e6", ring: "#e8d3a6", name: { vi: "Vàng gold", en: "Gold", fi: "Kulta" } },
  { id: "coral", main: "#c4573a", deep: "#7c301d", soft: "#fdefea", ring: "#f1c5b8", name: { vi: "San hô", en: "Coral", fi: "Koralli" } },
  { id: "teal", main: "#14808a", deep: "#0a4b51", soft: "#e7f6f7", ring: "#b0dfe3", name: { vi: "Xanh lơ", en: "Teal", fi: "Sinivihreä" } },
  { id: "slate", main: "#44506a", deep: "#222938", soft: "#eff1f5", ring: "#cbd1de", name: { vi: "Xám than", en: "Slate", fi: "Liuskeharmaa" } },
];

export function isBranchColorId(v: unknown): v is string {
  return typeof v === "string" && (v === "none" || BRANCH_COLORS.some((c) => c.id === v));
}

export function branchColorName(c: BranchColor, locale: string) {
  return c.name[locale as keyof BranchColor["name"]] ?? c.name.en;
}

/** A branch's colour: its own choice, else the colour of its place among the
 * owner's branches (`order`: their ids, oldest first). */
export function pickBranchColor(stored: string | null, id: string, order: string[]): BranchColor | null {
  if (stored === "none") return null;
  const own = BRANCH_COLORS.find((c) => c.id === stored);
  if (own) return own;
  const i = Math.max(0, order.indexOf(id));
  return BRANCH_COLORS[i % BRANCH_COLORS.length];
}
