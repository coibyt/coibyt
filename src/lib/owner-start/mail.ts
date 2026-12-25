import { C, SITE_URL, absoluteUrl, button, emailLayout, esc, greeting, panel, para } from "@/lib/email/ui";
import { unsubscribeToken } from "@/lib/marketing-email";
import { settingsStrings, type ChecklistId } from "@/lib/settings-strings";
import { clock, startLessons } from "@/lib/owner-start/lessons";
import { startLang, startStrings } from "@/lib/owner-start/strings";

export const startStopUrl = (userId: string, locale: string) =>
  `${SITE_URL}/api/owner-start/stop?u=${encodeURIComponent(userId)}&t=${unsubscribeToken(`owner-start:${userId}`)}&l=${startLang(locale)}`;

/** The email of day `day` (1…START_DAYS), or null past the end. */
export function ownerStartEmail(p: {
  userId: string;
  name: string;
  locale: string;
  day: number;
  profile: { pct: number; checklist: { id: ChecklistId; done: boolean }[] };
}) {
  const S = startStrings(p.locale);
  const lessons = startLessons(p.locale);
  const lesson = lessons[p.day - 1];
  if (!lesson) return null;
  const site = (path: string) => `${SITE_URL}${p.locale === "vi" ? "" : `/${p.locale}`}${path}`;
  const url = site(`/academy/${lesson.slug}`);
  const labels = settingsStrings(p.locale).checklist;
  const missing = p.profile.checklist.filter((c) => !c.done).slice(0, 3).map((c) => esc(labels[c.id]));
  const pct = p.profile.pct;
  const stop = startStopUrl(p.userId, p.locale);
  const bar = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px"><tr>
    <td width="${Math.max(pct, 2)}%" height="8" bgcolor="#c9a96e" style="height:8px;font-size:0;line-height:0;border-radius:4px">&nbsp;</td>
    ${pct < 98 ? `<td height="8" bgcolor="#ece7dc" style="height:8px;font-size:0;line-height:0;border-radius:4px">&nbsp;</td>` : ""}</tr></table>`;
  const body = [
    greeting(S.hi, p.name),
    para(esc(S.mailIntro(clock(lesson.seconds)))),
    `<a href="${esc(url)}" style="display:block;margin:20px 0 0;text-decoration:none"><img src="${esc(absoluteUrl(lesson.poster) ?? "")}" width="536" alt="${esc(lesson.title)}" style="display:block;width:100%;height:auto;border:0;border-radius:16px" /></a>`,
    para(esc(lesson.summary), { mt: 16 }),
    button(url, esc(S.watch), { variant: "gold" }),
    lesson.href ? para(`<a href="${esc(site(lesson.href))}" style="color:${C.primary};font-weight:600">${esc(S.doIt)}</a>`, { center: true, mt: 14 }) : "",
    pct < 100
      ? panel(`<div style="font-size:15px;font-weight:700;color:${C.ink}">${esc(S.profile(pct))}</div>${bar}${para(`${esc(S.missing)}: ${missing.join(", ")}.`, { small: true, mt: 10 })}`, { mt: 24 })
      : "",
    p.day === lessons.length ? para(esc(S.lastNote), { mt: 18 }) : "",
    para(`<a href="${esc(site("/business/start"))}" style="color:${C.primary}">${esc(S.all(lessons.length))}</a>`, { small: true, center: true, mt: 20 }),
  ].join("");
  return {
    subject: S.subject(p.day, lesson.title),
    html: emailLayout({
      locale: p.locale,
      preheader: lesson.summary,
      brand: null,
      hero: { eyebrow: S.mailEyebrow(p.day, lessons.length), title: esc(lesson.title), tone: "gold", badge: "▶" },
      body,
      footerNote: `${esc(S.why)} <a href="${esc(stop)}" style="color:${C.primary}">${esc(S.stop)}</a>.`,
    }),
    headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}
