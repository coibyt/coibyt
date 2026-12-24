import { strToU8, zipSync } from "fflate";

/** A paper as plain blocks, so the preview, the print-out and the Word file always say the same. */
export type Block =
  | { k: "title" | "h" | "p" | "bullet"; text: string }
  | { k: "center"; text: string; bold?: boolean }
  | { k: "table"; widths: number[]; rows: string[][] }
  | { k: "sign"; a: string; b: string; line: string };

const esc = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const W = 9500;

function para(text: string, o: { bold?: boolean; size?: number; center?: boolean; before?: number; after?: number; left?: number; keep?: boolean } = {}) {
  const r = `${o.bold ? "<w:b/>" : ""}${o.size ? `<w:sz w:val="${o.size}"/>` : ""}`;
  const p = `${o.keep ? "<w:keepNext/>" : ""}<w:spacing w:before="${o.before ?? 0}" w:after="${o.after ?? 90}"/>${o.left ? `<w:ind w:left="${o.left}" w:hanging="${o.left}"/>` : ""}${o.center ? '<w:jc w:val="center"/>' : ""}`;
  return `<w:p><w:pPr>${p}</w:pPr><w:r><w:rPr>${r}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
}

function table(rows: string[][], widths: number[], plain = false) {
  const k = W / widths.reduce((a, b) => a + b, 0);
  const w = widths.map((x) => Math.floor(x * k));
  const lines = ["top", "left", "bottom", "right", "insideH", "insideV"].map((s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="B9B4C7"/>`).join("");
  const body = rows
    .map((r, i) => {
      const head = !plain && i === 0;
      const cells = r.map((c, j) => `<w:tc><w:tcPr><w:tcW w:w="${w[j]}" w:type="dxa"/>${head ? '<w:shd w:val="clear" w:color="auto" w:fill="EFEAF8"/>' : ""}</w:tcPr>${para(c, { bold: head || (plain && i === 0), center: plain, before: 50, after: 50 })}</w:tc>`).join("");
      return `<w:tr><w:trPr><w:cantSplit/>${plain && i === 2 ? '<w:trHeight w:val="800"/>' : ""}${head ? "<w:tblHeader/>" : ""}</w:trPr>${cells}</w:tr>`;
    })
    .join("");
  return `<w:tbl><w:tblPr><w:tblW w:w="${w.reduce((a, b) => a + b, 0)}" w:type="dxa"/>${plain ? "" : `<w:tblBorders>${lines}</w:tblBorders>`}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${w.map((x) => `<w:gridCol w:w="${x}"/>`).join("")}</w:tblGrid>${body}</w:tbl>${plain ? '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>' : para("", { after: 60 })}`;
}

function xml(b: Block) {
  switch (b.k) {
    case "title": return para(b.text, { bold: true, size: 32, center: true, before: 200, after: 140 });
    case "h": return para(b.text, { bold: true, size: 24, before: 160, keep: true });
    case "p": return para(b.text);
    case "bullet": return para(`–  ${b.text}`, { left: 260 });
    case "center": return para(b.text, { bold: b.bold, center: true, after: 40 });
    case "table": return table(b.rows, b.widths);
    case "sign": return para("", { before: 160 }) + table([[b.a, b.b], [b.line, b.line], ["", ""]], [1, 1], true);
  }
}

/** Builds the Word file on the visitor's own device; nothing typed is sent anywhere. */
export function makeDocx(blocks: Block[], lang: string): Blob {
  const P = "http://schemas.openxmlformats.org/";
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const NS = `xmlns:w="${P}wordprocessingml/2006/main"`;
  const files: Record<string, string> = {
    "[Content_Types].xml": `${X}<Types xmlns="${P}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    "_rels/.rels": `${X}<Relationships xmlns="${P}package/2006/relationships"><Relationship Id="rId1" Type="${P}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/_rels/document.xml.rels": `${X}<Relationships xmlns="${P}package/2006/relationships"><Relationship Id="rId1" Type="${P}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "word/document.xml": `${X}<w:document ${NS}><w:body>${blocks.map(xml).join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="1200" w:bottom="850" w:left="1200" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,
    "word/styles.xml": `${X}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="23"/><w:lang w:val="${lang}"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults></w:styles>`,
  };
  const out = zipSync(Object.fromEntries(Object.entries(files).map(([n, c]) => [n, strToU8(c)])));
  return new Blob([out as Uint8Array<ArrayBuffer>], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
