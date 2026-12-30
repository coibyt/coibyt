import type { Lang } from "./index";

/** "tiếng Phần Lan", "Finnish", "suomi": the name of a language as it stands inside a sentence. */
export function languageName(code: string, lang: Lang) {
  const n = new Intl.DisplayNames([lang], { type: "language" }).of(code) ?? code;
  return lang === "vi" ? n.replace(/^T/, "t") : lang === "th" ? n.replace(/^ภาษา/, "") : n;
}
