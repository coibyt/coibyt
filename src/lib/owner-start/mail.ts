import { C, SITE_URL, absoluteUrl, button, emailLayout, esc, greeting, notice, panel, para, sectionTitle, steps } from "@/lib/email/ui";
import { unsubscribeToken } from "@/lib/marketing-email";
import { PROFILE_UNLOCK_PCT } from "@/lib/profile-completeness";
import { START_DAYS, clock } from "@/lib/owner-start/lessons";
import { startLang, startStrings } from "@/lib/owner-start/strings";
import { missingItems, topicText, type SalonState } from "@/lib/owner-start/topics";

export const startStopUrl = (userId: string, locale: string) =>
  `${SITE_URL}/api/owner-start/stop?u=${encodeURIComponent(userId)}&t=${unsubscribeToken(`owner-start:${userId}`)}&l=${startLang(locale)}`;

/** Today's email about one topic, written for this salon. */
export function ownerStartEmail(p: {
  userId: string;
  name: string;
  locale: string;
  salon: string;
  topic: string;
  state: SalonState & { pct: number };
  /** Nothing is left to send after this one. */
  last: boolean;
}) {
  const S = startStrings(p.locale);
  const t = topicText(p.topic, p.state, p.locale);
  if (!t) return null;
  const site = (path: string) => `${SITE_URL}${p.locale === "vi" ? "" : `/${p.locale}`}${path}`;
  const link = (href: string, label: string) => `<a href="${esc(href)}" style="color:${C.primary};font-weight:600">${esc(label)}</a>`;
  const { pct } = p.state;
  const stop = startStopUrl(p.userId, p.locale);
  const missing = missingItems(p.state, p.locale);
  const title = t.setup ? S.titleSetup : t.title;
  // "Logo salon, Ảnh bìa và 3 mục khác": a subject has room for two.
  const names = t.steps.map((x) => x.title).filter(Boolean);
  const short = names.length > 2 ? names.slice(0, 2).join(", ") + S.others(names.length - 2) : t.title;
  const videoUrl = t.video && site(`/academy/${t.video.slug}`);
  const bar = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px"><tr>
    <td width="${Math.max(pct, 2)}%" height="8" bgcolor="#c9a96e" style="height:8px;font-size:0;line-height:0;border-radius:4px">&nbsp;</td>
    ${pct < 98 ? `<td height="8" bgcolor="#ece7dc" style="height:8px;font-size:0;line-height:0;border-radius:4px">&nbsp;</td>` : ""}</tr></table>`;
  const gateNote = pct < PROFILE_UNLOCK_PCT ? ` ${esc(S.gateNote(PROFILE_UNLOCK_PCT))}` : "";
  const open = t.href ? button(site(t.href), esc(t.setup ? S.openFix : S.openUse), { variant: "gold" }) : "";
  const body = [
    greeting(S.hi, p.name),
    para(esc(t.setup ? S.introSetup(p.salon, pct) : t.summary)),
    t.setup ? "" : para(esc(S.introFeature), { muted: true, mt: 10 }),
    t.needsPro ? notice(null, esc(S.pro)) : "",
    t.needsProfile ? notice(null, esc(S.gate(PROFILE_UNLOCK_PCT))) : "",
    sectionTitle(esc(t.setup ? S.howFix : S.howUse)),
    steps(t.steps.map((x) => (x.title ? { title: x.href ? link(site(x.href), x.title) : esc(x.title), body: esc(x.body) } : { title: `<span style="font-weight:400">${esc(x.body)}</span>`, body: "" }))),
    open,
    t.video && videoUrl
      ? `<a href="${esc(videoUrl)}" style="display:block;margin:26px 0 0;text-decoration:none"><img src="${esc(absoluteUrl(t.video.poster) ?? "")}" width="536" alt="${esc(title)}" style="display:block;width:100%;height:auto;border:0;border-radius:16px" /></a>${para(link(videoUrl, `▶ ${S.watch} (${clock(t.video.seconds)})`), { center: true, mt: 12 })}`
      : "",
    t.more ? para(link(site(`/academy/${t.more.slug}`), S.longer(t.more.title, clock(t.more.seconds))), { small: true, center: true, mt: 10 }) : "",
    !t.setup && missing.length
      ? panel(
          `<div style="font-size:15px;font-weight:700;color:${C.ink}">${esc(S.profile(pct))}</div>${bar}${para(`${esc(S.missing)}: ${missing.map((m) => link(site(m.href), m.label)).join(", ")}.${gateNote}`, { small: true, mt: 10 })}`,
          { mt: 24 },
        )
      : "",
    t.setup ? `${bar}${gateNote ? para(gateNote.trim(), { small: true, center: true, mt: 10 }) : ""}` : "",
    p.last ? para(esc(S.lastNote), { mt: 18 }) : "",
    para(`<a href="${esc(site("/business/start"))}" style="color:${C.primary}">${esc(S.all(START_DAYS))}</a>`, { small: true, center: true, mt: 20 }),
  ].join("");
  return {
    subject: t.setup ? S.subjectSetup(p.salon, short) : t.title,
    html: emailLayout({
      locale: p.locale,
      preheader: t.setup ? `${S.missing}: ${t.title}` : t.summary,
      brand: null,
      hero: { eyebrow: t.setup ? S.eyebrowSetup : S.eyebrowFeature, title: esc(title), tone: "gold", badge: t.setup ? "✓" : "★" },
      body,
      footerNote: `${esc(S.why)} <a href="${esc(stop)}" style="color:${C.primary}">${esc(S.stop)}</a>.`,
    }),
    headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}
