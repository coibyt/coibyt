"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ImagePlus, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { INTENTS, KINDS, MAX_PHOTOS, TRADES, readAd, type AdFields, type Kind } from "@/lib/market/shared";
import { marketStrings } from "@/lib/market/strings";
import type { ToolkitLang } from "@/lib/toolkit/paths";

type Option = { code: string; name: string };
type ErrorKey = keyof ReturnType<typeof marketStrings>["form"]["errors"];
const FIELD_OF: Partial<Record<ErrorKey, string>> = { city: "city", title: "title", body: "body", contactName: "contactName", phone: "phone", contact: "phone", email: "email", agree: "agree" };

/** Posting a new ad, or editing one through the e-mailed link (token). */
export function AdForm({ lang, locale, countries, country, kind: startKind = "JOB", initial, token, onSaved }: { lang: ToolkitLang; locale: string; countries: Option[]; country: string; kind?: Kind; initial?: AdFields; token?: string; onSaved?: () => void }) {
  const s = marketStrings(lang);
  const f = s.form;
  const [kind, setKind] = useState<Kind>(initial?.kind ?? startKind);
  const [intent, setIntent] = useState(initial?.intent ?? INTENTS[startKind][0]);
  const [photos, setPhotos] = useState<{ blob: Blob; url: string }[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState<ErrorKey | null>(null);
  const [photoFail, setPhotoFail] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);
  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  async function addPhotos(files: FileList | null) {
    setPhotoFail(false);
    const next = [...photos];
    for (const file of Array.from(files ?? []).slice(0, MAX_PHOTOS - photos.length)) {
      try {
        const blob = await shrinkPhoto(file);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        next.push({ blob, url });
      } catch {
        setPhotoFail(true);
      }
    }
    setPhotos(next);
  }

  function show(e: ErrorKey) {
    setState("idle");
    setError(e);
    const name = FIELD_OF[e];
    if (name) form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const data = new FormData(e.currentTarget);
    const read = readAd((k) => data.get(k));
    if ("error" in read) return show(read.error);
    if (!token && !/^\S+@\S+\.\S{2,}$/.test(String(data.get("email") ?? "").trim())) return show("email");
    if (!token && data.get("agree") !== "1") return show("agree");
    setError(null);
    setState("busy");
    photos.forEach((p, i) => data.append("photo", p.blob, `${i}.jpg`));
    const res = await (token
      ? fetch(`/api/market/manage/${token}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "edit", ...read.ad }) })
      : fetch("/api/market", { method: "POST", body: data })
    ).catch(() => null);
    if (res?.ok) {
      setState("done");
      onSaved?.();
      return;
    }
    const why = ((await res?.json().catch(() => null)) as { error?: string } | null)?.error;
    show(why && why in f.errors ? (why as ErrorKey) : "fail");
  }

  if (state === "done" && !token) {
    return (
      <div ref={done} tabIndex={-1} className="rounded-3xl bg-white p-6 ring-1 ring-ink-100 focus:outline-none sm:p-8">
        <CheckCircle2 className="h-9 w-9 text-primary-500" aria-hidden />
        <h2 className="mt-3 text-xl font-extrabold text-ink-900">{f.doneTitle}</h2>
        <p className="mt-2 text-base leading-relaxed text-ink-700">{f.done}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn-outline min-h-12" onClick={() => { setPhotos([]); setState("idle"); }}>{f.another}</button>
          <Link href="/market" className="btn-ghost min-h-12">{s.back}</Link>
        </div>
      </div>
    );
  }

  const field = "input !text-base";
  const label = "mb-1.5 block text-[15px] font-bold text-ink-900";
  const chip = (on: boolean) => `flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-3 text-center text-[15px] font-bold leading-tight ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500 ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-ink-700 ring-ink-100 hover:ring-primary-300"}`;
  const bad = (k: ErrorKey) => (error === k ? { "aria-invalid": true as const, "aria-describedby": "ad-error" } : {});
  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-5">
      <input type="hidden" name="lang" value={locale} />
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <section className="space-y-5 rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7">
        <fieldset>
          <legend className={label}>{f.kind}</legend>
          <div className="grid grid-cols-3 gap-2">
            {KINDS.map((k) => (
              <label key={k} className={chip(kind === k)}>
                <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => { setKind(k); setIntent(INTENTS[k][0]); }} className="sr-only" />
                {s.kinds[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>{f.intent}</legend>
          <div className={`grid gap-2 ${INTENTS[kind].length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {INTENTS[kind].map((i) => (
              <label key={i} className={chip(intent === i)}>
                <input type="radio" name="intent" value={i} checked={intent === i} onChange={() => setIntent(i)} className="sr-only" />
                {s.intents[`${kind}.${i}`]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className={label} htmlFor="ad-trade">{s.trade}</label>
            <select id="ad-trade" name="trade" defaultValue={initial?.trade ?? "NAIL"} className={field}>
              {TRADES.map((t) => <option key={t} value={t}>{s.trades[t]}</option>)}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="ad-country">{s.country}</label>
            <select id="ad-country" name="country" defaultValue={initial?.country ?? country} className={field}>
              {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="ad-city">{s.city}</label>
            <input id="ad-city" name="city" defaultValue={initial?.city} maxLength={80} autoComplete="address-level2" className={field} {...bad("city")} />
          </div>
        </div>
        <div>
          <label className={label} htmlFor="ad-title">{f.adTitle}</label>
          <input id="ad-title" name="title" defaultValue={initial?.title} maxLength={120} placeholder={f.titleHint} className={field} {...bad("title")} />
        </div>
        <div>
          <label className={label} htmlFor="ad-body">{f.body}</label>
          <p className="mb-2 text-sm leading-relaxed text-ink-700">{f.bodyHint[kind]}</p>
          <textarea id="ad-body" name="body" defaultValue={initial?.body} maxLength={4000} rows={8} className={`${field} leading-relaxed`} {...bad("body")} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="ad-price">{f.price[kind]} <span className="font-normal text-ink-400">({f.optional})</span></label>
            <input id="ad-price" name="price" defaultValue={initial?.price ?? ""} maxLength={80} placeholder={f.priceHint} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="ad-salon">{f.salonName} <span className="font-normal text-ink-400">({f.optional})</span></label>
            <input id="ad-salon" name="salonName" defaultValue={initial?.salonName ?? ""} maxLength={120} autoComplete="organization" className={field} />
          </div>
        </div>
        {!token && (
          <div>
            <p className={label}>{f.photos} <span className="font-normal text-ink-400">({f.optional})</span></p>
            <p className="mb-3 text-sm text-ink-700">{f.photosHint}</p>
            <div className="flex flex-wrap gap-3">
              {photos.map((p, i) => (
                <div key={p.url} className="relative h-24 w-24">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt="" className="h-full w-full rounded-xl object-cover" />
                  <button type="button" aria-label={f.removePhoto} onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-white ring-2 ring-white">
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              ))}
              {photos.length < MAX_PHOTOS && (
                <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-ink-400 px-1 text-center text-[13px] font-semibold leading-tight text-ink-700 hover:border-primary-500 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500">
                  <ImagePlus className="h-5 w-5" aria-hidden /> {f.addPhoto}
                  <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void addPhotos(e.target.files); e.target.value = ""; }} />
                </label>
              )}
            </div>
            {photoFail && <p role="alert" className="mt-2 text-sm font-semibold text-red-700">{f.photoFail}</p>}
          </div>
        )}
      </section>

      <section className="space-y-5 rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7">
        <h2 className="text-lg font-extrabold text-ink-900">{f.contactTitle}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="ad-name">{f.contactName}</label>
            <input id="ad-name" name="contactName" defaultValue={initial?.contactName} maxLength={80} autoComplete="name" className={field} {...bad("contactName")} />
          </div>
          <div>
            <label className={label} htmlFor="ad-phone">{f.phone}</label>
            <input id="ad-phone" name="phone" type="tel" defaultValue={initial?.phone ?? ""} maxLength={40} autoComplete="tel" className={field} {...bad("phone")} />
          </div>
        </div>
        {!token && (
          <div>
            <label className={label} htmlFor="ad-email">{f.email}</label>
            <input id="ad-email" name="email" type="email" maxLength={191} autoComplete="email" className={field} aria-describedby="ad-email-hint" aria-invalid={error === "email" || undefined} />
            <p id="ad-email-hint" className="mt-1.5 text-sm leading-relaxed text-ink-700">{f.emailHint}</p>
          </div>
        )}
        <label className="flex cursor-pointer items-center gap-3 text-base text-ink-900">
          <input type="checkbox" name="showEmail" value="1" defaultChecked={initial?.showEmail} className="h-5 w-5 shrink-0 accent-primary-500" /> {f.showEmail}
        </label>
      </section>

      <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-7">
        <h2 className="text-lg font-extrabold text-ink-900">{f.rulesTitle}</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-700">
          {f.rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
        {!token && (
          <label className="mt-4 flex cursor-pointer gap-3 text-base leading-relaxed text-ink-900">
            <input type="checkbox" name="agree" value="1" className="mt-1 h-5 w-5 shrink-0 accent-primary-500" />
            <span>{f.agree} <Link href="/privacy" target="_blank" className="font-semibold text-primary-600 underline underline-offset-2">{f.privacy}</Link></span>
          </label>
        )}
        {error && <p id="ad-error" role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-[15px] font-semibold text-red-800">{f.errors[error]}</p>}
        <button type="submit" disabled={state === "busy"} className="btn-primary mt-5 min-h-12 w-full justify-center sm:w-auto sm:px-8">
          {state === "busy" ? f.sending : token ? f.save : f.send}
        </button>
      </section>
    </form>
  );
}
