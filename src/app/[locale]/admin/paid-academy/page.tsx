import { PaidSettings } from "@/components/admin/lucky-wheel-admin";
import { CourseCodes } from "@/components/admin/course-codes";
import { GrantToggle } from "@/components/admin/grant-toggle";
import { anyCourse } from "@/lib/academy";
import { courseName, getPaid } from "@/lib/academy/access";
import { NOTEBOOK, euros } from "@/lib/academy/paid";
import { paidStrings } from "@/lib/academy/paid-strings";
import { pick } from "@/lib/academy/types";
import { prisma } from "@/lib/prisma";
import { stripeReady } from "@/lib/website-plan-checkout";
import { adminOnly } from "@/lib/admin-only";

/** Admin › Học viện trả phí: the lock, prices, gifts, and who has which course. */
export const dynamic = "force-dynamic";

export default async function AdminPaidAcademyPage({ params }: { params: Promise<{ locale: string }> }) {
  await adminOnly();
  const { locale } = await params;
  const vi = locale === "vi";
  const L = (a: string, b: string) => (vi ? a : b);
  const [config, grants, sold, codes] = await Promise.all([
    getPaid(true),
    prisma.courseGrant.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    prisma.courseGrant.aggregate({ where: { source: "BUY", revokedAt: null }, _sum: { amountCents: true }, _count: { _all: true } }),
    prisma.courseCode.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
  ]);
  const users = new Map((await prisma.user.findMany({ where: { id: { in: grants.map((g) => g.userId) } }, select: { id: true, email: true } })).map((u) => [u.id, u.email]));
  const day = new Intl.DateTimeFormat("fi-FI", { timeZone: "Europe/Helsinki" });
  const s = paidStrings(locale);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{L("Học viện trả phí", "Paid courses")}</h1>
        <p className="mt-1 text-[15px] text-ink-700">{L(`Đã bán ${sold._count._all} lượt, thu ${euros(sold._sum.amountCents ?? 0, "fi")}.`, `${sold._count._all} sold, ${euros(sold._sum.amountCents ?? 0, "fi")} in total.`)}</p>
      </div>
      <PaidSettings initial={config} vi={vi} stripe={stripeReady()} titles={Object.fromEntries(config.courses.map((c) => [c.id, pick(anyCourse(c.id)!.title, locale)]))} />
      <CourseCodes
        vi={vi}
        courses={[...config.courses.map((c) => c.id), NOTEBOOK].map((id) => ({ id, name: courseName(id, locale) }))}
        codes={codes.map((c) => ({ id: c.id, code: c.code, courseId: c.courseId, percentOff: c.percentOff, months: c.months, maxUses: c.maxUses, uses: c.uses, until: c.expiresAt ? day.format(c.expiresAt) : null, expired: !!c.expiresAt && c.expiresAt < new Date(), active: c.active, note: c.note }))}
      />
      <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
        <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{L("Ai đang có khóa học", "Who has which course")}</h2>
        {grants.length ? (
          <ul className="mt-3 divide-y divide-ink-100">
            {grants.map((g) => (
              <li key={g.id} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px] ${g.revokedAt ? "opacity-60" : ""}`}>
                <span className="min-w-0">
                  <span className="break-all font-semibold">{users.get(g.userId) ?? g.userId}</span>
                  <span className="block text-sm text-ink-700">
                    {courseName(g.courseId, locale)} · {s.source[g.source] ?? g.source}
                    {g.amountCents ? ` ${euros(g.amountCents, "fi")}` : ""} · {day.format(g.createdAt)}
                    {g.expiresAt ? ` · ${s.until(day.format(g.expiresAt))}` : ""}
                  </span>
                </span>
                <GrantToggle id={g.id} revoked={!!g.revokedAt} vi={vi} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[15px] text-ink-700">{L("Chưa có ai.", "Nobody yet.")}</p>
        )}
      </section>
    </div>
  );
}
