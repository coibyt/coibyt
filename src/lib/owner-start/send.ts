import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { ownerStartEmail } from "@/lib/owner-start/mail";
import { ensureOwnerStart } from "@/lib/owner-start/setup";
import { salonState } from "@/lib/owner-start/state";
import { topicsLeft } from "@/lib/owner-start/topics";

const HOUR = 60 * 60 * 1000;

/** The salon's own day and hour. */
function local(at: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(at).map((x) => [x.type, x.value]),
  );
  return { day: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

/** Owners from before these emails join too. New ones get their row at sign-up
 * (record.ts, with their source), so only salons over an hour old are added here. */
async function addOlderOwners(now: Date) {
  const owners = await prisma.user.findMany({
    where: { isGuest: false, ownerStart: null, businesses: { some: { status: "APPROVED", isDemo: false, createdAt: { lt: new Date(now.getTime() - HOUR) } } } },
    select: { id: true },
    take: 500,
  });
  if (owners.length) await prisma.ownerStart.createMany({ data: owners.map((o) => ({ userId: o.id, via: "earlier", source: "unknown" })), skipDuplicates: true });
}

/** Owners with nothing left to hear about, until their next day: saves asking on every run. */
const quiet = new Map<string, string>();

/** One email a day to each salon owner, between 9 and 18 in their salon's time
 * zone, starting the day after the salon went live: what the profile still
 * misses first, then the features they don't use yet (topics.ts). Run by the
 * reminders cron as often as it likes: each email is claimed first, so two
 * runs at once never send it twice. */
export async function sendOwnerStartEmails(now: Date, max = 40) {
  if (!(await ensureOwnerStart())) return 0;
  await addOlderOwners(now);
  const due = await prisma.ownerStart.findMany({
    where: {
      stoppedAt: null,
      OR: [{ lastSentAt: null }, { lastSentAt: { lt: new Date(now.getTime() - 12 * HOUR) } }],
      // An address never verified may be mistyped or a stranger's: five emails, then none until it is.
      AND: [{ OR: [{ emailsSent: { lt: 5 } }, { user: { emailVerified: { not: null } } }] }],
      user: { marketingOptOut: false, isGuest: false, businesses: { some: { status: "APPROVED", isDemo: false } } },
    },
    orderBy: { createdAt: "asc" },
    select: {
      userId: true,
      emailsSent: true,
      lastSentAt: true,
      user: {
        select: {
          name: true,
          email: true,
          locale: true,
          ownerStartMails: { select: { topic: true } },
          businesses: { where: { status: "APPROVED", isDemo: false }, orderBy: { createdAt: "asc" }, take: 1, select: { id: true, name: true, timezone: true, approvedAt: true, createdAt: true } },
        },
      },
    },
  });
  let sent = 0;
  for (const row of due) {
    if (sent >= max) break;
    const salon = row.user.businesses[0];
    if (!salon) continue;
    const here = local(now, salon.timezone);
    if (here.hour < 9 || here.hour >= 18 || quiet.get(row.userId) === here.day) continue;
    if (local(row.lastSentAt ?? salon.approvedAt ?? salon.createdAt, salon.timezone).day >= here.day) continue;
    let topic: string | undefined;
    try {
      const state = await salonState(salon.id);
      const left = topicsLeft(state, new Set(row.user.ownerStartMails.map((m) => m.topic)));
      topic = left[0];
      const mail = topic && ownerStartEmail({ userId: row.userId, name: row.user.name, locale: row.user.locale, salon: salon.name, topic, state, last: left.length === 1 });
      if (!topic || !mail) {
        quiet.set(row.userId, here.day);
        continue;
      }
      const claimed = await prisma.ownerStart.updateMany({
        where: { userId: row.userId, emailsSent: row.emailsSent, stoppedAt: null },
        data: { emailsSent: { increment: 1 }, lastSentAt: now },
      });
      if (claimed.count === 0) continue;
      await prisma.ownerStartMail.create({ data: { userId: row.userId, topic, sentAt: now } });
      try {
        await sendMail({ to: row.user.email, ...mail });
        sent++;
      } catch (err) {
        // The same topic again tomorrow (lastSentAt stays, so a broken address is not tried all day).
        await prisma.ownerStartMail.deleteMany({ where: { userId: row.userId, topic } });
        await prisma.ownerStart.updateMany({ where: { userId: row.userId }, data: { emailsSent: row.emailsSent } });
        throw err;
      }
    } catch (err) {
      console.error("[owner-start] email", row.userId, topic, err);
    }
  }
  return sent;
}
