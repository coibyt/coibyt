"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { GamePreview } from "@/components/site-game/site-game";
import { GAME_KINDS, GAME_OPENINGS, gameOdds, gameProblem, publicGame, type GameKind, type GameOpening, type GamePrize, type SalonGameConfig } from "@/lib/site-game/config";
import { gameAdminStrings } from "@/lib/site-game/admin-strings";
import { HOLIDAYS, holidayDays } from "@/lib/site-game/holidays";

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";
const LB = "block text-sm font-semibold text-ink-700";
const IN = "mt-1 block min-h-[44px] w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-base font-medium text-ink-900 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 disabled:bg-ink-50";
const PLAIN = "inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50 disabled:opacity-50";
const MAIN = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary-700 px-6 text-sm font-bold text-white hover:bg-primary-800 disabled:opacity-50";

export interface GameEntryRow {
  id: string;
  email: string;
  name: string | null;
  prize: string;
  code: string | null;
  marketingOk: boolean;
  createdAt: string;
  expiresAt: string | null;
  usedAt: string | null;
  /** Who invited this player, if they came through a link. */
  friendOf: string | null;
  /** Friends this player invited: how many spun, how many came to the salon. */
  played: number;
  came: number;
  rewards: { id: string; code: string; percent: number; expiresAt: string; usedAt: string | null }[];
}

const call = async (method: string, body: unknown) => {
  const res = await fetch("/api/business/game", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  return { ok: !!res?.ok, error: ((await res?.json().catch(() => null)) as { error?: string } | null)?.error };
};

/** The salon's prize wheel in the dashboard: on/off, prizes, when it shows. */
export function GameSettings({
  initial,
  on,
  won,
  locale,
  salon,
  hint,
  inVietnam,
  readOnly,
  themeStyle,
}: {
  initial: SalonGameConfig;
  on: boolean;
  won: Record<string, number>;
  locale: string;
  salon: { slug: string; name: string; defaultCurrency: string };
  /** Why visitors don't see it although it is on. */
  hint: "unpublished" | "notNow" | null;
  inVietnam: boolean;
  readOnly: boolean;
  themeStyle: React.CSSProperties;
}) {
  const t = gameAdminStrings(locale);
  const router = useRouter();
  const [c, setC] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (patch: Partial<SalonGameConfig>) => setC((x) => ({ ...x, ...patch }));
  const prize = (i: number, patch: Partial<GamePrize>) => setC((x) => ({ ...x, prizes: x.prizes.map((p, j) => (j === i ? { ...p, ...patch } : p)) }));
  const total = gameOdds(c);
  const problem = gameProblem(c);
  const n = (v: string) => (v === "" ? 0 : Number(v));

  const save = async (next: boolean) => {
    if (next && !on && !window.confirm(t.confirmOn)) return;
    setBusy(true);
    setMsg(null);
    const r = await call("PUT", { on: next, config: c });
    setBusy(false);
    setMsg(r.ok ? { ok: true, text: t.saved } : { ok: false, text: t.why[r.error ?? ""] ?? t.error });
    if (r.ok) router.refresh();
  };

  return (
    <fieldset disabled={readOnly || busy} className="space-y-6">
      <section className={`flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6 ${on ? "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200" : "bg-gradient-to-br from-primary-800 to-[#1f182d] text-white"}`}>
        <div className="max-w-xl">
          <h2 className="text-lg font-extrabold sm:text-xl">{on ? t.onTitle : t.offTitle}</h2>
          <p className={`mt-1 text-[15px] leading-relaxed ${on ? "" : "text-white/80"}`}>{on ? (hint ? t[hint] : t.onText) : t.offText}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <GamePreview game={publicGame(c, salon, locale)} locale={locale} label={t.tryIt} className={PLAIN} style={themeStyle} />
          <button type="button" disabled={!on && !!problem} onClick={() => void save(!on)} className={on ? PLAIN : "inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-5 text-sm font-bold text-[#2f2544] disabled:opacity-50"}>
            {on ? t.turnOff : t.turnOn}
          </button>
        </div>
      </section>

      <section className={CARD}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-ink-900">{t.prizes}</h2>
          <p role="status" className={`text-[15px] font-bold ${Math.abs(total - 100) < 0.001 ? "text-emerald-700" : "text-berry-600"}`}>
            {t.total}: {total.toLocaleString("fi-FI")}%
          </p>
        </div>
        <ul className="mt-4 space-y-3">
          {c.prizes.map((p, i) => (
            <li key={p.id} className={`rounded-2xl p-4 ring-1 ring-ink-100 ${p.on ? "bg-mist-50" : "bg-white opacity-70"}`}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className={`${LB} col-span-2 sm:col-span-1`}>
                  {t.kind}
                  <select value={p.kind} onChange={(e) => prize(i, { kind: e.target.value as GameKind })} className={IN}>
                    {GAME_KINDS.map((k) => (
                      <option key={k} value={k}>
                        {t.kinds[k]}
                      </option>
                    ))}
                  </select>
                </label>
                {p.kind === "gift" ? (
                  <label className={`${LB} col-span-2 sm:col-span-1`}>
                    {t.gift}
                    <input value={p.text} maxLength={60} onChange={(e) => prize(i, { text: e.target.value })} className={IN} />
                  </label>
                ) : p.kind === "none" ? (
                  <span className="hidden sm:block" />
                ) : (
                  <label className={`${LB} col-span-2 sm:col-span-1`}>
                    {p.kind === "percent" ? t.percent : t.amount(salon.defaultCurrency)}
                    <input type="number" inputMode="numeric" min={1} max={p.kind === "percent" ? 100 : undefined} value={p.value || ""} onChange={(e) => prize(i, { value: n(e.target.value) })} className={IN} />
                  </label>
                )}
                <label className={LB}>
                  {t.odds}
                  <input type="number" inputMode="decimal" min={0} max={100} step="0.1" value={p.odds || ""} placeholder="0" onChange={(e) => prize(i, { odds: n(e.target.value) })} className={IN} />
                </label>
                <label className={LB}>
                  {t.stock}
                  <input type="number" inputMode="numeric" min={0} value={p.stock ?? ""} placeholder={t.stockHint} onChange={(e) => prize(i, { stock: e.target.value === "" ? null : n(e.target.value) })} className={IN} />
                </label>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-600">
                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-semibold">
                  <input type="checkbox" checked={p.on} onChange={(e) => prize(i, { on: e.target.checked })} className="h-5 w-5 accent-primary-700" />
                  {t.use}
                </label>
                <span>{t.won(won[p.id] ?? 0)}</span>
                <button type="button" onClick={() => set({ prizes: c.prizes.filter((_, j) => j !== i) })} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-berry-600">
                  <Trash2 className="h-4 w-4" /> {t.remove}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {c.prizes.length < 10 && (
          <button type="button" onClick={() => set({ prizes: [...c.prizes, { id: crypto.randomUUID().slice(0, 8), kind: "percent", value: 10, text: "", odds: 0, stock: null, on: true }] })} className={`${PLAIN} mt-4 gap-1.5`}>
            <Plus className="h-4 w-4" /> {t.add}
          </button>
        )}
      </section>

      <section className={CARD}>
        <h2 className="text-lg font-bold text-ink-900">{t.when}</h2>
        <div className="mt-3 space-y-1 text-[15px] font-semibold text-ink-800">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3">
            <input type="checkbox" checked={c.showTimer} onChange={(e) => set({ showTimer: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
            {t.timer}
          </label>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3">
            <input type="checkbox" checked={c.showExit} onChange={(e) => set({ showExit: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
            {t.exit}
          </label>
        </div>
        <div className="mt-3 grid grid-cols-2 items-end gap-3 sm:grid-cols-4">
          <label className={LB}>
            {t.seconds}
            <input type="number" inputMode="numeric" min={5} max={600} disabled={!c.showTimer} value={c.seconds || ""} onChange={(e) => set({ seconds: n(e.target.value) })} className={IN} />
          </label>
          <label className={LB}>
            {t.valid}
            <input type="number" inputMode="numeric" min={1} max={365} value={c.validDays || ""} onChange={(e) => set({ validDays: n(e.target.value) })} className={IN} />
          </label>
          <label className={LB}>
            {t.from}
            <input type="date" value={c.from} onChange={(e) => set({ from: e.target.value })} className={IN} />
          </label>
          <label className={LB}>
            {t.to}
            <input type="date" value={c.to} onChange={(e) => set({ to: e.target.value })} className={IN} />
          </label>
        </div>
        <p className="mt-2 text-sm text-ink-500">{t.dateHint}</p>
        <label className={`${LB} mt-4`}>
          {t.note}
          <textarea rows={2} maxLength={300} value={c.note} placeholder={t.notePh} onChange={(e) => set({ note: e.target.value })} className={IN} />
        </label>
        <p className="mt-4 rounded-2xl bg-[#fbf6ea] px-4 py-3 text-sm leading-relaxed text-ink-700">
          {t.law}
          {inVietnam && ` ${t.lawVn}`}
        </p>
      </section>

      <HolidayCard c={c} set={set} locale={locale} slug={salon.slug} />
      <InviteCard c={c} set={set} locale={locale} />

      {!readOnly && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" disabled={on && !!problem} onClick={() => void save(on)} className={MAIN}>
            {busy ? t.saving : t.save}
          </button>
          <p role="status" className={`text-sm font-semibold ${msg && !problem ? (msg.ok ? "text-emerald-700" : "text-berry-600") : "text-berry-600"}`}>
            {msg && !(msg.ok && problem) ? msg.text : problem ? t.why[problem] : ""}
          </p>
        </div>
      )}
    </fieldset>
  );
}

/** Holiday looks, how the prize comes out, sound, and the code for the salon's own website. */
function HolidayCard({ c, set, locale, slug }: { c: SalonGameConfig; set: (patch: Partial<SalonGameConfig>) => void; locale: string; slug: string }) {
  const t = gameAdminStrings(locale);
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();
  // This year's days, and next year's for holidays already over.
  const today = new Date().toISOString().slice(0, 10);
  const next = new Map(holidayDays(year + 1).map((r) => [r.id, r]));
  const rows = holidayDays(year).map((r) => (r.to < today ? (next.get(r.id) ?? r) : r)).sort((a, b) => a.from.localeCompare(b.from));
  const day = (d: string) => `${Number(d.slice(8, 10))}.${Number(d.slice(5, 7))}.${d.slice(0, 4) === String(year) ? "" : d.slice(0, 4)}`;
  const name = (n: { vi: string; en: string; fi: string }) => (locale === "vi" ? n.vi : locale === "fi" ? n.fi : n.en);
  const code = `<script src="https://varaaai.com/site-game.js" data-salon="${slug}" async></script>`;
  return (
    <section className={CARD}>
      <h2 className="text-lg font-bold text-ink-900">{t.look}</h2>
      <p className="mt-1 text-sm text-ink-600">{t.lookText}</p>
      <ul className="mt-3 grid gap-1 sm:grid-cols-2">
        {rows.map((r) => {
          const h = HOLIDAYS[r.id];
          return (
            <li key={r.id}>
              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-2 text-[15px] font-semibold text-ink-800 hover:bg-mist-50">
                <input type="checkbox" checked={c.holidays.includes(r.id)} onChange={(e) => set({ holidays: e.target.checked ? [...c.holidays, r.id] : c.holidays.filter((x) => x !== r.id) })} className="h-5 w-5 shrink-0 accent-primary-700" />
                <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm" style={{ background: h.disc.slices[0].fill }}>
                  {h.deco[0]}
                </span>
                <span className="min-w-0 flex-1">{name(h.name)}</span>
                <span className="shrink-0 text-sm font-medium text-ink-500">
                  {day(r.from)} – {day(r.to)}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <label className="mt-3 flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] font-semibold text-ink-800">
        <input type="checkbox" checked={c.holidaysOnly} onChange={(e) => set({ holidaysOnly: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
        {t.holidaysOnly}
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className={LB}>
          {t.opening}
          <select value={c.opening} onChange={(e) => set({ opening: e.target.value as GameOpening })} className={IN}>
            {GAME_OPENINGS.map((o) => (
              <option key={o} value={o}>
                {t.openings[o]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 self-end text-[15px] font-semibold text-ink-800">
          <input type="checkbox" checked={c.sound} onChange={(e) => set({ sound: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
          {t.sound}
        </label>
      </div>
      <h3 className="mt-6 text-base font-bold text-ink-900">{t.embed}</h3>
      <label className={`${LB} mt-2`}>
        {t.bookUrl}
        <input type="url" inputMode="url" maxLength={300} value={c.bookUrl} placeholder={t.bookUrlPh} onChange={(e) => set({ bookUrl: e.target.value.trim() })} className={IN} />
      </label>
      <p className="mt-3 text-sm text-ink-600">{t.embedText}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <code className="min-w-0 flex-1 break-all rounded-xl bg-ink-50 px-3 py-2 font-mono text-xs text-ink-800">{code}</code>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(code).then(() => setCopied(true));
          }}
          className={PLAIN}
        >
          {copied ? t.copied : t.copy}
        </button>
      </div>
    </section>
  );
}

/** Invite friends: a friend counts once their own code is used at the salon. */
function InviteCard({ c, set, locale }: { c: SalonGameConfig; set: (patch: Partial<SalonGameConfig>) => void; locale: string }) {
  const t = gameAdminStrings(locale);
  const n = (v: string) => (v === "" ? 0 : Number(v));
  return (
    <section className={CARD}>
      <h2 className="text-lg font-bold text-ink-900">{t.inviteCard}</h2>
      <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{t.inviteText}</p>
      <label className="mt-3 flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] font-semibold text-ink-800">
        <input type="checkbox" checked={c.invite} onChange={(e) => set({ invite: e.target.checked })} className="h-5 w-5 shrink-0 accent-primary-700" />
        {t.inviteOn}
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className={LB}>
          {t.inviteNeed}
          <input type="number" inputMode="numeric" min={1} max={10} disabled={!c.invite} value={c.inviteNeed || ""} onChange={(e) => set({ inviteNeed: n(e.target.value) })} className={IN} />
        </label>
        <label className={LB}>
          {t.invitePercent}
          <input type="number" inputMode="numeric" min={5} max={50} disabled={!c.invite} value={c.invitePercent || ""} onChange={(e) => set({ invitePercent: n(e.target.value) })} className={IN} />
        </label>
        <label className={LB}>
          {t.inviteMax}
          <input type="number" inputMode="numeric" min={1} max={20} disabled={!c.invite} value={c.inviteMax || ""} onChange={(e) => set({ inviteMax: n(e.target.value) })} className={IN} />
        </label>
      </div>
      <label className={`${LB} mt-3`}>
        {t.homeUrl}
        <input type="url" inputMode="url" maxLength={300} disabled={!c.invite} value={c.homeUrl} placeholder={t.homeUrlPh} onChange={(e) => set({ homeUrl: e.target.value.trim() })} className={IN} />
      </label>
    </section>
  );
}

/** Who has played, with their prize codes; the salon marks a code used here. */
export function GamePlayers({
  rows,
  stats,
  invites,
  top,
  limit,
  locale,
  readOnly,
}: {
  rows: GameEntryRow[];
  stats: [number, number, number, number];
  /** Friends who came in, thank-you codes sent, of those used. */
  invites: [number, number, number] | null;
  top: { name: string; count: number }[];
  limit: number;
  locale: string;
  readOnly: boolean;
}) {
  const t = gameAdminStrings(locale);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const find = q.trim().toLowerCase();
  const list = find ? rows.filter((r) => [r.code, r.name, r.email, ...r.rewards.map((w) => w.code)].some((x) => x?.toLowerCase().includes(find))) : rows;
  const day = (d: string) => new Date(d).toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB");
  const act = async (id: string, method: string, body: unknown) => {
    setBusy(id);
    const r = await call(method, body);
    setBusy(null);
    setError(!r.ok);
    router.refresh();
  };

  return (
    <section className={CARD}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-ink-900">{t.players}</h2>
          <p className="mt-0.5 text-sm text-ink-600">{t.stats(...stats)}</p>
          {invites && <p className="mt-0.5 text-sm text-ink-600">{t.inviteStats(...invites)}</p>}
        </div>
        {rows.length > 0 && (
          <a href="/api/business/game/export" download className={PLAIN}>
            {t.csv}
          </a>
        )}
      </div>
      <p className="mt-2 text-sm text-ink-500">{t.mailNote}</p>
      {top.length > 0 && (
        <div className="mt-3 rounded-2xl bg-[#fbf6ea] px-4 py-3">
          <p className="text-sm font-bold text-ink-800">{t.top}</p>
          <ol className="mt-1 list-decimal pl-5 text-sm text-ink-700">
            {top.map((x, i) => (
              <li key={i}>
                {x.name}: {x.count}
              </li>
            ))}
          </ol>
        </div>
      )}
      {rows.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-mist-50 px-4 py-6 text-center text-ink-600">{t.empty}</p>
      ) : (
        <>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} className={`${IN} mt-4`} />
          {error && (
            <p role="alert" className="mt-2 text-sm font-semibold text-berry-600">
              {t.error}
            </p>
          )}
          <ul className="mt-3 divide-y divide-ink-100">
            {list.map((r) => {
              const expired = !!r.expiresAt && new Date(r.expiresAt) < new Date();
              return (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink-900">
                      {r.prize}
                      {r.code && <span className="ml-2 font-mono text-sm text-primary-700">{r.code}</span>}
                    </p>
                    <p className="break-all text-sm text-ink-600">
                      {[r.name, r.email].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-xs text-ink-500">
                      {[day(r.createdAt), r.usedAt ? t.used(day(r.usedAt)) : r.code && r.expiresAt ? (expired ? t.expired : t.until(day(r.expiresAt))) : null, r.marketingOk ? t.offers : null, r.friendOf ? t.friendOf(r.friendOf) : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {r.played > 0 && <p className="text-xs font-semibold text-primary-700">{t.friends(r.came, r.played)}</p>}
                    {r.rewards.map((w) => (
                      <div key={w.id} className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-semibold text-ink-800">{t.reward(w.percent)}</span>
                        <span className="font-mono text-primary-700">{w.code}</span>
                        <span className="text-xs text-ink-500">{w.usedAt ? t.used(day(w.usedAt)) : new Date(w.expiresAt) < new Date() ? t.expired : t.until(day(w.expiresAt))}</span>
                        {!readOnly && (
                          <button type="button" disabled={busy === w.id} onClick={() => void act(w.id, "PATCH", { rewardId: w.id, used: !w.usedAt })} className="min-h-[36px] rounded-full px-3 text-xs font-bold text-primary-700 ring-1 ring-primary-200">
                            {w.usedAt ? t.undo : t.markUsed}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {!readOnly && (
                    <div className="flex items-center gap-1">
                      {r.code && (
                        <button type="button" disabled={busy === r.id} onClick={() => void act(r.id, "PATCH", { id: r.id, used: !r.usedAt })} className={PLAIN}>
                          {r.usedAt ? t.undo : t.markUsed}
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={busy === r.id}
                        aria-label={t.del}
                        title={t.del}
                        onClick={() => {
                          if (window.confirm(t.confirmDel(r.email))) void act(r.id, "DELETE", { id: r.id });
                        }}
                        className="grid h-11 w-11 place-items-center rounded-full text-ink-400 hover:bg-ink-50 hover:text-berry-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {list.length === 0 && <p className="py-6 text-center text-ink-600">{t.none}</p>}
          {rows.length >= limit && <p className="mt-2 text-sm text-ink-500">{t.last(limit)}</p>}
        </>
      )}
    </section>
  );
}
