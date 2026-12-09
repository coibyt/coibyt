"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { analyzeSeo, seoDescriptionOf, seoTitleOf, type SeoInput, type SeoKey } from "@/lib/article-seo";

type Lang = "vi" | "en" | "fi";
const T: Record<Lang, Record<string, string>> = {
  vi: {
    box: "SEO – lên top Google",
    keyword: "Từ khoá chính",
    keywordPh: "Ví dụ: nối mi Hà Nội",
    seoTitle: "Tiêu đề SEO",
    seoTitlePh: "Để trống sẽ dùng tiêu đề bài",
    seoDesc: "Mô tả SEO",
    seoDescPh: "Để trống sẽ dùng mô tả ngắn",
    preview: "Xem trước trên Google",
    checks: "Kiểm tra SEO",
    good: "Tốt",
    ok: "Tạm",
    bad: "Cần sửa",
    score: "Điểm SEO",
    more: "Chi tiết",
  },
  en: {
    box: "SEO – rank on Google",
    keyword: "Focus keyword",
    keywordPh: "e.g. eyelash extensions Helsinki",
    seoTitle: "SEO title",
    seoTitlePh: "Empty uses the article title",
    seoDesc: "Meta description",
    seoDescPh: "Empty uses the summary",
    preview: "Google preview",
    checks: "SEO checks",
    good: "Good",
    ok: "OK",
    bad: "Fix",
    score: "SEO score",
    more: "Details",
  },
  fi: {
    box: "SEO – Googlen kärkeen",
    keyword: "Pääavainsana",
    keywordPh: "esim. ripsienpidennys Helsinki",
    seoTitle: "SEO-otsikko",
    seoTitlePh: "Tyhjä käyttää artikkelin otsikkoa",
    seoDesc: "Metakuvaus",
    seoDescPh: "Tyhjä käyttää tiivistelmää",
    preview: "Esikatselu Googlessa",
    checks: "SEO-tarkistukset",
    good: "Hyvä",
    ok: "Kohtalainen",
    bad: "Korjaa",
    score: "SEO-pisteet",
    more: "Lisätiedot",
  },
};

const CHECKS: Record<Lang, Record<SeoKey, string>> = {
  vi: {
    keyword: "Đã chọn từ khoá chính",
    kwTitle: "Từ khoá có trong tiêu đề SEO",
    kwDesc: "Từ khoá có trong mô tả SEO",
    kwSlug: "Từ khoá có trong đường dẫn",
    kwIntro: "Từ khoá có trong đoạn đầu tiên",
    kwHeading: "Từ khoá có trong một tiêu đề nhỏ (H2/H3)",
    density: "Mật độ từ khoá 0,5–3%",
    titleLen: "Tiêu đề SEO dài 30–60 ký tự",
    descLen: "Mô tả SEO dài 120–160 ký tự",
    length: "Bài dài từ 600 chữ (tối thiểu 300)",
    headings: "Có ít nhất 2 tiêu đề nhỏ",
    cover: "Có ảnh đại diện kèm mô tả ảnh",
    alts: "Mọi ảnh trong bài đều có mô tả",
    links: "Có liên kết (đến dịch vụ, trang đặt lịch…)",
    taxonomy: "Đã chọn danh mục và thẻ",
  },
  en: {
    keyword: "Focus keyword chosen",
    kwTitle: "Keyword in the SEO title",
    kwDesc: "Keyword in the meta description",
    kwSlug: "Keyword in the address",
    kwIntro: "Keyword in the first paragraph",
    kwHeading: "Keyword in a subheading (H2/H3)",
    density: "Keyword density 0.5–3%",
    titleLen: "SEO title 30–60 characters",
    descLen: "Meta description 120–160 characters",
    length: "At least 600 words (300 minimum)",
    headings: "At least 2 subheadings",
    cover: "Cover photo with a description",
    alts: "Every photo has a description",
    links: "Has links (to services, booking…)",
    taxonomy: "Category and tags chosen",
  },
  fi: {
    keyword: "Pääavainsana valittu",
    kwTitle: "Avainsana SEO-otsikossa",
    kwDesc: "Avainsana metakuvauksessa",
    kwSlug: "Avainsana osoitteessa",
    kwIntro: "Avainsana ensimmäisessä kappaleessa",
    kwHeading: "Avainsana väliotsikossa (H2/H3)",
    density: "Avainsanatiheys 0,5–3 %",
    titleLen: "SEO-otsikko 30–60 merkkiä",
    descLen: "Metakuvaus 120–160 merkkiä",
    length: "Vähintään 600 sanaa (minimi 300)",
    headings: "Vähintään 2 väliotsikkoa",
    cover: "Pääkuva ja sen kuvaus",
    alts: "Jokaisella kuvalla on kuvaus",
    links: "Sisältää linkkejä (palveluihin, varaukseen…)",
    taxonomy: "Kategoria ja tunnisteet valittu",
  },
};

const DOT = { good: "bg-emerald-500", ok: "bg-amber-400", bad: "bg-red-500" };

/** The SEO box of the article editor: focus keyword, SEO title and
 * description, a Google preview and the checks with a score. */
export function SeoPanel({
  locale,
  salonSlug,
  article,
  onChange,
}: {
  locale: string;
  salonSlug: string;
  article: SeoInput;
  onChange: (k: "focusKeyword" | "seoTitle" | "seoDescription", v: string) => void;
}) {
  const lang = (["vi", "en", "fi"].includes(locale) ? locale : "en") as Lang;
  const s = T[lang];
  const [open, setOpen] = useState(true);
  const { checks, score } = useMemo(() => analyzeSeo(article), [article]);
  const color = score >= 75 ? "text-emerald-600" : score >= 50 ? "text-amber-600" : "text-red-600";
  const ring = score >= 75 ? "stroke-emerald-500" : score >= 50 ? "stroke-amber-400" : "stroke-red-500";
  const title = seoTitleOf(article);
  const desc = seoDescriptionOf(article);

  return (
    <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0">
          <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3.5" className="stroke-ink-100" />
            <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3.5" strokeLinecap="round" className={ring} strokeDasharray={`${(score / 100) * 97.4} 97.4`} />
          </svg>
          <span className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${color}`}>{score}</span>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink-500">{s.box}</h3>
          <p className={`text-sm font-semibold ${color}`}>
            {s.score}: {score}/100
          </p>
        </div>
      </div>

      <label className="mt-4 block text-sm">
        <span className="font-semibold text-ink-700">{s.keyword}</span>
        <input value={article.focusKeyword} onChange={(e) => onChange("focusKeyword", e.target.value)} maxLength={100} placeholder={s.keywordPh} className="input mt-1" />
      </label>
      <label className="mt-3 block text-sm">
        <span className="flex justify-between font-semibold text-ink-700">
          {s.seoTitle} <span className="font-normal text-ink-400">{title.length}/60</span>
        </span>
        <input value={article.seoTitle} onChange={(e) => onChange("seoTitle", e.target.value)} maxLength={200} placeholder={s.seoTitlePh} className="input mt-1" />
      </label>
      <label className="mt-3 block text-sm">
        <span className="flex justify-between font-semibold text-ink-700">
          {s.seoDesc} <span className="font-normal text-ink-400">{(article.seoDescription || article.excerpt).length}/160</span>
        </span>
        <textarea value={article.seoDescription} onChange={(e) => onChange("seoDescription", e.target.value)} maxLength={320} rows={3} placeholder={s.seoDescPh} className="input mt-1" />
      </label>

      <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-500">
        <Search className="h-3.5 w-3.5" /> {s.preview}
      </p>
      <div className="mt-2 rounded-2xl bg-mist-50 p-3.5 font-sans">
        <p className="truncate text-xs text-[#4d5156]">varaaai.com › site › {salonSlug} › news › {article.slug || "…"}</p>
        <p className="mt-0.5 line-clamp-2 text-[17px] leading-snug text-[#1a0dab]">{title || "…"}</p>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{desc || "…"}</p>
      </div>

      <button type="button" onClick={() => setOpen((v) => !v)} className="mt-4 flex w-full items-center justify-between text-xs font-bold uppercase tracking-wide text-ink-500">
        {s.checks}
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="mt-2 space-y-1.5">
          {checks.map((c) => (
            <li key={c.key} className="flex items-start gap-2 text-sm leading-snug text-ink-700">
              <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${DOT[c.level]}`} title={s[c.level]} />
              <span className="flex-1">
                {CHECKS[lang][c.key]}
                {c.detail && <span className="ml-1 text-xs text-ink-400">({c.detail})</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
