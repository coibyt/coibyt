/**
 * Waitlist of VaraaAi Life group classes (docs/LIFE-PLAN.md). A customer
 * waits for places in one full session; when places free up, the cron
 * (/api/cron/reminders) emails everyone whose places now fit, and the first
 * to book gets them. Separate from the beauty waitlist (WaitlistEntry).
 */
import { randomBytes } from "crypto";
import { formatInTimeZone } from "date-fns-tz";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { button, emailLayout, greeting, para } from "@/lib/email/ui";
import { findClassSession, takenByStart } from "./classes";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";

export async function joinClassWaitlist(p: {
  serviceId: string;
  startsAt: Date;
  places: number;
  userId: string | null;
  name: string;
  email: string;
  phone: string | null;
  locale: string;
}) {
  const found = await findClassSession(p.serviceId, p.startsAt);
  if (!found) throw new Error("SESSION_NOT_FOUND");
  if (found.service.business.isDemo) throw new Error("DEMO_SALON");
  if (found.session.left >= p.places) throw new Error("HAS_ROOM");

  const email = p.email.trim().toLowerCase();
  const open = await prisma.classWaitlist.findFirst({
    where: { serviceId: p.serviceId, startsAt: p.startsAt, email, leftAt: null, bookedAt: null },
    select: { id: true },
  });
  if (open) {
    return prisma.classWaitlist.update({ where: { id: open.id }, data: { places: p.places, name: p.name, phone: p.phone, notifiedAt: null } });
  }
  return prisma.classWaitlist.create({
    data: {
      businessId: found.service.businessId,
      serviceId: p.serviceId,
      startsAt: p.startsAt,
      userId: p.userId,
      name: p.name,
      email,
      phone: p.phone,
      places: p.places,
      locale: ["vi", "en", "fi"].includes(p.locale) ? p.locale : "en",
      token: randomBytes(24).toString("hex"),
    },
  });
}

/** The customer booked the session: their wait for it is over. */
export async function markClassWaitlistBooked(serviceId: string, startsAt: Date, userId: string, email: string) {
  await prisma.classWaitlist.updateMany({
    where: { serviceId, startsAt, bookedAt: null, leftAt: null, OR: [{ userId }, { email: email.toLowerCase() }] },
    data: { bookedAt: new Date() },
  });
}

/** Leave by the link in an email. Returns false for an unknown token. */
export async function leaveClassWaitlist(token: string) {
  const r = await prisma.classWaitlist.updateMany({ where: { token, leftAt: null }, data: { leftAt: new Date() } });
  return r.count > 0 || (await prisma.classWaitlist.count({ where: { token } })) > 0;
}

const MAIL = {
  vi: {
    subject: (s: string) => `Có chỗ trống: ${s}`,
    hi: "Xin chào",
    body: (s: string, when: string, b: string) => `Lớp <strong>${s}</strong> lúc <strong>${when}</strong> tại ${b} vừa có chỗ trống.`,
    hurry: "Chỗ dành cho người đặt trước. Hãy đặt ngay nếu bạn vẫn muốn tham gia.",
    cta: "Giữ chỗ ngay",
    leave: "Không cần nữa? Rời danh sách chờ",
  },
  en: {
    subject: (s: string) => `A place opened up: ${s}`,
    hi: "Hi",
    body: (s: string, when: string, b: string) => `A place just opened up in <strong>${s}</strong> on <strong>${when}</strong> at ${b}.`,
    hurry: "Places go to whoever books first, so book now if you still want to join.",
    cta: "Book my place",
    leave: "No longer needed? Leave the waitlist",
  },
  fi: {
    subject: (s: string) => `Paikka vapautui: ${s}`,
    hi: "Hei",
    body: (s: string, when: string, b: string) => `Tunnille <strong>${s}</strong> (${when}) paikassa ${b} vapautui juuri paikka.`,
    hurry: "Paikka menee nopeimmalle varaajalle, joten varaa heti, jos haluat yhä mukaan.",
    cta: "Varaa paikka",
    leave: "Etkö enää tarvitse? Poistu jonosta",
  },
};

const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/**
 * Emails waiting customers of future sessions that now have room for them.
 * Each waiting entry is emailed once. Run by the reminders cron.
 */
export async function notifyClassWaitlists(now = new Date()) {
  const waiting = await prisma.classWaitlist.findMany({
    where: { leftAt: null, bookedAt: null, notifiedAt: null, startsAt: { gt: now } },
    orderBy: { createdAt: "asc" },
    take: 500,
  });
  let sent = 0;
  const groups = new Map<string, typeof waiting>();
  for (const w of waiting) {
    const key = `${w.serviceId}|${w.startsAt.getTime()}`;
    groups.set(key, [...(groups.get(key) ?? []), w]);
  }
  for (const list of groups.values()) {
    const { serviceId, startsAt } = list[0];
    const found = await findClassSession(serviceId, startsAt);
    if (!found) continue;
    const taken = (await takenByStart(serviceId, startsAt, new Date(startsAt.getTime() + 60000))).get(startsAt.getTime()) ?? 0;
    const left = found.session.capacity - taken;
    if (left <= 0) continue;
    for (const w of list) {
      if (w.places > left) continue;
      const t = MAIL[w.locale as keyof typeof MAIL] ?? MAIL.en;
      const prefix = w.locale === "vi" ? "" : `/${w.locale}`;
      const when = formatInTimeZone(startsAt, found.service.business.timezone, "dd.MM.yyyy HH:mm");
      const bookUrl = `${SITE}${prefix}/b/${found.service.business.slug}/book/${serviceId}`;
      const leaveUrl = `${SITE}/api/life/classes/waitlist/leave?token=${w.token}`;
      const html = emailLayout({
        locale: w.locale,
        preheader: t.subject(found.service.name),
        brand: null,
        hero: { eyebrow: found.service.business.name, title: t.subject(found.service.name), intro: t.hurry, badge: "✦" },
        body: [
          greeting(t.hi, w.name),
          para(t.body(esc(found.service.name), when, esc(found.service.business.name))),
          para(t.hurry),
          button(bookUrl, t.cta),
          para(`<a href="${leaveUrl}" style="color:#8a7f99">${t.leave}</a>`),
        ].join(""),
      });
      try {
        await sendMail({ to: w.email, subject: t.subject(found.service.name), html });
        await prisma.classWaitlist.update({ where: { id: w.id }, data: { notifiedAt: new Date() } });
        sent++;
      } catch (err) {
        console.error("[class waitlist email]", err);
      }
    }
  }
  return sent;
}
