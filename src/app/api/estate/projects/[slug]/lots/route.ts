import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseFacing, projectAccess, type LotRow } from "@/lib/estate/manage";
import { ESTATE_FREE_LIMITS, estatePro } from "@/lib/estate/plan";

/** Adds or updates lots from the price list (matched by lot code), and
 * deletes lots that are not sold or held. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { rows?: LotRow[]; deleteCodes?: string[] };
  const zones = new Map(a.plan.zones.map((z) => [z.name.toLowerCase(), z]));
  const byKey = new Map(a.plan.zones.map((z) => [z.key.toLowerCase(), z]));

  if (body.deleteCodes?.length) {
    await prisma.estateLot.deleteMany({ where: { projectId: a.project.id, code: { in: body.deleteCodes.slice(0, 2000) }, status: { in: ["AVAILABLE", "LOCKED"] } } });
  }

  const rows = (body.rows ?? []).slice(0, 3000);
  if (rows.length) {
    const existing = new Map((await prisma.estateLot.findMany({ where: { projectId: a.project.id }, select: { id: true, code: true } })).map((l) => [l.code, l.id]));
    const fresh = rows.filter((r) => !existing.has(String(r.code).trim().toUpperCase())).length;
    if (!estatePro(a.project) && existing.size + fresh > ESTATE_FREE_LIMITS.lots) {
      return NextResponse.json({ error: "FREE_LIMIT", max: ESTATE_FREE_LIMITS.lots }, { status: 402 });
    }
    const bad: string[] = [];
    for (const r of rows) {
      const code = String(r.code ?? "").trim().toUpperCase().slice(0, 20);
      const zone = zones.get(String(r.zone ?? "").trim().toLowerCase()) ?? byKey.get(String(r.zone ?? "").trim().toLowerCase()) ?? a.plan.zones[0];
      const area = Number(r.area);
      const price = Number(r.price);
      if (!code || !(area > 0) || !(price > 0)) {
        bad.push(code || "?");
        continue;
      }
      const frontage = Number(r.frontage) > 0 ? Number(r.frontage) : Math.round(Math.sqrt(area / 4) * 10) / 10;
      const depth = Number(r.depth) > 0 ? Number(r.depth) : Math.round((area / frontage) * 10) / 10;
      const kind = ["VILLA", "TOWNHOUSE", "SHOPHOUSE"].includes(String(r.kind)) ? String(r.kind) : zone.kind;
      const data = { zone: zone.key, block: zone.key, kind, area, frontage, depth, facing: parseFacing(String(r.facing ?? "")), corner: !!r.corner, price: BigInt(Math.round(price)) };
      const id = existing.get(code);
      if (id) await prisma.estateLot.update({ where: { id }, data });
      else await prisma.estateLot.create({ data: { ...data, projectId: a.project.id, code, shape: "0,0,0,0" } });
    }
    return NextResponse.json({ ok: true, bad });
  }
  return NextResponse.json({ ok: true, bad: [] });
}

/** The project's lots for the management page. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await projectAccess(slug);
  if (!a || a.role !== "OWNER") return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const lots = await prisma.estateLot.findMany({
    where: { projectId: a.project.id },
    select: { id: true, code: true, zone: true, area: true, frontage: true, depth: true, facing: true, corner: true, price: true, status: true, shape: true },
  });
  return NextResponse.json(
    { lots: lots.map((l) => ({ ...l, price: Number(l.price) })).sort((x, y) => x.code.localeCompare(y.code, "en", { numeric: true })) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
