import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { SITE_URL } from "@/lib/email/ui";
import { prisma } from "@/lib/prisma";
import { giftDesign } from "@/lib/share/gift-designs";
import { loadGiftCard } from "@/lib/share/gift-card";
import { pointsBranchIds } from "@/lib/share/server";
import { PrintButton } from "@/components/share/print-button";

/** Where a gift card's QR code leads: the card, what is left on it, what it was used for, and
 * the way on to booking with the code already in. Whoever has the code has the card. */

type Props = { params: Promise<{ code: string }>; searchParams: Promise<{ locale?: string }> };

const W = {
  vi: { left: "Còn trên thẻ", of: (a: string) => `Giá trị ban đầu ${a}`, book: "Đặt lịch bằng thẻ này", at: "Chọn tiệm để đặt lịch", how: "Số tiền trên thẻ tự trừ vào giá khi bạn đặt lịch. Còn dư thì để dành cho lần sau, còn thiếu thì trả thêm tại tiệm.", used: "Đã dùng", none: "Thẻ chưa dùng lần nào.", empty: "Thẻ đã dùng hết. Cảm ơn bạn!", back: "Thẻ này đã được người tặng thu hồi.", print: "In thẻ", pdf: "Tải PDF", trial: "Thẻ thử: chỉ người được tiệm mời thử mới đặt lịch được bằng thẻ này." },
  en: { left: "Left on the card", of: (a: string) => `It started with ${a}`, book: "Book with this card", at: "Choose a salon to book", how: "The card's money comes off the price when you book. Anything left stays on the card; if it isn't enough, pay the rest at the salon.", used: "Used", none: "The card hasn't been used yet.", empty: "The card is used up. Thank you!", back: "The giver has taken this card back.", print: "Print", pdf: "Download PDF", trial: "Test card: only people the salon invited to test can book with it." },
  fi: { left: "Kortilla jäljellä", of: (a: string) => `Alkuperäinen arvo ${a}`, book: "Varaa tällä kortilla", at: "Valitse salonki ja varaa aika", how: "Kortin summa vähennetään hinnasta, kun varaat ajan. Loput jäävät kortille; jos summa ei riitä, maksat loput salongissa.", used: "Käytetty", none: "Korttia ei ole vielä käytetty.", empty: "Kortti on käytetty kokonaan. Kiitos!", back: "Antaja on perunut tämän kortin.", print: "Tulosta", pdf: "Lataa PDF", trial: "Testikortti: vain salongin kutsumat testaajat voivat varata sillä." },
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const c = await loadGiftCard((await params).code, (await searchParams).locale);
  if (!c) return { robots: { index: false } };
  const title = `${giftDesign(c.gift.design).title[c.locale]} | ${c.business.name}`;
  const images = c.gift.cancelledAt ? [] : [{ url: `${SITE_URL}/api/share/gift/${c.gift.code}.png?l=${c.locale}`, width: 1200, height: 750 }];
  return { title, robots: { index: false, follow: false }, openGraph: { type: "website", title, siteName: c.business.name, images }, twitter: { card: "summary_large_image", title, images: images.map((i) => i.url) } };
}

export default async function GiftCardPage({ params, searchParams }: Props) {
  const c = await loadGiftCard((await params).code, (await searchParams).locale);
  if (!c) notFound();
  const { gift, business, left, locale, money } = c;
  const w = W[locale];
  const [uses, branches] = await Promise.all([
    prisma.booking.findMany({ where: { shareGiftId: gift.id, status: { not: "CANCELLED" } }, select: { id: true, startsAt: true, shareDiscountCents: true, business: { select: { name: true, timezone: true } } }, orderBy: { startsAt: "asc" } }),
    prisma.business.findMany({ where: { id: { in: await pointsBranchIds(business.id) }, status: "APPROVED", landingPage: { published: true } }, select: { id: true, slug: true, name: true }, orderBy: { createdAt: "asc" } }),
  ]);
  const day = (d: Date, timeZone: string) => new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { dateStyle: "medium", timeZone }).format(d);
  const book = (slug: string) => `/site/${slug}/booking?r=${gift.code}&locale=${locale}`;
  const SMALL = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink-200 bg-white px-5 text-sm font-semibold text-ink-900";
  const file = `/api/share/gift/${gift.code}`;
  if (gift.cancelledAt)
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f1ee] px-6 text-center">
        <p className="text-lg font-semibold">{w.back}</p>
      </main>
    );
  return (
    <main className="min-h-screen bg-[#f7f1ee] px-4 py-6 print:bg-white print:p-0 sm:py-12">
      <div className="mx-auto max-w-xl">
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by our own API */}
        <img src={`${file}.png?l=${locale}`} width={1200} height={750} alt={`${business.name} ${money(gift.amountCents)}`} className="h-auto w-full rounded-3xl shadow-[0_20px_60px_-20px_rgba(59,29,46,0.35)] print:rounded-none print:shadow-none" />
        <div className="mt-5 rounded-3xl bg-white p-6 print:hidden">
          <p className="text-sm font-medium text-ink-600">{w.left}</p>
          <p className="mt-1 text-4xl font-bold text-ink-900">{money(left)}</p>
          {left < gift.amountCents && <p className="mt-1 text-sm text-ink-600">{w.of(money(gift.amountCents))}</p>}
          {gift.trial && <p className="mt-3 rounded-2xl bg-[#fbf4e2] px-4 py-3 text-sm font-semibold">{w.trial}</p>}
          {left > 0 ? (
            <>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{w.how}</p>
              {branches.length > 1 && <p className="mt-5 font-semibold text-ink-900">{w.at}</p>}
              <div className="mt-3 space-y-2.5">
                {branches.map((b) => (
                  <a key={b.id} href={book(b.slug)} className="block rounded-full bg-[#3b1d2e] px-5 py-4 text-center text-lg font-semibold text-white hover:bg-[#542a42]">
                    {branches.length > 1 ? b.name : w.book}
                  </a>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-3 text-[15px] font-semibold text-ink-800">{w.empty}</p>
          )}
          <h2 className="mt-6 border-t border-ink-100 pt-4 font-semibold text-ink-900">{w.used}</h2>
          {uses.length ? (
            <ul className="mt-1 divide-y divide-ink-100 text-[15px]">
              {uses.map((u) => (
                <li key={u.id} className="flex justify-between gap-3 py-2.5">
                  <span>
                    {day(u.startsAt, u.business.timezone)} · {u.business.name}
                  </span>
                  <b className="shrink-0">−{money(u.shareDiscountCents ?? 0)}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-[15px] text-ink-600">{w.none}</p>
          )}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <PrintButton label={w.print} className={SMALL} />
            <a href={`${file}.pdf?l=${locale}&d=1`} className={SMALL}>
              <Download className="h-4 w-4" aria-hidden /> {w.pdf}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
