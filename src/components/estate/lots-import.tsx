"use client";

import { useMemo, useState } from "react";
import { Download, FileSpreadsheet, Loader2, Trash2, Upload } from "lucide-react";
import type { ManageStrings } from "@/lib/estate/manage-strings";
import { ESTATE_FREE_LIMITS } from "@/lib/estate/plan";
import { shortMoney } from "@/lib/estate/money";
import type { EstateLocale, ProjectData } from "@/lib/estate/types";

export type ManagedLot = { id: string; code: string; zone: string; area: number; frontage: number; depth: number; facing: string; corner: boolean; price: number; status: string; shape: string };

const field = "w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b08a3e]";
const card = "rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-6";

/** Cells of pasted Excel rows (tabs) or a CSV file (; or , with quotes). */
function splitRows(text: string): string[][] {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return [];
  const sep = lines[0].includes("\t") ? "\t" : lines[0].split(";").length > 2 ? ";" : ",";
  return lines.map((line) => {
    if (sep === "\t") return line.split("\t").map((c) => c.trim());
    const out: string[] = [];
    let cur = "";
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') quoted = false;
        else cur += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === sep) {
        out.push(cur.trim());
        cur = "";
      } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  });
}

function num(v: string | undefined) {
  if (!v) return 0;
  const n = Number(v.replace(/[^0-9.,]/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

/** "5,2 tỷ", "5.200.000.000", "5200 triệu", "5.2" (billions) → VND. */
function price(v: string | undefined) {
  if (!v) return 0;
  const raw = v.toLowerCase().replace(/\s/g, "");
  const unit = /tỷ|ty|bn|mrd/.test(raw) ? 1e9 : /tr|triệu|m$/.test(raw) ? 1e6 : 0;
  const digits = raw.replace(/[^0-9.,]/g, "");
  if (!digits) return 0;
  const n = /^\d{1,3}([.,]\d{3})+$/.test(digits) ? Number(digits.replace(/[.,]/g, "")) : Number(digits.replace(",", "."));
  if (!Number.isFinite(n)) return 0;
  if (unit) return Math.round(n * unit);
  if (n < 1000) return Math.round(n * 1e9);
  if (n < 1e6) return Math.round(n * 1e6);
  return Math.round(n);
}

export function LotsImport({ m, slug, plan, lots, pro, locale, onChanged }: { m: ManageStrings; slug: string; plan: ProjectData; lots: ManagedLot[]; pro: boolean; locale: EstateLocale; onChanged: () => Promise<void> }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const zoneName = new Map(plan.zones.map((z) => [z.key, z.name]));

  const rows = useMemo(() => {
    const cells = splitRows(text);
    // A first row without a number in the area column is the header.
    if (cells.length && !num(cells[0][2])) cells.shift();
    return cells
      .filter((c) => c[0])
      .map((c) => ({
        code: c[0],
        zone: c[1] ?? "",
        area: num(c[2]),
        frontage: num(c[3]),
        depth: num(c[4]),
        facing: c[5] ?? "",
        price: price(c[6]),
        corner: /^(có|co|yes|x|1|true|góc|goc|kyllä)/i.test(c[7] ?? ""),
      }));
  }, [text]);

  async function readFile(f: File | undefined) {
    if (!f) return;
    setText(await f.text());
  }

  function template() {
    const csv = `﻿${m.columns.split(" | ").join(";")}\nA01;${plan.zones[0]?.name ?? "A"};100;5;20;Đông Nam;3,2 tỷ;không\nA02;${plan.zones[0]?.name ?? "A"};120;6;20;Đông Nam;3,8 tỷ;có\n`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = "bang-hang-mau.csv";
    a.click();
  }

  async function importRows() {
    setBusy(true);
    setMsg(null);
    const res = await fetch(`/api/estate/projects/${slug}/lots`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rows }) }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      const ok = rows.length - (j.bad?.length ?? 0);
      setMsg({ ok: true, text: m.imported(ok) + (j.bad?.length ? ` ${m.badRows(j.bad.slice(0, 10).join(", "))}` : "") });
      setText("");
      await onChanged();
    } else setMsg({ ok: false, text: j.error === "FREE_LIMIT" ? m.freeLimit(ESTATE_FREE_LIMITS.lots) : m.error });
    setBusy(false);
  }

  async function deletePicked() {
    setBusy(true);
    const codes = lots.filter((l) => picked.has(l.id)).map((l) => l.code);
    await fetch(`/api/estate/projects/${slug}/lots`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deleteCodes: codes }) }).catch(() => null);
    setPicked(new Set());
    await onChanged();
    setBusy(false);
  }

  const placed = (l: ManagedLot) => {
    const [, , w, h] = l.shape.split(",").map(Number);
    return w > 0 && h > 0;
  };

  return (
    <div className="grid gap-4">
      <section className={card}>
        <h2 className="flex items-center gap-2 font-bold text-ink-900">
          <FileSpreadsheet className="h-5 w-5 text-emerald-600" /> {m.pasteTitle}
        </h2>
        <p className="mt-1 text-sm text-ink-600">{m.pasteHelp}</p>
        <p className="mt-2 overflow-x-auto whitespace-nowrap rounded-xl bg-ink-50 px-3 py-2 font-mono text-xs text-ink-700">{m.columns}</p>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder={m.pastePh} className={`${field} mt-3 font-mono text-xs`} />
        <div className="mt-3 flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-bold text-ink-700">
            <Upload className="h-4 w-4" /> {m.csvFile}
            <input type="file" accept=".csv,.tsv,.txt,text/csv" className="hidden" onChange={(e) => readFile(e.target.files?.[0])} />
          </label>
          <button type="button" onClick={template} className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-bold text-ink-700">
            <Download className="h-4 w-4" /> {m.template}
          </button>
        </div>
        {!pro && (
          <p className="mt-3 text-xs font-semibold text-[#8a6a2b]">
            {m.freeLimit(ESTATE_FREE_LIMITS.lots)} ({lots.length}/{ESTATE_FREE_LIMITS.lots})
          </p>
        )}

        {rows.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-bold text-ink-900">
              {m.preview}: {m.rowsFound(rows.length)}
            </p>
            <div className="mt-2 overflow-x-auto rounded-2xl ring-1 ring-ink-100">
              <table className="w-full text-left text-xs">
                <thead className="bg-ink-50 text-ink-500">
                  <tr>
                    {[m.code, m.zone, m.area, "MT", "CS", "↗", m.price, "◢"].map((h) => (
                      <th key={h} className="px-3 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 8).map((r, i) => (
                    <tr key={i} className={`border-t border-ink-100 ${!r.area || !r.price ? "bg-berry-50 text-berry-700" : ""}`}>
                      <td className="px-3 py-1.5 font-bold">{r.code}</td>
                      <td className="px-3 py-1.5">{r.zone}</td>
                      <td className="px-3 py-1.5">{r.area || "?"}</td>
                      <td className="px-3 py-1.5">{r.frontage || ""}</td>
                      <td className="px-3 py-1.5">{r.depth || ""}</td>
                      <td className="px-3 py-1.5">{r.facing}</td>
                      <td className="px-3 py-1.5">{r.price ? shortMoney(r.price, locale) : "?"}</td>
                      <td className="px-3 py-1.5">{r.corner ? "✓" : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" disabled={busy} onClick={importRows} className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-bold text-white disabled:opacity-60">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} {m.importBtn}
            </button>
          </div>
        )}
        {msg && <p className={`mt-3 text-sm font-semibold ${msg.ok ? "text-emerald-700" : "text-berry-600"}`}>{msg.text}</p>}
      </section>

      {lots.length > 0 && (
        <section className={card}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-ink-900">
              {m.lotsTitle} <span className="text-ink-400">({lots.length})</span>
            </h2>
            {picked.size > 0 && (
              <button type="button" disabled={busy} onClick={deletePicked} className="inline-flex items-center gap-1.5 rounded-full bg-berry-600 px-4 py-2 text-xs font-bold text-white">
                <Trash2 className="h-4 w-4" /> {m.deleteSel} ({picked.size})
              </button>
            )}
          </div>
          <p className="mt-1 text-xs text-ink-500">{m.deleteNote}</p>
          <div className="mt-3 max-h-[60vh] overflow-auto rounded-2xl ring-1 ring-ink-100">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-ink-50 text-xs text-ink-500">
                <tr>
                  <th className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={picked.size === lots.length}
                      onChange={(e) => setPicked(e.target.checked ? new Set(lots.map((l) => l.id)) : new Set())}
                      className="h-4 w-4"
                      aria-label="all"
                    />
                  </th>
                  <th className="px-3 py-2">{m.code}</th>
                  <th className="px-3 py-2">{m.zone}</th>
                  <th className="px-3 py-2">{m.area}</th>
                  <th className="px-3 py-2">{m.price}</th>
                  <th className="px-3 py-2">{m.placed}</th>
                </tr>
              </thead>
              <tbody>
                {lots.map((l) => (
                  <tr key={l.id} className="border-t border-ink-100">
                    <td className="px-3 py-1.5">
                      <input
                        type="checkbox"
                        checked={picked.has(l.id)}
                        onChange={(e) =>
                          setPicked((o) => {
                            const n = new Set(o);
                            if (e.target.checked) n.add(l.id);
                            else n.delete(l.id);
                            return n;
                          })
                        }
                        className="h-4 w-4"
                        aria-label={l.code}
                      />
                    </td>
                    <td className="px-3 py-1.5 font-bold">{l.code}</td>
                    <td className="px-3 py-1.5 text-ink-600">{zoneName.get(l.zone) ?? l.zone}</td>
                    <td className="px-3 py-1.5">{l.area} m²</td>
                    <td className="px-3 py-1.5">{shortMoney(l.price, locale)}</td>
                    <td className="px-3 py-1.5">{placed(l) ? <span className="text-emerald-700">{m.yes}</span> : <span className="text-ink-400">{m.no}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
