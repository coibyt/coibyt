import { randomBytes } from "node:crypto";
import type { CourseCode, CourseGrant } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { anyCourse, findLesson, lessonsOfCourse } from "@/lib/academy";
import { ALL, NOTEBOOK, OFFER_IDS, cleanPaid, covers, discounted, euros, inNotebook, type PaidConfig } from "@/lib/academy/paid";
import { paidStrings } from "@/lib/academy/paid-strings";
import { ensureAcademyTables } from "@/lib/academy/setup";
import { pick } from "@/lib/academy/types";
import { button, codeTicket, emailLayout, esc, para, SITE_URL } from "@/lib/email/ui";
import { sendMail } from "@/lib/mailer";
import { getStripe } from "@/lib/payments/stripe";

/** Who may open which Academy lesson, and everything that opens one: buying,
 * codes, gifts. While the setting "paidAcademy" is off, every lesson is open. */

export { protectedSrc } from "@/lib/academy/protected";

const KEY = "paidAcademy";
let cache: { at: number; value: PaidConfig } | null = null;

export async function getPaid(fresh = false): Promise<PaidConfig> {
  if (!fresh && cache && Date.now() - cache.at < 30_000) return cache.value;
  let value = cleanPaid(null);
  try {
    const row = await prisma.platformSetting.findUnique({ where: { key: KEY } });
    if (row) value = cleanPaid(JSON.parse(row.value));
  } catch (err) {
    // Without its settings everything stays free.
    console.error("[academy] paid settings", err);
  }
  cache = { at: Date.now(), value };
  return value;
}

/** Saves the settings. The first time courses are locked, everyone who already saved progress keeps everything for free. */
export async function savePaid(value: PaidConfig) {
  if (value.on && !value.learnersAt && (await ensureAcademyTables())) {
    const learners = await prisma.academyProgress.findMany({ select: { userId: true } });
    await prisma.courseGrant.createMany({ data: learners.map((l) => ({ userId: l.userId, courseId: ALL, source: "LEARNER", sourceRef: `learner:${l.userId}` })), skipDuplicates: true });
    value = { ...value, learnersAt: new Date().toISOString() };
  }
  const json = JSON.stringify(value);
  await prisma.platformSetting.upsert({ where: { key: KEY }, update: { value: json }, create: { key: KEY, value: json } });
  cache = { at: Date.now(), value };
  return value;
}

/** Is this lesson one of the locked ones? */
export function lockedCourse(config: PaidConfig, slug: string) {
  const lesson = config.on ? findLesson(slug) : null;
  const course = lesson && config.courses.find((c) => c.id === lesson.course);
  if (!lesson || !course) return null;
  return lessonsOfCourse(course.id).findIndex((l) => l.slug === slug) >= course.free ? course : null;
}

export const activeGrants = (userId: string) => prisma.courseGrant.findMany({ where: { userId, revokedAt: null, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] }, orderBy: { createdAt: "asc" } });
export const opens = (grants: Pick<CourseGrant, "courseId">[], courseId: string) => grants.some((g) => covers(g.courseId, courseId));

export interface Lock {
  courseId: string;
  courseTitle: string;
  free: number;
  price: string | null;
  bundle: string | null;
  /** Price of the six notebook courses together, on a notebook lesson. */
  notebook: string | null;
  signedIn: boolean;
}

/** For one lesson and this visitor: locked (with what it takes to open it), or open. `preview` lets an admin see the lock. */
export async function lessonLock(slug: string, locale: string, preview = false): Promise<{ lock: Lock | null; videoKey: string | null }> {
  const config = await getPaid();
  const session = config.on || preview ? await auth() : null;
  const admin = session?.user?.role === "ADMIN";
  const course = lockedCourse(preview && admin ? { ...config, on: true } : config, slug);
  const videoKey = config.moved.includes(slug) ? config.videoKey : null;
  if (!course) return { lock: null, videoKey };
  const userId = session?.user?.id;
  if (!(preview && admin) && (admin || (userId && opens(await activeGrants(userId), course.id)))) return { lock: null, videoKey };
  return {
    lock: {
      courseId: course.id,
      courseTitle: pick(anyCourse(course.id)!.title, locale),
      free: course.free,
      price: config.sell || preview ? euros(course.cents, locale) : null,
      bundle: config.sell || preview ? euros(config.bundleCents, locale) : null,
      notebook: (config.sell || preview) && inNotebook(course.id) ? euros(config.notebookCents, locale) : null,
      signedIn: !!userId,
    },
    videoKey: null,
  };
}

// ── Codes ──

/** Course id → what its card says instead of "Free", and whether each lesson is locked. Null while nothing is locked. */
export async function paidLabels(locale: string): Promise<Record<string, { label: string; free: number }> | null> {
  const config = await getPaid();
  if (!config.on) return null;
  const s = paidStrings(locale);
  return Object.fromEntries(config.courses.map((c) => [c.id, { label: config.sell ? euros(c.cents, locale) : s.freeFirst(c.free), free: c.free }]));
}

export const normalizeCourseCode = (v: unknown) => (typeof v === "string" ? v.trim().toUpperCase().replace(/\s+/g, "").slice(0, 40) : "");
export type CodeProblem = "NOT_FOUND" | "EXPIRED" | "USED" | "OWNED";

export async function findCourseCode(raw: unknown): Promise<{ ok: true; code: CourseCode } | { ok: false; error: CodeProblem }> {
  const code = normalizeCourseCode(raw);
  const row = code ? await prisma.courseCode.findUnique({ where: { code } }) : null;
  if (!row || !row.active) return { ok: false, error: "NOT_FOUND" };
  if (row.uses >= row.maxUses) return { ok: false, error: "USED" };
  if (row.expiresAt && row.expiresAt < new Date()) return { ok: false, error: "EXPIRED" };
  return { ok: true, code: row };
}

const addMonths = (months: number) => {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  return d;
};

/** Opens a course (or all of them) with a code that covers the whole price. */
export async function redeemCode(userId: string, raw: unknown, wanted: unknown): Promise<{ ok: true } | { ok: false; error: CodeProblem }> {
  const found = await findCourseCode(raw);
  if (!found.ok) return found;
  const { code } = found;
  const courseId = code.courseId === "any" ? OFFER_IDS.find((id) => id === wanted) : code.courseId;
  if (!courseId || code.percentOff < 100) return { ok: false, error: "NOT_FOUND" };
  // Don't let a code go to waste on something already open for good.
  const own = (await activeGrants(userId)).filter((g) => !g.expiresAt);
  if (opens(own, courseId)) return { ok: false, error: "OWNED" };
  const took = await prisma.courseCode.updateMany({ where: { id: code.id, active: true, uses: { lt: code.maxUses } }, data: { uses: { increment: 1 } } });
  if (!took.count) return { ok: false, error: "USED" };
  try {
    await prisma.courseGrant.create({ data: { userId, courseId, source: "CODE", expiresAt: code.months ? addMonths(code.months) : null, sourceRef: `code:${code.id}:${userId}`, note: code.code } });
    return { ok: true };
  } catch {
    // The same person has used this code before.
    await prisma.courseCode.update({ where: { id: code.id }, data: { uses: { decrement: 1 } } });
    return { ok: false, error: "USED" };
  }
}

export const newCourseCode = (prefix: string) => `${prefix}-${randomBytes(5).toString("hex").toUpperCase()}`;

// ── Buying ──

export const courseName = (courseId: string, locale: string) => (courseId === ALL ? paidStrings(locale).allCourses : courseId === NOTEBOOK ? paidStrings(locale).notebookSet : anyCourse(courseId) ? pick(anyCourse(courseId)!.title, locale) : courseId);
const myCourses = (locale: string) => `${SITE_URL}${locale === "vi" ? "" : `/${locale}`}/academy/khoa-hoc-cua-toi`;

export async function createCourseCheckout(p: { userId: string; email: string; courseId: string; code: unknown; locale: string }): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const config = await getPaid(true);
  if (!config.on || !config.sell || !process.env.STRIPE_SECRET_KEY) return { ok: false, error: "NO_SELL" };
  const full = p.courseId === ALL ? config.bundleCents : p.courseId === NOTEBOOK ? config.notebookCents : config.courses.find((c) => c.id === p.courseId)?.cents;
  if (!full) return { ok: false, error: "ERROR" };
  if (opens((await activeGrants(p.userId)).filter((g) => !g.expiresAt), p.courseId)) return { ok: false, error: "OWNED" };
  let amount = full;
  let codeId = "";
  // A discount code is for one course, not for the bundle.
  if (p.code && p.courseId !== ALL) {
    const found = await findCourseCode(p.code);
    if (!found.ok) return found;
    if (found.code.percentOff >= 100) return { ok: false, error: "NOT_FOUND" };
    amount = discounted(full, found.code.percentOff);
    codeId = found.code.id;
  }
  const back = myCourses(p.locale);
  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: p.email,
    line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: amount, product_data: { name: `VaraaAi Academy: ${courseName(p.courseId, p.locale)}`.slice(0, 250) } } }],
    metadata: { kind: "academy_course", userId: p.userId, courseId: p.courseId, codeId, locale: p.locale },
    expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
    success_url: `${back}?paid={CHECKOUT_SESSION_ID}`,
    cancel_url: back,
  });
  return session.url ? { ok: true, url: session.url } : { ok: false, error: "ERROR" };
}

/** Opens a course that has been paid for. Run by the webhook and by the page the buyer comes back to; only the first does anything. */
export async function activatePaidCourse(sessionId: string, expectUserId?: string): Promise<"OPEN" | "NOT_PAID" | "IGNORED"> {
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  const meta = session.metadata ?? {};
  if (meta.kind !== "academy_course" || !meta.userId || !meta.courseId) return "IGNORED";
  if (expectUserId && meta.userId !== expectUserId) return "IGNORED";
  if (session.payment_status !== "paid") return "NOT_PAID";
  const { count } = await prisma.courseGrant.createMany({
    data: [{ userId: meta.userId, courseId: meta.courseId, source: "BUY", amountCents: session.amount_total ?? 0, currency: (session.currency ?? "eur").toUpperCase(), sourceRef: `stripe:${session.id}` }],
    skipDuplicates: true,
  });
  if (!count) return "OPEN";
  if (meta.codeId) await prisma.courseCode.updateMany({ where: { id: meta.codeId }, data: { uses: { increment: 1 } } });
  const user = await prisma.user.findUnique({ where: { id: meta.userId }, select: { email: true } });
  const locale = meta.locale || "fi";
  const s = paidStrings(locale);
  const name = courseName(meta.courseId, locale);
  if (user)
    await sendMail({
      to: user.email,
      subject: s.mailSubject(name),
      html: emailLayout({
        locale,
        preheader: s.mailTitle,
        brand: null,
        hero: { eyebrow: "VaraaAi Academy", title: esc(s.mailTitle), tone: "gold", badge: "★" },
        body: [para(esc(s.mailBody(name, euros(session.amount_total ?? 0, locale)))), button(myCourses(locale), esc(s.mailCta), { variant: "gold" }), para(esc(s.mailWaiver), { muted: true, small: true, mt: 18 }), para(esc(s.mailSeller), { muted: true, small: true })].join(""),
      }),
    }).catch((err) => console.error("[academy] purchase email", err));
  return "OPEN";
}

/** An admin gives a course: straight into the account when there is one, otherwise as a code. Either way the person gets an email. */
export async function giftCourse(p: { email: string; courseId: string; months: number | null; locale: string; note: string | null }) {
  const user = await prisma.user.findUnique({ where: { email: p.email }, select: { id: true } });
  let code: string | null = null;
  if (user) await prisma.courseGrant.create({ data: { userId: user.id, courseId: p.courseId, source: "GIFT", expiresAt: p.months ? addMonths(p.months) : null, sourceRef: `gift:${randomBytes(9).toString("hex")}`, note: p.note } });
  else {
    code = newCourseCode("QUA");
    await prisma.courseCode.create({ data: { code, courseId: p.courseId, months: p.months, note: p.note ?? p.email, expiresAt: addMonths(6) } });
  }
  const s = paidStrings(p.locale);
  const name = courseName(p.courseId, p.locale);
  const url = code ? `${myCourses(p.locale)}?ma=${code}` : myCourses(p.locale);
  await sendMail({
    to: p.email,
    subject: s.mailGiftSubject(name),
    html: emailLayout({
      locale: p.locale,
      preheader: s.mailGiftTitle,
      brand: null,
      hero: { eyebrow: "VaraaAi Academy", title: esc(s.mailGiftTitle), tone: "gold", badge: "★" },
      body: [para(esc(s.mailGiftBody(name))), code ? codeTicket(esc(s.codeLabel), esc(code)) : "", button(url, esc(s.mailCta), { variant: "gold" })].join(""),
    }),
  });
  return { code };
}

/** A paid year of VaraaAi Pro: all the courses for the salon's owner, for 12 months (only while courses are paid ones). */
export async function grantPlanCourses(businessId: string, ref: string) {
  if (!(await getPaid(true)).on) return;
  const salon = await prisma.business.findUnique({ where: { id: businessId }, select: { ownerId: true } });
  if (salon) await prisma.courseGrant.createMany({ data: [{ userId: salon.ownerId, courseId: ALL, source: "PRO", expiresAt: addMonths(12), sourceRef: `plan:${ref}` }], skipDuplicates: true });
}
