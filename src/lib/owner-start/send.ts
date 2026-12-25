import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { profileChecklist } from "@/lib/profile-completeness";
import { START_DAYS } from "@/lib/owner-start/lessons";
import { ownerStartEmail } from "@/lib/owner-start/mail";
import { ensureOwnerStart } from "@/lib/owner-start/setup";

const HOUR = 60 * 60 * 1000;

/** The salon's own day and hour. */
function local(at: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(at).map((x) => [x.type, x.value]),
  );
  return { day: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

/** One how-to video a day to owners who registered lately, between 9 and 18 in
 * their salon's time zone, starting the day after the salon went live. Run by
 * the reminders cron as often as it likes: each email is claimed first, so two
 * runs at once never send it twice. */
export async function sendOwnerStartEmails(now: Date, max = 40) {
  if (!(await ensureOwnerStart())) return 0;
  const due = await prisma.ownerStart.findMany({
    where: {
      stoppedAt: null,
      emailsSent: { lt: START_DAYS },
      OR: [{ lastSentAt: null }, { lastSentAt: { lt: new Date(now.getTime() - 12 * HOUR) } }],
      user: { marketingOptOut: false, isGuest: false, businesses: { some: { status: "APPROVED", isDemo: false } } },
    },
    orderBy: { createdAt: "asc" },
    take: 500,
    select: {
      userId: true,
      emailsSent: true,
      lastSentAt: true,
      user: {
        select: {
          name: true,
          email: true,
          locale: true,
          businesses: { where: { status: "APPROVED", isDemo: false }, orderBy: { createdAt: "asc" }, take: 1, select: { id: true, timezone: true, approvedAt: true, createdAt: true } },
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
    if (here.hour < 9 || here.hour >= 18) continue;
    if (local(row.lastSentAt ?? salon.approvedAt ?? salon.createdAt, salon.timezone).day >= here.day) continue;
    const claimed = await prisma.ownerStart.updateMany({
      where: { userId: row.userId, emailsSent: row.emailsSent, stoppedAt: null },
      data: { emailsSent: { increment: 1 }, lastSentAt: now },
    });
    if (claimed.count === 0) continue;
    try {
      const mail = ownerStartEmail({ userId: row.userId, name: row.user.name, locale: row.user.locale, day: row.emailsSent + 1, profile: await profileChecklist(salon.id) });
      if (!mail) continue;
      await sendMail({ to: row.user.email, ...mail });
      sent++;
    } catch (err) {
      // Same video again tomorrow (lastSentAt stays, so a broken address is not tried all day).
      console.error("[owner-start] email", row.userId, err);
      await prisma.ownerStart.updateMany({ where: { userId: row.userId }, data: { emailsSent: row.emailsSent } });
    }
  }
  return sent;
}
