import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

/** One spreadsheet cell; a value a visitor typed must never run as a formula. */
const cell = (v: string | null) => `"${(v ?? "").replace(/^(?=[=+\-@\t\r])/, "'").replace(/"/g, '""')}"`;

/** Everyone who has played the salon's prize wheel, as a file for Excel. */
export async function GET() {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const rows = await prisma.salonGameEntry.findMany({ where: { businessId: owned.businessId }, orderBy: { createdAt: "desc" } });
  const day = (d: Date | null) => d?.toISOString().slice(0, 10) ?? "";
  const lines = [
    ["date", "name", "email", "offers_ok", "prize", "code", "valid_until", "used"],
    ...rows.map((r) => [day(r.createdAt), r.name, r.email, r.marketingOk ? "yes" : "no", r.prize, r.code, day(r.expiresAt), day(r.usedAt)]),
  ].map((l) => l.map(cell).join(";"));
  // The mark at the start makes Excel read Vietnamese and Finnish letters correctly.
  return new NextResponse(`﻿${lines.join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="prize-wheel.csv"', "Cache-Control": "no-store" },
  });
}
