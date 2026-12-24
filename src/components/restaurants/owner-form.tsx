"use client";

import { useRef, useState } from "react";
import { FileText, Loader2, Paperclip, X } from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { FOOD, type FoodStrings } from "@/lib/restaurants/strings";
import type { FoodLang } from "@/lib/restaurants/types";

const MAX = 5;
const input = "mt-1 w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";

/** "I'm the owner": corrections, pictures and the menu, sent to the VaraaAi team. A grocery store
 * (/asian-groceries) has the id "shop:<id>" and its own `text` and `button`. */
export function OwnerForm({ id, name, lang, text, button }: { id: string; name: string; lang: FoodLang; text?: FoodStrings["form"]; button?: string }) {
  const t = text ?? FOOD[lang].form;
  const dialog = useRef<HTMLDialogElement>(null);
  const [files, setFiles] = useState<{ blob: Blob; label: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function choose(list: FileList | null) {
    setError(null);
    for (const f of [...(list ?? [])].slice(0, MAX - files.length)) {
      try {
        const blob = f.type === "application/pdf" ? f : await shrinkPhoto(f);
        if (blob.size > 4 * 1024 * 1024) throw new Error("size");
        setFiles((x) => [...x, { blob, label: f.name }].slice(0, MAX));
      } catch {
        setError(t.badFile);
      }
    }
  }
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    form.set("id", id);
    form.set("locale", lang);
    files.forEach((f, i) => form.append("file", f.blob, f.blob.type === "application/pdf" ? `menu-${i}.pdf` : `photo-${i}.jpg`));
    setBusy(true);
    setError(null);
    const ok = await fetch("/api/restaurants/owner", { method: "POST", body: form }).then((r) => r.ok, () => false);
    setBusy(false);
    if (!ok) return setError(t.failed);
    dialog.current?.close();
    setSent(true);
  }

  if (sent)
    return (
      <p role="status" className="mt-5 font-semibold text-[#e8d3a6]">
        {t.thanks}
      </p>
    );
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="mt-5 inline-flex min-h-[48px] items-center rounded-full bg-[#e8d3a6] px-6 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
        {button ?? FOOD[lang].ownerButton}
      </button>
      <dialog ref={dialog} aria-labelledby="owner-form-title" className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-[#e7d9b8] bg-white p-0 text-left text-ink-900 shadow-2xl backdrop:bg-black/50">
        <form onSubmit={send} className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="owner-form-title" className="text-xl font-bold">
                {t.title}
              </h2>
              <p className="mt-1 font-semibold text-[#8a6a2a]">{name}</p>
            </div>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink-50">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <label className="mt-4 block text-sm font-semibold">
            {t.name}
            <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={input} />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            {t.email}
            <input name="email" type="email" required maxLength={180} autoComplete="email" className={input} />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            {t.message}
            <textarea name="message" required minLength={3} maxLength={3000} rows={4} aria-describedby="owner-form-hint" className={input} />
          </label>
          <p id="owner-form-hint" className="mt-1 text-sm text-ink-500">
            {t.hint}
          </p>

          {files.length < MAX && (
            <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-[#d9c48f] bg-[#fdfaf2] p-4 focus-within:ring-2 focus-within:ring-[#b08a3e]">
              <Paperclip className="h-6 w-6 shrink-0 text-[#b08a3e]" aria-hidden />
              <span>
                <span className="block text-sm font-semibold">{t.files}</span>
                <span className="block text-xs text-ink-500">{t.filesHint}</span>
              </span>
              <input
                type="file"
                multiple
                accept="image/*,application/pdf"
                className="sr-only"
                disabled={busy}
                onChange={(e) => {
                  void choose(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
          )}
          {files.length > 0 && (
            <ul className="mt-2 space-y-1">
              {files.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                  <span className="min-w-0 flex-1 truncate">{f.label}</span>
                  <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="min-h-[44px] px-2 font-semibold underline">
                    {t.remove}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <label className="mt-4 flex items-start gap-3 text-sm text-ink-700">
            <input type="checkbox" name="confirm" value="1" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#4a2a72]" />
            {t.confirm}
          </label>
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? t.sending : t.send}
          </button>
        </form>
      </dialog>
    </>
  );
}
