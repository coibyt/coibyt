import { buttonRow, codeTicket, emailLayout, esc, notice, para } from "@/lib/email/ui";
import { ringPanel } from "@/lib/email/loyalty-ring";
import { givenName } from "@/lib/given-name";
import { REFERRAL_TICKETS } from "@/lib/loyalty-referral-constants";

/** The email a customer gets each time tickets land on their loyalty card:
 * after the salon scans it at a visit, or when a friend they invited has had
 * their first visit. Shows where the card stands now — the ticket ring of the
 * card page, how many are left, or that the reward is ready. Written in the salon's own
 * customer language. */

const T = {
  vi: {
    subjectScan: (b: string, p: number, n: number) => `+1 vé tại ${b} — bạn đang có ${p}/${n} vé`,
    subjectReferral: (f: string, t: number) => `${f} đã ghé salon — bạn được tặng +${t} vé!`,
    subjectReady: (b: string) => `Chúc mừng! Bạn đã đủ vé để nhận ưu đãi tại ${b}`,
    eyebrow: "Thẻ tích điểm",
    titleScan: (first: string) => `+1 vé cho ${first}!`,
    titleReferral: (t: number) => `Bạn được tặng +${t} vé!`,
    introScan: (b: string) => `Cảm ơn bạn đã ghé ${b}. Nhân viên vừa quét thẻ của bạn thành công và cộng thêm 1 vé.`,
    introReferral: (f: string, b: string, t: number) =>
      `Cảm ơn bạn đã giới thiệu ${f} đến ${b}. Bạn của bạn vừa hoàn thành dịch vụ, nên thẻ của bạn được cộng thêm ${t} vé.`,
    introVisit: (b: string) => `Cảm ơn bạn đã ghé ${b}. Lần hẹn của bạn đã hoàn tất và thẻ được cộng thêm 1 vé.`,
    codeTitle: (pct: number) => `Mã giảm ${pct}% của bạn`,
    codeLabel: "Mã ưu đãi",
    codeHow: (pct: number, until: string) =>
      `Giảm ${pct}% cho một lần hẹn, dùng đến hết ngày ${until}. Bấm "Đặt lịch với mã" (mã tự điền sẵn) hoặc nhập mã khi đặt lịch. Muốn tặng người thân? Mở trang thẻ, nhập email của họ hoặc gửi link cho họ.`,
    bookWithCode: "Đặt lịch với mã",
    giftCode: "Tặng mã / xem thẻ",
    restart: "Thẻ của bạn đã bắt đầu lại từ đầu để bạn tiếp tục tích vé.",
    left: (left: number, pct: number) => `Còn ${left} vé nữa là bạn được giảm ${pct}%.`,
    readyTitle: "Bạn đã đủ vé!",
    ready: (pct: number) => `Lần tới đến salon bạn được giảm ${pct}% — nhân viên sẽ áp dụng khi bạn thanh toán. Sau đó thẻ bắt đầu lại để bạn tiếp tục tích vé.`,
    viewCard: "Xem thẻ của tôi",
    book: "Đặt lịch tiếp theo",
    inviteTitle: (t: number) => `Giới thiệu bạn bè, nhận thêm ${t} vé`,
    inviteBody: (t: number) =>
      `Gửi link mời trên trang thẻ của bạn cho bạn bè. Khi họ đặt lịch qua link và hoàn thành lần hẹn đầu tiên, bạn được tặng ${t} vé.`,
    why: (b: string) => `Bạn nhận email này vì có thẻ tích điểm tại ${b}.`,
    friend: "Bạn của bạn",
  },
  en: {
    subjectScan: (b: string, p: number, n: number) => `+1 ticket at ${b} — you now have ${p}/${n}`,
    subjectReferral: (f: string, t: number) => `${f} visited us — you get +${t} tickets!`,
    subjectReady: (b: string) => `Congratulations! Your reward at ${b} is ready`,
    eyebrow: "Loyalty card",
    titleScan: (first: string) => `+1 ticket for ${first}!`,
    titleReferral: (t: number) => `You got +${t} tickets!`,
    introScan: (b: string) => `Thank you for visiting ${b}. Your card was just scanned and 1 ticket has been added.`,
    introReferral: (f: string, b: string, t: number) =>
      `Thank you for recommending ${b} to ${f}. Your friend has just had their first visit, so ${t} tickets have been added to your card.`,
    introVisit: (b: string) => `Thank you for visiting ${b}. Your visit is complete and 1 ticket has been added to your card.`,
    codeTitle: (pct: number) => `Your ${pct}% off code`,
    codeLabel: "Reward code",
    codeHow: (pct: number, until: string) =>
      `${pct}% off one appointment, valid until the end of ${until}. Tap "Book with code" (it is filled in for you) or type it in when you book. Want to give it to someone? Open your card page and enter their email or send them the link.`,
    bookWithCode: "Book with code",
    giftCode: "Give it / view card",
    restart: "Your card has started again so you can keep collecting.",
    left: (left: number, pct: number) => `${left} more ${left === 1 ? "ticket" : "tickets"} and you get ${pct}% off.`,
    readyTitle: "Your reward is ready!",
    ready: (pct: number) => `On your next visit you get ${pct}% off — the staff will apply it when you pay. Then your card starts again so you can keep collecting.`,
    viewCard: "View my card",
    book: "Book your next visit",
    inviteTitle: (t: number) => `Invite friends, get ${t} more tickets`,
    inviteBody: (t: number) =>
      `Send the invite link on your card page to friends. When they book through it and have their first visit, you get ${t} tickets.`,
    why: (b: string) => `You're receiving this because you have a loyalty card at ${b}.`,
    friend: "Your friend",
  },
  fi: {
    subjectScan: (b: string, p: number, n: number) => `+1 lippu paikassa ${b} — sinulla on nyt ${p}/${n}`,
    subjectReferral: (f: string, t: number) => `${f} kävi luonamme — saat +${t} lippua!`,
    subjectReady: (b: string) => `Onnittelut! Etusi paikassa ${b} on valmis`,
    eyebrow: "Kanta-asiakaskortti",
    titleScan: (first: string) => `+1 lippu, ${first}!`,
    titleReferral: (t: number) => `Sait +${t} lippua!`,
    introScan: (b: string) => `Kiitos käynnistä paikassa ${b}. Korttisi skannattiin juuri ja siihen lisättiin 1 lippu.`,
    introReferral: (f: string, b: string, t: number) =>
      `Kiitos, että suosittelit paikkaa ${b} ystävällesi ${f}. Ystäväsi kävi juuri ensimmäistä kertaa, joten korttiisi lisättiin ${t} lippua.`,
    introVisit: (b: string) => `Kiitos käynnistä paikassa ${b}. Käyntisi on valmis ja korttiisi lisättiin 1 lippu.`,
    codeTitle: (pct: number) => `${pct} % alennuskoodisi`,
    codeLabel: "Etukoodi",
    codeHow: (pct: number, until: string) =>
      `${pct} % alennus yhdestä käynnistä, voimassa ${until} loppuun asti. Paina "Varaa koodilla" (koodi täytetään valmiiksi) tai kirjoita se varatessasi. Haluatko lahjoittaa sen? Avaa korttisivusi ja anna saajan sähköposti tai lähetä hänelle linkki.`,
    bookWithCode: "Varaa koodilla",
    giftCode: "Lahjoita / näytä kortti",
    restart: "Korttisi alkoi alusta, joten voit jatkaa keräämistä.",
    left: (left: number, pct: number) => `Vielä ${left} ${left === 1 ? "lippu" : "lippua"}, niin saat ${pct} % alennuksen.`,
    readyTitle: "Etusi on valmis!",
    ready: (pct: number) => `Seuraavalla käynnillä saat ${pct} % alennuksen — henkilökunta huomioi sen maksaessasi. Sen jälkeen kortti alkaa alusta ja voit jatkaa keräämistä.`,
    viewCard: "Näytä korttini",
    book: "Varaa seuraava aika",
    inviteTitle: (t: number) => `Kutsu ystäviä, saat ${t} lippua lisää`,
    inviteBody: (t: number) =>
      `Lähetä korttisivusi kutsulinkki ystäville. Kun he varaavat sen kautta ja käyvät ensimmäistä kertaa, saat ${t} lippua.`,
    why: (b: string) => `Saat tämän viestin, koska sinulla on kanta-asiakaskortti paikassa ${b}.`,
    friend: "Ystäväsi",
  },
};

function strings(locale: string) {
  return (T as Record<string, (typeof T)["en"]>)[locale] ?? T.en;
}

export function loyaltyTicketEmail(p: {
  locale: string;
  kind: "scan" | "visit" | "referral";
  salon: { name: string; logoUrl: string | null; city: string | null };
  customerName: string;
  /** Who was invited, for a referral bonus. */
  friendName?: string | null;
  ticketsAdded: number;
  points: number;
  pointsRequired: number;
  discountPercent: number;
  rewardReady: boolean;
  /** The code the full card just turned into (src/lib/loyalty-voucher.ts). */
  voucher?: { code: string; percent: number; expiresDay: string; bookUrl: string } | null;
  cardUrl: string;
  bookUrl: string;
}) {
  const t = strings(p.locale);
  const first = givenName(p.customerName) || p.customerName;
  const friend = p.friendName?.trim() || t.friend;
  const salon = p.salon.name;
  const left = Math.max(0, p.pointsRequired - p.points);

  const progress = ringPanel({
    locale: p.locale,
    salon,
    name: p.customerName,
    points: p.points,
    pointsRequired: p.pointsRequired,
    caption: p.rewardReady || p.voucher ? `♛ ${t.readyTitle}` : `${t.left(left, p.discountPercent)} ✨`,
    href: p.cardUrl,
  });

  const v = p.voucher;
  const until = v ? v.expiresDay.split("-").reverse().join(".") : "";
  const body = [
    progress,
    v
      ? [
          codeTicket(esc(`${t.codeLabel} · −${v.percent}%`), v.code),
          notice(esc(t.codeTitle(v.percent)), esc(t.codeHow(v.percent, until)), "success", 20),
          para(esc(t.restart), { muted: true, small: true, mt: 12 }),
        ].join("")
      : p.rewardReady
        ? notice(esc(t.readyTitle), esc(t.ready(p.discountPercent)), "success", 20)
        : "",
    `<div style="height:22px;line-height:22px;font-size:1px">&nbsp;</div>`,
    buttonRow(
      v
        ? [
            { href: v.bookUrl, label: esc(t.bookWithCode), variant: "gold" },
            { href: p.cardUrl, label: esc(t.giftCode), variant: "dark" },
          ]
        : [
            { href: p.cardUrl, label: esc(t.viewCard), variant: "gold" },
            { href: p.bookUrl, label: esc(t.book), variant: "dark" },
          ],
      "center"
    ),
    notice(esc(t.inviteTitle(REFERRAL_TICKETS)), esc(t.inviteBody(REFERRAL_TICKETS)), "gold", 26),
    para(esc(t.why(salon)), { muted: true, small: true, mt: 22 }),
  ].join("");

  const subject = p.rewardReady || v
    ? t.subjectReady(salon)
    : p.kind === "referral"
      ? t.subjectReferral(friend, p.ticketsAdded)
      : t.subjectScan(salon, p.points, p.pointsRequired);

  return {
    subject,
    html: emailLayout({
      locale: p.locale,
      preheader: v ? t.codeHow(v.percent, until) : p.rewardReady ? t.ready(p.discountPercent) : t.left(left, p.discountPercent),
      brand: { name: salon, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: {
        eyebrow: esc(t.eyebrow),
        title: esc(v ? t.codeTitle(v.percent) : p.kind === "referral" ? t.titleReferral(p.ticketsAdded) : t.titleScan(first)),
        intro: esc(p.kind === "referral" ? t.introReferral(friend, salon, p.ticketsAdded) : p.kind === "visit" ? t.introVisit(salon) : t.introScan(salon)),
        tone: "gold",
        badge: v ? "♛" : p.kind === "referral" ? "♥" : "★",
      },
      body,
    }),
  };
}
