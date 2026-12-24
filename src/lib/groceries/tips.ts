// "I saw them selling …": visitors' tips about a grocery store. Kept in ListingReview under
// "shoptip:<store id>" with status PENDING until an admin approves them (/admin/grocery-tips),
// so no table of their own is needed. /api/listing-reviews never serves these ids.
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { GOOD_KEYS } from "./names";
import { shopTipId, type Store } from "./types";

export const TIP_PREFIX = "shoptip:";
export const tipSchema = z.object({
  goods: z.array(z.string().refine((g) => GOOD_KEYS.includes(g))).max(GOOD_KEYS.length),
  /** Weekday fresh goods arrive, 0 = Monday. */
  fresh: z.number().int().min(0).max(6).optional(),
  vietnamese: z.boolean().optional(),
  note: z.string().trim().max(300).optional(),
});
export type Tip = z.infer<typeof tipSchema>;

export function readTip(comment: string | null): Tip | null {
  try {
    return tipSchema.parse(JSON.parse(comment ?? ""));
  } catch {
    return null;
  }
}

export interface StoreTips {
  goods: string[];
  /** Weekdays named by visitors. */
  fresh: number[];
  vietnamese: boolean;
  notes: string[];
  /** Day of the newest approved tip. */
  day: string;
}

/** Approved tips by store id; empty when the database can't be reached (a build). */
export async function approvedTips(storeId?: string): Promise<Map<string, StoreTips>> {
  const rows = await prisma.listingReview
    .findMany({
      where: { listingId: storeId ? shopTipId(storeId) : { startsWith: TIP_PREFIX }, status: "VISIBLE" },
      select: { listingId: true, comment: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 2000,
    })
    .catch(() => []);
  const out = new Map<string, StoreTips>();
  for (const r of rows) {
    const tip = readTip(r.comment);
    if (!tip) continue;
    const id = r.listingId.slice(TIP_PREFIX.length);
    const s = out.get(id) ?? { goods: [], fresh: [], vietnamese: false, notes: [], day: r.createdAt.toISOString().slice(0, 10) };
    s.goods = [...new Set([...s.goods, ...tip.goods])];
    if (tip.fresh != null && !s.fresh.includes(tip.fresh)) s.fresh.push(tip.fresh);
    s.vietnamese ||= !!tip.vietnamese;
    if (tip.note && s.notes.length < 5) s.notes.push(tip.note);
    out.set(id, s);
  }
  return out;
}

/** The store with the goods visitors have seen added, for the list and its filter. */
export function withTips(p: Store, tips: Map<string, StoreTips>): Store {
  const extra = tips.get(p.id)?.goods;
  return extra?.length ? { ...p, goods: [...new Set([...(p.goods ?? []), ...extra])] } : p;
}
