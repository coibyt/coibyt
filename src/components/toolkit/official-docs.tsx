import { ExternalLink } from "lucide-react";
import { TOOLKIT_COUNTRIES, type Country } from "@/lib/toolkit/calc";
import { OFFICIAL } from "@/lib/toolkit/official";
import type { ToolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";

/** Links to official templates: one country on its checklist, all of them on the templates page. */
export function OfficialDocs({ country, lang }: { country?: Country; lang: ToolkitLang }) {
  const s = toolkitStrings(lang);
  const list = (country ? [country] : TOOLKIT_COUNTRIES).filter((c) => OFFICIAL[c]?.length);
  if (!list.length) return null;
  return (
    <section className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-ink-100 print:hidden">
      <h2 className="text-lg font-extrabold text-ink-900">{s.official.title}</h2>
      <p className="mt-1 text-[15px] leading-relaxed text-ink-700">{s.official.body}</p>
      {list.map((c) => (
        <div key={c} className="mt-4">
          {!country && <h3 className="font-extrabold text-ink-900">{s.countries[c]}</h3>}
          <ul className="divide-y divide-ink-100">
            {OFFICIAL[c]!.map((d) => (
              <li key={d.url}>
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 py-3">
                  <span className="min-w-0">
                    <span className="block font-bold text-primary-600 group-hover:text-primary-800">{d.what[lang]}</span>
                    <span className="block text-sm text-ink-700">{d.from}</span>
                  </span>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
