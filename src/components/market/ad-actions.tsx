"use client";

import { useState } from "react";
import { Flag, Mail, Phone } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { AdForm } from "@/components/market/ad-form";
import type { AdFields } from "@/lib/market/shared";
import { marketStrings } from "@/lib/market/strings";
import type { ToolkitLang } from "@/lib/toolkit/paths";

/** The poster's details, fetched only when somebody asks for them. */
export function ShowContact({ id, lang }: { id: string; lang: ToolkitLang }) {
  const s = marketStrings(lang);
  const [c, setC] = useState<{ name: string; phone: string | null; email: string | null } | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  if (c) {
    const row = "flex min-h-12 items-center gap-3 break-all rounded-xl bg-primary-50 px-4 py-2 text-lg font-bold text-primary-700 hover:bg-primary-100";
    return (
      <div className="space-y-2" aria-live="polite">
        <p className="font-bold text-ink-900">{c.name}</p>
        {c.phone && <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className={row}><Phone className="h-5 w-5 shrink-0" aria-hidden /> {c.phone}</a>}
        {c.email && <a href={`mailto:${c.email}`} className={`${row} !text-base`}><Mail className="h-5 w-5 shrink-0" aria-hidden /> {c.email}</a>}
      </div>
    );
  }
  return (
    <>
      <button
        type="button"
        disabled={state === "busy"}
        className="btn-primary min-h-12 w-full justify-center"
        onClick={async () => {
          setState("busy");
          const r = await fetch(`/api/market/${id}/contact`, { method: "POST" }).then((x) => (x.ok ? x.json() : null), () => null);
          setC(r);
          setState(r ? "idle" : "error");
        }}
      >
        {s.showContact}
      </button>
      {state === "error" && <p role="alert" className="mt-2 text-sm font-semibold text-red-700">{s.contactFail}</p>}
    </>
  );
}

export function ReportAd({ id, lang }: { id: string; lang: ToolkitLang }) {
  const s = marketStrings(lang);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  if (state === "done") return <p role="status" className="text-sm font-semibold text-ink-700">{s.reported}</p>;
  return (
    <button
      type="button"
      disabled={state === "busy"}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-700 underline underline-offset-4 hover:text-ink-900"
      onClick={async () => {
        setState("busy");
        setState((await fetch(`/api/market/${id}/report`, { method: "POST" }).then((r) => r.ok, () => false)) ? "done" : "error");
      }}
    >
      <Flag className="h-4 w-4" aria-hidden /> {state === "error" ? s.reportFail : s.report}
    </button>
  );
}

/** Everything the poster can do with their own ad. */
export function ManageAd({ token, lang, locale, status, ad, countries }: { token: string; lang: ToolkitLang; locale: string; status: string; ad: AdFields; countries: { code: string; name: string }[] }) {
  const s = marketStrings(lang);
  const m = s.manage;
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [gone, setGone] = useState(false);
  async function act(init: RequestInit, ok: string) {
    setBusy(true);
    const good = await fetch(`/api/market/manage/${token}`, init).then((r) => r.ok, () => false);
    setBusy(false);
    setMsg(good ? ok : m.fail);
    if (good && init.method !== "DELETE") router.refresh();
    return good;
  }
  const patch = (action: string): RequestInit => ({ method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) });
  if (gone) return <p role="status" className="rounded-3xl bg-white p-6 text-lg font-bold ring-1 ring-ink-100">{m.deleted}</p>;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {(status === "LIVE" || status === "EXPIRED") && <button type="button" disabled={busy} className="btn-primary min-h-12" onClick={() => act(patch("renew"), m.saved)}>{m.renew}</button>}
        {status !== "CLOSED" && <button type="button" disabled={busy} className="btn-outline min-h-12" onClick={() => act(patch("close"), m.saved)}>{m.close}</button>}
        <button
          type="button"
          disabled={busy}
          className="btn-ghost min-h-12 !text-red-700"
          onClick={async () => {
            if (window.confirm(m.removeAsk) && (await act({ method: "DELETE" }, m.deleted))) setGone(true);
          }}
        >
          {m.remove}
        </button>
      </div>
      {msg && <p role="status" className="font-bold text-ink-900">{msg}</p>}
      <div>
        <h2 className="text-xl font-extrabold text-ink-900">{m.edit}</h2>
        <p className="mb-4 mt-1 text-[15px] text-ink-700">{m.editNote}</p>
        <AdForm key={status + ad.title} lang={lang} locale={locale} countries={countries} country={ad.country} initial={ad} token={token} onSaved={() => { setMsg(m.saved); window.scrollTo({ top: 0 }); router.refresh(); }} />
      </div>
    </div>
  );
}
