"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { BadgeCheck, Clock, FileText, Loader2, Lock, LockOpen, Phone, Upload, X } from "lucide-react";
import { fullMoney, quote, shortMoney, vietQrPayload } from "@/lib/estate/money";
import { shrinkPhoto } from "@/lib/shrink-photo";
import type { Actor, EstateLocale, LotView, ProjectData, Zone } from "@/lib/estate/types";
import type { EstateStrings } from "@/lib/estate/strings";
import { STATUS_COLOR } from "./master-plan";

export function Countdown({ until, s, now }: { until: string; s: EstateStrings; now: number }) {
  const left = Math.max(0, new Date(until).getTime() - now);
  const m = Math.floor(left / 60000);
  const sec = Math.floor((left % 60000) / 1000);
  return (
    <span className={`inline-flex items-center gap-1 font-mono font-bold tabular-nums ${left < 120000 ? "text-berry-600" : "text-amber-700"}`}>
      <Clock className="h-4 w-4" />
      {left ? `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : s.expired}
    </span>
  );
}

export function StatusPill({ status, closed, s }: { status: LotView["status"]; closed?: boolean; s: EstateStrings }) {
  const key = closed && status !== "SOLD" ? "CLOSED" : status;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-ink-800 ring-1 ring-ink-100">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[key] }} />
      {closed && status !== "SOLD" ? s.closedZone : s.status[status]}
    </span>
  );
}

/** A transfer slip drawn for demo deposits that have no uploaded photo. */
function SampleReceipt({ lot, plan, s }: { lot: LotView; plan: ProjectData; s: EstateStrings }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink-200 bg-gradient-to-b from-emerald-50 to-white p-4 text-xs text-ink-700">
      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">{s.sampleReceipt}</p>
      <p className="mt-2 text-center text-lg font-bold text-emerald-700">{fullMoney(plan.deposit[lot.kind])}</p>
      <p className="text-center text-[11px] text-ink-500">{plan.bank.bankName} · {plan.bank.holder}</p>
      <p className="mt-2 rounded-lg bg-white px-2 py-1 text-center font-mono text-[11px] ring-1 ring-ink-100">
        {lot.code} {lot.customerPhone ?? ""}
      </p>
    </div>
  );
}

type Act = (body: Record<string, unknown> | FormData) => Promise<boolean>;

/** Everything about one lot: size, price calculator, payment schedule, and
 * the buttons the current role may press (hold, pay, upload, approve…). */
export function LotPanel({
  lot,
  zone,
  plan,
  actor,
  slug,
  locale,
  s,
  now,
  act,
  onClose,
  pro = true,
}: {
  lot: LotView;
  zone?: Zone;
  plan: ProjectData;
  actor: Actor;
  slug: string;
  locale: EstateLocale;
  s: EstateStrings;
  now: number;
  act: Act;
  onClose: () => void;
  /** Free projects have no VietQR and no reservation slip. */
  pro?: boolean;
}) {
  const [fast, setFast] = useState(false);
  const [multi, setMulti] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [form, setForm] = useState({ customerName: "", customerPhone: "", customerIdNo: "", customerAddress: "" });
  const [consent, setConsent] = useState(false);
  const [qr, setQr] = useState<string | null>(null);
  const q = useMemo(() => quote(lot.price, plan, lot.kind, { fast, multi }), [lot.price, lot.kind, plan, fast, multi]);
  const closed = zone?.open === false;
  const mine = actor.role === "SALES" && lot.salesId === actor.id;
  const staff = actor.role === "ACCOUNTANT" || actor.role === "OWNER";
  const canHold = (actor.role === "SALES" || actor.role === "OWNER") && lot.status === "AVAILABLE" && !closed;
  const showPay = lot.status === "HOLD" && (mine || actor.role === "OWNER");

  const qrOk = pro && !!plan.bank.bin && !!plan.bank.account;
  useEffect(() => {
    if (!showPay || !qrOk) return void setQr(null);
    const payload = vietQrPayload(plan.bank.bin, plan.bank.account, plan.deposit[lot.kind], `${lot.code} ${lot.customerPhone ?? ""}`);
    QRCode.toDataURL(payload, { margin: 1, width: 240, color: { dark: "#1d1a24" } }).then(setQr, () => setQr(null));
  }, [showPay, qrOk, plan, lot.kind, lot.code, lot.customerPhone]);

  async function run(name: string, body: Record<string, unknown> | FormData) {
    setBusy(name);
    await act(body);
    setBusy(null);
  }

  async function upload(file: File | undefined) {
    if (!file) return;
    setBusy("upload");
    const blob = await shrinkPhoto(file).catch(() => file);
    const fd = new FormData();
    fd.set("action", "upload");
    fd.set("lotId", lot.id);
    fd.set("file", new File([blob], "receipt.jpg", { type: blob.type || "image/jpeg" }));
    await act(fd);
    setBusy(null);
  }

  const btn = "inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold disabled:opacity-50";
  const fmt = (n: number) => shortMoney(n, locale);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: zone?.color }}>
            {zone?.name} · {s.kinds[lot.kind]}
          </p>
          <h3 className="mt-0.5 font-serif text-3xl font-bold text-ink-900">
            {s.lot} {lot.code}
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <StatusPill status={lot.status} closed={closed} s={s} />
            {lot.corner && <span className="rounded-full bg-[#fbf6ea] px-2.5 py-1 text-xs font-bold text-[#8a6a2a]">{s.corner}</span>}
          </div>
        </div>
        <button type="button" onClick={onClose} className="rounded-full bg-ink-50 p-2 text-ink-500 hover:bg-ink-100" aria-label="x">
          <X className="h-5 w-5" />
        </button>
      </div>

      <dl className="grid grid-cols-3 gap-2 text-center">
        {[
          [s.area, `${lot.area} m²`],
          [s.frontage, `${lot.frontage} m`],
          [s.facing, s.facings[lot.facing]],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-ink-50/70 px-2 py-2.5">
            <dt className="text-[11px] text-ink-500">{k}</dt>
            <dd className="mt-0.5 text-sm font-bold text-ink-900">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="rounded-2xl bg-gradient-to-br from-[#1d1a24] to-[#3a2f4a] p-4 text-white">
        <p className="text-xs text-white/60">{s.listPrice}</p>
        <p className="font-serif text-3xl font-bold text-[#e8d3a6]">{fmt(lot.price)}</p>
        <p className="text-xs text-white/60">
          {s.unitPrice} {fmt(Math.round(lot.price / lot.area))}
          {s.perM2}
        </p>
      </div>

      {lot.status !== "SOLD" && (
        <details className="group rounded-2xl border border-ink-100 p-4" open={lot.status === "AVAILABLE"}>
          <summary className="cursor-pointer list-none text-sm font-bold text-ink-900">{s.calcTitle}</summary>
          <div className="mt-3 space-y-2 text-sm">
            <label className="flex items-center justify-between gap-2">
              <span>
                {s.fastPay} <b className="text-emerald-700">−{plan.discounts.fast}%</b>
              </span>
              <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} className="h-5 w-5 accent-primary-600" />
            </label>
            <label className="flex items-center justify-between gap-2">
              <span>
                {s.multiBuy} <b className="text-emerald-700">−{plan.discounts.multi}%</b>
              </span>
              <input type="checkbox" checked={multi} onChange={(e) => setMulti(e.target.checked)} className="h-5 w-5 accent-primary-600" />
            </label>
            <div className="flex justify-between border-t border-ink-100 pt-2">
              <span className="text-ink-500">{s.total}</span>
              <b>{fullMoney(q.total)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-500">{s.deposit}</span>
              <b>{fullMoney(q.deposit)}</b>
            </div>
            <p className="pt-2 text-xs font-bold uppercase tracking-wider text-ink-400">{s.schedule}</p>
            <ol className="space-y-1">
              {q.rounds.map((r, i) => (
                <li key={i} className="flex items-center justify-between gap-2 rounded-xl bg-ink-50/70 px-3 py-1.5 text-xs">
                  <span>
                    <b>
                      {s.round} {i + 1}
                    </b>{" "}
                    · {r.pct}% · {r.days < 0 ? s.withBook : s.afterDays(r.days)}
                  </span>
                  <b className="tabular-nums">{fmt(r.amount)}</b>
                </li>
              ))}
            </ol>
          </div>
        </details>
      )}

      {/* who holds it */}
      {(lot.status === "HOLD" || lot.status === "PENDING" || lot.status === "SOLD") && actor.role !== "CUSTOMER" && (
        <div className="space-y-1 rounded-2xl bg-amber-50/70 p-4 text-sm">
          <p className="flex items-center justify-between gap-2">
            <span className="text-ink-500">{s.heldBy}</span>
            <b>{lot.salesName}</b>
          </p>
          {lot.customerName && (
            <p className="flex items-center justify-between gap-2">
              <span className="text-ink-500">{s.customer}</span>
              <b>
                {lot.customerName} · {lot.customerPhone}
              </b>
            </p>
          )}
          {lot.status === "HOLD" && lot.holdUntil && (
            <p className="flex items-center justify-between gap-2">
              <span className="text-ink-500">{s.timeLeft}</span>
              <Countdown until={lot.holdUntil} s={s} now={now} />
            </p>
          )}
        </div>
      )}
      {lot.status === "HOLD" && actor.role === "CUSTOMER" && lot.holdUntil && (
        <p className="flex items-center justify-between rounded-2xl bg-amber-50/70 p-4 text-sm">
          <span>{s.status.HOLD}</span>
          <Countdown until={lot.holdUntil} s={s} now={now} />
        </p>
      )}

      {/* hold form */}
      {canHold && (
        <form
          className="space-y-2.5 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            run("hold", { action: "hold", lotId: lot.id, ...form });
          }}
        >
          {(
            [
              ["customerName", s.customerName, "text", true],
              ["customerPhone", s.customerPhone, "tel", true],
              ["customerIdNo", s.customerIdNo, "text", false],
              ["customerAddress", s.customerAddress, "text", false],
            ] as const
          ).map(([k, label, type, req]) => (
            <input
              key={k}
              type={type}
              required={req}
              value={form[k]}
              onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
              placeholder={label}
              inputMode={k === "customerPhone" || k === "customerIdNo" ? "numeric" : undefined}
              className="w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
            />
          ))}
          <label className="flex items-start gap-2 text-xs text-ink-600">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600" />
            {s.consent}
          </label>
          <button type="submit" disabled={!consent || busy === "hold"} className={`${btn} bg-emerald-600 text-white`}>
            {busy === "hold" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} {s.hold}
          </button>
          <p className="text-center text-[11px] text-ink-500">{s.holdNote(plan.holdMinutes)}</p>
        </form>
      )}
      {lot.status === "AVAILABLE" && actor.role === "CUSTOMER" && !closed && !plan.contact?.phone && (
        <p className="rounded-2xl bg-primary-50 p-4 text-center text-sm font-semibold text-primary-800">{s.loginAsSales}</p>
      )}
      {lot.status === "AVAILABLE" && actor.role === "CUSTOMER" && !closed && plan.contact?.phone && (
        <div className="grid gap-2 sm:grid-cols-2">
          <a href={`tel:${plan.contact.phone.replace(/[^0-9+]/g, "")}`} className={`${btn} bg-emerald-600 text-white`}>
            <Phone className="h-4 w-4" /> {plan.contact.phone}
          </a>
          {plan.contact.zalo && (
            <a href={plan.contact.zalo.startsWith("http") ? plan.contact.zalo : `https://zalo.me/${plan.contact.zalo.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className={`${btn} bg-[#0068ff] text-white`}>
              Zalo
            </a>
          )}
        </div>
      )}

      {/* pay and upload */}
      {showPay && (
        <div className="space-y-3 rounded-2xl border-2 border-amber-200 bg-amber-50/40 p-4">
          <p className="text-sm font-bold text-ink-900">{s.payTitle}</p>
          <div className="flex items-center gap-4">
            {!qrOk ? null : qr ? (
              <div className="relative shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qr} alt="VietQR" className="h-32 w-32 rounded-xl bg-white p-1 ring-1 ring-ink-100" />
                {plan.bank.demo && <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-[-18deg] bg-berry-600/90 py-0.5 text-center text-[10px] font-black text-white">DEMO</span>}
              </div>
            ) : (
              <div className="h-32 w-32 shrink-0 animate-pulse rounded-xl bg-ink-100" />
            )}
            <div className="min-w-0 text-xs text-ink-600">
              <p className="font-bold text-ink-900">{fullMoney(plan.deposit[lot.kind])}</p>
              <p>{plan.bank.bankName}</p>
              <p className="font-mono">{plan.bank.account}</p>
              <p>{plan.bank.holder}</p>
              <p className="mt-1 rounded-md bg-white px-1.5 py-0.5 font-mono ring-1 ring-ink-100">
                {lot.code} {lot.customerPhone}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-ink-500">{s.payNote}</p>
          {plan.bank.demo && <p className="text-[11px] font-bold text-berry-600">{s.demoQr}</p>}
          <label className={`${btn} cursor-pointer bg-amber-500 text-white`}>
            {busy === "upload" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} {s.uploadReceipt}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          </label>
        </div>
      )}

      {/* accountant */}
      {lot.status === "PENDING" && (staff || mine) && (
        <div className="space-y-3 rounded-2xl border-2 border-orange-200 bg-orange-50/40 p-4">
          <p className="text-sm font-bold text-ink-900">{s.receipt}</p>
          {lot.receiptId ? (
            <a href={`/api/estate/receipt/${lot.receiptId}`} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/estate/receipt/${lot.receiptId}`} alt={s.receipt} className="max-h-64 w-full rounded-xl object-contain ring-1 ring-ink-100" />
            </a>
          ) : (
            <SampleReceipt lot={lot} plan={plan} s={s} />
          )}
          {staff && (
            <div className="grid gap-2">
              <button type="button" disabled={!!busy} onClick={() => run("approve", { action: "approve", lotId: lot.id })} className={`${btn} bg-berry-600 text-white`}>
                {busy === "approve" ? <Loader2 className="h-4 w-4 animate-spin" /> : <BadgeCheck className="h-4 w-4" />} {s.approve}
              </button>
              <button type="button" disabled={!!busy} onClick={() => run("reject", { action: "reject", lotId: lot.id })} className={`${btn} border border-ink-200 bg-white text-ink-700`}>
                {s.reject}
              </button>
            </div>
          )}
        </div>
      )}

      {/* release, slip, lock */}
      <div className="grid gap-2">
        {(lot.status === "HOLD" || lot.status === "PENDING") && (mine || staff) && (
          <button type="button" disabled={!!busy} onClick={() => run("release", { action: "release", lotId: lot.id })} className={`${btn} border border-ink-200 bg-white text-ink-700`}>
            {s.release}
          </button>
        )}
        {pro && (lot.status === "HOLD" || lot.status === "PENDING" || lot.status === "SOLD") && (mine || staff) && (
          <a href={`/estate/${slug}/slip/${lot.id}?locale=${locale}`} target="_blank" rel="noopener" className={`${btn} border border-ink-200 bg-white text-ink-800`}>
            <FileText className="h-4 w-4" /> {s.slip}
          </a>
        )}
        {actor.role === "OWNER" && (lot.status === "AVAILABLE" || lot.status === "LOCKED") && (
          <button
            type="button"
            disabled={!!busy}
            onClick={() => run("lock", { action: lot.status === "AVAILABLE" ? "lock" : "unlock", lotId: lot.id })}
            className={`${btn} border border-ink-200 bg-white text-ink-700`}
          >
            {lot.status === "AVAILABLE" ? <Lock className="h-4 w-4" /> : <LockOpen className="h-4 w-4" />}
            {lot.status === "AVAILABLE" ? s.lock : s.unlock}
          </button>
        )}
      </div>
    </div>
  );
}
