import { prisma } from "@/lib/prisma";

/** The platform admin's switch for the salon prize wheels: all of them off, or some salons off.
 * It sits above each salon's own setting, which it never changes, so switching back restores what the salon chose. */
export type GameLock = { allOff: boolean; blocked: string[] };

const KEY = "salonGameLock";
let cache: { at: number; value: GameLock } | null = null;

const clean = (v: unknown): GameLock => {
  const o = (v && typeof v === "object" ? v : {}) as { allOff?: unknown; blocked?: unknown };
  const blocked = Array.isArray(o.blocked) ? o.blocked.filter((x): x is string => typeof x === "string" && x.length > 0 && x.length < 200) : [];
  return { allOff: o.allOff === true, blocked: [...new Set(blocked)].slice(0, 5000) };
};

export async function getGameLock(fresh = false): Promise<GameLock> {
  if (!fresh && cache && Date.now() - cache.at < 30_000) return cache.value;
  const row = await prisma.platformSetting.findUnique({ where: { key: KEY } });
  let value: GameLock = { allOff: false, blocked: [] };
  try {
    if (row) value = clean(JSON.parse(row.value));
  } catch {
    // A broken value counts as no lock.
  }
  cache = { at: Date.now(), value };
  return value;
}

export async function saveGameLock(value: GameLock) {
  const v = clean(value);
  const json = JSON.stringify(v);
  await prisma.platformSetting.upsert({ where: { key: KEY }, update: { value: json }, create: { key: KEY, value: json } });
  cache = { at: Date.now(), value: v };
}

/** True when the admin has switched this salon's game off, on its own or with all the others. */
export async function gameLocked(businessId: string): Promise<boolean> {
  const lock = await getGameLock();
  return lock.allOff || lock.blocked.includes(businessId);
}
