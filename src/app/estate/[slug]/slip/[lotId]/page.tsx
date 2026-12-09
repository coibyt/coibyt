import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentActor, loadProject } from "@/lib/estate/server";
import { estatePro } from "@/lib/estate/plan";
import { fullMoney, quote } from "@/lib/estate/money";
import { estateLocale, estateStrings } from "@/lib/estate/strings";
import type { LotKind } from "@/lib/estate/types";
import { PrintButton } from "@/components/estate/print-button";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** The reservation slip, filled in from the deal, to print or save as PDF
 * and sign on the spot. Only the deal's sales person and staff can open it. */
export default async function EstateSlip({ params, searchParams }: { params: Promise<{ slug: string; lotId: string }>; searchParams: Promise<{ locale?: string }> }) {
  const { slug, lotId } = await params;
  const locale = estateLocale((await searchParams).locale);
  const s = estateStrings(locale);
  const project = await loadProject(slug);
  if (!project || !estatePro(project)) notFound();
  const actor = await currentActor(project);
  const lot = await prisma.estateLot.findFirst({ where: { id: lotId, projectId: project.id } });
  if (!lot || !["HOLD", "PENDING", "SOLD"].includes(lot.status)) notFound();
  const allowed = actor.role === "ACCOUNTANT" || actor.role === "OWNER" || (actor.role === "SALES" && lot.salesId === actor.id);
  if (!allowed) notFound();
  const plan = project.plan;
  const zone = plan.zones.find((z) => z.key === lot.zone);
  const q = quote(Number(lot.price), plan, lot.kind as LotKind, { fast: false, multi: false });
  const no = `${lot.code}-${(lot.soldAt ?? lot.updatedAt).toISOString().slice(0, 10).replace(/-/g, "")}`;
  const date = new Date().toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB");
  const row = (k: string, v: string | null | undefined) => (
    <tr className="border-b border-ink-100">
      <td className="w-2/5 py-2 pr-3 text-ink-500">{k}</td>
      <td className="py-2 font-semibold text-ink-900">{v || "………………………………"}</td>
    </tr>
  );

  return (
    <main className="min-h-screen bg-ink-100/60 py-8 print:bg-white print:py-0">
      <div className="estate-noprint mx-auto mb-4 flex max-w-[210mm] justify-end px-4">
        <PrintButton label={s.print} />
      </div>
      <article className="mx-auto max-w-[210mm] bg-white p-10 text-[13px] shadow-xl print:shadow-none">
        <header className="flex items-start justify-between gap-4 border-b-2 border-[#b08a3e] pb-4">
          <div>
            <p className="font-serif text-2xl font-bold text-ink-900">{project.name}</p>
            <p className="text-ink-500">{plan.developer}</p>
          </div>
          <div className="text-right text-xs text-ink-500">
            <p>No. {no}</p>
            <p>{date}</p>
            {project.isDemo && <p className="mt-1 font-bold text-berry-600">DEMO</p>}
          </div>
        </header>
        <h1 className="mt-6 text-center text-2xl font-bold tracking-wider text-ink-900">{s.slipTitle}</h1>
        <p className="text-center text-ink-500">{s.slipSub}</p>

        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#b08a3e]">{s.customer}</h2>
        <table className="mt-1 w-full">
          <tbody>
            {row(s.customerName, lot.customerName)}
            {row(s.customerPhone, lot.customerPhone)}
            {row(s.customerIdNo.replace(/ \(.*\)/, ""), lot.customerIdNo)}
            {row(s.customerAddress.replace(/ \(.*\)/, ""), lot.customerAddress)}
          </tbody>
        </table>

        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#b08a3e]">{s.lot}</h2>
        <table className="mt-1 w-full">
          <tbody>
            {row(s.lot, `${lot.code} · ${zone?.name ?? lot.zone}`)}
            {row(s.kinds[lot.kind as LotKind], `${lot.area} m² (${lot.frontage} × ${lot.depth} m) · ${s.facing} ${s.facings[lot.facing as "N"]}`)}
            {row(s.listPrice, fullMoney(Number(lot.price)))}
            {row(s.deposit, fullMoney(q.deposit))}
            {row(s.heldBy, lot.salesName)}
          </tbody>
        </table>

        <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#b08a3e]">{s.schedule}</h2>
        <table className="mt-1 w-full">
          <tbody>
            {q.rounds.map((r, i) => (
              <tr key={i} className="border-b border-ink-100">
                <td className="py-1.5 pr-3 text-ink-500">
                  {s.round} {i + 1} · {r.pct}%
                </td>
                <td className="py-1.5 text-ink-600">{r.days < 0 ? s.withBook : s.afterDays(r.days)}</td>
                <td className="py-1.5 text-right font-semibold">{fullMoney(r.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <ol className="mt-6 list-decimal space-y-1 pl-5 text-ink-700">
          {s.slipTerms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          {[s.signBuyer, s.signSales, s.signDev].map((k) => (
            <div key={k}>
              <p className="font-bold text-ink-900">{k}</p>
              <p className="mt-16 border-t border-dashed border-ink-300 pt-1 text-xs text-ink-400">&nbsp;</p>
            </div>
          ))}
        </div>
      </article>
    </main>
  );
}
