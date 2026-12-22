import { timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { SITE_URL, esc } from "@/lib/email/ui";
import { unsubscribeToken } from "@/lib/marketing-email";
import { splitFor } from "@/lib/share/config";
import { sharePageUrl } from "@/lib/share/mail";
import { activeShare, pointsBranchIds, pointsBranches, saveSharedSetting, shareCodesOf, sharedSetting } from "@/lib/share/server";
import { fullInvite, smallInvite } from "@/lib/share/invite-mail-html";

/** The invitation to share with friends inside two emails clients get anyway: a small line in
 * the booking confirmation, the whole card in the "how was it" email a day after the visit.
 * Never in the reminder, whose buttons ask whether the client is coming. */
export type InviteKind = "CONFIRM" | "REVIEW";
export type InviteMailSettings = { confirm: boolean; review: boolean };

/** A client sees it at most once in this many days in each kind of email. */
export const INVITE_EVERY_DAYS = 60;

const key = (businessId: string) => `shareMail:${businessId}`;
export function cleanInviteMail(raw: unknown): InviteMailSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<keyof InviteMailSettings, unknown>>;
  return { confirm: r.confirm !== false, review: r.review !== false };
}
export async function loadInviteMail(businessId: string): Promise<InviteMailSettings> {
  const row = await sharedSetting(key, businessId);
  try {
    return cleanInviteMail(row ? JSON.parse(row.value) : null);
  } catch {
    return cleanInviteMail(null);
  }
}
export async function saveInviteMail(businessId: string, raw: unknown) {
  const s = cleanInviteMail(raw);
  await saveSharedSetting(key, businessId, s);
  return s;
}

/** The "no more invitations" link: signed, so nobody can stop someone else's. */
const stopKey = (businessId: string, userId: string) => unsubscribeToken(`share-invite:${businessId}:${userId}`);
export const inviteStopUrl = (businessId: string, userId: string, locale: string) =>
  `${SITE_URL}/api/share/no-invites?b=${encodeURIComponent(businessId)}&u=${encodeURIComponent(userId)}&t=${stopKey(businessId, userId)}&l=${locale}`;
export function validInviteStop(businessId: string, userId: string, token: string) {
  const a = Buffer.from(stopKey(businessId, userId));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function stopInvites(businessId: string, userId: string) {
  const at = { userId, kind: "STOP", businessId: { in: await pointsBranchIds(businessId) } };
  if (!(await prisma.shareInviteMail.findFirst({ where: at, select: { id: true } }))) await prisma.shareInviteMail.create({ data: { businessId, userId, kind: "STOP" } });
}

/** The invitation's HTML for this client's email, or "" when they should not get one: the
 * programme isn't open to them, the owner switched it off, they said no to marketing or to
 * these, or had one lately. Never stops the email it goes into. */
export async function inviteForMail(kind: InviteKind, businessId: string, userId: string | null | undefined, locale: string): Promise<string> {
  try {
    if (!userId) return "";
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, marketingOptOut: true, isGuest: true } });
    if (!user || user.isGuest || user.marketingOptOut || user.email.endsWith("@walkin.varaaai.com")) return "";
    const share = await activeShare(businessId, { userId, email: user.email });
    if (!share) return "";
    const wanted = await loadInviteMail(businessId);
    if (!(kind === "CONFIRM" ? wanted.confirm : wanted.review)) return "";
    const branches = await pointsBranches(businessId);
    const had = await prisma.shareInviteMail.findFirst({
      where: {
        userId,
        businessId: { in: branches.map((b) => b.id) },
        OR: [{ kind: "STOP" }, { kind, createdAt: { gt: new Date(Date.now() - INVITE_EVERY_DAYS * 86_400_000) } }],
      },
      select: { id: true },
    });
    if (had) return "";
    const code = (await shareCodesOf(businessId, userId))[0];
    const split = splitFor(share, code?.sharerPercent == null ? null : share.totalPercent - code.sharerPercent);
    const p = {
      locale,
      salon: esc(branches.find((b) => b.id === businessId)?.name ?? ""),
      friend: split.friend,
      sharer: split.sharer,
      repeatPercent: share.repeatPercent,
      repeatMonths: share.repeatMonths,
      salons: branches.length,
      href: sharePageUrl(locale, businessId),
      stopHref: inviteStopUrl(businessId, userId, locale),
    };
    const html = kind === "CONFIRM" ? smallInvite(p) : fullInvite(p);
    // Counted before sending: missing one is better than showing it twice.
    await prisma.shareInviteMail.create({ data: { businessId, userId, kind } });
    return html;
  } catch (err) {
    console.error("[share] invite in email", err);
    return "";
  }
}
