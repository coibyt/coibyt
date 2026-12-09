"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Maximize2, Minus, Plus } from "lucide-react";
import type { Amenity, LotStatus, LotView, ProjectData, Zone } from "@/lib/estate/types";
import type { EstateStrings } from "@/lib/estate/strings";

export const STATUS_COLOR: Record<LotStatus | "CLOSED", string> = {
  AVAILABLE: "#1f9d68",
  HOLD: "#f1c232",
  PENDING: "#f08a24",
  SOLD: "#d43f3a",
  LOCKED: "#a9a49b",
  CLOSED: "#c9c4ba",
};

type View = { x: number; y: number; w: number; h: number };

/** Deterministic little trees for the parks. */
function trees(a: Amenity, n: number) {
  const out: { x: number; y: number; r: number }[] = [];
  let s = a.x * 7 + a.y * 13;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const rx = s / 233280;
    s = (s * 9301 + 49297) % 233280;
    const ry = s / 233280;
    out.push({ x: a.x + 8 + rx * (a.w - 16), y: a.y + 8 + ry * (a.h - 16), r: 4 + ((i * 7) % 4) });
  }
  return out;
}

/** The interactive master plan: lots coloured by status over a drawn site
 * plan, with zoom (buttons, wheel, pinch) and drag to pan. */
export function MasterPlan({
  plan,
  lots,
  zones,
  match,
  selectedId,
  onSelect,
  s,
  big = false,
}: {
  plan: ProjectData;
  lots: LotView[];
  zones: Zone[];
  match?: (l: LotView) => boolean;
  selectedId?: string | null;
  onSelect?: (l: LotView) => void;
  s: EstateStrings;
  big?: boolean;
}) {
  const { w: W, h: H } = plan.canvas;
  const full: View = useMemo(() => ({ x: 0, y: 0, w: W, h: H }), [W, H]);
  const [view, setView] = useState<View>(full);
  const svgRef = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ moved: number; pinch?: number } | null>(null);
  const zoneOpen = useMemo(() => new Map(zones.map((z) => [z.key, z.open])), [zones]);

  const clamp = useCallback(
    (v: View): View => {
      const w = Math.max(W / 8, Math.min(W, v.w));
      const h = (w * H) / W;
      return { w, h, x: Math.max(0, Math.min(W - w, v.x)), y: Math.max(0, Math.min(H - h, v.y)) };
    },
    [W, H],
  );

  const zoomAt = useCallback(
    (factor: number, cx?: number, cy?: number) =>
      setView((v) => {
        const px = cx ?? v.x + v.w / 2;
        const py = cy ?? v.y + v.h / 2;
        const w = v.w / factor;
        const h = v.h / factor;
        return clamp({ x: px - ((px - v.x) * w) / v.w, y: py - ((py - v.y) * h) / v.h, w, h });
      }),
    [clamp],
  );

  const toSvg = (clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: view.x + ((clientX - r.left) / r.width) * view.w, y: view.y + ((clientY - r.top) / r.height) * view.h };
  };

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey && Math.abs(e.deltaY) < 4) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      setView((v) => {
        const cx = v.x + ((e.clientX - r.left) / r.width) * v.w;
        const cy = v.y + ((e.clientY - r.top) / r.height) * v.h;
        const f = e.deltaY < 0 ? 1.18 : 1 / 1.18;
        const w = v.w / f;
        const h = v.h / f;
        return clamp({ x: cx - ((cx - v.x) * w) / v.w, y: cy - ((cy - v.y) * h) / v.h, w, h });
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [clamp]);

  function down(e: React.PointerEvent) {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    (e.target as Element).setPointerCapture?.(e.pointerId);
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      drag.current = { moved: 99, pinch: Math.hypot(a.x - b.x, a.y - b.y) };
    } else drag.current = { moved: 0 };
  }
  function move(e: React.PointerEvent) {
    const prev = pointers.current.get(e.pointerId);
    if (!prev || !drag.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = svgRef.current!.getBoundingClientRect();
    if (pointers.current.size === 2 && drag.current.pinch) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
      zoomAt(d / drag.current.pinch, mid.x, mid.y);
      drag.current.pinch = d;
      return;
    }
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    drag.current.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.current.moved > 4) setView((v) => clamp({ ...v, x: v.x - (dx / r.width) * v.w, y: v.y - (dy / r.height) * v.h }));
  }
  function up(e: React.PointerEvent) {
    pointers.current.delete(e.pointerId);
    const d = drag.current;
    if (pointers.current.size === 0) drag.current = null;
    if (d && d.moved <= 4 && onSelect) {
      const id = (e.target as Element).getAttribute?.("data-lot");
      const lot = id ? lots.find((l) => l.id === id) : null;
      if (lot) onSelect(lot);
    }
  }

  // Zoom to a selected lot picked from a list.
  useEffect(() => {
    if (!selectedId || !onSelect) return;
    const l = lots.find((x) => x.id === selectedId);
    if (!l) return;
    setView((v) => {
      const inside = l.x >= v.x && l.x + l.w <= v.x + v.w && l.y >= v.y && l.y + l.h <= v.y + v.h;
      if (inside && v.w < W * 0.8) return v;
      const w = W / 3;
      return clamp({ x: l.x + l.w / 2 - w / 2, y: l.y + l.h / 2 - (w * H) / W / 2, w, h: (w * H) / W });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const labels = view.w < W * 0.55 || big;
  // The demo's drawn site plan; real projects show their uploaded plan picture.
  const decor = !plan.mapImageId && plan.amenities.length > 0;
  const now = Date.now();

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#e9ecdf] ring-1 ring-black/5">
      <svg
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        className="block h-auto w-full touch-none select-none"
        style={{ aspectRatio: `${W} / ${H}`, cursor: onSelect ? "grab" : "default" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="img"
        aria-label={s.planTitle}
      >
        <defs>
          <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fc3d6" />
            <stop offset="1" stopColor="#5e9fbb" />
          </linearGradient>
          <radialGradient id="lake" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor="#a9d6e3" />
            <stop offset="1" stopColor="#6aa9c2" />
          </radialGradient>
          <pattern id="grass" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#cfe0b8" />
            <circle cx="3" cy="4" r="0.9" fill="#b8d09c" />
            <circle cx="10" cy="10" r="0.9" fill="#b8d09c" />
          </pattern>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#d3cec4" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="#bdb7ab" strokeWidth="2" />
          </pattern>
          <filter id="soft" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.12" />
          </filter>
        </defs>

        {decor ? (
          <>
        {/* land and roads */}
        <rect x="0" y="0" width={W} height={H} fill="#e9ecdf" />
        <rect x="40" y="40" width={W - 80} height="830" rx="26" fill="#f6f4ee" />
        {/* boulevards */}
        <rect x="40" y="452" width={W - 80} height="76" fill="#ffffff" />
        <line x1="40" y1="490" x2={W - 40} y2="490" stroke="#e2ddd2" strokeWidth="2" strokeDasharray="18 14" />
        <rect x="748" y="40" width="104" height="660" fill="#ffffff" />
        <line x1="800" y1="40" x2="800" y2="700" stroke="#e2ddd2" strokeWidth="2" strokeDasharray="18 14" />
        {/* boulevard trees */}
        {Array.from({ length: 36 }).map((_, i) => (
          <circle key={`bt${i}`} cx={60 + i * 42} cy={i % 2 ? 458 : 522} r="5" fill="#9cbf7f" opacity="0.9" />
        ))}
        {/* plaza */}
        <circle cx="800" cy="490" r="58" fill="#efe6d2" stroke="#e2d3b0" strokeWidth="3" />
        <circle cx="800" cy="490" r="30" fill="url(#lake)" />
        <circle cx="800" cy="490" r="10" fill="#fff" opacity="0.7" />

        {/* amenities */}
        {plan.amenities.map((a) => {
          if (a.kind === "plaza") return null;
          if (a.kind === "lake")
            return (
              <g key={a.key}>
                <rect x={a.x} y={a.y} width={a.w} height={a.h} rx="22" fill="url(#grass)" />
                <path
                  d={`M${a.x + 70},${a.y + 80} C${a.x + 90},${a.y + 18} ${a.x + 260},${a.y + 10} ${a.x + 360},${a.y + 40} S${a.x + 600},${a.y + 20} ${a.x + 670},${a.y + 70} S${a.x + 560},${a.y + 150} ${a.x + 400},${a.y + 130} S${a.x + 120},${a.y + 150} ${a.x + 70},${a.y + 80} Z`}
                  fill="url(#lake)"
                  stroke="#f6f4ee"
                  strokeWidth="5"
                />
                <ellipse cx={a.x + 420} cy={a.y + 82} rx="38" ry="16" fill="#cfe0b8" />
                {trees(a, 26).map((t, i) => (t.y > a.y + 130 || t.y < a.y + 22 || t.x < a.x + 60 || t.x > a.x + 680 ? <circle key={i} cx={t.x} cy={t.y} r={t.r} fill="#8db56d" /> : null))}
              </g>
            );
          if (a.kind === "park" || a.kind === "sport")
            return (
              <g key={a.key}>
                <rect x={a.x} y={a.y} width={a.w} height={a.h} rx="14" fill="url(#grass)" />
                {a.kind === "sport" && <rect x={a.x + a.w / 2 - 70} y={a.y + 8} width="140" height={a.h - 16} rx="4" fill="#d9a86c" opacity="0.55" />}
                {trees(a, 22).map((t, i) => (
                  <circle key={i} cx={t.x} cy={t.y} r={t.r - 1} fill="#8db56d" />
                ))}
              </g>
            );
          const fill = a.kind === "school" ? "#e7dcc8" : a.kind === "club" ? "#e3d6e6" : "#dfe3ea";
          return (
            <g key={a.key} filter="url(#soft)">
              <rect x={a.x} y={a.y} width={a.w} height={a.h} rx="16" fill={fill} />
              <rect x={a.x + 18} y={a.y + 22} width={a.w - 36} height={a.h - 60} rx="8" fill="#fff" opacity="0.65" />
              {a.kind === "club" && <rect x={a.x + 30} y={a.y + a.h - 34} width={a.w - 60} height="18" rx="9" fill="#7fc4d8" />}
            </g>
          );
        })}

        {/* river and promenade */}
        <path d={`M0,900 C260,870 420,930 700,905 S1180,868 1600,902 L1600,1000 L0,1000 Z`} fill="url(#river)" />
        <path d={`M0,900 C260,870 420,930 700,905 S1180,868 1600,902`} fill="none" stroke="#f3efe4" strokeWidth="10" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={`rt${i}`} cx={30 + i * 54} cy={884 + (i % 3) * 3} r="6" fill="#8db56d" />
        ))}
        <text x="1180" y="960" fill="#ffffff" opacity="0.9" fontSize="26" fontStyle="italic" fontFamily="var(--font-serif), Georgia, serif">
          {s.river}
        </text>

          </>
        ) : (
          <>
            <rect x="0" y="0" width={W} height={H} fill="#f6f4ee" />
            {plan.mapImageId && <image href={`/api/estate/image/${plan.mapImageId}`} x="0" y="0" width={W} height={H} preserveAspectRatio="none" />}
          </>
        )}

        {/* lots */}
        {lots.filter((l) => l.w > 0 && l.h > 0).map((l) => {
          const closed = zoneOpen.get(l.zone) === false;
          const key = closed ? "CLOSED" : l.status;
          const fill = closed && l.status !== "SOLD" ? "url(#hatch)" : STATUS_COLOR[key];
          const dim = match && !match(l);
          const sel = l.id === selectedId;
          const ticking = l.status === "HOLD" && l.holdUntil && new Date(l.holdUntil).getTime() > now;
          return (
            <g key={l.id} opacity={dim ? 0.18 : 1} transform={l.a ? `rotate(${l.a} ${l.x + l.w / 2} ${l.y + l.h / 2})` : undefined}>
              <rect
                data-lot={l.id}
                x={l.x + 0.6}
                y={l.y + 0.6}
                width={l.w - 1.2}
                height={l.h - 1.2}
                rx="1.5"
                fill={fill}
                stroke={sel ? "#1d1a24" : "#ffffff"}
                strokeWidth={sel ? 3 : 1.2}
                className={ticking ? "estate-pulse" : undefined}
                style={{ cursor: onSelect ? "pointer" : "default", transition: "fill .5s ease" }}
              />
              {labels && (
                <text
                  x={l.x + l.w / 2}
                  y={l.y + l.h / 2}
                  fontSize={l.w < 22 ? 7 : 9}
                  fontWeight="700"
                  fill={l.status === "HOLD" || closed ? "#3b3426" : "#ffffff"}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={l.w < 22 ? `rotate(-90 ${l.x + l.w / 2} ${l.y + l.h / 2})` : undefined}
                  pointerEvents="none"
                >
                  {l.code.slice(-3)}
                </text>
              )}
            </g>
          );
        })}

        {/* zone and amenity labels */}
        {zones.map((z) => {
          const zl = lots.filter((l) => l.zone === z.key);
          if (!zl.length) return null;
          const x = Math.min(...zl.map((l) => l.x));
          const y = Math.min(...zl.map((l) => l.y));
          return (
            <g key={z.key} pointerEvents="none">
              <rect x={x} y={y - 34} width={z.name.length * 11 + (z.open ? 34 : 170)} height="26" rx="13" fill={z.color} />
              <text x={x + 14} y={y - 16} fill="#fff" fontSize="15" fontWeight="700" fontFamily="var(--font-serif), Georgia, serif">
                {z.name}
                {!z.open && <tspan fontSize="11" fontWeight="600" fontFamily="var(--font-sans), sans-serif">{`  ·  ${s.closedZone}`}</tspan>}
              </text>
            </g>
          );
        })}
        {plan.amenities.map((a) =>
          a.kind === "plaza" ? null : (
            <text
              key={`l${a.key}`}
              x={a.x + a.w / 2}
              y={a.kind === "lake" ? a.y + a.h - 10 : a.kind === "park" || a.kind === "sport" ? a.y + a.h / 2 + 5 : a.y + a.h - 18}
              textAnchor="middle"
              fontSize={a.kind === "lake" ? 17 : 13}
              fontWeight="700"
              fill="#4a4436"
              pointerEvents="none"
              style={{ paintOrder: "stroke", stroke: "#f6f4ee", strokeWidth: 4 }}
            >
              {s.amenities[a.key] ?? a.key}
            </text>
          ),
        )}
        {decor && (
        <text x="300" y="496" fontSize="15" fontWeight="700" fill="#9a917e" letterSpacing="3" pointerEvents="none">
          {s.boulevard.toUpperCase()}
        </text>
        )}
        {/* compass */}
        <g transform={`translate(${W - 90} 100)`} pointerEvents="none">
          <circle r="30" fill="#fff" opacity="0.85" />
          <path d="M0,-22 L7,4 L0,0 L-7,4 Z" fill="#b08a3e" />
          <text y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4a4436">N</text>
        </g>
      </svg>

      {!big && (
        <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-2xl bg-white/95 shadow-lg ring-1 ring-black/5">
          <button type="button" onClick={() => zoomAt(1.5)} aria-label={s.zoomIn} className="p-2.5 text-ink-800 hover:bg-ink-50">
            <Plus className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => zoomAt(1 / 1.5)} aria-label={s.zoomOut} className="border-t border-ink-100 p-2.5 text-ink-800 hover:bg-ink-50">
            <Minus className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setView(full)} aria-label={s.resetView} className="border-t border-ink-100 p-2.5 text-ink-800 hover:bg-ink-50">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
