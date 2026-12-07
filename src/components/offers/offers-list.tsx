"use client";

import { useState } from "react";
import { Copy, ExternalLink, Eye, Loader2, Megaphone, Pencil, Plus, Trash2 } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { offersStrings } from "@/lib/offers/dashboard-strings";
import { TEMPLATES, TEMPLATE_KEYS, type TemplateKey } from "@/lib/offers/templates";
import type { OfferStats } from "@/lib/offers";

export interface OfferRow {
  id: string;
  slug: string;
  title: string;
  image: string | null;
  discountPercent: number;
  state: "live" | "draft" | "ended";
  endsAt: string | null;
  stats: OfferStats;
}

export function OffersList({
  locale,
  readOnly,
  businessSlug,
  hasServices,
  currency,
  offers,
}: {
  locale: string;
  readOnly: boolean;
  businessSlug: string;
  hasServices: boolean;
  currency: string;
  offers: OfferRow[];
}) {
  const t = offersStrings(locale);
  const router = useRouter();
  const [creating, setCreating] = useState<TemplateKey | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [rows, setRows] = useState(offers);

  async function create(template: TemplateKey) {
    setCreating(template);
    const res = await fetch("/api/business/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ template }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.id) router.push(`/business/dashboard/offers/${data.id}`);
    else setCreating(null);
  }

  async function remove(id: string) {
    if (!confirm(t.removeConfirm)) return;
    const res = await fetch(`/api/business/offers/${id}`, { method: "DELETE" });
    if (res.ok) setRows((r) => r.filter((x) => x.id !== id));
  }

  function copy(slug: string) {
    const url = `${window.location.origin}/site/${businessSlug}/o/${slug}`;
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(slug);
      setTimeout(() => setCopied(null), 1500);
    });
  }

  const money = (c: number) => formatMoney(c, currency, locale);

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-primary-900 to-primary-700 p-6 text-white shadow-xl sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
            <Megaphone className="h-6 w-6 text-[#e8d3a6]" />
          </span>
          <div>
            <h1 className="text-2xl font-bold">{t.title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-100">{t.intro}</p>
          </div>
        </div>
      </div>

      {!readOnly && (
        <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
            <Plus className="h-5 w-5 text-primary-600" /> {t.chooseTemplate}
          </h2>
          {!hasServices ? (
            <p className="mt-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">{t.noServices}</p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {TEMPLATE_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  disabled={!!creating}
                  onClick={() => create(k)}
                  className="group relative overflow-hidden rounded-2xl text-left ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary-300 disabled:opacity-60"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={TEMPLATES[k].hero} alt="" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 text-sm font-semibold text-white">
                    {TEMPLATES[k].name[locale] ?? TEMPLATES[k].name.en}
                  </span>
                  {creating === k && (
                    <span className="absolute inset-0 flex items-center justify-center bg-white/70">
                      <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {rows.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-ink-200 p-8 text-center text-sm text-ink-500">{t.empty}</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {rows.map((o) => (
            <article key={o.id} className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-sm">
              <div className="flex gap-4 p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-ink-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {o.image && <img src={o.image} alt="" className="h-full w-full object-cover" />}
                  {o.discountPercent > 0 && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-primary-600 px-2 py-0.5 text-[11px] font-bold text-white">-{o.discountPercent}%</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      o.state === "live" ? "bg-emerald-100 text-emerald-800" : o.state === "ended" ? "bg-ink-100 text-ink-500" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {t[o.state]}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 font-bold text-ink-900">{o.title}</h3>
                  <p className="mt-1 truncate text-xs text-ink-400">/o/{o.slug}</p>
                </div>
              </div>
              <dl className="grid grid-cols-4 border-y border-ink-100 bg-ink-50/50 text-center">
                {[
                  [t.views, o.stats.views.toLocaleString()],
                  [t.bookings, o.stats.bookings.toLocaleString()],
                  [t.conversion, `${o.stats.conversionPct}%`],
                  [t.costPer, o.stats.costPerBookingCents !== null ? money(o.stats.costPerBookingCents) : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="px-1 py-3">
                    <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{k}</dt>
                    <dd className="mt-0.5 text-base font-bold text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center gap-2 p-3">
                <Link href={`/business/dashboard/offers/${o.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700">
                  {readOnly ? <Eye className="h-4 w-4" /> : <Pencil className="h-4 w-4" />} {t.edit}
                </Link>
                <a href={`/site/${businessSlug}/o/${o.slug}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3.5 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                  <ExternalLink className="h-4 w-4" /> {t.open}
                </a>
                <button type="button" onClick={() => copy(o.slug)} className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3.5 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                  <Copy className="h-4 w-4" /> {copied === o.slug ? t.copied : t.copy}
                </button>
                {!readOnly && (
                  <button type="button" onClick={() => remove(o.id)} className="ml-auto rounded-full p-2 text-ink-400 hover:bg-berry-50 hover:text-berry-600" aria-label={t.remove}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              {o.stats.revenueCents > 0 && (
                <p className="px-4 pb-3 text-xs text-ink-500">
                  {t.revenue}: <span className="font-semibold text-ink-800">{money(o.stats.revenueCents)}</span>
                  {o.stats.adSpendCents > 0 && (
                    <>
                      {" · "}
                      {t.adSpend}: <span className="font-semibold text-ink-800">{money(o.stats.adSpendCents)}</span>
                    </>
                  )}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
