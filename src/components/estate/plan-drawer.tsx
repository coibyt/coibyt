"use client";

import { useMemo, useRef, useState } from "react";
import { ImagePlus, Loader2, MousePointer2, Trash2, Undo2, ZoomIn } from "lucide-react";
import type { ManageStrings } from "@/lib/estate/manage-strings";
import type { ProjectData } from "@/lib/estate/types";
import type { ManagedLot } from "./lots-import";

type Pt = { x: number; y: number };
type Shape = [number, number, number, number, number];

const card = "rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-6";
const field = "w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#b08a3e]";

const parse = (s: string): Shape => {
  const [x = 0, y = 0, w = 0, h = 0, a = 0] = s.split(",").map(Number);
  return [x, y, w, h, a];
};
const isPlaced = (s: string) => {
  const [, , w, h] = parse(s);
  return w > 0 && h > 0;
};

/** A row of n lots between two dragged corners, tilted by `deg`. Lots follow
 * the drag direction, so dragging right-to-left numbers right-to-left. */
function rowShapes(p0: Pt, p1: Pt, n: number, vertical: boolean, deg: number): Shape[] {
  const a = (deg * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const ux = dx * cos + dy * sin; // the drag in the row's own frame
  const uy = -dx * sin + dy * cos;
  const W = Math.abs(ux);
  const H = Math.abs(uy);
  if (W < 4 || H < 4 || n < 1) return [];
  const lw = vertical ? W : W / n;
  const lh = vertical ? H / n : H;
  const out: Shape[] = [];
  for (let i = 0; i < n; i++) {
    const lx = vertical ? Math.min(0, ux) : ux >= 0 ? i * lw : -(i + 1) * lw;
    const ly = vertical ? (uy >= 0 ? i * lh : -(i + 1) * lh) : Math.min(0, uy);
    const cx = lx + lw / 2;
    const cy = ly + lh / 2;
    const wx = p0.x + cx * cos - cy * sin;
    const wy = p0.y + cx * sin + cy * cos;
    out.push([wx - lw / 2, wy - lh / 2, lw, lh, deg]);
  }
  return out;
}

/** Shrinks a photo to at most 2400 px wide (JPEG) before upload. */
async function shrink(file: File): Promise<{ blob: Blob; w: number; h: number }> {
  const url = URL.createObjectURL(file);
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = url;
  });
  const scale = Math.min(1, 2400 / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  URL.revokeObjectURL(url);
  const blob = await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("blob"))), "image/jpeg", 0.86));
  return { blob, w, h };
}

export function PlanDrawer({
  m,
  slug,
  plan,
  lots,
  onPlan,
  onLots,
  goLots,
}: {
  m: ManageStrings;
  slug: string;
  plan: ProjectData;
  lots: ManagedLot[];
  onPlan: (p: ProjectData) => void;
  onLots: (l: ManagedLot[]) => void;
  goLots: () => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [busy, setBusy] = useState("");
  const [count, setCount] = useState("10");
  const [vertical, setVertical] = useState(false);
  const [angle, setAngle] = useState("0");
  const [startId, setStartId] = useState("");
  const [drag, setDrag] = useState<{ p0: Pt; p1: Pt } | null>(null);
  const [history, setHistory] = useState<{ id: string; shape: string }[][]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [err, setErr] = useState("");
  const { w: W, h: H } = plan.canvas;
  const zoneColor = new Map(plan.zones.map((z) => [z.key, z.color]));

  const unplaced = useMemo(() => lots.filter((l) => !isPlaced(l.shape)), [lots]);
  const startIdx = Math.max(0, unplaced.findIndex((l) => l.id === startId));
  const n = Math.max(1, Math.min(200, Math.round(Number(count)) || 1));
  const next = unplaced.slice(startIdx, startIdx + n);
  const deg = Number(angle) || 0;
  const preview = drag ? rowShapes(drag.p0, drag.p1, next.length, vertical, deg) : [];
  const selected = lots.find((l) => l.id === selectedId) ?? null;

  function toCanvas(e: { clientX: number; clientY: number }): Pt {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  }

  async function saveShapes(changes: { id: string; shape: string }[]) {
    const prev = changes.map((c) => ({ id: c.id, shape: lots.find((l) => l.id === c.id)?.shape ?? "0,0,0,0" }));
    const byId = new Map(changes.map((c) => [c.id, c.shape]));
    onLots(lots.map((l) => (byId.has(l.id) ? { ...l, shape: byId.get(l.id)! } : l)));
    const res = await fetch(`/api/estate/projects/${slug}/shapes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ shapes: changes }) }).catch(() => null);
    if (!res?.ok) {
      setErr(m.error);
      onLots(lots);
      return false;
    }
    setErr("");
    setHistory((h) => [...h.slice(-19), prev]);
    return true;
  }

  async function finishRow(p1: Pt) {
    if (!drag) return;
    const shapes = rowShapes(drag.p0, p1, next.length, vertical, deg);
    setDrag(null);
    if (!shapes.length) return;
    const changes = next.map((l, i) => ({ id: l.id, shape: shapes[i].map((v) => Math.round(v * 10) / 10).join(",") }));
    if (await saveShapes(changes)) {
      const after = unplaced[startIdx + next.length];
      setStartId(after?.id ?? "");
    }
  }

  async function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    const byId = new Map(last.map((c) => [c.id, c.shape]));
    onLots(lots.map((l) => (byId.has(l.id) ? { ...l, shape: byId.get(l.id)! } : l)));
    setHistory((h) => h.slice(0, -1));
    await fetch(`/api/estate/projects/${slug}/shapes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ shapes: last }) }).catch(() => null);
    setStartId(last[0]?.id ?? "");
  }

  async function upload(kind: "map" | "hero", file: File | undefined) {
    if (!file) return;
    setBusy(kind);
    setErr("");
    try {
      const { blob, w, h } = await shrink(file);
      const fd = new FormData();
      fd.append("file", new File([blob], "plan.jpg", { type: "image/jpeg" }));
      fd.append("kind", kind);
      fd.append("width", String(w));
      fd.append("height", String(h));
      const res = await fetch(`/api/estate/projects/${slug}/image`, { method: "POST", body: fd });
      const j = (await res.json()) as { id?: string; canvas?: { w: number; h: number } };
      if (!res.ok || !j.id) throw new Error("upload");
      onPlan(kind === "map" ? { ...plan, mapImageId: j.id, canvas: j.canvas ?? plan.canvas } : { ...plan, heroImageId: j.id });
    } catch {
      setErr(m.error);
    }
    setBusy("");
  }

  if (!lots.length) {
    return (
      <div className={`${card} text-center`}>
        <p className="text-ink-600">{m.needLots}</p>
        <button type="button" onClick={goLots} className="mt-4 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-bold text-white">
          {m.tabs.lots}
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
      <section className={`${card} min-w-0`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-ink-900">{m.mapTitle}</h2>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-50 p-1 text-xs font-bold">
              <ZoomIn className="ml-1 h-3.5 w-3.5 text-ink-500" />
              {[1, 1.5, 2, 3].map((z) => (
                <button key={z} type="button" onClick={() => setZoom(z)} className={`rounded-full px-2 py-1 ${zoom === z ? "bg-ink-900 text-white" : "text-ink-600"}`}>
                  {z}×
                </button>
              ))}
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-xs font-bold text-white">
              {busy === "map" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />} {plan.mapImageId ? m.replaceMap : m.uploadMap}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => upload("map", e.target.files?.[0])} />
            </label>
          </div>
        </div>
        <p className="mt-1 text-sm text-ink-500">{plan.mapImageId ? m.drawHelp : m.mapHelp}</p>
        {err && <p className="mt-2 text-sm font-semibold text-berry-600">{err}</p>}

        <div className="mt-3 max-h-[75vh] overflow-auto rounded-2xl bg-ink-50 ring-1 ring-ink-100">
          <div style={{ width: `${zoom * 100}%` }}>
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="block h-auto w-full cursor-crosshair select-none"
              style={{ touchAction: "none" }}
              onPointerDown={(e) => {
                const id = (e.target as Element).getAttribute("data-id");
                if (id) return setSelectedId(id);
                if (!next.length) return;
                (e.currentTarget as Element).setPointerCapture(e.pointerId);
                const p = toCanvas(e);
                setSelectedId(null);
                setDrag({ p0: p, p1: p });
              }}
              onPointerMove={(e) => drag && setDrag({ ...drag, p1: toCanvas(e) })}
              onPointerUp={(e) => drag && finishRow(toCanvas(e))}
              onPointerCancel={() => setDrag(null)}
            >
              <rect x="0" y="0" width={W} height={H} fill="#f6f4ee" />
              {plan.mapImageId && <image href={`/api/estate/image/${plan.mapImageId}`} x="0" y="0" width={W} height={H} preserveAspectRatio="none" />}
              {lots.filter((l) => isPlaced(l.shape)).map((l) => {
                const [x, y, w, h, a] = parse(l.shape);
                const sel = l.id === selectedId;
                return (
                  <g key={l.id} transform={a ? `rotate(${a} ${x + w / 2} ${y + h / 2})` : undefined}>
                    <rect data-id={l.id} x={x} y={y} width={w} height={h} fill={zoneColor.get(l.zone) ?? "#3f6b4f"} fillOpacity={sel ? 0.85 : 0.55} stroke={sel ? "#e11d48" : "#fff"} strokeWidth={sel ? 3 : 1.2} className="cursor-pointer" />
                    {Math.min(w, h) > 14 && (
                      <text x={x + w / 2} y={y + h / 2} fontSize={Math.min(14, w / 3.2, h / 1.6)} fontWeight="700" fill="#fff" textAnchor="middle" dominantBaseline="central" pointerEvents="none">
                        {l.code}
                      </text>
                    )}
                  </g>
                );
              })}
              {preview.map(([x, y, w, h, a], i) => (
                <g key={i} transform={a ? `rotate(${a} ${x + w / 2} ${y + h / 2})` : undefined} pointerEvents="none">
                  <rect x={x} y={y} width={w} height={h} fill="#e11d48" fillOpacity={0.25} stroke="#e11d48" strokeWidth={1.5} strokeDasharray="4 3" />
                  {Math.min(w, h) > 14 && (
                    <text x={x + w / 2} y={y + h / 2} fontSize={Math.min(14, w / 3.2, h / 1.6)} fontWeight="700" fill="#9f1239" textAnchor="middle" dominantBaseline="central">
                      {next[i]?.code}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <aside className="grid content-start gap-4">
        <section className={card}>
          <h3 className="flex items-center gap-2 font-bold text-ink-900">
            <MousePointer2 className="h-4 w-4 text-[#b08a3e]" /> {m.unplaced} <span className="text-ink-400">({unplaced.length})</span>
          </h3>
          {unplaced.length === 0 ? (
            <p className="mt-2 text-sm font-semibold text-emerald-700">{m.allPlaced}</p>
          ) : (
            <div className="mt-3 grid gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-600">{m.startLot}</span>
                <select value={unplaced[startIdx]?.id ?? ""} onChange={(e) => setStartId(e.target.value)} className={field}>
                  {unplaced.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.code}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink-600">{m.rowCount}</span>
                  <input type="number" min={1} max={200} value={count} onChange={(e) => setCount(e.target.value)} className={field} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink-600">{m.angle}</span>
                  <input type="number" min={-90} max={90} value={angle} onChange={(e) => setAngle(e.target.value)} className={field} />
                </label>
              </div>
              <div>
                <span className="mb-1 block text-xs font-semibold text-ink-600">{m.direction}</span>
                <div className="flex gap-1 rounded-full bg-ink-100 p-1 text-xs font-bold">
                  {[false, true].map((v) => (
                    <button key={String(v)} type="button" onClick={() => setVertical(v)} className={`flex-1 rounded-full px-3 py-1.5 ${vertical === v ? "bg-white text-ink-900 shadow" : "text-ink-600"}`}>
                      {v ? m.vertical : m.horizontal}
                    </button>
                  ))}
                </div>
              </div>
              <p className="rounded-xl bg-[#fbf6ea] px-3 py-2 text-xs text-[#6b5320]">
                {next.map((l) => l.code).join(", ")}
              </p>
              <div className="flex flex-wrap gap-1">
                {unplaced.slice(0, 60).map((l) => (
                  <button key={l.id} type="button" onClick={() => setStartId(l.id)} className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${next.some((x) => x.id === l.id) ? "bg-rose-600 text-white" : "bg-ink-100 text-ink-700"}`}>
                    {l.code}
                  </button>
                ))}
                {unplaced.length > 60 && <span className="text-[11px] text-ink-400">+{unplaced.length - 60}</span>}
              </div>
            </div>
          )}
          {history.length > 0 && (
            <button type="button" onClick={undo} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-ink-600 hover:text-ink-900">
              <Undo2 className="h-4 w-4" /> {m.undo}
            </button>
          )}
        </section>

        {selected && (
          <section className={card}>
            <p className="text-xs font-semibold text-ink-500">{m.selected}</p>
            <p className="text-xl font-bold text-ink-900">{selected.code}</p>
            <button
              type="button"
              onClick={async () => {
                await saveShapes([{ id: selected.id, shape: "0,0,0,0" }]);
                setSelectedId(null);
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-xs font-bold text-berry-600"
            >
              <Trash2 className="h-4 w-4" /> {m.removeShape}
            </button>
          </section>
        )}

        <section className={card}>
          <h3 className="font-bold text-ink-900">{m.heroTitle}</h3>
          {plan.heroImageId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/api/estate/image/${plan.heroImageId}`} alt="" className="mt-3 aspect-video w-full rounded-2xl object-cover" />
          )}
          <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-xs font-bold text-ink-700">
            {busy === "hero" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />} {m.uploadHero}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => upload("hero", e.target.files?.[0])} />
          </label>
        </section>
      </aside>
    </div>
  );
}
