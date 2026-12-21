import { formatInTimeZone } from "date-fns-tz";
import { buttonRow, codeTicket, emailLayout, esc, notice, para, quote } from "@/lib/email/ui";
import { givenName } from "@/lib/given-name";

/** Emails about a loyalty reward code (src/lib/loyalty-voucher.ts): one to
 * the person the card holder gives it to, and one to the holder when the
 * code has been used. Written in the salon's customer language. */

const T = {
  vi: {
    eyebrow: "Mã ưu đãi",
    giftSubject: (from: string, pct: number, b: string) => `${from} tặng bạn mã giảm ${pct}% tại ${b}`,
    giftTitle: (pct: number) => `Bạn được tặng ưu đãi giảm ${pct}%`,
    giftIntro: (from: string, b: string) => `${from} vừa tặng bạn mã ưu đãi từ thẻ thành viên của mình tại ${b}.`,
    hi: (n: string) => `Chào ${n},`,
    codeLabel: "Mã của bạn",
    howTitle: "Cách dùng",
    how: (pct: number, until: string) =>
      `Giảm ${pct}% cho một lần hẹn. Bấm nút bên dưới để đặt lịch, mã sẽ tự điền sẵn. Hoặc nhập mã ở bước thanh toán khi đặt lịch. Dùng được đến hết ngày ${until}.`,
    book: "Đặt lịch với mã này",
    usedSubject: (code: string) => `Mã ${code} của bạn đã được dùng`,
    usedTitle: "Mã ưu đãi đã được dùng",
    usedSelf: (b: string, when: string) => `Bạn vừa đặt lịch tại ${b} vào ${when} với mã ưu đãi của mình.`,
    usedOther: (who: string, b: string, when: string) => `${who} vừa dùng mã ưu đãi bạn tặng để đặt lịch tại ${b} vào ${when}.`,
    usedSomeone: (b: string, when: string) => `Mã ưu đãi của bạn vừa được dùng để đặt lịch tại ${b} vào ${when}.`,
    keepGoing: "Thẻ của bạn vẫn tiếp tục tích vé sau mỗi lần hẹn. Đủ vé lần nữa, bạn sẽ nhận mã mới.",
    viewCard: "Xem thẻ của tôi",
  },
  en: {
    eyebrow: "Reward code",
    giftSubject: (from: string, pct: number, b: string) => `${from} sent you ${pct}% off at ${b}`,
    giftTitle: (pct: number) => `You've been given ${pct}% off`,
    giftIntro: (from: string, b: string) => `${from} has given you the reward code from their membership card at ${b}.`,
    hi: (n: string) => `Hi ${n},`,
    codeLabel: "Your code",
    howTitle: "How to use it",
    how: (pct: number, until: string) =>
      `${pct}% off one appointment. Tap the button below to book — the code is filled in for you. Or type it in at checkout when you book. Valid until the end of ${until}.`,
    book: "Book with this code",
    usedSubject: (code: string) => `Your code ${code} has been used`,
    usedTitle: "Your reward code has been used",
    usedSelf: (b: string, when: string) => `You've just booked at ${b} for ${when} with your reward code.`,
    usedOther: (who: string, b: string, when: string) => `${who} has just used the code you gave them to book at ${b} for ${when}.`,
    usedSomeone: (b: string, when: string) => `Your reward code has just been used to book at ${b} for ${when}.`,
    keepGoing: "Your card keeps collecting tickets after every visit. Fill it again and you get a new code.",
    viewCard: "View my card",
  },
  fi: {
    eyebrow: "Etukoodi",
    giftSubject: (from: string, pct: number, b: string) => `${from} lahjoitti sinulle ${pct} % alennuksen paikassa ${b}`,
    giftTitle: (pct: number) => `Sait lahjaksi ${pct} % alennuksen`,
    giftIntro: (from: string, b: string) => `${from} lahjoitti sinulle etukoodin kanta-asiakaskortistaan paikassa ${b}.`,
    hi: (n: string) => `Hei ${n},`,
    codeLabel: "Koodisi",
    howTitle: "Näin käytät sen",
    how: (pct: number, until: string) =>
      `${pct} % alennus yhdestä käynnistä. Varaa alla olevasta painikkeesta, niin koodi on valmiiksi täytetty. Tai kirjoita se varauksen maksuvaiheessa. Voimassa ${until} loppuun asti.`,
    book: "Varaa tällä koodilla",
    usedSubject: (code: string) => `Koodisi ${code} on käytetty`,
    usedTitle: "Etukoodisi on käytetty",
    usedSelf: (b: string, when: string) => `Varasit juuri ajan paikasta ${b} (${when}) etukoodillasi.`,
    usedOther: (who: string, b: string, when: string) => `${who} käytti juuri lahjoittamaasi koodia ja varasi ajan paikasta ${b} (${when}).`,
    usedSomeone: (b: string, when: string) => `Etukoodisi käytettiin juuri varaukseen paikassa ${b} (${when}).`,
    keepGoing: "Korttisi kerää lippuja jokaisesta käynnistä. Kun se täyttyy taas, saat uuden koodin.",
    viewCard: "Näytä korttini",
  },
};

const strings = (locale: string) => (T as Record<string, (typeof T)["en"]>)[locale] ?? T.en;

/** "2026-02-19" → "19.02.2026". */
const dayText = (day: string) => day.split("-").reverse().join(".");

type Salon = { name: string; logoUrl: string | null; city: string | null };

export function voucherGiftEmail(p: {
  locale: string;
  salon: Salon;
  fromName: string;
  toName: string;
  message: string;
  code: string;
  percent: number;
  expiresDay: string;
  bookUrl: string;
}) {
  const t = strings(p.locale);
  const from = givenName(p.fromName) || p.fromName;
  const until = dayText(p.expiresDay);
  const body = [
    p.toName ? para(esc(t.hi(p.toName))) : "",
    p.message ? quote(esc(p.message)) : "",
    codeTicket(esc(t.codeLabel), p.code),
    notice(esc(t.howTitle), esc(t.how(p.percent, until)), "gold", 20),
    `<div style="height:22px;line-height:22px;font-size:1px">&nbsp;</div>`,
    buttonRow([{ href: p.bookUrl, label: esc(t.book), variant: "gold" }], "center"),
  ].join("");
  return {
    subject: t.giftSubject(from, p.percent, p.salon.name),
    html: emailLayout({
      locale: p.locale,
      preheader: t.how(p.percent, until),
      brand: { name: p.salon.name, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: { eyebrow: esc(t.eyebrow), title: esc(t.giftTitle(p.percent)), intro: esc(t.giftIntro(from, p.salon.name)), tone: "gold", badge: "♥" },
      body,
    }),
  };
}

export function voucherUsedEmail(p: {
  locale: string;
  salon: Salon;
  customerName: string;
  code: string;
  percent: number;
  /** Someone else who used it; null when the holder used it themselves. */
  usedByName: string | null;
  startsAt: Date;
  timezone: string;
  cardUrl: string;
}) {
  const t = strings(p.locale);
  const when = formatInTimeZone(p.startsAt, p.timezone, "dd.MM.yyyy HH:mm");
  const intro = p.usedByName === null ? t.usedSelf(p.salon.name, when) : p.usedByName ? t.usedOther(p.usedByName, p.salon.name, when) : t.usedSomeone(p.salon.name, when);
  const body = [
    para(esc(t.hi(givenName(p.customerName) || p.customerName))),
    codeTicket(esc(`${t.eyebrow} · −${p.percent}%`), p.code),
    notice(null, esc(t.keepGoing), "gold", 20),
    `<div style="height:22px;line-height:22px;font-size:1px">&nbsp;</div>`,
    buttonRow([{ href: p.cardUrl, label: esc(t.viewCard), variant: "gold" }], "center"),
  ].join("");
  return {
    subject: t.usedSubject(p.code),
    html: emailLayout({
      locale: p.locale,
      preheader: intro,
      brand: { name: p.salon.name, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: { eyebrow: esc(t.eyebrow), title: esc(t.usedTitle), intro: esc(intro), tone: "gold", badge: "✓" },
      body,
    }),
  };
}
