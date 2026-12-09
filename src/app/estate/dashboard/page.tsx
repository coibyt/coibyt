import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, LogIn, Settings2 } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { estateLocale } from "@/lib/estate/strings";
import { manageStrings } from "@/lib/estate/manage-strings";
import { estateTier, staffUrl } from "@/lib/estate/plan";
import { EstateShell as Shell } from "@/components/estate/estate-chrome";
import { NewProjectForm } from "@/components/estate/new-project-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "VaraaAi Estate", robots: { index: false, follow: false } };

/** A signed-in user's projects, and the form to start a new one. */
export default async function EstateDashboard({ searchParams }: { searchParams: Promise<{ locale?: string }> }) {
  const locale = estateLocale((await searchParams).locale);
  const m = manageStrings(locale);
  const session = await auth();
  const user = session?.user;
  const q = `?locale=${locale}`;

  if (!user?.id) {
    const back = encodeURIComponent(`/estate/dashboard${q}`);
    return (
      <Shell locale={locale}>
        <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-ink-100">
          <Building2 className="mx-auto h-10 w-10 text-[#b08a3e]" />
          <h1 className="mt-3 font-serif text-3xl font-bold">{m.dashTitle}</h1>
          <p className="mt-2 text-ink-600">{m.signInFirst}</p>
          <div className="mt-6 grid gap-2">
            <a href={staffUrl(`/auth/sign-in?callbackUrl=${back}`)} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-bold text-white">
              <LogIn className="h-4 w-4" /> {m.signIn}
            </a>
            <a href={staffUrl(`/auth/sign-up?callbackUrl=${back}`)} className="rounded-full border border-ink-200 px-6 py-3 font-bold text-ink-800">
              {m.signUp}
            </a>
          </div>
        </div>
      </Shell>
    );
  }

  const members = await prisma.estateMember.findMany({
    where: { userId: user.id, project: { isDemo: false } },
    include: { project: { select: { id: true, slug: true, name: true, isDemo: true, planUntil: true, planPaid: true, _count: { select: { lots: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Shell locale={locale}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-bold">{m.dashTitle}</h1>
          <p className="mt-1 text-ink-600">{m.dashText}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="grid content-start gap-3">
          {members.length === 0 && <p className="rounded-3xl bg-white p-6 text-ink-600 shadow-sm ring-1 ring-ink-100">{m.noProjects}</p>}
          {members.map(({ project: p, role }) => {
            const tier = estateTier(p);
            const days = p.planUntil ? Math.ceil((p.planUntil.getTime() - Date.now()) / 86400_000) : 0;
            return (
              <article key={p.id} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-bold text-ink-900">{p.name}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-500">
                    <span className={`rounded-full px-2 py-0.5 font-bold ${tier === "FREE" ? "bg-ink-100 text-ink-700" : "bg-[#fbf6ea] text-[#8a6a2b] ring-1 ring-[#e8d3a6]"}`}>
                      {m.tier[tier]}
                      {tier === "TRIAL" && days > 0 ? ` · ${m.daysLeft(days)}` : ""}
                    </span>
                    <span>{m.role[role]}</span>
                    <span>
                      · {p._count.lots} {m.lotsCount}
                    </span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/estate/${p.slug}${q}#plan`} className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-bold text-ink-800">
                    {m.open} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {role === "OWNER" && (
                    <Link href={`/estate/dashboard/${p.slug}${q}`} className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-sm font-bold text-white">
                      <Settings2 className="h-4 w-4" /> {m.manage}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <NewProjectForm locale={locale} />
      </div>
    </Shell>
  );
}
