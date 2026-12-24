"use client";

import { useRef, useState, type ReactNode } from "react";
import { Loader2, X } from "lucide-react";

export const inputClass = "mt-1 w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]";

/** A button that opens a short form in a dialog. `send` answers null when it was sent, or the text of what went wrong. */
export function FormDialog({ id, button, buttonClass, title, subtitle, t, send, children, thanksClass = "text-ink-900" }: {
  id: string;
  button: ReactNode;
  buttonClass: string;
  title: string;
  subtitle?: string;
  t: { send: string; sending: string; close: string; thanks: string };
  send: (form: FormData) => Promise<string | null>;
  children: ReactNode;
  thanksClass?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (sent) return <p role="status" className={`mt-4 font-semibold ${thanksClass}`}>{t.thanks}</p>;
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={buttonClass}>
        {button}
      </button>
      <dialog ref={dialog} aria-labelledby={`${id}-title`} className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-[#e7d9b8] bg-white p-0 text-left text-ink-900 shadow-2xl backdrop:bg-black/50">
        <form
          className="p-6 sm:p-7"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            setBusy(true);
            setError(null);
            const problem = await send(form);
            setBusy(false);
            if (problem) return setError(problem);
            dialog.current?.close();
            setSent(true);
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id={`${id}-title`} className="text-xl font-bold">{title}</h2>
              {subtitle && <p className="mt-1 font-semibold text-[#8a6a2a]">{subtitle}</p>}
            </div>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink-50">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          {children}
          {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? t.sending : t.send}
          </button>
        </form>
      </dialog>
    </>
  );
}

export const postJson = (url: string, body: unknown) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.ok, () => false);
