"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export function JoinButton({ token, locale, label, errors }: { token: string; locale: string; label: string; errors: Record<string, string> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function join() {
    setBusy(true);
    const res = await fetch("/api/estate/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) }).catch(() => null);
    const j = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok && j.slug) return void window.location.assign(`/estate/${j.slug}?locale=${locale}#plan`);
    setBusy(false);
    setError(errors[j.error] ?? errors.other);
  }
  return (
    <div className="mt-6">
      <button type="button" onClick={join} disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-bold text-white disabled:opacity-60">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} {label}
      </button>
      {error && <p className="mt-2 text-sm font-semibold text-berry-600">{error}</p>}
    </div>
  );
}
