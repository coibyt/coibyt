import { readFile } from "fs/promises";
import path from "path";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { salonBrand, sendMail } from "@/lib/mailer";
import { SITE_URL, button, emailLayout, esc, para } from "@/lib/email/ui";
import { GIFT_MAX_SENDS, giftDesign, giftLocale, giftPageUrl, isGiftCode } from "@/lib/share/gift-designs";
import { giftLeft } from "@/lib/share/server";
import { POINTS_CARD_HEIGHT, POINTS_CARD_WIDTH, PointsCard } from "@/components/share/points-card";

/** A points gift as a card: its page (/g/<code>), picture, PDF and email. The balance is always
 * worked out from the bookings paid with it, so it is never out of step. */

const FONT = "Be Vietnam Pro";
let fontFiles: Promise<{ regular: Buffer; bold: Buffer }> | null = null;
const loadFonts = () =>
  (fontFiles ??= (async () => {
    const read = (n: string) => readFile(path.join(process.cwd(), "public", "fonts", `BeVietnamPro-${n}.ttf`));
    const [regular, bold] = await Promise.all([read("Regular"), read("Bold")]);
    return { regular, bold };
  })().catch((err) => {
    fontFiles = null;
    throw err;
  }));

export async function loadGiftCard(raw: string, wanted?: string | null) {
  const code = raw.trim().toUpperCase();
  if (!isGiftCode(code)) return null;
  const gift = await prisma.shareGift.findUnique({ where: { code } });
  if (!gift) return null;
  const business = await prisma.business.findUnique({ where: { id: gift.businessId }, select: { id: true, slug: true, name: true, city: true, logoUrl: true, defaultCurrency: true, defaultLocale: true, timezone: true } });
  if (!business) return null;
  const left = gift.cancelledAt ? 0 : await giftLeft(gift);
  const locale = giftLocale(wanted ?? gift.locale ?? business.defaultLocale);
  const money = (c: number) => formatMoney(c, business.defaultCurrency, locale);
  return { gift, business, left, locale, money, url: giftPageUrl(SITE_URL, code, locale === business.defaultLocale ? null : locale) };
}
export type LoadedGiftCard = NonNullable<Awaited<ReturnType<typeof loadGiftCard>>>;

export async function giftCardPng(c: LoadedGiftCard): Promise<Buffer> {
  const [fonts, qr] = await Promise.all([loadFonts(), QRCode.toDataURL(c.url, { width: 786, margin: 1, errorCorrectionLevel: "M", color: { dark: "#1f182d", light: "#ffffff" } })]);
  const res = new ImageResponse(
    (
      <PointsCard
        design={c.gift.design}
        locale={c.locale}
        salon={c.business.name}
        amount={c.money(c.gift.amountCents)}
        left={c.left < c.gift.amountCents ? c.money(c.left) : null}
        toName={c.gift.toName ?? ""}
        fromName={c.gift.fromName ?? ""}
        message={c.gift.message ?? ""}
        code={c.gift.code}
        qr={qr}
        fontFamily={FONT}
      />
    ),
    { width: POINTS_CARD_WIDTH, height: POINTS_CARD_HEIGHT, fonts: [{ name: FONT, data: fonts.regular, weight: 400, style: "normal" }, { name: FONT, data: fonts.bold, weight: 700, style: "normal" }] }
  );
  return Buffer.from(await res.arrayBuffer());
}

const PDF = {
  vi: { how: "Cách dùng thẻ", steps: ["Quét mã QR trên thẻ bằng camera điện thoại.", "Chọn dịch vụ và giờ hẹn. Số tiền trên thẻ được trừ vào giá.", "Còn dư thì để dành cho lần sau. Còn thiếu thì trả thêm tại tiệm."], keep: "Giữ thẻ cẩn thận: ai có mã đều dùng được." },
  en: { how: "How to use the card", steps: ["Scan the QR code on the card with your phone camera.", "Pick a service and a time. The card's money comes off the price.", "Anything left stays on the card for next time. If it isn't enough, pay the rest at the salon."], keep: "Keep the card safe: anyone with the code can use it." },
  fi: { how: "Näin käytät kortin", steps: ["Skannaa kortin QR-koodi puhelimen kameralla.", "Valitse palvelu ja aika. Kortin summa vähennetään hinnasta.", "Loppusumma jää kortille seuraavaan kertaan. Jos summa ei riitä, maksat loput salongissa."], keep: "Säilytä kortti huolellisesti: kuka tahansa voi käyttää koodin." },
};

/** An A4 page with the card at the top (17 cm wide, to cut out) and how to use it below. */
export async function giftCardPdf(c: LoadedGiftCard): Promise<Buffer> {
  const [fonts, png] = await Promise.all([loadFonts(), giftCardPng(c)]);
  const t = PDF[c.locale];
  const doc = new PDFDocument({ size: "A4", margin: 0, font: null as unknown as string, info: { Title: `${c.business.name} ${c.gift.code}` } });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (x: Buffer) => chunks.push(x));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  doc.registerFont("Body", fonts.regular);
  doc.registerFont("Bold", fonts.bold);
  const w = 482;
  const h = (w * POINTS_CARD_HEIGHT) / POINTS_CARD_WIDTH;
  const x = (doc.page.width - w) / 2;
  doc.image(png, x, 60, { width: w, height: h });
  doc.rect(x, 60, w, h).lineWidth(0.5).dash(4, { space: 3 }).strokeColor("#b9b9b9").stroke().undash();
  doc.font("Bold").fontSize(15).fillColor("#1f182d").text(t.how, x, 60 + h + 32, { width: w });
  doc.font("Body").fontSize(11.5).fillColor("#333333");
  t.steps.forEach((s, i) => doc.moveDown(0.5).text(`${i + 1}. ${s}`, { width: w, lineGap: 2 }));
  doc.moveDown(1).fontSize(10).fillColor("#555555").text(t.keep, { width: w });
  doc.moveDown(0.6).fillColor("#1f182d").text(c.url, { width: w, link: c.url });
  doc.end();
  return done;
}

const MAIL = {
  vi: { subject: (f: string, a: string, b: string) => `🎁 ${f || "Có người"} tặng bạn thẻ quà ${a} ở ${b}`, body: (f: string, a: string, b: string) => `${f || "Một người bạn"} tặng bạn thẻ quà ${a} để làm đẹp ở ${b}.`, how: "Bấm nút bên dưới hoặc quét mã trên thẻ để đặt lịch. Số tiền trên thẻ được trừ vào giá; còn dư thì để dành cho lần sau.", cta: "Xem thẻ và đặt lịch", pdf: "File PDF để in được đính kèm.", test: "THỬ" },
  en: { subject: (f: string, a: string, b: string) => `🎁 ${f || "Someone"} sent you a ${a} gift card for ${b}`, body: (f: string, a: string, b: string) => `${f || "A friend"} has given you a ${a} gift card for ${b}.`, how: "Press the button below or scan the code on the card to book. The card's money comes off the price, and anything left stays on it for next time.", cta: "See the card and book", pdf: "A PDF to print is attached.", test: "TEST" },
  fi: { subject: (f: string, a: string, b: string) => `🎁 ${f || "Joku"} lähetti sinulle lahjakortin: ${a}, ${b}`, body: (f: string, a: string, b: string) => `${f || "Ystäväsi"} antoi sinulle lahjakortin: ${a}, ${b}.`, how: "Varaa aika alla olevasta painikkeesta tai skannaa kortin koodi. Kortin summa vähennetään hinnasta, ja loput jäävät kortille seuraavaan kertaan.", cta: "Katso kortti ja varaa aika", pdf: "Tulostettava PDF on liitteenä.", test: "TESTI" },
};

/** The giver emails the card: only their own gift, while it has money on it, a few times at most. */
export async function sendGiftCard(giftId: string, userId: string, rawEmail: string): Promise<"OK" | "EMAIL" | "GONE" | "LIMIT" | "FAILED"> {
  const email = rawEmail.trim().toLowerCase();
  if (email.length > 190 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return "EMAIL";
  const row = await prisma.shareGift.findUnique({ where: { id: giftId }, select: { code: true, fromUserId: true } });
  const c = row?.fromUserId === userId ? await loadGiftCard(row.code) : null;
  if (!c || c.left <= 0) return "GONE";
  const took = await prisma.shareGift.updateMany({ where: { id: giftId, sends: { lt: GIFT_MAX_SENDS } }, data: { sends: { increment: 1 } } });
  if (!took.count) return "LIMIT";
  try {
    const t = MAIL[c.locale];
    const amount = c.money(c.left);
    const from = c.gift.fromName ?? "";
    const subject = (c.gift.trial ? `[${t.test}] ` : "") + t.subject(from, amount, c.business.name);
    const image = `${SITE_URL}/api/share/gift/${c.gift.code}.png?l=${c.locale}`;
    await sendMail({
      to: email,
      subject,
      fromName: c.business.name,
      html: emailLayout({
        locale: c.locale,
        preheader: t.body(from, amount, c.business.name),
        brand: salonBrand(c.business.name, c.business.logoUrl, c.business.city),
        hero: { eyebrow: c.business.name, title: esc(giftDesign(c.gift.design).title[c.locale]), tone: "brand" },
        body:
          para(esc(t.body(from, amount, c.business.name))) +
          `<a href="${c.url}"><img src="${image}" width="520" alt="${esc(`${c.business.name} ${amount}`)}" style="display:block;width:100%;height:auto;border-radius:16px;border:0"></a>` +
          para(esc(t.how), { mt: 18 }) +
          button(c.url, t.cta) +
          para(esc(t.pdf), { muted: true, small: true, center: true, mt: 14 }),
      }),
      attachments: [{ filename: `${c.gift.code}.pdf`, content: await giftCardPdf(c), contentType: "application/pdf" }],
    });
    await prisma.shareGift.update({ where: { id: giftId }, data: { sentTo: email, sentAt: new Date() } });
    return "OK";
  } catch (err) {
    console.error("[share] gift card mail", err);
    await prisma.shareGift.updateMany({ where: { id: giftId, sends: { gt: 0 } }, data: { sends: { decrement: 1 } } }).catch(() => {});
    return "FAILED";
  }
}
