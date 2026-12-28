// Draws the written introduction of a directory salon (src/lib/listings/article.ts): sections,
// lists and the FAQ, with two inline marks, **bold** and [label](/path) for links inside VaraaAi.
import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*|https:\/\/www\.google\.com\/maps\/[^)\s]*)\)/g;
  let last = 0;
  let k = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++} className="font-semibold text-ink-900">{m[1]}</strong>);
    else if (m[3].startsWith("https:"))
      out.push(
        <a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-700 underline decoration-[#e8d3a6] decoration-2 underline-offset-4 hover:text-primary-800">
          {m[2]}
        </a>,
      );
    else
      out.push(
        <Link key={k++} href={m[3]} className="font-medium text-primary-700 underline decoration-[#e8d3a6] decoration-2 underline-offset-4 hover:text-primary-800">
          {m[2]}
        </Link>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function SalonArticle({ sections, faq, faqTitle }: { sections: ArticleSection[]; faq: ArticleFaq[]; faqTitle: string }) {
  return (
    <article className="rounded-3xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className={i ? "mt-8 scroll-mt-20" : "scroll-mt-20"}>
          {i === 0 ? (
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.title}</h2>
          ) : (
            <h3 className="text-lg font-bold tracking-tight text-ink-900">{s.title}</h3>
          )}
          {s.paragraphs.map((p, j) => (
            <p key={j} className="mt-3 text-[15px] leading-relaxed text-ink-700">
              {inline(p)}
            </p>
          ))}
          {s.list && s.list.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-ink-700">
              {s.list.map((x, j) => (
                <li key={j} className="flex gap-2">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b08a3e]" />
                  <span>{inline(x)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {faq.length > 0 && (
        <section id="hoi-dap" className="mt-10 scroll-mt-20 border-t border-ink-50 pt-8">
          <h3 className="text-lg font-bold tracking-tight text-ink-900">{faqTitle}</h3>
          <dl className="mt-3 divide-y divide-ink-50">
            {faq.map((f) => (
              <Fragment key={f.q}>
                <dt className="pt-3 font-semibold text-ink-900">{f.q}</dt>
                <dd className="pb-3 pt-1 text-[15px] leading-relaxed text-ink-700">{f.a}</dd>
              </Fragment>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}
