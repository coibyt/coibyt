/** Share with friends (owner, 2026-12-18), the parts the browser may use too.
 *
 * A customer shares their own code or link. A friend who books with it for the first time
 * gets a percent off that visit; the sharer gets points (the salon's money, never paid out)
 * worth a percent of it once the visit has happened, and a small percent of the friend's
 * later visits for some months. The two percents add up to the salon's total; the sharer may
 * move the split, but the friend always gets at least `friendMin` (5 % or more). */

export type ShareSettings = {
  on: boolean;
  totalPercent: number;
  friendMin: number;
  friendDefault: number;
  allowSplit: boolean;
  repeatPercent: number;
  repeatMonths: number;
};

/** The end of a phone number, to tell the same person written two ways (+358 40 123 4567,
 * 0401234567). Null when it is too short or a filler such as 00000000. */
export function phoneTail(phone: string | null | undefined): string | null {
  const d = (phone ?? "").replace(/\D/g, "").slice(-8);
  return d.length < 8 || /^(\d)\1+$/.test(d) ? null : d;
}

export const SHARE_DEFAULT: ShareSettings = { on: false, totalPercent: 15, friendMin: 5, friendDefault: 10, allowSplit: true, repeatPercent: 1, repeatMonths: 12 };

/** The friend never gets less than this, whatever the salon sets (owner, 2026-12-18). */
export const FRIEND_FLOOR = 5;
export const MAX_RENAMES = 3;
export const OLD_CODE_DAYS = 30;
/** A confirmed visit nobody marked counts once this long has passed after it ended, so the salon
 * has time to mark a no-show. A visit marked done counts at once. */
export const SETTLE_AFTER_HOURS = 48;

const num = (v: unknown, fallback: number, min: number, max: number) => {
  const n = Number(v);
  return v !== null && v !== "" && v !== undefined && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function cleanShare(raw: unknown): ShareSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<keyof ShareSettings, unknown>>;
  const totalPercent = Math.round(num(r.totalPercent, SHARE_DEFAULT.totalPercent, FRIEND_FLOOR, 50));
  const friendMin = Math.round(num(r.friendMin, SHARE_DEFAULT.friendMin, FRIEND_FLOOR, totalPercent));
  return {
    on: r.on === true,
    totalPercent,
    friendMin,
    friendDefault: Math.round(num(r.friendDefault, SHARE_DEFAULT.friendDefault, friendMin, totalPercent)),
    allowSplit: r.allowSplit !== false,
    repeatPercent: Math.round(num(r.repeatPercent, SHARE_DEFAULT.repeatPercent, 0, 5) * 10) / 10,
    repeatMonths: Math.round(num(r.repeatMonths, SHARE_DEFAULT.repeatMonths, 1, 36)),
  };
}

/** The friend's percents the sharer may pick from, the default first among equals. */
export function friendChoices(s: ShareSettings): number[] {
  if (!s.allowSplit) return [s.friendDefault];
  const out = new Set<number>([s.friendMin, s.friendDefault, s.totalPercent]);
  for (let p = Math.ceil(s.friendMin / 5) * 5; p <= s.totalPercent; p += 5) out.add(p);
  return [...out].filter((p) => p >= s.friendMin && p <= s.totalPercent).sort((a, b) => b - a);
}

/** The split for a code: what the friend gets off and what the sharer earns, in percent. */
export function splitFor(s: ShareSettings, chosenFriend: number | null | undefined): { friend: number; sharer: number } {
  const choices = friendChoices(s);
  const friend = chosenFriend != null && choices.includes(chosenFriend) ? chosenFriend : s.friendDefault;
  return { friend, sharer: Math.max(0, s.totalPercent - friend) };
}

/** A code as typed: upper case, plain letters and digits only (Lan10, "lan 10", "LÂN10" → LAN10). */
export function normalizeCode(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "D")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 16);
}

const BLOCKED = ["FREE", "MIEPHI", "ILMAINEN", "GRATIS", "100", "FUCK", "SHIT", "VITTU", "PASKA", "ADMIN", "VARAAAI"];

/** Why a code someone wants is not allowed, or null. */
export function codeProblem(code: string): "LENGTH" | "WORD" | null {
  if (!/^[A-Z0-9]{4,12}$/.test(code)) return "LENGTH";
  if (BLOCKED.some((w) => code.includes(w))) return "WORD";
  return null;
}
