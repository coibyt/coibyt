import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { startWebsitePlan } from "@/lib/website-plan";

/** An owner enters a gift code in the website editor. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { code?: unknown };
  const code = typeof body.code === "string" ? body.code : "";
  if (!code.trim()) return NextResponse.json({ error: "NOT_FOUND" }, { status: 400 });
  const plan = await startWebsitePlan(owned.businessId, code);
  if (!plan.ok) return NextResponse.json({ error: plan.error }, { status: 400 });
  return NextResponse.json({ ok: true, until: plan.until.toISOString(), months: plan.months });
}
