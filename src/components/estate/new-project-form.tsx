"use client";

import { useState } from "react";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { manageStrings } from "@/lib/estate/manage-strings";
import { ESTATE_TRIAL_DAYS } from "@/lib/estate/plan";
import type { EstateLocale } from "@/lib/estate/types";

export function NewProjectForm({ locale }: { locale: EstateLocale }) {
  const m = manageStrings(locale);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/estate/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok && j.slug) return void window.location.assign(`/estate/dashboard/${j.slug}?locale=${locale}`);
    setBusy(false);
    setError(j.error === "TOO_MANY" ? m.tooMany : m.error);
  }

  return (
    <form onSubmit={submit} className="h-fit rounded-3xl bg-ink-900 p-6 text-white shadow-xl">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold">
        <Plus className="h-5 w-5 text-[#e8d3a6]" /> {m.newTitle}
      </h2>
      <p className="mt-1 text-sm text-white/70">{m.newText}</p>
      <label className="mt-5 block text-xs font-semibold uppercase tracking-wider text-white/60">{m.name}</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={m.namePh} maxLength={120} required minLength={2} className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-ink-900 outline-none" />
      {error && <p className="mt-2 text-sm font-semibold text-rose-300">{error}</p>}
      <button type="submit" disabled={busy || name.trim().length < 2} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#e8d3a6] px-6 py-3 font-bold text-ink-900 disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {m.create}
      </button>
      <p className="mt-3 text-center text-xs text-white/60">Pro · {ESTATE_TRIAL_DAYS} {locale === "vi" ? "ngày dùng thử miễn phí" : locale === "fi" ? "päivän ilmainen kokeilu" : "day free trial"}</p>
    </form>
  );
}
