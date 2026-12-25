import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isValidUnsubscribeToken } from "@/lib/marketing-email";
import { ensureOwnerStart } from "@/lib/owner-start/setup";
import { startLang, startStrings } from "@/lib/owner-start/strings";

function read(req: Request) {
  const q = new URL(req.url).searchParams;
  const userId = q.get("u") ?? "";
  const lang = startLang(q.get("l"));
  return { userId, lang, S: startStrings(lang), ok: !!userId && isValidUnsubscribeToken(`owner-start:${userId}`, q.get("t") ?? "") };
}

const page = (lang: string, inner: string, status = 200) =>
  new NextResponse(
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex"/><title>VaraaAi</title></head>
<body style="font:17px/1.6 system-ui,sans-serif;background:#faf8f4;margin:0;color:#231d2e"><main style="max-width:440px;margin:12vh auto;padding:36px 28px;background:#fff;border-radius:24px;border:1px solid #e8d3a6;text-align:center">
<p style="font-weight:700;color:#624f89;margin:0 0 14px">VaraaAi</p>${inner}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

/** Asks first: mail scanners open links, and must not stop anyone's emails. */
export async function GET(req: Request) {
  const { lang, S, ok } = read(req);
  if (!ok) return page(lang, `<p>${S.badLink}</p>`, 400);
  return page(
    lang,
    `<p style="margin:0 0 22px">${S.stopAsk}</p><form method="post"><button style="font:inherit;font-weight:700;color:#fff;background:#624f89;border:0;border-radius:999px;padding:13px 30px;cursor:pointer">${S.stopYes}</button></form>`,
  );
}

/** The button above, and the mail app's own one-click unsubscribe. */
export async function POST(req: Request) {
  const { userId, lang, S, ok } = read(req);
  if (!ok) return page(lang, `<p>${S.badLink}</p>`, 400);
  if (!(await ensureOwnerStart())) return page(lang, `<p>${S.badLink}</p>`, 500);
  await prisma.ownerStart.updateMany({ where: { userId, stoppedAt: null }, data: { stoppedAt: new Date() } });
  return page(lang, `<p style="margin:0">${S.stopped}</p>`);
}
