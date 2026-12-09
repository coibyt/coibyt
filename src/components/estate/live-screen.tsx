"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Expand, PartyPopper } from "lucide-react";
import { estateStrings } from "@/lib/estate/strings";
import type { EstateLocale, EventView, LotView, ProjectData, Zone } from "@/lib/estate/types";
import { MasterPlan, STATUS_COLOR } from "./master-plan";

type State = { lots: LotView[]; events: EventView[]; zones: Zone[] };
const CONFETTI = ["#e8d3a6", "#b08a3e", "#d43f3a", "#1f9d68", "#ffffff", "#f1c232"];

/** The big screen in the launch hall: the plan with no buttons, the running
 * totals, and a celebration for every lot that is sold. */
export function LiveScreen({ slug, name, plan, initial, locale }: { slug: string; name: string; plan: ProjectData; initial: State; locale: EstateLocale }) {
  const s = estateStrings(locale);
  const [state, setState] = useState(initial);
  const [party, setParty] = useState<EventView | null>(null);
  const seen = useRef(new Set(initial.events.map((e) => e.id)));
  const queue = useRef<EventView[]>([]);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/estate/${slug}/state`, { cache: "no-store" }).catch(() => null);
    if (!res?.ok) return;
    const next = (await res.json()) as State;
    const fresh = next.events.filter((e) => !seen.current.has(e.id)).reverse();
    for (const e of fresh) {
      seen.current.add(e.id);
      if (e.type === "SOLD") queue.current.push(e);
    }
    setState(next);
  }, [slug]);

  useEffect(() => {
    const t = setInterval(refresh, 2500);
    return () => clearInterval(t);
  }, [refresh]);

  // Show one celebration at a time, each for 6 seconds.
  const showing = useRef(false);
  useEffect(() => {
    const t = setInterval(() => {
      if (showing.current || !queue.current.length) return;
      showing.current = true;
      setParty(queue.current.shift() ?? null);
    }, 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!party) return;
    const t = setTimeout(() => {
      showing.current = false;
      setParty(null);
    }, 6000);
    return () => clearTimeout(t);
  }, [party]);

  const open = new Map(state.zones.map((z) => [z.key, z.open]));
  const sold = state.lots.filter((l) => l.status === "SOLD").length;
  const holding = state.lots.filter((l) => l.status === "HOLD" || l.status === "PENDING").length;
  const left = state.lots.filter((l) => l.status === "AVAILABLE" && open.get(l.zone) !== false).length;
  const pct = Math.round((sold / state.lots.length) * 100);
  const sales = state.events.filter((e) => e.type === "SOLD").slice(0, 7);
  const partyLot = party ? state.lots.find((l) => l.code === party.lotCode) : null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#141119] p-4 text-white sm:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(176,138,62,.25),transparent_60%)]" />
      <header className="relative flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#e8d3a6]">{s.live.title}</p>
          <h1 className="font-serif text-4xl font-bold sm:text-5xl">{name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" /> LIVE
          </span>
          <button type="button" onClick={() => document.documentElement.requestFullscreen?.()} className="estate-noprint flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20">
            <Expand className="h-4 w-4" /> {s.live.fullscreen}
          </button>
        </div>
      </header>

      <div className="relative mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <MasterPlan plan={plan} lots={state.lots} zones={state.zones} s={s} big />
        <aside className="space-y-4">
          <div className="grid grid-cols-3 gap-3 xl:grid-cols-1">
            {[
              [s.live.sold, sold, STATUS_COLOR.SOLD],
              [s.live.left, left, STATUS_COLOR.AVAILABLE],
              [s.live.holding, holding, STATUS_COLOR.HOLD],
            ].map(([k, v, c]) => (
              <div key={k as string} className="rounded-3xl bg-white/[.06] p-4 ring-1 ring-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-white/60">{k}</p>
                <p className="font-serif text-5xl font-bold tabular-nums" style={{ color: c as string }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-white/[.06] p-4 ring-1 ring-white/10">
            <div className="flex items-end justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-white/60">{s.soldPct}</p>
              <p className="font-serif text-3xl font-bold text-[#e8d3a6]">{pct}%</p>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-[#b08a3e] to-[#e8d3a6] transition-all duration-1000" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <ul className="space-y-2">
            {sales.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-2 rounded-2xl bg-white/[.06] px-4 py-3 ring-1 ring-white/10">
                <span className="font-bold">{e.lotCode}</span>
                <span className="text-sm text-white/70">{e.detail}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {party && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          {Array.from({ length: 70 }).map((_, i) => (
            <span
              key={`${party.id}${i}`}
              className="estate-confetti"
              style={{ left: `${(i * 37) % 100}%`, background: CONFETTI[i % CONFETTI.length], animationDelay: `${(i % 14) * 0.12}s` }}
            />
          ))}
          <div className="estate-pop mx-4 max-w-3xl rounded-[2.5rem] bg-gradient-to-br from-[#2a2233] to-[#141119] px-10 py-12 text-center ring-2 ring-[#e8d3a6]/60">
            <PartyPopper className="mx-auto h-14 w-14 text-[#e8d3a6]" />
            <p className="mt-4 text-xl uppercase tracking-[0.3em] text-[#e8d3a6]">{s.live.congrats}</p>
            <p className="mt-3 font-serif text-5xl font-bold sm:text-6xl">{party.detail ?? s.aCustomer}</p>
            <p className="mt-4 text-2xl text-white/80">{s.live.owns}</p>
            <p className="mt-2 font-serif text-7xl font-bold text-[#e8d3a6] sm:text-8xl">{party.lotCode}</p>
            {partyLot && (
              <p className="mt-4 text-lg text-white/70">
                {s.kinds[partyLot.kind]} · {partyLot.area} m² · {state.zones.find((z) => z.key === partyLot.zone)?.name}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
