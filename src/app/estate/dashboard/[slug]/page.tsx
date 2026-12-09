import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { estateLocale } from "@/lib/estate/strings";
import { projectAccess } from "@/lib/estate/manage";
import { estateTier } from "@/lib/estate/plan";
import { vietQrPayload } from "@/lib/estate/money";
import { EstateShell } from "@/components/estate/estate-chrome";
import { ProjectManager } from "@/components/estate/project-manager";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "VaraaAi Estate", robots: { index: false, follow: false } };

/** The developer's page for one project: details, price list, master plan,
 * team and plan. */
export default async function ManageProject({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ locale?: string; tab?: string }> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const locale = estateLocale(sp.locale);
  const session = await auth();
  if (!session?.user?.id) redirect(`/estate/dashboard?locale=${locale}`);
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") notFound();
  const { project, plan } = a;

  const [lots, members] = await Promise.all([
    prisma.estateLot.findMany({
      where: { projectId: project.id },
      select: { id: true, code: true, zone: true, area: true, frontage: true, depth: true, facing: true, corner: true, price: true, status: true, shape: true },
    }),
    prisma.estateMember.findMany({ where: { projectId: project.id }, orderBy: { createdAt: "asc" } }),
  ]);
  const users = await prisma.user.findMany({ where: { id: { in: members.map((m) => m.userId) } }, select: { id: true, name: true, email: true } });
  const byId = new Map(users.map((u) => [u.id, u]));

  // VaraaAi's own account for Pro payments, set on the server.
  const bin = process.env.ESTATE_PAY_BIN ?? "";
  const account = process.env.ESTATE_PAY_ACCOUNT ?? "";
  const note = `ESTATE ${project.id.slice(-8).toUpperCase()}`;
  const pay = bin && account ? { bankName: process.env.ESTATE_PAY_BANK ?? "", account, holder: process.env.ESTATE_PAY_HOLDER ?? "", note } : null;
  const qr = pay ? { month: vietQrPayload(bin, account, 1_990_000, note), year: vietQrPayload(bin, account, 19_104_000, note) } : null;

  return (
    <EstateShell locale={locale} path={`/estate/dashboard/${slug}`}>
      <ProjectManager
        locale={locale}
        initialTab={sp.tab}
        project={{ id: project.id, slug, name: project.name, published: project.published, tier: estateTier(project), planUntil: project.planUntil?.toISOString() ?? null }}
        plan={plan}
        lots={lots
          .map((l) => ({ ...l, price: Number(l.price) }))
          .sort((x, y) => x.code.localeCompare(y.code, "en", { numeric: true }))}
        members={members.map((m) => ({ userId: m.userId, role: m.role, name: byId.get(m.userId)?.name ?? "", email: byId.get(m.userId)?.email ?? "", me: m.userId === session.user!.id }))}
        pay={pay}
        payQr={qr}
      />
    </EstateShell>
  );
}
