/** An article's text on the salon website. Owners write plain text; a few
 * simple marks make it a real article: "## " starts a heading, "### " a
 * smaller one, lines starting with "- " become a list, **bold** is bold.
 * Blank lines separate paragraphs. */

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => (p.startsWith("**") && p.endsWith("**") && p.length > 4 ? <strong key={i} className="font-semibold text-lp-ink">{p.slice(2, -2)}</strong> : p));
}

export function SiteNewsBody({ content }: { content: string }) {
  const blocks = content.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] text-lp-ink/85">
      {blocks.map((block, i) => {
        const lines = block.split("\n").filter((l) => l.trim());
        if (!lines.length) return null;
        // A block can start with a heading line followed by text.
        const out: React.ReactNode[] = [];
        let para: string[] = [];
        let list: string[] = [];
        const flush = () => {
          if (para.length) out.push(<p key={`p${out.length}`} className="whitespace-pre-line">{inline(para.join("\n"))}</p>);
          if (list.length)
            out.push(
              <ul key={`u${out.length}`} className="list-disc space-y-2 pl-6 marker:text-lp-accent">
                {list.map((l, k) => (
                  <li key={k}>{inline(l)}</li>
                ))}
              </ul>
            );
          para = [];
          list = [];
        };
        for (const line of lines) {
          const h = /^(#{2,3})\s+(.+)/.exec(line);
          const li = /^[-*]\s+(.+)/.exec(line);
          if (h) {
            flush();
            out.push(
              h[1].length === 2 ? (
                <h2 key={`h${out.length}`} className="!mt-10 font-serif text-2xl font-semibold leading-snug text-lp-ink sm:text-3xl">{h[2]}</h2>
              ) : (
                <h3 key={`h${out.length}`} className="!mt-8 text-xl font-semibold text-lp-ink">{h[2]}</h3>
              )
            );
          } else if (li) {
            if (para.length) flush();
            list.push(li[1]);
          } else {
            if (list.length) flush();
            para.push(line);
          }
        }
        flush();
        return <div key={i} className="space-y-4">{out}</div>;
      })}
    </div>
  );
}
