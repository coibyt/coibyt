import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** The "stop these emails" link in a sharer's email (and one-click unsubscribe). */
async function stop(req: Request) {
  const k = new URL(req.url).searchParams.get("k") ?? "";
  if (k) await prisma.shareCode.updateMany({ where: { id: k }, data: { reportEmails: false } });
}
export async function POST(req: Request) {
  await stop(req);
  return NextResponse.json({ ok: true });
}
export async function GET(req: Request) {
  await stop(req);
  return new NextResponse("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><p style='font:18px system-ui;margin:40px;text-align:center'>OK. ✓</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
