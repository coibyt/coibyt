import { leaveClassWaitlist } from "@/lib/life/class-waitlist";

// The "leave the waitlist" link in a group-class waitlist email.
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  const ok = /^[a-f0-9]{48}$/.test(token) && (await leaveClassWaitlist(token));
  const text = ok
    ? ["Bạn đã rời danh sách chờ.", "You have left the waitlist.", "Olet poistunut jonosta."]
    : ["Liên kết không hợp lệ.", "This link is not valid.", "Linkki ei ole voimassa."];
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VaraaAi</title></head>
<body style="margin:0;font-family:system-ui,sans-serif;background:#faf8f5;color:#1f182d;display:flex;min-height:100vh;align-items:center;justify-content:center">
<div style="max-width:420px;padding:32px;text-align:center"><p style="font-size:20px;font-weight:700">${text[0]}</p><p>${text[1]}</p><p>${text[2]}</p>
<p style="margin-top:24px"><a href="https://varaaai.com" style="color:#5b3d8a;font-weight:600">varaaai.com</a></p></div></body></html>`;
  return new Response(html, { status: ok ? 200 : 404, headers: { "content-type": "text/html; charset=utf-8" } });
}
