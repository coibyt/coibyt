"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft, ArrowUpRight, Check, Copy, Crown, Link2, Loader2, Plus, Trash2 } from "lucide-react";
import { manageStrings, type ManageStrings } from "@/lib/estate/manage-strings";
import { ESTATE_FREE_LIMITS, ESTATE_PRICES, VN_BANKS, staffUrl, type EstateTier } from "@/lib/estate/plan";
import { fullMoney } from "@/lib/estate/money";
import type { EstateLocale, ProjectData } from "@/lib/estate/types";
import { LotsImport, type ManagedLot } from "./lots-import";
import { PlanDrawer } from "./plan-drawer";

export type Member = { userId: string; role: string; name: string; email: string; me: boolean };
type Project = { id: string; slug: string; name: string; published: boolean; tier: EstateTier; planUntil: string | null };
type Pay = { bankName: string; account: string; holder: string; note: string } | null;

const TABS = ["info", "lots", "map", "team", "plan"] as const;
type Tab = (typeof TABS)[number];

export const field = "w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b08a3e]";
export const card = "rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-6";

export function ProjectManager({
  locale,
  initialTab,
  project,
  plan: initialPlan,
  lots: initialLots,
  members,
  pay,
  payQr,
}: {
  locale: EstateLocale;
  initialTab?: string;
  project: Project;
  plan: ProjectData;
  lots: ManagedLot[];
  members: Member[];
  pay: Pay;
  payQr: { month: string; year: string } | null;
}) {
  const m = manageStrings(locale);
  const [tab, setTab] = useState<Tab>(TABS.includes(initialTab as Tab) ? (initialTab as Tab) : initialLots.length ? "map" : "info");
  const [plan, setPlan] = useState(initialPlan);
  const [lots, setLots] = useState(initialLots);
  const pro = project.tier !== "FREE";
  const q = `?locale=${locale}`;

  function go(t: Tab) {
    setTab(t);
    const u = new URL(window.location.href);
    u.searchParams.set("tab", t);
    window.history.replaceState(null, "", u.toString());
  }

  async function reloadLots() {
    const res = await fetch(`/api/estate/projects/${project.slug}/lots`, { cache: "no-store" }).catch(() => null);
    if (res?.ok) setLots(((await res.json()) as { lots: ManagedLot[] }).lots);
  }

  return (
    <div>
      <Link href={`/estate/dashboard${q}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" /> {m.backToProjects}
      </Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">{project.name}</h1>
          <p className="mt-1 text-sm text-ink-500">
            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${pro ? "bg-[#fbf6ea] text-[#8a6a2b] ring-1 ring-[#e8d3a6]" : "bg-ink-100 text-ink-700"}`}>{m.tier[project.tier]}</span>
            {project.planUntil && pro && (
              <span className="ml-2">
                {m.until} {new Date(project.planUntil).toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB")}
              </span>
            )}
          </p>
        </div>
        <Link href={`/estate/${project.slug}${q}#plan`} target="_blank" className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-4 py-2 text-sm font-bold text-white">
          {m.viewPage} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <nav className="sticky top-0 z-20 -mx-4 mt-5 flex gap-1 overflow-x-auto bg-[#f7f4ee]/95 px-4 py-2 backdrop-blur sm:mx-0 sm:px-0">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => go(t)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${tab === t ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-ink-100"}`}
          >
            {m.tabs[t]}
            {t === "lots" && <span className="ml-1.5 text-xs opacity-60">{lots.length}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-4">
        {tab === "info" && <InfoTab m={m} project={project} plan={plan} onSaved={setPlan} />}
        {tab === "lots" && <LotsImport m={m} slug={project.slug} plan={plan} lots={lots} pro={pro} locale={locale} onChanged={reloadLots} />}
        {tab === "map" && <PlanDrawer m={m} slug={project.slug} plan={plan} lots={lots} onPlan={setPlan} onLots={setLots} goLots={() => go("lots")} />}
        {tab === "team" && <TeamTab m={m} slug={project.slug} plan={plan} members={members} pro={pro} />}
        {tab === "plan" && <PlanTab m={m} locale={locale} project={project} pay={pay} payQr={payQr} />}
      </div>
    </div>
  );
}

function useSaver() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "bad">("idle");
  const [msg, setMsg] = useState("");
  async function run(fn: () => Promise<Response | null>, errText: (e: string) => string) {
    setState("busy");
    const res = await fn().catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setState("ok");
      setTimeout(() => setState("idle"), 2500);
      return j;
    }
    setState("bad");
    setMsg(errText(j.error ?? ""));
    return null;
  }
  return { state, msg, run };
}

function SaveButton({ m, state, msg }: { m: ManageStrings; state: string; msg: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="submit" disabled={state === "busy"} className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-bold text-white disabled:opacity-60">
        {state === "busy" ? <Loader2 className="h-4 w-4 animate-spin" /> : state === "ok" ? <Check className="h-4 w-4" /> : null}
        {state === "ok" ? m.saved : m.save}
      </button>
      {state === "bad" && <span className="text-sm font-semibold text-berry-600">{msg}</span>}
    </div>
  );
}

function Label({ text, children, className = "" }: { text: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-semibold text-ink-600">{text}</span>
      {children}
    </label>
  );
}

function InfoTab({ m, project, plan, onSaved }: { m: ManageStrings; project: Project; plan: ProjectData; onSaved: (p: ProjectData) => void }) {
  const [f, setF] = useState({
    name: project.name,
    published: project.published,
    tagline: plan.tagline.vi,
    intro: plan.intro.vi,
    location: plan.location.vi,
    developer: plan.developer,
    totalArea: plan.totalArea,
    handover: plan.handover.vi,
    legal: plan.legal.vi,
    holdMinutes: String(plan.holdMinutes),
    deposit: { VILLA: String(plan.deposit.VILLA), TOWNHOUSE: String(plan.deposit.TOWNHOUSE), SHOPHOUSE: String(plan.deposit.SHOPHOUSE) },
    fast: String(plan.discounts.fast),
    multi: String(plan.discounts.multi),
    bank: { bin: plan.bank.bin, account: plan.bank.account, holder: plan.bank.holder },
    contact: { phone: plan.contact?.phone ?? "", zalo: plan.contact?.zalo ?? "" },
    zones: plan.zones.map((z) => ({ key: z.key, name: z.name, kind: z.kind as string, open: z.open })),
  });
  const save = useSaver();
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((o) => ({ ...o, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = {
      ...f,
      holdMinutes: Number(f.holdMinutes),
      deposit: { VILLA: Number(f.deposit.VILLA), TOWNHOUSE: Number(f.deposit.TOWNHOUSE), SHOPHOUSE: Number(f.deposit.SHOPHOUSE) },
      discounts: { fast: Number(f.fast), multi: Number(f.multi) },
    };
    const ok = await save.run(
      () => fetch(`/api/estate/projects/${project.slug}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
      () => m.error,
    );
    if (ok) {
      const all3 = (v: string) => ({ vi: v, en: v, fi: v });
      onSaved({
        ...plan,
        tagline: all3(f.tagline),
        intro: all3(f.intro),
        location: all3(f.location),
        developer: f.developer,
        totalArea: f.totalArea,
        handover: all3(f.handover),
        legal: all3(f.legal),
        zones: f.zones.filter((z) => z.name.trim()).map((z, i) => ({ ...(plan.zones.find((o) => o.key === z.key) ?? plan.zones[0]), key: z.key || `Z${i + 1}`, name: z.name, kind: z.kind as "VILLA", open: z.open })),
      });
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <section className={card}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Label text={m.name} className="sm:col-span-2">
            <input value={f.name} onChange={(e) => set("name", e.target.value)} className={field} required minLength={2} maxLength={120} />
          </Label>
          <Label text={m.tagline} className="sm:col-span-2">
            <input value={f.tagline} onChange={(e) => set("tagline", e.target.value)} className={field} maxLength={160} />
          </Label>
          <Label text={m.intro} className="sm:col-span-2">
            <textarea value={f.intro} onChange={(e) => set("intro", e.target.value)} rows={4} className={field} maxLength={1500} />
          </Label>
          <Label text={m.location}>
            <input value={f.location} onChange={(e) => set("location", e.target.value)} className={field} />
          </Label>
          <Label text={m.developer}>
            <input value={f.developer} onChange={(e) => set("developer", e.target.value)} className={field} />
          </Label>
          <Label text={m.totalArea}>
            <input value={f.totalArea} onChange={(e) => set("totalArea", e.target.value)} className={field} />
          </Label>
          <Label text={m.handover}>
            <input value={f.handover} onChange={(e) => set("handover", e.target.value)} className={field} />
          </Label>
          <Label text={m.legal} className="sm:col-span-2">
            <input value={f.legal} onChange={(e) => set("legal", e.target.value)} className={field} />
          </Label>
        </div>
        <label className="mt-4 flex items-start gap-3 rounded-2xl bg-ink-50 p-3">
          <input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} className="mt-0.5 h-5 w-5 accent-emerald-600" />
          <span>
            <b className="block text-sm text-ink-900">{m.published}</b>
            <span className="text-xs text-ink-500">{m.publishedHelp}</span>
          </span>
        </label>
      </section>

      <section className={card}>
        <h2 className="font-bold text-ink-900">{m.zones}</h2>
        <div className="mt-3 grid gap-2">
          {f.zones.map((z, i) => (
            <div key={i} className="grid grid-cols-[1fr_auto] gap-2 rounded-2xl bg-ink-50 p-3 sm:grid-cols-[1fr_200px_auto_auto] sm:items-center">
              <input value={z.name} onChange={(e) => set("zones", f.zones.map((o, j) => (j === i ? { ...o, name: e.target.value } : o)))} placeholder={m.zoneName} className={field} maxLength={40} />
              <button type="button" onClick={() => set("zones", f.zones.filter((_, j) => j !== i))} disabled={f.zones.length < 2} className="rounded-full p-2 text-ink-400 hover:text-berry-600 disabled:opacity-30 sm:order-last" aria-label={m.remove}>
                <Trash2 className="h-4 w-4" />
              </button>
              <select value={z.kind} onChange={(e) => set("zones", f.zones.map((o, j) => (j === i ? { ...o, kind: e.target.value } : o)))} className={field}>
                {Object.entries(m.kinds).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm font-semibold text-ink-700">
                <input type="checkbox" checked={z.open} onChange={(e) => set("zones", f.zones.map((o, j) => (j === i ? { ...o, open: e.target.checked } : o)))} className="h-4 w-4 accent-emerald-600" />
                {m.zoneOpen}
              </label>
            </div>
          ))}
        </div>
        {f.zones.length < 12 && (
          <button type="button" onClick={() => set("zones", [...f.zones, { key: "", name: "", kind: "TOWNHOUSE", open: true }])} className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2 text-sm font-bold text-ink-700">
            <Plus className="h-4 w-4" /> {m.addZone}
          </button>
        )}
      </section>

      <section className={card}>
        <h2 className="font-bold text-ink-900">{m.sales}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Label text={m.holdMinutes}>
            <input type="number" min={5} max={240} value={f.holdMinutes} onChange={(e) => set("holdMinutes", e.target.value)} className={field} />
          </Label>
          <Label text={m.fast}>
            <input type="number" min={0} max={30} step={0.5} value={f.fast} onChange={(e) => set("fast", e.target.value)} className={field} />
          </Label>
          <Label text={m.multi}>
            <input type="number" min={0} max={30} step={0.5} value={f.multi} onChange={(e) => set("multi", e.target.value)} className={field} />
          </Label>
          {(["TOWNHOUSE", "VILLA", "SHOPHOUSE"] as const).map((k) => (
            <Label key={k} text={`${m.deposit} · ${m.kinds[k]}`}>
              <input type="number" min={0} step={1000000} value={f.deposit[k]} onChange={(e) => set("deposit", { ...f.deposit, [k]: e.target.value })} className={field} />
            </Label>
          ))}
        </div>
        <h3 className="mt-5 text-sm font-bold text-ink-900">{m.bank}</h3>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          <select value={f.bank.bin} onChange={(e) => set("bank", { ...f.bank, bin: e.target.value })} className={field} aria-label={m.bankPick}>
            <option value="">{m.bankPick}</option>
            {VN_BANKS.map(([bin, n]) => (
              <option key={bin} value={bin}>
                {n}
              </option>
            ))}
          </select>
          <input value={f.bank.account} onChange={(e) => set("bank", { ...f.bank, account: e.target.value })} placeholder={m.account} className={field} inputMode="numeric" />
          <input value={f.bank.holder} onChange={(e) => set("bank", { ...f.bank, holder: e.target.value })} placeholder={m.holder} className={`${field} uppercase`} />
        </div>
        <h3 className="mt-5 text-sm font-bold text-ink-900">{m.contact}</h3>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <input value={f.contact.phone} onChange={(e) => set("contact", { ...f.contact, phone: e.target.value })} placeholder={m.phone} className={field} inputMode="tel" />
          <input value={f.contact.zalo} onChange={(e) => set("contact", { ...f.contact, zalo: e.target.value })} placeholder={m.zalo} className={field} />
        </div>
      </section>
      <SaveButton m={m} state={save.state} msg={save.msg} />
    </form>
  );
}

function TeamTab({ m, slug, plan, members: initial, pro }: { m: ManageStrings; slug: string; plan: ProjectData; members: Member[]; pro: boolean }) {
  const [invites, setInvites] = useState(plan.invites ?? {});
  const [members, setMembers] = useState(initial);
  const [copied, setCopied] = useState("");
  const [busy, setBusy] = useState("");

  async function make(role: "SALES" | "ACCOUNTANT" | "OWNER") {
    setBusy(role);
    const res = await fetch(`/api/estate/projects/${slug}/members`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "invite", role }) }).catch(() => null);
    if (res?.ok) {
      const { token } = (await res.json()) as { token: string };
      setInvites((o) => ({ ...o, [role]: token }));
    }
    setBusy("");
  }
  async function remove(userId: string) {
    const res = await fetch(`/api/estate/projects/${slug}/members`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "remove", userId }) }).catch(() => null);
    if (res?.ok) setMembers((o) => o.filter((x) => x.userId !== userId));
  }
  const link = (token: string) => {
    const path = `/estate/join/${token}`;
    const u = staffUrl(path);
    return u.startsWith("http") ? u : `${window.location.origin}${path}`;
  };
  const sales = members.filter((x) => x.role === "SALES").length;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className={card}>
        <h2 className="flex items-center gap-2 font-bold text-ink-900">
          <Link2 className="h-5 w-5 text-[#b08a3e]" /> {m.inviteFor}
        </h2>
        <p className="mt-1 text-sm text-ink-500">{m.teamHelp}</p>
        <div className="mt-4 grid gap-3">
          {(["SALES", "ACCOUNTANT", "OWNER"] as const).map((role) => {
            const token = invites[role];
            return (
              <div key={role} className="rounded-2xl bg-ink-50 p-3">
                <p className="text-sm font-bold text-ink-900">{m.role[role]}</p>
                {token ? (
                  <div className="mt-2 flex gap-2">
                    <input readOnly value={link(token)} className={`${field} font-mono text-xs`} onFocus={(e) => e.target.select()} />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(link(token));
                        setCopied(role);
                        setTimeout(() => setCopied(""), 2000);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink-900 px-3 text-xs font-bold text-white"
                    >
                      {copied === role ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied === role ? m.copied : m.copy}
                    </button>
                  </div>
                ) : null}
                <button type="button" disabled={busy === role} onClick={() => make(role)} className="mt-2 text-xs font-bold text-primary-700 underline-offset-2 hover:underline">
                  {busy === role ? <Loader2 className="inline h-3.5 w-3.5 animate-spin" /> : token ? m.newLink : m.makeLink}
                </button>
              </div>
            );
          })}
        </div>
        {!pro && (
          <p className="mt-3 text-xs font-semibold text-[#8a6a2b]">
            {m.salesLimit(ESTATE_FREE_LIMITS.sales)} ({sales}/{ESTATE_FREE_LIMITS.sales})
          </p>
        )}
      </section>
      <section className={card}>
        <h2 className="font-bold text-ink-900">{m.teamTitle}</h2>
        <ul className="mt-3 divide-y divide-ink-100">
          {members.map((x) => (
            <li key={x.userId} className="flex items-center gap-3 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fbf6ea] text-sm font-bold text-[#8a6a2b]">{(x.name || x.email || "?").slice(0, 1).toUpperCase()}</span>
              <span className="min-w-0 flex-1">
                <b className="block truncate text-sm text-ink-900">
                  {x.name || x.email} {x.me && <span className="font-normal text-ink-400">({m.you})</span>}
                </b>
                <span className="block truncate text-xs text-ink-500">
                  {m.role[x.role] ?? x.role} · {x.email}
                </span>
              </span>
              {!x.me && (
                <button type="button" onClick={() => remove(x.userId)} className="rounded-full p-2 text-ink-400 hover:text-berry-600" aria-label={m.remove}>
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function PayQr({ payload }: { payload: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    QRCode.toDataURL(payload, { margin: 1, width: 260, color: { dark: "#1d1a24" } }).then(setSrc, () => setSrc(""));
  }, [payload]);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt="VietQR" className="h-40 w-40 rounded-xl bg-white p-1 ring-1 ring-ink-100" /> : <div className="h-40 w-40 animate-pulse rounded-xl bg-ink-100" />;
}

function PlanTab({ m, locale, project, pay, payQr }: { m: ManageStrings; locale: EstateLocale; project: Project; pay: Pay; payQr: { month: string; year: string } | null }) {
  const [period, setPeriod] = useState<"month" | "year">("month");
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <section className={`${card} ${project.tier === "FREE" ? "ring-2 ring-ink-900" : ""}`}>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-500">{m.free}</p>
          <p className="mt-1 font-serif text-3xl font-bold">{fullMoney(0)}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-700">
            {m.features.free.map((x) => (
              <li key={x} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" /> {x}
              </li>
            ))}
          </ul>
          {project.tier === "FREE" && <p className="mt-4 text-xs font-bold text-ink-900">{m.current}</p>}
        </section>
        <section className="rounded-3xl bg-ink-900 p-6 text-white shadow-xl ring-2 ring-[#e8d3a6]">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e8d3a6]">
            <Crown className="h-4 w-4" /> {m.pro}
          </p>
          <p className="mt-1 font-serif text-3xl font-bold">
            {fullMoney(ESTATE_PRICES.month)}
            <span className="text-base font-normal text-white/60">{m.perMonth}</span>
          </p>
          <p className="text-sm text-white/70">
            {fullMoney(ESTATE_PRICES.year)}
            {m.perYear}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {m.features.pro.map((x) => (
              <li key={x} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8d3a6]" /> {x}
              </li>
            ))}
          </ul>
          {project.tier !== "FREE" && (
            <p className="mt-4 text-xs font-bold text-[#e8d3a6]">
              {m.current}: {m.tier[project.tier]}
              {project.planUntil ? ` · ${m.until} ${new Date(project.planUntil).toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB")}` : ""}
            </p>
          )}
        </section>
      </div>

      <section className={card}>
        <h2 className="font-bold text-ink-900">{m.payTitle}</h2>
        <p className="mt-1 text-sm text-ink-600">{m.payText}</p>
        {pay && payQr ? (
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <PayQr payload={period === "month" ? payQr.month : payQr.year} />
            <div className="min-w-0 text-sm text-ink-700">
              <div className="mb-3 flex gap-1 rounded-full bg-ink-100 p-1 text-xs font-bold">
                {(["month", "year"] as const).map((p) => (
                  <button key={p} type="button" onClick={() => setPeriod(p)} className={`rounded-full px-3 py-1.5 ${period === p ? "bg-white text-ink-900 shadow" : "text-ink-600"}`}>
                    {p === "month" ? m.payMonth : m.payYear}
                  </button>
                ))}
              </div>
              <p className="text-xl font-bold text-ink-900">{fullMoney(period === "month" ? ESTATE_PRICES.month : ESTATE_PRICES.year)}</p>
              <p>{pay.bankName}</p>
              <p className="font-mono">{pay.account}</p>
              <p>{pay.holder}</p>
              <p className="mt-1 w-fit rounded-md bg-ink-50 px-2 py-0.5 font-mono ring-1 ring-ink-100">{pay.note}</p>
            </div>
          </div>
        ) : (
          <a href={staffUrl("/support")} className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-bold text-white">
            {m.payContact} <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className={card}>
          <h3 className="font-bold text-ink-900">{m.eventPack}</h3>
          <p className="mt-1 text-2xl font-bold text-[#8a6a2b]">{fullMoney(ESTATE_PRICES.event)}</p>
          <p className="mt-1 text-sm text-ink-600">{m.eventPackText}</p>
        </section>
        <section className={card}>
          <h3 className="font-bold text-ink-900">{m.setup}</h3>
          <p className="mt-1 text-2xl font-bold text-[#8a6a2b]">
            {m.from} {fullMoney(ESTATE_PRICES.setupFrom)}
          </p>
          <p className="mt-1 text-sm text-ink-600">{m.setupText}</p>
        </section>
      </div>
    </div>
  );
}
