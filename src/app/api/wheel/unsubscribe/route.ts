import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Stops VaraaAi's offers to someone from the lucky wheel (link in the email, and the mail app's own button). */
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("k") ?? "";
  const { count } = token ? await prisma.wheelPlayer.updateMany({ where: { token }, data: { marketingOk: false } }) : { count: 0 };
  const text = count
    ? "Olet perunut VaraaAi:n tarjousviestit.<br><br>You have unsubscribed from VaraaAi offers.<br><br>Bạn đã hủy nhận ưu đãi của VaraaAi."
    : "Linkki ei kelpaa. / This link is not valid. / Link không hợp lệ.";
  return new NextResponse(
    `<!doctype html><html lang="fi"><head><meta charset="utf-8"><title>VaraaAi</title><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:sans-serif;max-width:480px;margin:80px auto;padding:0 16px;text-align:center;color:#25302f"><h1 style="color:#624f89;font-size:24px">VaraaAi</h1><p style="line-height:1.6">${text}</p></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

export const POST = GET;
