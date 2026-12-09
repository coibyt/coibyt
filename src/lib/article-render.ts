import { slugify } from "@/lib/slugify";
import { toYoutubeEmbedUrl } from "@/lib/youtube";

/** A News article's body is the editor's document (TipTap / ProseMirror
 * JSON). It is turned into HTML here, on the server, knowing only the node
 * and mark types below: anything else in the document is dropped, so a
 * crafted document can't put scripts or styles on the salon's website. */

export type DocNode = {
  type?: string;
  attrs?: Record<string, unknown>;
  content?: DocNode[];
  text?: string;
  marks?: { type?: string; attrs?: Record<string, unknown> }[];
};

export type Heading = { id: string; text: string; level: number };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Links: web, email and phone addresses, and addresses on this site. */
export function safeHref(raw: unknown): string | null {
  const href = String(raw ?? "").trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(href)) return href;
  if (/^\/(?!\/)/.test(href) || href.startsWith("#")) return href;
  return null;
}

/** Pictures: the salon's own uploaded article images, or any https image. */
export function safeImage(raw: unknown): string | null {
  const src = String(raw ?? "").trim();
  if (/^\/api\/articles\/images\/[A-Za-z0-9_-]+$/.test(src)) return src;
  if (/^https:\/\/[^\s"'<>]+$/i.test(src)) return src;
  return null;
}

function align(node: DocNode) {
  const a = node.attrs?.textAlign;
  return a === "center" || a === "right" || a === "justify" ? ` style="text-align:${a}"` : "";
}

function textOf(node: DocNode): string {
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return " ";
  return (node.content ?? []).map(textOf).join(node.type === "doc" ? "\n" : "");
}

function blockText(node: DocNode): string[] {
  const blocks = ["paragraph", "heading", "listItem", "tableCell", "tableHeader", "blockquote"];
  if (node.type && blocks.includes(node.type) && !(node.content ?? []).some((c) => c.type && blocks.includes(c.type))) return [textOf(node)];
  return (node.content ?? []).flatMap(blockText);
}

/** The article's words, block by block (for word count, summaries and SEO checks). */
export function articlePlainText(doc: DocNode | null): string {
  return doc ? blockText(doc).map((s) => s.trim()).filter(Boolean).join("\n") : "";
}

export function countWords(text: string) {
  return (text.match(/[\p{L}\p{N}]+/gu) ?? []).length;
}

export function parseDoc(raw: string | null | undefined): DocNode | null {
  if (!raw) return null;
  try {
    const doc = JSON.parse(raw) as DocNode;
    return doc && doc.type === "doc" ? doc : null;
  } catch {
    return null;
  }
}

/** Every H2–H4 with the id it gets in the HTML, for the table of contents. */
export function articleHeadings(doc: DocNode | null): Heading[] {
  const out: Heading[] = [];
  const seen = new Map<string, number>();
  const walk = (n: DocNode) => {
    if (n.type === "heading") {
      const text = textOf(n).trim();
      if (text) {
        const base = slugify(text).slice(0, 60) || "muc";
        const k = seen.get(base) ?? 0;
        seen.set(base, k + 1);
        out.push({ id: k ? `${base}-${k + 1}` : base, text, level: Math.min(4, Math.max(2, Number(n.attrs?.level) || 2)) });
      }
      return;
    }
    (n.content ?? []).forEach(walk);
  };
  if (doc) walk(doc);
  return out;
}

function marks(text: string, list: DocNode["marks"]) {
  let html = esc(text);
  for (const m of list ?? []) {
    if (m.type === "bold") html = `<strong>${html}</strong>`;
    else if (m.type === "italic") html = `<em>${html}</em>`;
    else if (m.type === "underline") html = `<u>${html}</u>`;
    else if (m.type === "strike") html = `<s>${html}</s>`;
    else if (m.type === "code") html = `<code>${html}</code>`;
    else if (m.type === "link") {
      const href = safeHref(m.attrs?.href);
      if (href) {
        const external = /^https?:\/\//i.test(href);
        html = `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${html}</a>`;
      }
    }
  }
  return html;
}

/** The article as HTML, with ids on headings (in the order of articleHeadings). */
export function renderArticle(doc: DocNode | null): string {
  if (!doc) return "";
  const headings = articleHeadings(doc);
  let h = 0;
  const kids = (n: DocNode) => (n.content ?? []).map(node).join("");
  function node(n: DocNode): string {
    switch (n.type) {
      case "text":
        return marks(n.text ?? "", n.marks);
      case "hardBreak":
        return "<br>";
      case "paragraph":
        return `<p${align(n)}>${kids(n)}</p>`;
      case "heading": {
        const text = textOf(n).trim();
        if (!text) return "";
        const meta = headings[h++];
        const level = meta?.level ?? 2;
        return `<h${level} id="${esc(meta?.id ?? "")}"${align(n)}>${kids(n)}</h${level}>`;
      }
      case "bulletList":
        return `<ul>${kids(n)}</ul>`;
      case "orderedList":
        return `<ol>${kids(n)}</ol>`;
      case "listItem":
        return `<li>${kids(n)}</li>`;
      case "blockquote":
        return `<blockquote>${kids(n)}</blockquote>`;
      case "horizontalRule":
        return "<hr>";
      case "codeBlock":
        return `<pre><code>${esc(textOf(n))}</code></pre>`;
      case "image": {
        const src = safeImage(n.attrs?.src);
        if (!src) return "";
        const alt = esc(String(n.attrs?.alt ?? ""));
        const title = String(n.attrs?.title ?? "").trim();
        return `<figure><img src="${esc(src)}" alt="${alt}" loading="lazy">${title ? `<figcaption>${esc(title)}</figcaption>` : ""}</figure>`;
      }
      case "youtube": {
        const embed = toYoutubeEmbedUrl(String(n.attrs?.src ?? ""));
        return embed ? `<div class="article-video"><iframe src="${esc(embed)}" title="YouTube" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : "";
      }
      case "table":
        return `<div class="article-table"><table><tbody>${kids(n)}</tbody></table></div>`;
      case "tableRow":
        return `<tr>${kids(n)}</tr>`;
      case "tableHeader":
        return `<th>${kids(n)}</th>`;
      case "tableCell":
        return `<td>${kids(n)}</td>`;
      case "doc":
        return kids(n);
      default:
        return "";
    }
  }
  return node(doc);
}

/** The first image in the body (used as a cover when none was chosen). */
export function firstImage(doc: DocNode | null): string | null {
  let found: string | null = null;
  const walk = (n: DocNode) => {
    if (found) return;
    if (n.type === "image") found = safeImage(n.attrs?.src);
    (n.content ?? []).forEach(walk);
  };
  if (doc) walk(doc);
  return found;
}

/** An empty editor document with one paragraph per block of plain text. */
export function docFromPlainText(text: string): DocNode {
  const content: DocNode[] = [];
  let list: DocNode | null = null;
  const inline = (s: string): DocNode[] => {
    const parts: DocNode[] = [];
    s.split(/(\*\*[^*]+\*\*)/).forEach((p) => {
      if (!p) return;
      if (/^\*\*[^*]+\*\*$/.test(p)) parts.push({ type: "text", text: p.slice(2, -2), marks: [{ type: "bold" }] });
      else parts.push({ type: "text", text: p });
    });
    return parts;
  };
  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) {
      list = null;
      continue;
    }
    const heading = /^(#{2,4})\s+(.*)$/.exec(line);
    const bullet = /^[-•*]\s+(.*)$/.exec(line);
    if (heading) {
      list = null;
      content.push({ type: "heading", attrs: { level: heading[1].length }, content: inline(heading[2]) });
    } else if (bullet) {
      if (!list) {
        list = { type: "bulletList", content: [] };
        content.push(list);
      }
      list.content!.push({ type: "listItem", content: [{ type: "paragraph", content: inline(bullet[1]) }] });
    } else {
      list = null;
      content.push({ type: "paragraph", content: inline(line) });
    }
  }
  return { type: "doc", content: content.length ? content : [{ type: "paragraph" }] };
}
