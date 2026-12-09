"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Activity, BadgeCheck, Building2, Calculator, Filter, Loader2, LogIn, MonitorPlay, Settings2, PartyPopper, RotateCcw, ShoppingBag, UserRound, Wallet } from "lucide-react";
import { DEMO_SALES } from "@/lib/estate/marlowe";
import { shortMoney } from "@/lib/estate/money";
import { estateStrings } from "@/lib/estate/strings";
import type { Actor, EstateLocale, EstateRole, EventView, LotView, ProjectData, Zone } from "@/lib/estate/types";
import { MasterPlan, STATUS_COLOR } from "./master-plan";
import { Countdown, LotPanel, StatusPill } from "./lot-panel";

type State = { lots: LotView[]; events: EventView[]; zones: Zone[]; actor: Actor; now: string };

const ROLE_ICON: Record<EstateRole, typeof UserRound> = { CUSTOMER: UserRound, SALES: ShoppingBag, ACCOUNTANT: Calculator, OWNER: Building2 };
const PRICE_BUCKETS = [
  [0, 5e9],
  [5e9, 8e9],
  [8e9, 12e9],
  [12e9, 1e13],
] as const;
const AREA_BUCKETS = [
  [0, 130],
  [130, 200],
  [200, 1e4],
] as const;

/** The live inventory: role switch (demo), filters, master plan, the lot
 * panel and each role's work list. Polls the server every 3 seconds. */
export function EstatePortal({
  slug,
  plan,
  initial,
  locale,
  isDemo,
  pro = true,
  team,
}: {
  slug: string;
  plan: ProjectData;
  initial: State;
  locale: EstateLocale;
  isDemo: boolean;
  /** Free projects: no LED screen, VietQR or slip. */
  pro?: boolean;
  /** Real projects: where the team signs in and the developer manages. */
  team?: { signIn: string; manage: string; signInLabel: string; manageLabel: string };
}) {
  const s = estateStrings(locale);
  const [state, setState] = useState<State>(initial);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ text: string; tone: "ok" | "bad" | "party" } | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [skew, setSkew] = useState(0);
  const [roleBusy, setRoleBusy] = useState(false);
  const [f, setF] = useState({ zone: "", free: false, price: -1, area: -1, facing: "" });
  const [pct, setPct] = useState<Record<string, string>>({});
  const prevSold = useRef(new Set(initial.lots.filter((l) => l.status === "SOLD").map((l) => l.id)));
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((text: string, tone: "ok" | "bad" | "party" = "ok") => {
    setToast({ text, tone });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/estate/${slug}/state`, { cache: "no-store" }).catch(() => null);
    if (!res?.ok) return;
    const next = (await res.json()) as State;
    setSkew(new Date(next.now).getTime() - Date.now());
    // Celebrate lots that turned red since the last look.
    const sold = next.lots.filter((l) => l.status === "SOLD" && !prevSold.current.has(l.id));
    if (sold.length && sold.length < 5) say(`🎉 ${s.ev.SOLD} ${sold.map((l) => l.code).join(", ")}`, "party");
    prevSold.current = new Set(next.lots.filter((l) => l.status === "SOLD").map((l) => l.id));
    setState(next);
  }, [slug, s, say]);

  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, 3000);
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(t);
      clearInterval(tick);
    };
  }, [refresh]);

  const act = useCallback(
    async (body: Record<string, unknown> | FormData) => {
      const res = await fetch(`/api/estate/${slug}/action`, {
        method: "POST",
        ...(body instanceof FormData ? { body } : { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } }),
      }).catch(() => null);
      const j = res ? await res.json().catch(() => ({})) : {};
      if (!res?.ok) {
        const e = s.errors;
        const msg =
          j.error === "DUPLICATE" ? e.DUPLICATE(j.salesName ?? "?", j.code ?? "?") : j.error === "TOO_MANY_HOLDS" ? e.TOO_MANY_HOLDS(j.max ?? 3) : ((e as Record<string, unknown>)[j.error] as string) ?? e.GENERIC;
        say(typeof msg === "string" ? msg : e.GENERIC, "bad");
        await refresh();
        return false;
      }
      await refresh();
      return true;
    },
    [slug, s, say, refresh],
  );

  async function pickRole(role: EstateRole, salesId?: string) {
    setRoleBusy(true);
    await act({ action: "role", role, salesId });
    setRoleBusy(false);
  }

  const zones = state.zones;
  const zoneOf = useMemo(() => new Map(zones.map((z) => [z.key, z])), [zones]);
  const actor = state.actor;
  const lots = state.lots;
  const selected = lots.find((l) => l.id === selectedId) ?? null;
  const clock = now + skew;

  const match = useCallback(
    (l: LotView) => {
      if (f.zone && l.zone !== f.zone) return false;
      if (f.free && (l.status !== "AVAILABLE" || zoneOf.get(l.zone)?.open === false)) return false;
      if (f.price >= 0 && (l.price < PRICE_BUCKETS[f.price][0] || l.price >= PRICE_BUCKETS[f.price][1])) return false;
      if (f.area >= 0 && (l.area < AREA_BUCKETS[f.area][0] || l.area >= AREA_BUCKETS[f.area][1])) return false;
      if (f.facing && l.facing !== f.facing) return false;
      return true;
    },
    [f, zoneOf],
  );
  const filtering = !!(f.zone || f.free || f.price >= 0 || f.area >= 0 || f.facing);
  const matched = useMemo(() => lots.filter(match).length, [lots, match]);

  const counts = useMemo(() => {
    const c = { AVAILABLE: 0, HOLD: 0, PENDING: 0, SOLD: 0, LOCKED: 0 };
    for (const l of lots) {
      if (zoneOf.get(l.zone)?.open === false && l.status !== "SOLD") c.LOCKED++;
      else c[l.status]++;
    }
    return c;
  }, [lots, zoneOf]);

  // Lots not drawn on the plan yet are still sold from a list.
  const unplaced = lots.filter((l) => !(l.w > 0 && l.h > 0));
  const myDeals = lots.filter((l) => actor.role === "SALES" && l.salesId === actor.id && l.status !== "AVAILABLE");
  const pending = lots.filter((l) => l.status === "PENDING");

  const sel = "rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary-400";
  const money = (n: number) => shortMoney(n, locale);

  return (
    <div id="plan" className="scroll-mt-4">
      {/* role bar */}
      {isDemo && (
        <div className="mb-4 rounded-3xl bg-ink-900 p-3 text-white shadow-xl sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{s.roleTitle}</p>
            {roleBusy && <Loader2 className="h-4 w-4 animate-spin text-white/60" />}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(["CUSTOMER", "SALES", "ACCOUNTANT", "OWNER"] as EstateRole[]).map((r) => {
              const Icon = ROLE_ICON[r];
              const on = actor.role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => pickRole(r)}
                  disabled={roleBusy}
                  className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-sm font-bold transition ${on ? "bg-[#e8d3a6] text-ink-900" : "bg-white/10 text-white hover:bg-white/15"}`}
                >
                  <Icon className="h-4 w-4 shrink-0" /> {s.roles[r]}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-white/70">{s.roleHint[actor.role]}</p>
          {actor.role === "SALES" && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/60">{s.pickSales}:</span>
              {DEMO_SALES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => pickRole("SALES", p.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${actor.id === p.id ? "bg-white text-ink-900" : "bg-white/10 text-white"}`}
                >
                  {p.name.replace(/^Sales /, "")}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {!isDemo && team && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ink-900 px-4 py-3 text-sm text-white">
          {actor.role === "CUSTOMER" ? (
            <>
              <span className="text-white/70">{s.roleHint.CUSTOMER}</span>
              <a href={team.signIn} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold">
                <LogIn className="h-3.5 w-3.5" /> {team.signInLabel}
              </a>
            </>
          ) : (
            <>
              <span className="flex items-center gap-2 font-bold">
                {(() => {
                  const Icon = ROLE_ICON[actor.role];
                  return <Icon className="h-4 w-4 text-[#e8d3a6]" />;
                })()}
                {actor.name} · {s.roles[actor.role]}
              </span>
              {actor.role === "OWNER" && (
                <a href={team.manage} className="inline-flex items-center gap-1.5 rounded-full bg-[#e8d3a6] px-3 py-1.5 text-xs font-bold text-ink-900">
                  <Settings2 className="h-3.5 w-3.5" /> {team.manageLabel}
                </a>
              )}
            </>
          )}
        </div>
      )}

      {/* legend */}
      <div className="mb-3 flex flex-wrap gap-2">
        {(["AVAILABLE", "HOLD", "PENDING", "SOLD", "LOCKED"] as const).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm ring-1 ring-ink-100">
            <span className="h-3 w-3 rounded" style={{ background: STATUS_COLOR[k] }} />
            {s.status[k]} <b className="tabular-nums text-ink-900">{counts[k]}</b>
          </span>
        ))}
      </div>

      {/* filters */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-ink-100">
        <Filter className="ml-1 h-4 w-4 text-ink-400" />
        <label className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${f.free ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-800"}`}>
          <input type="checkbox" className="hidden" checked={f.free} onChange={(e) => setF({ ...f, free: e.target.checked })} />
          {s.onlyFree}
        </label>
        <select value={f.zone} onChange={(e) => setF({ ...f, zone: e.target.value })} className={sel} aria-label={s.allZones}>
          <option value="">{s.allZones}</option>
          {zones.map((z) => (
            <option key={z.key} value={z.key}>
              {z.name}
            </option>
          ))}
        </select>
        <select value={f.price} onChange={(e) => setF({ ...f, price: Number(e.target.value) })} className={sel} aria-label={s.price}>
          <option value={-1}>
            {s.price}: {s.any}
          </option>
          {PRICE_BUCKETS.map(([a, b], i) => (
            <option key={i} value={i}>
              {i === 0 ? `< ${money(b)}` : i === PRICE_BUCKETS.length - 1 ? `> ${money(a)}` : `${money(a)} – ${money(b)}`}
            </option>
          ))}
        </select>
        <select value={f.area} onChange={(e) => setF({ ...f, area: Number(e.target.value) })} className={sel} aria-label={s.area}>
          <option value={-1}>
            {s.area}: {s.any}
          </option>
          {AREA_BUCKETS.map(([a, b], i) => (
            <option key={i} value={i}>
              {i === 0 ? `< ${b} m²` : i === AREA_BUCKETS.length - 1 ? `> ${a} m²` : `${a}–${b} m²`}
            </option>
          ))}
        </select>
        <select value={f.facing} onChange={(e) => setF({ ...f, facing: e.target.value })} className={sel} aria-label={s.facing}>
          <option value="">
            {s.facing}: {s.any}
          </option>
          {(["N", "S"] as const).map((k) => (
            <option key={k} value={k}>
              {s.facings[k]}
            </option>
          ))}
        </select>
        {filtering && (
          <span className="ml-auto pr-2 text-xs font-semibold text-ink-500">
            {matched} {s.found}
          </span>
        )}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <MasterPlan plan={plan} lots={lots} zones={zones} match={filtering ? match : undefined} selectedId={selectedId} onSelect={(l) => setSelectedId(l.id)} s={s} />
          {unplaced.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5 rounded-3xl bg-white p-3 shadow-sm ring-1 ring-ink-100">
              {unplaced.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSelectedId(l.id)}
                  className={`rounded-lg px-2 py-1 text-xs font-bold text-white ${selectedId === l.id ? "ring-2 ring-ink-900 ring-offset-1" : ""}`}
                  style={{ background: zoneOf.get(l.zone)?.open === false && l.status !== "SOLD" ? "#9a917e" : STATUS_COLOR[l.status], opacity: filtering && !match(l) ? 0.2 : 1 }}
                >
                  {l.code}
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="grid content-start gap-4 md:grid-cols-2 xl:sticky xl:top-4 xl:block xl:max-h-[calc(100vh-2rem)] xl:space-y-4 xl:self-start xl:overflow-y-auto">
          {selected ? (
            <div className="fixed inset-x-0 bottom-0 z-40 mx-auto max-h-[82vh] max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-[0_-20px_60px_rgba(0,0,0,.25)] xl:static xl:max-h-none xl:max-w-none xl:rounded-3xl xl:shadow-sm xl:ring-1 xl:ring-ink-100">
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink-200 xl:hidden" />
              <LotPanel lot={selected} zone={zoneOf.get(selected.zone)} plan={plan} actor={actor} slug={slug} locale={locale} s={s} now={clock} act={act} onClose={() => setSelectedId(null)} pro={pro} />
            </div>
          ) : null}

          {/* sales: my deals */}
          {actor.role === "SALES" && (
            <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
              <h3 className="flex items-center gap-2 font-bold text-ink-900">
                <Wallet className="h-5 w-5 text-primary-600" /> {s.myDeals}
              </h3>
              {myDeals.length === 0 && <p className="mt-2 text-sm text-ink-500">{s.noDeals}</p>}
              <ul className="mt-3 space-y-2">
                {myDeals.map((l) => (
                  <li key={l.id}>
                    <button type="button" onClick={() => setSelectedId(l.id)} className="flex w-full items-center justify-between gap-2 rounded-2xl bg-ink-50/70 px-3 py-2.5 text-left text-sm hover:bg-ink-100">
                      <span>
                        <b>{l.code}</b> <span className="text-ink-500">· {l.customerName}</span>
                      </span>
                      {l.status === "HOLD" && l.holdUntil ? <Countdown until={l.holdUntil} s={s} now={clock} /> : <StatusPill status={l.status} s={s} />}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* accountant: approvals */}
          {(actor.role === "ACCOUNTANT" || actor.role === "OWNER") && (
            <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
              <h3 className="flex items-center gap-2 font-bold text-ink-900">
                <BadgeCheck className="h-5 w-5 text-orange-500" /> {s.approvals}
                <span className="ml-auto rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-800">{pending.length}</span>
              </h3>
              {pending.length === 0 && <p className="mt-2 text-sm text-ink-500">{s.noApprovals}</p>}
              <ul className="mt-3 space-y-2">
                {pending.map((l) => (
                  <li key={l.id}>
                    <button type="button" onClick={() => setSelectedId(l.id)} className="flex w-full items-center justify-between gap-2 rounded-2xl bg-orange-50/70 px-3 py-2.5 text-left text-sm hover:bg-orange-100">
                      <span className="min-w-0 truncate">
                        <b>{l.code}</b> <span className="text-ink-500">· {l.salesName}</span>
                      </span>
                      <b className="shrink-0 text-xs">{money(plan.deposit[l.kind])}</b>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* developer: zones and prices */}
          {actor.role === "OWNER" && (
            <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
              <h3 className="flex items-center gap-2 font-bold text-ink-900">
                <Building2 className="h-5 w-5 text-[#b08a3e]" /> {s.zonesTitle}
              </h3>
              <ul className="mt-3 space-y-3">
                {zones.map((z) => (
                  <li key={z.key} className="rounded-2xl border border-ink-100 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-semibold">
                        <span className="h-3 w-3 rounded-full" style={{ background: z.color }} /> {z.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => act({ action: "zone", zone: z.key, open: !z.open })}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${z.open ? "border border-ink-200 text-ink-700" : "bg-emerald-600 text-white"}`}
                      >
                        {z.open ? s.closeZone : s.openZone}
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className="text-ink-500">{s.priceAdjust}</span>
                      <input
                        type="number"
                        step="0.5"
                        value={pct[z.key] ?? String(z.priceAdjust)}
                        onChange={(e) => setPct((p) => ({ ...p, [z.key]: e.target.value }))}
                        className="w-16 rounded-lg border border-ink-200 px-2 py-1 text-right"
                      />
                      %
                      <button type="button" onClick={() => act({ action: "price", zone: z.key, pct: Number(pct[z.key] ?? z.priceAdjust) })} className="rounded-full bg-ink-900 px-3 py-1 font-bold text-white">
                        {s.apply}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              {isDemo && (
                <button type="button" onClick={() => act({ action: "reset" })} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-800">
                  <RotateCcw className="h-3.5 w-3.5" /> {s.resetDemo}
                </button>
              )}
            </section>
          )}

          {/* activity */}
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
            <h3 className="flex items-center gap-2 font-bold text-ink-900">
              <Activity className="h-5 w-5 text-primary-600" /> {s.activity}
              <span className="ml-auto h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            </h3>
            {state.events.length === 0 && <p className="mt-2 text-sm text-ink-500">{s.noActivity}</p>}
            <ul className="mt-3 space-y-2 text-sm">
              {state.events.slice(0, 12).map((e) => (
                <li key={e.id} className="flex gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: e.type === "SOLD" ? STATUS_COLOR.SOLD : e.type === "HOLD" ? STATUS_COLOR.HOLD : e.type === "UPLOAD" ? STATUS_COLOR.PENDING : "#9a917e" }} />
                  <span className="min-w-0 text-ink-700">
                    {eventLine(e, s)}
                    <span className="block text-[11px] text-ink-400">{new Date(e.at).toLocaleTimeString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                  </span>
                </li>
              ))}
            </ul>
            {pro && (
              <a href={`/estate/${slug}/live?locale=${locale}`} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-bold text-white">
                <MonitorPlay className="h-4 w-4" /> {s.liveScreen}
              </a>
            )}
          </section>
        </aside>
      </div>

      {toast && (
        <div
          className={`fixed left-1/2 top-4 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold shadow-2xl ${
            toast.tone === "bad" ? "bg-berry-600 text-white" : toast.tone === "party" ? "bg-[#1d1a24] text-[#e8d3a6]" : "bg-emerald-600 text-white"
          }`}
        >
          {toast.tone === "party" && <PartyPopper className="h-5 w-5" />} {toast.text}
        </div>
      )}
    </div>
  );
}

export function eventLine(e: EventView, s: ReturnType<typeof estateStrings>) {
  const verb = s.ev[e.type] ?? e.type;
  if (e.type === "SOLD") return `${verb} ${e.lotCode}${e.detail ? ` · ${e.detail}` : ""}`;
  if (e.type === "EXPIRE" || e.type === "REJECT" || e.type === "LOCK" || e.type === "UNLOCK") return `${verb} ${e.lotCode}`;
  if (e.type === "OPEN_ZONE" || e.type === "CLOSE_ZONE" || e.type === "PRICE") return `${verb}: ${e.detail ?? ""}`;
  if (!e.actor) {
    const st = e.type === "HOLD" ? s.status.HOLD : e.type === "UPLOAD" ? s.status.PENDING : s.status.AVAILABLE;
    return `${s.lot} ${e.lotCode} · ${st}`;
  }
  return `${e.actor} ${verb} ${e.lotCode}`;
}
