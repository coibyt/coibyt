import type { WheelPlayer, WheelSpin } from "@prisma/client";
import { C, button, codeTicket, emailLayout, esc, notice, para, sectionTitle } from "@/lib/email/ui";
import type { WheelConfig } from "@/lib/wheel/config";
import { cardName, placeName, wheelDay, wheelStrings } from "@/lib/wheel/strings";

/** Emails of the lucky wheel: the code to spin with, the prize, the invite to share, and a TOP prize. */

const T = {
  vi: {
    codeSubject: (c: string) => `Mã may mắn của bạn: ${c}`,
    codeTitle: "Mã may mắn của bạn",
    codeBody: (n: number) => `Bấm nút dưới đây để xác nhận email và quay. Bạn có ${n} lượt.`,
    codeCta: "Quay ngay",
    codeNot: "Bạn không đăng ký? Cứ bỏ qua email này, chúng tôi sẽ không viết thêm.",
    playedSubject: "Trang vòng quay của bạn",
    playedTitle: "Bạn đã quay rồi",
    playedBody: "Email này đã dùng lượt quay. Phần quà, link giới thiệu và bảng xếp hạng nằm ở trang của bạn.",
    playedCta: "Mở trang của tôi",
    prizeSubject: (p: string) => `Bạn trúng: ${p}`,
    prizeEyebrow: "Vòng quay VaraaAi",
    prizeCode: "Mã nhận quà",
    confirm: "Bạn được một người bạn mời. Bấm nút này để lượt quay tính cho họ.",
    confirmCta: "Xác nhận email",
    inviteSubject: "Chia sẻ lượt quay may mắn cho bạn bè",
    inviteTitle: "Chia sẻ cơ hội trúng thưởng cho bạn bè",
    inviteIntro: "VaraaAi gửi bạn link giới thiệu dành riêng cho bạn. Mỗi người bạn mở link, quay và xác nhận email thì tính cho bạn một lượt.",
    inviteCta: "Lấy Link Giới Thiệu",
    inviteTop: (d: string) => `TOP 10 giới thiệu nhiều nhất đến hết ngày ${d}`,
    inviteCard: (n: number) => `Chỉ cần ${n} người bạn quay, bạn nhận một thẻ học VaraaAi để học 1 khóa học bất kỳ trong 1 năm.`,
    unsubscribe: "Bạn nhận email này vì đã chọn nhận ưu đãi của VaraaAi.",
    unsubscribeLink: "Hủy nhận email",
    topSubject: (n: number) => `Chúc mừng, bạn đứng hạng ${n} của VaraaAi`,
    topTitle: (n: number) => `Bạn đứng hạng ${n}`,
    topBody: "Cảm ơn bạn đã giới thiệu VaraaAi. Đây là phần quà của bạn:",
    topCash: (e: number) => `Tiền mặt ${e} €: hãy trả lời email này, chúng tôi sẽ hẹn bạn cách nhận tiền.`,
    topCta: "Dùng thẻ học",
  },
  en: {
    codeSubject: (c: string) => `Your lucky code: ${c}`,
    codeTitle: "Your lucky code",
    codeBody: (n: number) => `Press the button below to confirm your email and spin. You have ${n === 1 ? "1 turn" : `${n} turns`}.`,
    codeCta: "Spin now",
    codeNot: "Didn't sign up? Just ignore this email, we won't write again.",
    playedSubject: "Your lucky wheel page",
    playedTitle: "You have already spun",
    playedBody: "This email has used its turn. Your prize, invite link and the leaderboard are on your page.",
    playedCta: "Open my page",
    prizeSubject: (p: string) => `You won: ${p}`,
    prizeEyebrow: "VaraaAi lucky wheel",
    prizeCode: "Your prize code",
    confirm: "A friend invited you. Press this button so your spin counts for them.",
    confirmCta: "Confirm my email",
    inviteSubject: "Share a lucky spin with your friends",
    inviteTitle: "Give your friends a chance to win too",
    inviteIntro: "Here is a VaraaAi invite link made just for you. Every friend who opens it, spins and confirms their email counts for you.",
    inviteCta: "Get my invite link",
    inviteTop: (d: string) => `The 10 people with most friends by the end of ${d}`,
    inviteCard: (n: number) => `When ${n} friends have spun, you get a VaraaAi study card: any one course for a year.`,
    unsubscribe: "You get this email because you chose to receive VaraaAi offers.",
    unsubscribeLink: "Unsubscribe",
    topSubject: (n: number) => `Congratulations, you finished number ${n} on VaraaAi`,
    topTitle: (n: number) => `You finished number ${n}`,
    topBody: "Thank you for telling your friends about VaraaAi. Here is your prize:",
    topCash: (e: number) => `${e} € in cash: reply to this email and we'll arrange the payment.`,
    topCta: "Use the study card",
  },
  fi: {
    codeSubject: (c: string) => `Onnenkoodisi: ${c}`,
    codeTitle: "Onnenkoodisi",
    codeBody: (n: number) => `Vahvista sähköpostisi ja pyöräytä painamalla alla olevaa painiketta. Sinulla on ${n === 1 ? "1 pyöräytys" : `${n} pyöräytystä`}.`,
    codeCta: "Pyöräytä nyt",
    codeNot: "Etkö ilmoittautunut? Voit jättää viestin huomiotta, emme lähetä enempää.",
    playedSubject: "Onnenpyöräsi sivu",
    playedTitle: "Olet jo pyöräyttänyt",
    playedBody: "Tämän osoitteen pyöräytys on käytetty. Palkintosi, kutsulinkkisi ja tulostaulukko ovat omalla sivullasi.",
    playedCta: "Avaa oma sivu",
    prizeSubject: (p: string) => `Voitit: ${p}`,
    prizeEyebrow: "VaraaAi-onnenpyörä",
    prizeCode: "Palkintokoodisi",
    confirm: "Ystäväsi kutsui sinut. Paina tätä, niin pyöräytyksesi lasketaan hänelle.",
    confirmCta: "Vahvista sähköposti",
    inviteSubject: "Jaa onnenpyöräytys ystävillesi",
    inviteTitle: "Anna ystävillesikin mahdollisuus voittaa",
    inviteIntro: "Tässä on sinulle tehty VaraaAi-kutsulinkki. Jokainen ystävä, joka avaa linkin, pyöräyttää ja vahvistaa sähköpostinsa, lasketaan sinulle.",
    inviteCta: "Hae kutsulinkki",
    inviteTop: (d: string) => `Kymmenen eniten ystäviä kutsunutta ${d} loppuun mennessä`,
    inviteCard: (n: number) => `Kun ${n} ystävää on pyöräyttänyt, saat VaraaAi-opiskelukortin: yksi valitsemasi kurssi vuodeksi.`,
    unsubscribe: "Saat tämän viestin, koska valitsit VaraaAi:n tarjoukset.",
    unsubscribeLink: "Peru tilaus",
    topSubject: (n: number) => `Onnittelut, sijoituit VaraaAi:ssa sijalle ${n}`,
    topTitle: (n: number) => `Sijoituit sijalle ${n}`,
    topBody: "Kiitos, että kerroit VaraaAi:sta ystävillesi. Tässä on palkintosi:",
    topCash: (e: number) => `${e} € rahana: vastaa tähän viestiin, niin sovimme maksusta.`,
    topCta: "Käytä opiskelukortti",
  },
};
const tx = (l: string) => (l === "vi" ? T.vi : l === "fi" ? T.fi : T.en);

export function wheelCodeEmail(p: { player: WheelPlayer; url: string }) {
  const l = p.player.locale;
  const t = tx(l);
  if (p.player.playedAt && p.player.spinsLeft < 1) {
    return {
      subject: t.playedSubject,
      html: emailLayout({ locale: l, preheader: t.playedBody, brand: null, hero: { eyebrow: esc(t.prizeEyebrow), title: esc(t.playedTitle), tone: "gold" }, body: [para(esc(t.playedBody)), button(p.url, esc(t.playedCta), { variant: "gold" })].join("") }),
    };
  }
  return {
    subject: t.codeSubject(p.player.code),
    html: emailLayout({
      locale: l,
      preheader: t.codeBody(p.player.spinsLeft),
      brand: null,
      hero: { eyebrow: esc(t.prizeEyebrow), title: esc(t.codeTitle), tone: "gold", badge: "★" },
      body: [para(esc(t.codeBody(p.player.spinsLeft))), codeTicket(esc(wheelStrings(l).yourCode), esc(p.player.code)), button(p.url, esc(t.codeCta), { variant: "gold" }), para(esc(t.codeNot), { muted: true, small: true, mt: 18 })].join(""),
    }),
  };
}

export function prizeBody(locale: string, spin: Pick<WheelSpin, "kind" | "prizeId">, withCourses: boolean) {
  const b = wheelStrings(locale).prizeBody;
  return spin.kind === "pro" && withCourses ? b.proYear : b[spin.kind as keyof typeof b] ?? "";
}

export function wheelPrizeEmail(p: { player: WheelPlayer; spin: WheelSpin; withCourses: boolean; url: string; rewardUrl: string | null }) {
  const l = p.player.locale;
  const t = tx(l);
  const s = wheelStrings(l);
  const how = prizeBody(l, p.spin, p.withCourses);
  return {
    subject: t.prizeSubject(p.spin.name),
    html: emailLayout({
      locale: l,
      preheader: how,
      brand: null,
      hero: { eyebrow: esc(t.prizeEyebrow), title: esc(s.won(p.spin.name)), tone: "gold", badge: "★" },
      body: [para(esc(how)), p.spin.rewardCode ? codeTicket(esc(t.prizeCode), esc(p.spin.rewardCode)) : "", p.rewardUrl ? button(p.rewardUrl, esc(s.useCode), { variant: "gold" }) : "", p.player.referredById && !p.player.confirmedAt ? para(esc(t.confirm), { mt: 18 }) : "", button(p.url, esc(p.player.referredById && !p.player.confirmedAt ? t.confirmCta : s.getLink), { variant: p.rewardUrl ? "light" : "gold" })].join(""),
    }),
  };
}

export function wheelInviteEmail(p: { locale: string; config: WheelConfig; url: string; unsubscribe: string }) {
  const t = tx(p.locale);
  const s = wheelStrings(p.locale);
  const cell = `padding:11px 6px;border-bottom:1px solid ${C.hair};font-size:14px;color:${C.text}`;
  const top = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${p.config.top
    .map((x) => `<tr><td style="${cell};font-weight:700;color:${C.ink}">${esc(placeName(x))}</td><td style="${cell}">${x.euros ? `${x.euros} €` : ""}</td><td style="${cell}">${x.card === "none" ? "" : esc(cardName(s, x.card))}</td></tr>`)
    .join("")}</table>`;
  return {
    subject: t.inviteSubject,
    html: emailLayout({
      locale: p.locale,
      preheader: t.inviteIntro,
      brand: null,
      hero: { eyebrow: esc(t.prizeEyebrow), title: esc(t.inviteTitle), tone: "gold", badge: "★" },
      body: [para(esc(t.inviteIntro)), button(p.url, esc(t.inviteCta), { variant: "gold" }), sectionTitle(esc(t.inviteTop(wheelDay(p.config.to)))), top, notice(null, esc(t.inviteCard(p.config.friendsPerCard)), "gold", 22)].join(""),
      footerNote: `${esc(t.unsubscribe)} <a href="${esc(p.unsubscribe)}" style="color:${C.muted}">${esc(t.unsubscribeLink)}</a>`,
    }),
  };
}

export function wheelTopEmail(p: { locale: string; place: number; euros: number; card: string | null; cardAll: boolean; url: string | null }) {
  const t = tx(p.locale);
  const s = wheelStrings(p.locale);
  return {
    subject: t.topSubject(p.place),
    html: emailLayout({
      locale: p.locale,
      preheader: t.topBody,
      brand: null,
      hero: { eyebrow: esc(t.prizeEyebrow), title: esc(t.topTitle(p.place)), tone: "gold", badge: "★" },
      body: [para(esc(t.topBody)), p.euros ? notice(null, esc(t.topCash(p.euros)), "gold") : "", p.card ? codeTicket(esc(p.cardAll ? s.cardAll : s.cardOne), esc(p.card)) : "", p.url ? button(p.url, esc(t.topCta), { variant: "gold" }) : ""].join(""),
    }),
  };
}
