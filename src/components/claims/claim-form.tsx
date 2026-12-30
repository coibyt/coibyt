"use client";

import { useState } from "react";
import { FileText, Loader2, MailCheck, Paperclip } from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import type { ClaimStrings } from "@/lib/claims/strings";

type Text = Omit<ClaimStrings["form"], "emailHint" | "sentText">;
const input = "mt-1 w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";

/** "Nhận trang này": who the applicant is and how to reach them. `sentText` holds "{email}". */
export function ClaimForm({ listingId, locale, t, emailHint, sentText, email }: { listingId: string; locale: string; t: Text; emailHint: string; sentText: string; /** Of the signed-in visitor. */ email: string }) {
  const [proof, setProof] = useState<{ blob: Blob; label: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function choose(f: File | undefined) {
    if (!f) return;
    setError(null);
    try {
      const blob = f.type === "application/pdf" ? f : await shrinkPhoto(f);
      if (blob.size > 4 * 1024 * 1024) throw new Error("size");
      setProof({ blob, label: f.name });
    } catch {
      setError(t.badFile);
    }
  }
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    form.set("listingId", listingId);
    form.set("locale", locale);
    if (proof) form.set("proof", proof.blob, "proof");
    setBusy(true);
    setError(null);
    const res = await fetch("/api/listing-claims", { method: "POST", body: form }).catch(() => null);
    const code = res?.ok ? null : (((await res?.json().catch(() => null)) as { error?: string } | null)?.error ?? "FAILED");
    setBusy(false);
    if (code) return setError(code === "FILE" ? t.badFile : code === "TOO_MANY" ? t.tooMany : t.failed);
    setSent(String(form.get("email")).trim());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (sent)
    return (
      <div role="status" className="rounded-3xl border border-[#e8d3a6] bg-white p-6 text-center shadow-sm sm:p-8">
        <MailCheck className="mx-auto h-10 w-10 text-[#b08a3e]" aria-hidden />
        <h2 className="mt-3 text-xl font-extrabold text-ink-900">{t.sentTitle}</h2>
        <p className="mt-2 break-words leading-relaxed text-ink-600">{sentText.replace("{email}", () => sent)}</p>
      </div>
    );
  return (
    <form onSubmit={send} className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-8">
      <label className="block text-sm font-semibold text-ink-900">
        {t.name}
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={input} />
      </label>
      <label className="mt-4 block text-sm font-semibold text-ink-900">
        {t.role}
        <select name="role" className={input}>
          {(["OWNER", "MANAGER", "AGENT"] as const).map((r) => (
            <option key={r} value={r}>
              {t.roles[r]}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-4 block text-sm font-semibold text-ink-900">
        {t.email}
        <input name="email" type="email" defaultValue={email} required maxLength={180} autoComplete="email" aria-describedby="claim-email-hint" className={input} />
      </label>
      <p id="claim-email-hint" className="mt-1 break-words text-sm text-ink-500">
        {emailHint}
      </p>
      <label className="mt-4 block text-sm font-semibold text-ink-900">
        {t.phone}
        <input name="phone" type="tel" required minLength={6} maxLength={40} autoComplete="tel" className={input} />
      </label>
      <label className="mt-4 block text-sm font-semibold text-ink-900">
        {t.note}
        <textarea name="note" maxLength={2000} rows={3} aria-describedby="claim-note-hint" className={input} />
      </label>
      <p id="claim-note-hint" className="mt-1 text-sm text-ink-500">
        {t.noteHint}
      </p>
      {proof ? (
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#d9c48f] bg-[#fdfaf2] px-4 py-2 text-sm">
          <FileText className="h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden />
          <span className="min-w-0 flex-1 truncate">{proof.label}</span>
          <button type="button" onClick={() => setProof(null)} className="min-h-[44px] px-2 font-semibold underline">
            {t.remove}
          </button>
        </div>
      ) : (
        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-[#d9c48f] bg-[#fdfaf2] p-4 focus-within:ring-2 focus-within:ring-[#b08a3e]">
          <Paperclip className="h-6 w-6 shrink-0 text-[#b08a3e]" aria-hidden />
          <span>
            <span className="block text-sm font-semibold text-ink-900">{t.proof}</span>
            <span className="block text-sm text-ink-500">{t.proofHint}</span>
          </span>
          <input
            type="file"
            accept="image/*,application/pdf"
            className="sr-only"
            onChange={(e) => {
              void choose(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </label>
      )}
      <p className="mt-4 text-sm leading-relaxed text-ink-500">{t.privacy}</p>
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-6 font-bold text-white hover:bg-primary-700 disabled:opacity-60">
        {busy && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
        {t.send}
      </button>
    </form>
  );
}
