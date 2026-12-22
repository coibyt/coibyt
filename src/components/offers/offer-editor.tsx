"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, ExternalLink, ImagePlus, Loader2, Languages, Sparkles, Trash2, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { offersStrings } from "@/lib/offers/dashboard-strings";
import { OFFER_LOCALES, OFFER_LOCALE_NAMES, type OfferContent, type OfferContentMap } from "@/lib/offers/types";
import { TEMPLATES, TEMPLATE_KEYS } from "@/lib/offers/templates";
import { pickableThemes, themeColor, type SiteThemeKey } from "@/lib/site-theme";
import { PIXEL_PATTERNS } from "@/lib/offers/pixel-patterns";
import type { OfferStats } from "@/lib/offers";

export interface EditorOffer {
  id: string;
  slug: string;
  published: boolean;
  template: string;
  theme: SiteThemeKey;
  serviceId: string | null;
  discountPercent: number;
  endsAt: string | null;
  defaultLocale: string;
  content: OfferContentMap;
  imageUrl: string | null;
  uploadedImageUrl: string | null;
  metaPixelId: string;
  tiktokPixelId: string;
  googleAdsId: string;
  googleAdsLabel: string;
  adSpend: number;
}

const EMPTY: OfferContent = { title: "", subtitle: "", bullets: [], cta: "", terms: "" };

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Shrinks a phone photo to at most 1600px JPEG before upload. */
async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    return await new Promise((r) => canvas.toBlob((b) => r(b ?? file), "image/jpeg", 0.85));
  } catch {
    return file;
  }
}

function Card({ title, children, aside }: { title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink-900">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function OfferEditor({
  locale,
  readOnly,
  businessSlug,
  initial,
  services,
  stats,
}: {
  locale: string;
  readOnly: boolean;
  businessSlug: string;
  initial: EditorOffer;
  services: { id: string; name: string; priceCents: number; currency: string; durationMin: number }[];
  stats: OfferStats;
}) {
  const t = offersStrings(locale);
  const [o, setO] = useState(initial);
  const [tab, setTab] = useState(
    initial.content[locale]?.title ? locale : initial.content[initial.defaultLocale] ? initial.defaultLocale : Object.keys(initial.content)[0] ?? locale
  );
  const [noEnd, setNoEnd] = useState(!initial.endsAt);
  const [endsLocal, setEndsLocal] = useState(toLocalInput(initial.endsAt));
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState<string | null>(null);
  const [ai, setAi] = useState<"idle" | "write" | "translate">("idle");
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const service = services.find((s) => s.id === o.serviceId) ?? null;
  const offerCents = service ? Math.round(service.priceCents * (1 - o.discountPercent / 100)) : 0;
  const langs = Object.keys(o.content);
  const current = o.content[tab] ?? EMPTY;
  const url = `https://varaaai.com/site/${businessSlug}/o/${o.slug}`;
  const photos = useMemo(() => Array.from(new Set(TEMPLATE_KEYS.flatMap((k) => [TEMPLATES[k].hero, ...TEMPLATES[k].gallery]))), []);

  const set = <K extends keyof EditorOffer>(k: K, v: EditorOffer[K]) => {
    setO((p) => ({ ...p, [k]: v }));
    setSaving("idle");
  };
  const setText = (patch: Partial<OfferContent>) => set("content", { ...o.content, [tab]: { ...current, ...patch } });

  async function save(extra?: Partial<EditorOffer>) {
    const next = { ...o, ...extra };
    setSaving("saving");
    setError(null);
    const res = await fetch(`/api/business/offers/${o.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        published: next.published,
        theme: next.theme,
        serviceId: next.serviceId,
        discountPercent: next.discountPercent,
        endsAt: noEnd ? null : endsLocal ? new Date(endsLocal).toISOString() : null,
        defaultLocale: next.defaultLocale,
        content: next.content,
        imageUrl: next.imageUrl,
        metaPixelId: next.metaPixelId,
        tiktokPixelId: next.tiktokPixelId,
        googleAdsId: next.googleAdsId,
        googleAdsLabel: next.googleAdsLabel,
        adSpend: next.adSpend,
        slug: next.slug,
      }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      setSaving("idle");
      setError(data?.error === "SLUG_TAKEN" ? t.slugTaken : t.aiFailed);
      return;
    }
    setO({ ...next, slug: data.slug });
    setSaving("saved");
  }

  async function runAi(mode: "write" | "translate", targets: string[]) {
    setAi(mode);
    setError(null);
    const res = await fetch("/api/business/offers/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        offerId: o.id,
        mode,
        locales: targets,
        sourceLocale: tab,
        content: o.content,
        serviceId: o.serviceId,
        discountPercent: o.discountPercent,
        template: o.template,
      }),
    });
    const data = await res.json().catch(() => null);
    setAi("idle");
    if (!res.ok || !data?.content) {
      setError(t.aiFailed);
      return;
    }
    set("content", { ...o.content, ...data.content });
  }

  function addLanguage(l: string) {
    if (!l || o.content[l]) return;
    set("content", { ...o.content, [l]: { ...EMPTY } });
    setTab(l);
  }

  function removeLanguage(l: string) {
    if (langs.length <= 1) return;
    const next = { ...o.content };
    delete next[l];
    set("content", next);
    if (tab === l) setTab(Object.keys(next)[0]);
    if (o.defaultLocale === l) set("defaultLocale", Object.keys(next)[0]);
  }

  async function upload(file: File) {
    setUploading(true);
    const blob = await shrink(file);
    const form = new FormData();
    form.append("file", new File([blob], "offer.jpg", { type: blob.type || "image/jpeg" }));
    const res = await fetch(`/api/business/offers/${o.id}/image`, { method: "POST", body: form });
    const data = await res.json().catch(() => null);
    setUploading(false);
    if (res.ok && data?.url) set("uploadedImageUrl", data.url);
  }

  async function removeUpload() {
    await fetch(`/api/business/offers/${o.id}/image`, { method: "DELETE" });
    set("uploadedImageUrl", null);
  }

  const money = (c: number) => formatMoney(c, service?.currency ?? "EUR", locale);
  const input = "w-full rounded-2xl border border-ink-200 bg-white px-4 py-2.5 text-[15px] text-ink-900 outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 disabled:bg-ink-50";
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500";
  const pixelBad = (k: keyof typeof PIXEL_PATTERNS) => !!o[k] && !PIXEL_PATTERNS[k].test(o[k].trim());
  const photo = o.uploadedImageUrl ?? o.imageUrl;

  return (
    <div className="space-y-5 pb-28">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/business/dashboard/offers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900">
          <ArrowLeft className="h-4 w-4" /> {t.back}
        </Link>
      </div>

      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-primary-900 to-primary-700 text-white shadow-xl">
        <div className="grid gap-0 sm:grid-cols-[1fr_14rem]">
          <div className="p-6">
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${o.published ? "bg-emerald-400/20 text-emerald-200" : "bg-amber-400/20 text-amber-200"}`}>
              {o.published ? t.live : t.draft}
            </span>
            <h1 className="mt-2 text-2xl font-bold leading-tight">{o.content[tab]?.title || o.slug}</h1>
            {service && (
              <p className="mt-2 text-sm text-primary-100">
                {service.name} · <span className="line-through opacity-70">{money(service.priceCents)}</span>{" "}
                <span className="font-bold text-[#e8d3a6]">{money(offerCents)}</span>
              </p>
            )}
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[
                [t.views, stats.views],
                [t.bookings, stats.bookings],
                [t.conversion, `${stats.conversionPct}%`],
                [t.costPer, stats.costPerBookingCents !== null ? money(stats.costPerBookingCents) : "—"],
              ].map(([k, v]) => (
                <div key={k as string} className="rounded-2xl bg-white/10 px-1 py-2 ring-1 ring-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-200">{k}</p>
                  <p className="mt-0.5 font-bold">{v}</p>
                </div>
              ))}
            </div>
          </div>
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" className="hidden h-full w-full object-cover sm:block" />
          )}
        </div>
      </div>

      {/* Offer */}
      <Card title={t.secOffer}>
        <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
          <div>
            <label className={label}>{t.service}</label>
            <select disabled={readOnly} value={o.serviceId ?? ""} onChange={(e) => set("serviceId", e.target.value)} className={input}>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} · {formatMoney(s.priceCents, s.currency, locale)} · {s.durationMin} min
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={label}>{t.discount}</label>
            <input
              type="number"
              min={0}
              max={90}
              disabled={readOnly}
              value={o.discountPercent}
              onChange={(e) => set("discountPercent", Math.min(90, Math.max(0, Number(e.target.value) || 0)))}
              className={input}
            />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>{t.endsAt}</label>
            <input
              type="datetime-local"
              disabled={readOnly || noEnd}
              value={endsLocal}
              onChange={(e) => {
                setEndsLocal(e.target.value);
                setSaving("idle");
              }}
              className={input}
            />
            <label className="mt-2 flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" disabled={readOnly} checked={noEnd} onChange={(e) => setNoEnd(e.target.checked)} /> {t.noEnd}
            </label>
          </div>
          {service && (
            <div className="flex items-end gap-6 rounded-2xl bg-primary-50/60 p-4">
              <div>
                <p className="text-xs text-ink-500">{t.regular}</p>
                <p className="text-lg font-semibold text-ink-400 line-through">{money(service.priceCents)}</p>
              </div>
              <div>
                <p className="text-xs text-ink-500">{t.offerPrice}</p>
                <p className="text-2xl font-bold text-primary-700">{money(offerCents)}</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Text */}
      <Card
        title={t.secText}
        aside={
          !readOnly && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={ai !== "idle"}
                onClick={() => runAi("write", langs)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-600 to-primary-500 px-4 py-2 text-sm font-semibold text-white shadow disabled:opacity-60"
              >
                {ai === "write" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {ai === "write" ? t.aiWorking : t.aiWrite}
              </button>
              {langs.length > 1 && (
                <button
                  type="button"
                  disabled={ai !== "idle" || !current.title}
                  onClick={() => runAi("translate", langs.filter((l) => l !== tab))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 disabled:opacity-60"
                >
                  {ai === "translate" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Languages className="h-4 w-4" />}
                  {ai === "translate" ? t.aiWorking : t.aiTranslate}
                </button>
              )}
            </div>
          )
        }
      >
        <p className="mb-3 text-xs text-ink-500">{t.aiHint}</p>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {langs.map((l) => (
            <span key={l} className={`inline-flex items-center rounded-full text-sm font-semibold ${tab === l ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700"}`}>
              <button type="button" onClick={() => setTab(l)} className="py-1.5 pl-3.5 pr-2">
                {OFFER_LOCALE_NAMES[l] ?? l}
                {o.defaultLocale === l && " ★"}
              </button>
              {!readOnly && langs.length > 1 && (
                <button type="button" onClick={() => removeLanguage(l)} className="pr-2.5 opacity-60 hover:opacity-100" aria-label="x">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </span>
          ))}
          {!readOnly && (
            <select value="" onChange={(e) => addLanguage(e.target.value)} className="rounded-full border border-dashed border-ink-300 bg-white px-3 py-1.5 text-sm text-ink-600">
              <option value="">+ {t.addLanguage}</option>
              {OFFER_LOCALES.filter((l) => !o.content[l]).map((l) => (
                <option key={l} value={l}>
                  {OFFER_LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <label className={label}>{t.fTitle}</label>
            <input disabled={readOnly} value={current.title} onChange={(e) => setText({ title: e.target.value })} className={`${input} text-lg font-semibold`} maxLength={90} />
          </div>
          <div>
            <label className={label}>{t.fSubtitle}</label>
            <textarea disabled={readOnly} value={current.subtitle} onChange={(e) => setText({ subtitle: e.target.value })} rows={2} className={input} maxLength={240} />
          </div>
          <div>
            <label className={label}>{t.fBullets}</label>
            <textarea
              disabled={readOnly}
              value={current.bullets.join("\n")}
              onChange={(e) => setText({ bullets: e.target.value.split("\n").slice(0, 6) })}
              rows={3}
              className={input}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label}>{t.fCta}</label>
              <input disabled={readOnly} value={current.cta} onChange={(e) => setText({ cta: e.target.value })} className={input} maxLength={30} />
            </div>
            <div>
              <label className={label}>{t.fTerms}</label>
              <input disabled={readOnly} value={current.terms ?? ""} onChange={(e) => setText({ terms: e.target.value })} className={input} maxLength={140} />
            </div>
          </div>
          {!readOnly && o.defaultLocale !== tab && (
            <button type="button" onClick={() => set("defaultLocale", tab)} className="text-sm font-semibold text-primary-700 hover:underline">
              ★ {t.defaultLanguage}: {OFFER_LOCALE_NAMES[tab] ?? tab}
            </button>
          )}
        </div>
      </Card>

      {/* Photo */}
      <Card title={t.secImage}>
        {!readOnly && (
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />} {t.upload}
            </button>
            {o.uploadedImageUrl && (
              <button type="button" onClick={removeUpload} className="inline-flex items-center gap-1.5 text-sm font-semibold text-berry-600">
                <Trash2 className="h-4 w-4" /> {t.removePhoto}
              </button>
            )}
            <span className="text-xs text-ink-500">{t.uploadHint}</span>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) upload(f);
                e.target.value = "";
              }}
            />
          </div>
        )}
        {o.uploadedImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={o.uploadedImageUrl} alt="" className="mb-4 aspect-[3/2] w-full max-w-sm rounded-2xl object-cover ring-4 ring-primary-400" />
        )}
        <p className={label}>{t.templatePhotos}</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {photos.map((p) => (
            <button
              key={p}
              type="button"
              disabled={readOnly}
              onClick={() => set("imageUrl", p)}
              className={`relative overflow-hidden rounded-xl ring-2 transition ${o.imageUrl === p && !o.uploadedImageUrl ? "ring-primary-500" : "ring-transparent hover:ring-ink-200"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              {o.imageUrl === p && (
                <span className="absolute right-1 top-1 rounded-full bg-primary-600 p-0.5 text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Theme */}
      <Card title={t.secTheme}>
        <div className="flex flex-wrap gap-3">
          {pickableThemes(o.theme).map((k) => (
            <button
              key={k}
              type="button"
              disabled={readOnly}
              onClick={() => set("theme", k)}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold ${o.theme === k ? "border-ink-900 ring-2 ring-ink-900" : "border-ink-200"}`}
              style={{ background: themeColor(k, "bg"), color: themeColor(k, "ink") }}
            >
              <span className="h-5 w-5 rounded-full" style={{ background: themeColor(k, "accent") }} />
              <span className="h-5 w-5 rounded-full" style={{ background: themeColor(k, "gold") }} />
              {k.charAt(0) + k.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </Card>

      {/* Tracking */}
      <Card title={t.secTracking}>
        <p className="mb-4 text-sm text-ink-500">{t.trackingHint}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["metaPixelId", t.metaPixel, "123456789012345"],
              ["tiktokPixelId", t.tiktokPixel, "C1A2B3C4D5E6F7G8H9"],
              ["googleAdsId", t.googleAds, "AW-123456789"],
              ["googleAdsLabel", t.googleLabel, "AbCdEfGhIjKlMnOp"],
            ] as const
          ).map(([k, l, ph]) => (
            <div key={k}>
              <label className={label}>{l}</label>
              <input disabled={readOnly} value={o[k]} placeholder={ph} onChange={(e) => set(k, e.target.value)} className={input} />
              {pixelBad(k) && <p className="mt-1 text-xs text-berry-600">{t.invalidPixel}</p>}
            </div>
          ))}
          <div>
            <label className={label}>
              {t.adSpend} ({service?.currency ?? "EUR"})
            </label>
            <input type="number" min={0} step="1" disabled={readOnly} value={o.adSpend} onChange={(e) => set("adSpend", Math.max(0, Number(e.target.value) || 0))} className={input} />
          </div>
        </div>
      </Card>

      {/* Link */}
      <Card title={t.secLink}>
        <p className="mb-3 text-sm text-ink-500">{t.linkHint}</p>
        <label className={label}>{t.slug}</label>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink-400">/site/{businessSlug}/o/</span>
          <input disabled={readOnly} value={o.slug} onChange={(e) => set("slug", e.target.value)} className={`${input} max-w-xs`} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-ink-50 p-3">
          <code className="min-w-0 flex-1 truncate text-sm text-ink-700">{url}</code>
          <button
            type="button"
            onClick={() =>
              navigator.clipboard?.writeText(url).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink-700 ring-1 ring-ink-200"
          >
            <Copy className="h-4 w-4" /> {copied ? t.copied : t.copy}
          </button>
        </div>
      </Card>

      {error && <p className="rounded-2xl bg-berry-50 p-3 text-sm text-berry-700">{error}</p>}

      {/* Sticky actions */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-end gap-2">
          <a
            href={`/site/${businessSlug}/o/${o.slug}?locale=${tab}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-700"
          >
            <ExternalLink className="h-4 w-4" /> {t.preview}
          </a>
          {!readOnly && (
            <>
              <button
                type="button"
                disabled={saving === "saving"}
                onClick={() => save({ published: !o.published })}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold ${o.published ? "border border-ink-200 text-ink-700" : "bg-emerald-600 text-white"}`}
              >
                {o.published ? t.unpublish : t.publish}
              </button>
              <button
                type="button"
                disabled={saving === "saving"}
                onClick={() => save()}
                className="inline-flex min-w-[7rem] items-center justify-center gap-1.5 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg disabled:opacity-60"
              >
                {saving === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : saving === "saved" ? <Check className="h-4 w-4" /> : null}
                {saving === "saving" ? t.saving : saving === "saved" ? t.saved : t.save}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
