import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendMail, type MailAttachment } from "@/lib/mailer";
import { button, emailLayout, esc, para, quote } from "@/lib/email/ui";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { findPlace } from "@/lib/restaurants/data";
import { placePath } from "@/lib/restaurants/types";
import { SITE } from "@/lib/seo";
import { newGuestToken } from "@/lib/support";

const MAX_FILE = 4 * 1024 * 1024;
const MAX_FILES = 5;
const schema = z.object({
  id: z.string().max(100),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(180),
  message: z.string().trim().min(3).max(3000),
  confirm: z.literal("1"),
  locale: z.string().regex(/^[a-z]{2,3}$/),
});

async function attachment(f: Blob, i: number): Promise<MailAttachment | null> {
  if (f.size > MAX_FILE) return null;
  const content = Buffer.from(await f.arrayBuffer());
  if (content.subarray(0, 3).toString("hex") === "ffd8ff") return { filename: `photo-${i + 1}.jpg`, content, contentType: "image/jpeg" };
  if (content.subarray(0, 5).toString("latin1") === "%PDF-") return { filename: `menu-${i + 1}.pdf`, content, contentType: "application/pdf" };
  return null;
}

/** Public: a restaurant's owner sends corrections, pictures and the menu. The text goes to the
 * support inbox (so the team can answer); the files go to the admins by email. Nothing on the
 * page changes by itself. */
export async function POST(req: Request) {
  if (!rateLimit(`restaurant-owner:${await clientIp()}`, 5, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_FILES * MAX_FILE + 20_000) return NextResponse.json({ ok: false }, { status: 413 });
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false }, { status: 400 });
  const parsed = schema.safeParse(Object.fromEntries([...form].filter(([, v]) => typeof v === "string")));
  const place = parsed.success ? await findPlace(parsed.data.id) : null;
  if (!parsed.success || !place) return NextResponse.json({ ok: false }, { status: 400 });
  const { name, email, message, locale } = parsed.data;

  const files = form.getAll("file").filter((f): f is File => f instanceof Blob);
  if (files.length > MAX_FILES) return NextResponse.json({ ok: false }, { status: 400 });
  const attachments: MailAttachment[] = [];
  for (const [i, f] of files.entries()) {
    const a = await attachment(f, i);
    if (!a) return NextResponse.json({ ok: false }, { status: 400 });
    attachments.push(a);
  }

  const url = `${SITE}${placePath(place)}`;
  const content = [`[Chủ quán ${place.name}] ${url}`, "", message, ...(files.length ? ["", `(${files.length} tệp đính kèm trong email gửi quản trị viên)`] : [])].join("\n");
  await prisma.supportThread.create({
    data: { guestToken: newGuestToken(), guestName: name, guestEmail: email, locale, aiPaused: true, messages: { create: { fromAdmin: false, content } } },
  });

  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  const sent = await Promise.allSettled(
    admins.map((a) =>
      sendMail({
        to: a.email,
        subject: `Chủ quán gửi thông tin: ${place.name}`,
        replyTo: email,
        attachments,
        html: emailLayout({
          locale: "vi",
          preheader: `${name}: ${message.slice(0, 90)}`,
          brand: null,
          hero: { eyebrow: "Nhà hàng châu Á", title: place.name, tone: "gold", badge: "🍜" },
          body: [para(`<strong>${esc(name)}</strong> (${esc(email)}) nói mình là chủ quán. Hãy kiểm tra trước khi sửa trang.`), quote(esc(message).replace(/\n/g, "<br>")), button(url, "Mở trang của quán")].join(""),
        }),
      }),
    ),
  );
  // The text is safe in the inbox, but files only travel by email.
  const failed = sent.filter((r) => r.status === "rejected");
  if (failed.length) console.error("[restaurant-owner] email failed", failed.length);
  if (files.length && failed.length === sent.length) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
