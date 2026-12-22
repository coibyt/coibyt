import { NextResponse } from "next/server";
import { stopInvites, validInviteStop } from "@/lib/share/invite-mail";
import { JOIN_TEXT } from "@/lib/share/join-text";

/** "Don't show me this invitation again" in a booking email. The link only asks; the button
 * stops them, so a mail scanner opening links changes nothing. */
function read(req: Request) {
  const q = new URL(req.url).searchParams;
  const b = q.get("b") ?? "";
  const u = q.get("u") ?? "";
  const l = q.get("l") as keyof typeof JOIN_TEXT;
  return { b, u, lang: l in JOIN_TEXT ? l : ("en" as const), ok: !!b && !!u && validInviteStop(b, u, q.get("t") ?? "") };
}
const page = (lang: string, inner: string, status = 200) =>
  new NextResponse(
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>VaraaAi</title><body style="font:18px/1.6 system-ui;margin:48px auto;max-width:26rem;padding:0 20px;text-align:center;color:#231d2e">${inner}</body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );

export async function GET(req: Request) {
  const { lang, ok } = read(req);
  const t = JOIN_TEXT[lang];
  if (!ok) return page(lang, `<p>${t.stopBad}</p>`, 400);
  return page(lang, `<p>${t.stopAsk}</p><form method="post"><button style="font:700 17px system-ui;min-height:52px;padding:0 28px;border:0;border-radius:999px;background:#40325c;color:#fff">${t.stopYes}</button></form>`);
}
export async function POST(req: Request) {
  const { b, u, lang, ok } = read(req);
  if (!ok) return page(lang, `<p>${JOIN_TEXT[lang].stopBad}</p>`, 400);
  await stopInvites(b, u);
  return page(lang, `<p>✓ ${JOIN_TEXT[lang].stopDone}</p>`);
}
