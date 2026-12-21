import { shareStrings, type PostVars } from "@/lib/share/strings";

/** The words a client sends to friends, as the salon may rewrite them (owner, 2026-12-21).
 * A text is a template with {salon}, {service}, {price}, {address}, {percent}, {code}, {link},
 * {video} and {me}; anything the salon leaves alone stays VaraaAi's own wording. */

export const TEXT_KINDS = ["short", "long", "video", "mailSubject", "mail", "sms"] as const;
export type TextKind = (typeof TEXT_KINDS)[number];
export const TEXT_LANGS = ["fi", "en", "vi"] as const;
export type TextLang = (typeof TEXT_LANGS)[number];
export type ShareTexts = Partial<Record<TextLang, Partial<Record<TextKind, string>>>>;

export const TEXT_TOKENS = ["salon", "service", "price", "address", "percent", "code", "link", "video", "me"] as const;
const MAX = 2000;

const TOKENS = Object.fromEntries(TEXT_TOKENS.map((t) => [t, `{${t}}`])) as unknown as PostVars;

/** VaraaAi's own wording, as a template. */
export function defaultText(lang: string, kind: TextKind): string {
  const s = shareStrings(lang);
  if (kind === "short") return s.postShort(TOKENS);
  if (kind === "long") return s.postLong(TOKENS);
  if (kind === "video") return s.postVideo(TOKENS);
  if (kind === "mailSubject") return s.mailSubject(TOKENS);
  if (kind === "mail") return s.mailBody(TOKENS);
  return s.smsText(TOKENS);
}

/** The template filled in for one client and one service. */
export function fillText(template: string, v: PostVars): string {
  const values: Record<string, string> = {
    salon: v.salon,
    service: v.service,
    price: v.price,
    address: v.address,
    percent: String(v.percent),
    code: v.code,
    link: v.link,
    video: v.video ?? v.link,
    me: v.me,
  };
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? values[k] : m));
}

/** The texts for one language: the salon's own where it wrote one, else VaraaAi's. */
export function textsFor(texts: ShareTexts | null | undefined, lang: string): Record<TextKind, string> {
  const own = texts?.[lang as TextLang] ?? {};
  return Object.fromEntries(TEXT_KINDS.map((k) => [k, own[k] || defaultText(lang, k)])) as Record<TextKind, string>;
}

/** What the salon sent, kept only where it differs from VaraaAi's wording. Every text but the
 * subject must carry the link: without it a friend's booking would not count. */
export function cleanTexts(raw: unknown): ShareTexts {
  const out: ShareTexts = {};
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  for (const lang of TEXT_LANGS) {
    const l = (r[lang] && typeof r[lang] === "object" ? r[lang] : {}) as Record<string, unknown>;
    for (const kind of TEXT_KINDS) {
      let t = typeof l[kind] === "string" ? (l[kind] as string).replace(/\r\n/g, "\n").trim().slice(0, kind === "mailSubject" ? 200 : MAX) : "";
      if (kind === "mailSubject") t = t.replace(/\s+/g, " ");
      if (!t || t === defaultText(lang, kind).trim()) continue;
      if (kind !== "mailSubject" && !t.includes("{link}")) t = `${t}\n{link}`;
      (out[lang] ??= {})[kind] = t;
    }
  }
  return out;
}
