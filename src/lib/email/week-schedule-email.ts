import { C, button, emailLayout, esc, notice, para, sectionTitle } from "@/lib/email/ui";
import { changedDays, hhmm, weekLabel, WEEK_ORDER, type Week } from "@/lib/week-schedule-shared";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";

/** Emails of the weekly schedule (src/lib/week-schedule.ts): asking a staff
 * member for next week's hours, telling the owner a new week waits, and
 * telling the staff member what the owner decided. */

const T = {
  vi: {
    askSubject: (w: string) => `Gửi lịch làm việc tuần sau (${w})`,
    remindSubject: (w: string) => `Nhắc lại: bạn chưa gửi lịch làm việc tuần ${w}`,
    askPush: (w: string) => `Giữ lịch cũ hoặc gửi lịch mới cho tuần ${w}.`,
    askEyebrow: "Lịch làm việc",
    askTitle: (w: string) => `Lịch làm việc tuần ${w}`,
    askIntro: (n: string, s: string) =>
      `Chào ${n}, ${s} cần biết lịch làm việc của bạn tuần sau. Nếu tuần sau làm như hiện tại, chỉ cần bấm “Giữ lịch cũ”. Nếu có thay đổi, hãy cập nhật lịch mới để chủ salon duyệt.`,
    askCta: "Gửi lịch làm việc",
    askWhy: "Nếu bạn không trả lời trước Chủ nhật, lịch hiện tại của bạn sẽ được giữ nguyên.",
    ownerSubject: (n: string, w: string) => `${n} gửi lịch làm việc mới tuần ${w}`,
    ownerPush: (n: string) => `${n} cập nhật lịch làm việc. Bấm để xem và duyệt.`,
    ownerEyebrow: "Chờ duyệt",
    ownerTitle: (n: string) => `Lịch mới của ${n}`,
    ownerIntro: (n: string, w: string) => `${n} gửi lịch làm việc mới cho tuần ${w}. Khi bạn duyệt, lịch sẽ tự áp dụng ở mọi chi nhánh của nhân viên này.`,
    nowOwnerSubject: (n: string) => `${n} muốn đổi lịch làm việc hiện tại`,
    nowOwnerIntro: (n: string) => `${n} muốn đổi lịch làm việc hiện tại. Khi bạn duyệt, lịch mới áp dụng từ hôm đó ở mọi chi nhánh của nhân viên này.`,
    nowDecidedSubjectOk: "Lịch làm việc mới của bạn đã được duyệt",
    nowDecidedSubjectNo: "Lịch làm việc mới của bạn chưa được duyệt",
    nowDecidedIntroOk: (n: string) => `Chào ${n}, chủ salon đã duyệt thay đổi lịch làm việc của bạn. Lịch dưới đây áp dụng từ hôm nay, khách đặt online sẽ thấy giờ mới.`,
    nowDecidedIntroNo: (n: string) => `Chào ${n}, chủ salon chưa duyệt thay đổi lịch làm việc của bạn. Lịch cũ vẫn được giữ. Bạn có thể sửa và gửi lại.`,
    changedTitle: "Lịch làm việc của bạn đã thay đổi",
    changedPush: "Chủ salon đã đổi lịch làm việc của bạn. Bấm để xem.",
    changedIntro: (n: string) => `Chào ${n}, chủ salon đã đổi lịch làm việc của bạn. Lịch dưới đây áp dụng từ hôm nay. Nếu có giờ chưa phù hợp, bạn có thể sửa và gửi lại để chủ salon duyệt.`,
    note: "Ghi chú của nhân viên",
    ownerCta: "Xem và duyệt",
    decidedSubjectOk: (w: string) => `Lịch làm việc tuần ${w} đã được duyệt`,
    decidedSubjectNo: (w: string) => `Lịch làm việc tuần ${w} chưa được duyệt`,
    decidedPushOk: "Lịch mới đã được áp dụng.",
    decidedPushNo: "Bấm để xem lời nhắn của chủ salon.",
    decidedTitleOk: "Lịch của bạn đã được duyệt",
    decidedTitleNo: "Lịch của bạn chưa được duyệt",
    decidedIntroOk: (n: string, w: string) => `Chào ${n}, chủ salon đã duyệt lịch làm việc tuần ${w} của bạn. Lịch dưới đây đã được áp dụng, khách đặt online sẽ thấy giờ mới.`,
    decidedIntroNo: (n: string, w: string) => `Chào ${n}, chủ salon chưa duyệt lịch làm việc tuần ${w} của bạn. Lịch cũ vẫn được giữ. Bạn có thể sửa và gửi lại.`,
    ownerNote: "Lời nhắn của chủ salon",
    decidedCta: "Mở lịch làm việc",
    yourWeek: "Lịch tuần của bạn",
  },
  en: {
    askSubject: (w: string) => `Send next week's schedule (${w})`,
    remindSubject: (w: string) => `Reminder: your schedule for ${w} isn't sent yet`,
    askPush: (w: string) => `Keep your hours or send new ones for ${w}.`,
    askEyebrow: "Schedule",
    askTitle: (w: string) => `Your hours for ${w}`,
    askIntro: (n: string, s: string) =>
      `Hi ${n}, ${s} needs your working hours for next week. If they stay the same, just tap “Keep my hours”. If anything changes, send your new hours for the owner to approve.`,
    askCta: "Send my schedule",
    askWhy: "If you don't answer by Sunday, your current hours stay as they are.",
    ownerSubject: (n: string, w: string) => `${n} sent new hours for ${w}`,
    ownerPush: (n: string) => `${n} updated their schedule. Tap to review.`,
    ownerEyebrow: "Waiting for you",
    ownerTitle: (n: string) => `New hours from ${n}`,
    ownerIntro: (n: string, w: string) => `${n} sent new working hours for ${w}. Once you approve, they apply at every branch this person works at.`,
    nowOwnerSubject: (n: string) => `${n} wants to change their current hours`,
    nowOwnerIntro: (n: string) => `${n} wants to change their current working hours. Once you approve, the new hours apply from that day at every branch this person works at.`,
    nowDecidedSubjectOk: "Your new hours are approved",
    nowDecidedSubjectNo: "Your new hours were not approved",
    nowDecidedIntroOk: (n: string) => `Hi ${n}, the owner approved the change to your hours. The schedule below applies from today and online booking shows the new times.`,
    nowDecidedIntroNo: (n: string) => `Hi ${n}, the owner didn't approve the change to your hours. Your current hours stay. You can edit them and send again.`,
    changedTitle: "Your working hours have changed",
    changedPush: "The owner changed your working hours. Tap to see them.",
    changedIntro: (n: string) => `Hi ${n}, the owner changed your working hours. The schedule below applies from today. If something doesn't suit you, you can edit it and send it to the owner for approval.`,
    note: "Note from the staff member",
    ownerCta: "Review and approve",
    decidedSubjectOk: (w: string) => `Your schedule for ${w} is approved`,
    decidedSubjectNo: (w: string) => `Your schedule for ${w} was not approved`,
    decidedPushOk: "Your new hours now apply.",
    decidedPushNo: "Tap to read the owner's message.",
    decidedTitleOk: "Your schedule is approved",
    decidedTitleNo: "Your schedule wasn't approved",
    decidedIntroOk: (n: string, w: string) => `Hi ${n}, the owner approved your hours for ${w}. The schedule below now applies and online booking shows the new times.`,
    decidedIntroNo: (n: string, w: string) => `Hi ${n}, the owner didn't approve your hours for ${w}. Your current hours stay. You can change them and send again.`,
    ownerNote: "Message from the owner",
    decidedCta: "Open my schedule",
    yourWeek: "Your week",
  },
  fi: {
    askSubject: (w: string) => `Lähetä ensi viikon työvuorot (${w})`,
    remindSubject: (w: string) => `Muistutus: viikon ${w} vuorot ovat lähettämättä`,
    askPush: (w: string) => `Pidä nykyiset vuorot tai lähetä uudet viikolle ${w}.`,
    askEyebrow: "Työvuorot",
    askTitle: (w: string) => `Työvuorosi viikolle ${w}`,
    askIntro: (n: string, s: string) =>
      `Hei ${n}, ${s} tarvitsee ensi viikon työaikasi. Jos ne pysyvät samoina, napauta vain ”Pidä nykyiset vuorot”. Jos jokin muuttuu, lähetä uudet vuorot omistajan hyväksyttäväksi.`,
    askCta: "Lähetä vuorot",
    askWhy: "Jos et vastaa sunnuntaihin mennessä, nykyiset vuorosi pysyvät ennallaan.",
    ownerSubject: (n: string, w: string) => `${n} lähetti uudet vuorot viikolle ${w}`,
    ownerPush: (n: string) => `${n} päivitti työvuoronsa. Tarkista napauttamalla.`,
    ownerEyebrow: "Odottaa sinua",
    ownerTitle: (n: string) => `Uudet vuorot: ${n}`,
    ownerIntro: (n: string, w: string) => `${n} lähetti uudet työajat viikolle ${w}. Kun hyväksyt, ne tulevat voimaan kaikissa tämän henkilön toimipisteissä.`,
    nowOwnerSubject: (n: string) => `${n} haluaa muuttaa nykyisiä työvuorojaan`,
    nowOwnerIntro: (n: string) => `${n} haluaa muuttaa nykyisiä työaikojaan. Kun hyväksyt, uudet vuorot ovat voimassa siitä päivästä alkaen kaikissa tämän henkilön toimipisteissä.`,
    nowDecidedSubjectOk: "Uudet työvuorosi on hyväksytty",
    nowDecidedSubjectNo: "Uusia työvuorojasi ei hyväksytty",
    nowDecidedIntroOk: (n: string) => `Hei ${n}, omistaja hyväksyi työvuorojesi muutoksen. Alla oleva lista on voimassa tästä päivästä alkaen, ja verkkovaraus näyttää uudet ajat.`,
    nowDecidedIntroNo: (n: string) => `Hei ${n}, omistaja ei hyväksynyt työvuorojesi muutosta. Nykyiset vuorosi pysyvät. Voit muokata niitä ja lähettää uudelleen.`,
    changedTitle: "Työvuorosi ovat muuttuneet",
    changedPush: "Omistaja muutti työvuorojasi. Katso napauttamalla.",
    changedIntro: (n: string) => `Hei ${n}, omistaja muutti työvuorojasi. Alla oleva lista on voimassa tästä päivästä alkaen. Jos jokin ei sovi, voit muokata vuoroja ja lähettää ne omistajan hyväksyttäväksi.`,
    note: "Työntekijän viesti",
    ownerCta: "Tarkista ja hyväksy",
    decidedSubjectOk: (w: string) => `Viikon ${w} vuorosi on hyväksytty`,
    decidedSubjectNo: (w: string) => `Viikon ${w} vuoroja ei hyväksytty`,
    decidedPushOk: "Uudet vuorosi ovat voimassa.",
    decidedPushNo: "Lue omistajan viesti napauttamalla.",
    decidedTitleOk: "Vuorosi on hyväksytty",
    decidedTitleNo: "Vuoroja ei hyväksytty",
    decidedIntroOk: (n: string, w: string) => `Hei ${n}, omistaja hyväksyi viikon ${w} vuorosi. Alla oleva lista on nyt voimassa, ja verkkovaraus näyttää uudet ajat.`,
    decidedIntroNo: (n: string, w: string) => `Hei ${n}, omistaja ei hyväksynyt viikon ${w} vuoroja. Nykyiset vuorosi pysyvät. Voit muuttaa niitä ja lähettää uudelleen.`,
    ownerNote: "Omistajan viesti",
    decidedCta: "Avaa työvuorot",
    yourWeek: "Viikkosi",
  },
};

function strings(locale: string) {
  return (T as Record<string, (typeof T)["en"]>)[locale] ?? T.en;
}

type Salon = { name: string; logoUrl: string | null; city: string | null };

function dayText(week: Week, weekday: number, off: string, names: Record<string, string> | null) {
  const d = week.find((x) => x.weekday === weekday);
  if (!d || d.shifts.length === 0) return off;
  return d.shifts.map((s) => `${hhmm(s.open)}–${hhmm(s.close)}${names?.[s.businessId] ? ` · ${names[s.businessId]}` : ""}`).join("<br>");
}

/** The week as a table; with `previous`, both side by side and the changed
 * days marked. */
function weekTable(locale: string, week: Week, previous: Week | null, names: Record<string, string> | null) {
  const W = weekScheduleStrings(locale);
  const changed = previous ? changedDays(previous, week) : new Set<number>();
  const head = previous
    ? `<tr>
        <td style="padding:0 8px 8px 0;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted}"></td>
        <td style="padding:0 8px 8px 0;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted}">${esc(W.oldCol)}</td>
        <td style="padding:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.primary}">${esc(W.newCol)}</td>
      </tr>`
    : "";
  const body = WEEK_ORDER.map((wd) => {
    const hot = changed.has(wd);
    const cell = (html: string, strong: boolean, last = false) =>
      `<td valign="top" style="padding:10px ${last ? 0 : 8}px 10px 0;border-top:1px solid ${C.hair};font-size:13.5px;line-height:1.5;color:${strong ? C.ink : C.text};font-weight:${strong ? 700 : 400}">${html}</td>`;
    return `<tr${hot ? ` style="background:#fbf6ec"` : ""}>
      ${cell(esc(W.days[wd]), true)}
      ${previous ? cell(dayText(previous, wd, esc(W.off), names), false) : ""}
      ${cell(dayText(week, wd, esc(W.off), names), hot || !previous, true)}
    </tr>`;
  }).join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px">${head}${body}</table>`;
}

export function weekAskEmail(p: { locale: string; salon: Salon; staffName: string; weekStart: string; reminder: boolean; url: string }) {
  const t = strings(p.locale);
  const w = weekLabel(p.weekStart);
  const subject = p.reminder ? t.remindSubject(w) : t.askSubject(w);
  return {
    subject,
    pushBody: t.askPush(w),
    html: emailLayout({
      locale: p.locale,
      preheader: t.askPush(w),
      brand: { name: p.salon.name, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: { eyebrow: esc(t.askEyebrow), title: esc(t.askTitle(w)), tone: p.reminder ? "gold" : "brand", badge: p.reminder ? "!" : undefined },
      body: [para(esc(t.askIntro(p.staffName, p.salon.name))), button(p.url, esc(t.askCta), { variant: "gold" }), notice(null, esc(t.askWhy), "info", 22)].join(""),
    }),
  };
}

export function weekOwnerEmail(p: {
  locale: string;
  salon: Salon;
  staffName: string;
  weekStart: string;
  note: string | null;
  days: Week;
  previous: Week;
  branchNames: Record<string, string> | null;
  /** A change of the hours in force, not next week's. */
  now: boolean;
  url: string;
}) {
  const t = strings(p.locale);
  const w = weekLabel(p.weekStart);
  return {
    subject: p.now ? t.nowOwnerSubject(p.staffName) : t.ownerSubject(p.staffName, w),
    pushBody: t.ownerPush(p.staffName),
    html: emailLayout({
      locale: p.locale,
      preheader: t.ownerPush(p.staffName),
      brand: { name: p.salon.name, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: { eyebrow: esc(t.ownerEyebrow), title: esc(t.ownerTitle(p.staffName)), tone: "gold", badge: "!" },
      body: [
        para(esc(p.now ? t.nowOwnerIntro(p.staffName) : t.ownerIntro(p.staffName, w))),
        p.note ? notice(esc(t.note), esc(p.note), "gold") : "",
        weekTable(p.locale, p.days, p.previous, p.branchNames),
        button(p.url, esc(t.ownerCta), { variant: "gold" }),
      ].join(""),
    }),
  };
}

export function weekDecisionEmail(p: {
  locale: string;
  salon: Salon;
  staffName: string;
  weekStart: string;
  approved: boolean;
  /** The owner changed the hours themselves. */
  byOwner: boolean;
  ownerNote: string | null;
  days: Week;
  branchNames: Record<string, string> | null;
  /** A change of the hours in force, not next week's. */
  now: boolean;
  url: string;
}) {
  const t = strings(p.locale);
  const w = weekLabel(p.weekStart);
  return {
    subject: p.byOwner ? t.changedTitle : p.now ? (p.approved ? t.nowDecidedSubjectOk : t.nowDecidedSubjectNo) : p.approved ? t.decidedSubjectOk(w) : t.decidedSubjectNo(w),
    pushBody: p.byOwner ? t.changedPush : p.approved ? t.decidedPushOk : t.decidedPushNo,
    html: emailLayout({
      locale: p.locale,
      preheader: p.byOwner ? t.changedPush : p.approved ? t.decidedPushOk : t.decidedPushNo,
      brand: { name: p.salon.name, logoUrl: p.salon.logoUrl, subline: p.salon.city },
      hero: {
        eyebrow: esc(t.askEyebrow),
        title: esc(p.byOwner ? t.changedTitle : p.approved ? t.decidedTitleOk : t.decidedTitleNo),
        tone: p.approved ? "success" : "gold",
        badge: p.approved ? "✓" : "!",
      },
      body: [
        para(
          esc(
            p.byOwner
              ? t.changedIntro(p.staffName)
              : p.now
              ? p.approved
                ? t.nowDecidedIntroOk(p.staffName)
                : t.nowDecidedIntroNo(p.staffName)
              : p.approved
                ? t.decidedIntroOk(p.staffName, w)
                : t.decidedIntroNo(p.staffName, w),
          ),
        ),
        p.ownerNote ? notice(esc(t.ownerNote), esc(p.ownerNote), p.approved ? "success" : "alert") : "",
        p.approved ? sectionTitle(esc(t.yourWeek), 24) + weekTable(p.locale, p.days, null, p.branchNames) : "",
        button(p.url, esc(t.decidedCta), { variant: "gold" }),
      ].join(""),
    }),
  };
}
