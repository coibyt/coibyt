import { C, SITE_URL, button, emailLayout, esc, greeting, panel, para, rows, sectionTitle } from "@/lib/email/ui";
import { salonBrand, salonFooter } from "@/lib/mailer";
import { unsubscribeToken } from "@/lib/marketing-email";
import { recurringStrings } from "@/lib/recurring-strings";
import { CARE_WEEKS, REFILL_KINDS, type CareKind, type CareSettings } from "./kinds";
import { CARE_STRINGS, CARE_TEXT, CARE_WARN, careLang, careWikiPath } from "./texts";

/** The two care emails (sent by src/lib/care/send.ts and src/lib/recurring.ts,
 * shown to the owner by /api/business/care/preview). */

export interface CareSalon {
  name: string; slug: string; logoUrl: string | null; addressLine: string | null; city: string | null; phone: string | null;
}

export const careWeeks = (kind: CareKind, settings: CareSettings) => settings[kind]?.weeks ?? CARE_WEEKS[kind];

const plain = (html: string) => html.replace(/<[^>]+>/g, "");
const footer = (b: CareSalon) => salonFooter(b.name, [b.addressLine, b.city].filter(Boolean).join(", "), b.phone);
const list = (items: string[], mark: string, colour: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${items
    .map((t) => `<tr><td valign="top" width="24" style="padding:5px 0;font-size:15px;line-height:1.6;font-weight:700;color:${colour}">${mark}</td><td valign="top" style="padding:5px 0;font-size:15px;line-height:1.6;color:${C.text}">${esc(t)}</td></tr>`)
    .join("")}</table>`;

/** How to look after the treatment. A service message: no booking button and no offers. */
export function aftercareEmail(p: { locale: string | null; customerName: string; salon: CareSalon; kinds: CareKind[]; settings: CareSettings }) {
  const lang = careLang(p.locale);
  const s = CARE_STRINGS[lang];
  const parts = p.kinds.map((kind) => {
    const t = CARE_TEXT[lang][kind];
    const note = p.settings[kind]?.note;
    const wiki = careWikiPath(kind, lang);
    return [
      `<div style="margin:26px 0 0;font-size:20px;line-height:1.3;font-weight:700;color:${C.ink}">${esc(t.name)}</div>`,
      sectionTitle(s.first, 14),
      list(t.first, "✓", C.teal),
      sectionTitle(s.habits, 18),
      list(t.habits, "✕", C.berry),
      note ? panel(`<div style="font-size:13px;font-weight:700;color:${C.primaryDeep};margin-bottom:4px">${esc(s.note(p.salon.name))}</div><div style="font-size:15px;line-height:1.6;color:${C.text}">${esc(note).replace(/\n/g, "<br />")}</div>`, { mt: 16 }) : "",
      para(`${s.back(careWeeks(kind, p.settings))}${wiki ? ` <a href="${SITE_URL}${wiki}" style="color:${C.primary}">${esc(s.more)}</a>` : ""}`, { mt: 14 }),
    ].join("");
  });
  const warns = [...new Set(p.kinds.map((k) => CARE_WARN[k]))].map((w) => s.warn[w]);
  const intro = s.intro(esc(p.salon.name));
  const body = [
    greeting(s.hi, p.customerName),
    para(intro),
    ...parts,
    panel(
      `<div style="font-size:16px;font-weight:700;color:${C.ink};margin-bottom:6px">${esc(s.problemTitle)}</div>` +
        para(esc(s.problem(p.salon.name, p.salon.phone))) +
        [...warns, s.warn.allergy].map((w) => para(esc(w), { small: true })).join(""),
      { mt: 18, bg: "#fdf6e6", border: "#e8d3a6" },
    ),
    para(esc(s.advice), { small: true, muted: true, mt: 18 }),
  ].join("");
  return {
    subject: s.subject(p.salon.name),
    html: emailLayout({
      locale: lang,
      preheader: plain(CARE_TEXT[lang][p.kinds[0]].first[0]),
      brand: salonBrand(p.salon.name, p.salon.logoUrl, p.salon.city),
      hero: { eyebrow: s.eyebrow, title: s.title, tone: "brand" },
      body,
      footerExtra: footer(p.salon),
    }),
  };
}

/** Link that stops reminders and offers for this customer (User.marketingOptOut). */
export const stopUrl = (userId: string) => `${SITE_URL}/api/marketing/unsubscribe?u=${userId}&t=${unsubscribeToken(userId)}`;

/** Time to book again, with a link that opens the right page. */
export function rebookEmail(p: {
  locale: string; customerName: string; salon: CareSalon; serviceName: string; staffName: string | null;
  bookUrl: string; /** The link opens the salon's list, not one service. */ choose: boolean; stop: string; kind: CareKind | null; settings: CareSettings;
}) {
  const lang = careLang(p.locale);
  const s = CARE_STRINGS[lang];
  const S = recurringStrings(lang);
  const label = { vi: ["Dịch vụ", "Nhân viên"], en: ["Service", "Staff"], fi: ["Palvelu", "Työntekijä"] }[lang];
  const body = [
    greeting(s.hi, p.customerName),
    para(S.intro(esc(p.salon.name), esc(p.serviceName), p.staffName ? esc(p.staffName) : null)),
    p.kind ? para(s.rebookWhy(esc(CARE_TEXT[lang][p.kind].name), careWeeks(p.kind, p.settings))) : "",
    panel(rows([{ label: label[0], value: esc(p.serviceName), strong: true }, p.staffName ? { label: label[1], value: esc(p.staffName) } : null])),
    button(p.bookUrl, esc(p.choose ? s.choose : S.cta), { variant: "gold" }),
    para(`<a href="${esc(p.stop)}" style="color:${C.muted}">${esc(s.stop)}</a>`, { small: true, muted: true, center: true, mt: 22 }),
  ].join("");
  return {
    subject: S.subject(p.salon.name),
    html: emailLayout({
      locale: lang,
      preheader: S.title(p.serviceName),
      brand: salonBrand(p.salon.name, p.salon.logoUrl, p.salon.city),
      hero: { eyebrow: S.eyebrow, title: S.title(esc(p.serviceName)), tone: "gold", badge: "💛" },
      body,
      footerExtra: footer(p.salon),
    }),
  };
}

/** An example for the owner. Its stop link leads to the salon page and unsubscribes nobody. */
export function sampleCareMail(p: { rebook: boolean; kind: CareKind; locale: string | null; salon: CareSalon; settings: CareSettings }) {
  const locale = careLang(p.locale);
  const customerName = locale === "vi" ? "Mai" : "Anna";
  const { salon, settings, kind } = p;
  if (!p.rebook) return aftercareEmail({ locale, customerName, salon, kinds: [kind], settings });
  const url = `${SITE_URL}/${locale}/b/${salon.slug}`;
  return rebookEmail({ locale, customerName, salon, serviceName: CARE_TEXT[locale][kind].name, staffName: null, bookUrl: url, choose: REFILL_KINDS.includes(kind), stop: url, kind, settings });
}
