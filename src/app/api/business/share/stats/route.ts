import { NextResponse } from "next/server";
import { shareStatsText } from "@/components/share/share-stats";
import { requireOwnerOnly } from "@/lib/current-business";
import { fromSmallestUnit } from "@/lib/money";
import { loadShareStats } from "@/lib/share/stats-server";

/** One spreadsheet cell; a value a client typed must never run as a formula. */
const cell = (v: string | number | null | undefined) => (typeof v === "number" ? String(v) : `"${(v ?? "").replace(/^(?=[=+\-@\t\r])/, "'").replace(/"/g, '""')}"`);

/** The owner's share statistics as a file for Excel: ?kind=sharers (with the page's ?m and ?b) or months. */
export async function GET(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const q = new URL(req.url).searchParams;
  const locale = q.get("locale") ?? "en";
  const t = shareStatsText(locale);
  const { stats, users, currency } = await loadShareStats(owned.businessId, { m: q.get("m"), b: q.get("b") });
  const digits = new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
  // Finnish and Vietnamese Excel read a comma as the decimal mark.
  const money = (cents: number) => fromSmallestUnit(cents, currency).toFixed(digits).replace(".", locale === "en" ? "." : ",");
  const raw = (s: string) => ({ raw: s });
  const months = q.get("kind") === "months";
  const rows: (string | number | { raw: string } | undefined)[][] = months
    ? [[t.month, t.newClients, t.opens, `${t.revenue} (${currency})`, `${t.cost} (${currency})`], ...stats.plan.months.map((m) => [m.month, m.newClients, m.opens, raw(money(m.revenue)), raw(money(m.cost))])]
    : [
        [t.client, "Email", "Code", t.opens, t.booked, t.came, `${t.brought} (${currency})`, `${t.earned} (${currency})`, `${t.balance} (${currency})`, t.level(1), `${t.level(2)}+`],
        ...stats.ranking.map((r) => [users.get(r.id)?.name ?? "", users.get(r.id)?.email ?? "", r.codes.join(", "), r.opens, r.booked, r.came, raw(money(r.revenue)), raw(money(r.earned)), raw(money(r.balance)), r.direct, r.deeper]),
      ];
  const body = rows.map((l) => l.map((v) => (typeof v === "object" ? v.raw : cell(v))).join(";")).join("\r\n");
  // The mark at the start makes Excel read Vietnamese and Finnish letters correctly.
  return new NextResponse(`\uFEFF${body}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="share-${months ? "months" : "sharers"}.csv"`, "Cache-Control": "no-store" },
  });
}
