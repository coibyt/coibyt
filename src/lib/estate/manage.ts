import { randomBytes } from "node:crypto";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { ESTATE_TRIAL_DAYS, VN_BANKS } from "./plan";
import type { LotKind, ProjectData, Zone } from "./types";

export const ZONE_COLORS = ["#3f6b4f", "#8a6a3b", "#7a3b52", "#2f5d7c", "#6b4f8a", "#9a5b2e", "#3b6b6b", "#7c6a2f"];
const KINDS: LotKind[] = ["VILLA", "TOWNHOUSE", "SHOPHOUSE"];

/** The signed-in user and their role in the project (VaraaAi admins act as
 * the developer). Null when not signed in or not a member. */
export async function projectAccess(slug: string) {
  const session = await auth();
  const user = session?.user;
  if (!user?.id) return null;
  const project = await prisma.estateProject.findUnique({ where: { slug } });
  if (!project || project.isDemo) return null;
  const member = await prisma.estateMember.findUnique({ where: { projectId_userId: { projectId: project.id, userId: user.id } } });
  const role = user.role === "ADMIN" ? "OWNER" : member?.role;
  if (!role) return null;
  return { user, project, role, plan: JSON.parse(project.data) as ProjectData };
}

export async function saveProjectData(id: string, plan: ProjectData) {
  await prisma.estateProject.update({ where: { id }, data: { data: JSON.stringify(plan) } });
}

export function newToken() {
  return randomBytes(12).toString("base64url");
}

export async function uniqueProjectSlug(name: string) {
  const base = slugify(name).slice(0, 80) || "du-an";
  for (let i = 0; i < 50; i++) {
    const slug = i ? `${base}-${i + 1}` : base;
    if (slug === "new" || slug === "dashboard" || slug === "join") continue;
    if (!(await prisma.estateProject.findUnique({ where: { slug }, select: { id: true } }))) return slug;
  }
  return `${base}-${newToken().slice(0, 6).toLowerCase()}`;
}

type SettingsBody = {
  name?: string;
  tagline?: string;
  intro?: string;
  location?: string;
  developer?: string;
  totalArea?: string;
  handover?: string;
  legal?: string;
  holdMinutes?: number;
  deposit?: Partial<Record<LotKind, number>>;
  bank?: { bin?: string; account?: string; holder?: string };
  discounts?: { fast?: number; multi?: number };
  zones?: { key?: string; name?: string; kind?: string; open?: boolean }[];
  contact?: { phone?: string; zalo?: string };
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v: unknown, min: number, max: number, dflt: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
};
const all3 = (v: string) => ({ vi: v, en: v, fi: v });

/** A project's settings from the form, merged over what it had. Texts are
 * entered once and shown in every language. */
export function applySettings(plan: ProjectData, body: SettingsBody): ProjectData | { error: string } {
  const next: ProjectData = JSON.parse(JSON.stringify(plan));
  if (body.tagline !== undefined) next.tagline = all3(str(body.tagline, 160));
  if (body.intro !== undefined) next.intro = all3(str(body.intro, 1500));
  if (body.location !== undefined) next.location = all3(str(body.location, 160));
  if (body.handover !== undefined) next.handover = all3(str(body.handover, 40));
  if (body.legal !== undefined) next.legal = all3(str(body.legal, 160));
  if (body.developer !== undefined) next.developer = str(body.developer, 120);
  if (body.totalArea !== undefined) next.totalArea = str(body.totalArea, 30);
  if (body.holdMinutes !== undefined) next.holdMinutes = Math.round(num(body.holdMinutes, 5, 240, 30));
  if (body.deposit) for (const k of KINDS) if (body.deposit[k] !== undefined) next.deposit[k] = Math.round(num(body.deposit[k], 0, 1e11, next.deposit[k]));
  if (body.discounts) {
    next.discounts = { fast: num(body.discounts.fast, 0, 30, next.discounts.fast), multi: num(body.discounts.multi, 0, 30, next.discounts.multi) };
  }
  if (body.bank) {
    const bin = str(body.bank.bin, 6);
    const bank = VN_BANKS.find(([b]) => b === bin);
    const account = str(body.bank.account, 19).replace(/\s/g, "");
    if (account && !/^[0-9A-Za-z]{4,19}$/.test(account)) return { error: "BAD_ACCOUNT" };
    next.bank = { bin: bank?.[0] ?? "", bankName: bank?.[1] ?? "", account, holder: str(body.bank.holder, 60).toUpperCase(), demo: false };
  }
  if (body.contact) next.contact = { phone: str(body.contact.phone, 20), zalo: str(body.contact.zalo, 120) };
  if (body.zones) {
    const zones: Zone[] = [];
    for (const [i, z] of body.zones.slice(0, 12).entries()) {
      const name = str(z.name, 40);
      if (!name) continue;
      const old = next.zones.find((o) => o.key === z.key);
      const kind = KINDS.includes(z.kind as LotKind) ? (z.kind as LotKind) : "TOWNHOUSE";
      zones.push({
        key: old?.key ?? (str(z.key, 20).replace(/[^A-Za-z0-9]/g, "").toUpperCase() || `Z${i + 1}`),
        name,
        kind,
        color: old?.color ?? ZONE_COLORS[i % ZONE_COLORS.length],
        text: old?.text ?? all3(""),
        open: z.open ?? old?.open ?? true,
        priceAdjust: old?.priceAdjust ?? 0,
      });
    }
    if (!zones.length) return { error: "NEED_ZONE" };
    const keys = new Set<string>();
    for (const z of zones) {
      while (keys.has(z.key)) z.key = `${z.key}2`;
      keys.add(z.key);
    }
    next.zones = zones;
  }
  return next;
}

/** A blank project: one zone, empty canvas, 30-minute holds. */
export function blankProject(name: string): ProjectData {
  return {
    tagline: all3(name),
    intro: all3(""),
    location: all3(""),
    developer: "",
    totalArea: "",
    handover: all3(""),
    legal: all3(""),
    zones: [{ key: "A", name: "Phân khu A", kind: "TOWNHOUSE", color: ZONE_COLORS[0], text: all3(""), open: true, priceAdjust: 0 }],
    holdMinutes: 30,
    deposit: { VILLA: 200_000_000, TOWNHOUSE: 100_000_000, SHOPHOUSE: 150_000_000 },
    bank: { bin: "", account: "", holder: "", bankName: "", demo: false },
    discounts: { fast: 0, multi: 0 },
    schedule: [
      { pct: 30, days: 15 },
      { pct: 30, days: 90 },
      { pct: 35, days: 180 },
      { pct: 5, days: -1 },
    ],
    canvas: { w: 1600, h: 1000 },
    amenities: [],
    mapImageId: null,
    heroImageId: null,
    invites: {},
    contact: {},
  };
}

export function trialUntil() {
  return new Date(Date.now() + ESTATE_TRIAL_DAYS * 86400_000);
}

/** One row of the price list as pasted from Excel or a CSV file. */
export type LotRow = { code: string; zone: string; area: number; frontage: number; depth: number; facing: string; price: number; kind?: string; corner?: boolean };

const FACING: Record<string, string> = {
  n: "N", b: "N", bac: "N", north: "N",
  s: "S", nam: "S", south: "S",
  e: "E", d: "E", dong: "E", east: "E",
  w: "W", t: "W", tay: "W", west: "W",
};

/** "Đông Nam" → "S" (the facings are four), "Bắc" → "N". */
export function parseFacing(v: string) {
  const k = v
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .trim();
  if (!k) return "N";
  if (FACING[k]) return FACING[k];
  const first = k.split(/[\s-]+/)[0];
  if (k.includes("nam") || k.includes("south")) return "S";
  return FACING[first] ?? "N";
}
