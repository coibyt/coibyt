"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { PasswordInput } from "@/components/password-input";
import type { WelcomeStrings } from "@/lib/claims/welcome";

const MAIN = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary-600 px-6 font-bold text-white hover:bg-primary-700 disabled:opacity-60";

function useAct(token: string, failed: string, taken?: string) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function act(body: Record<string, string>) {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/listing-claims/${token}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const code = res?.ok ? null : ((await res?.json().catch(() => null)) as { error?: string } | null)?.error;
    setBusy(false);
    if (!res?.ok) {
      setError(code === "TAKEN" && taken ? taken : failed);
      return false;
    }
    router.refresh();
    return true;
  }
  return { busy, act, message: error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p> };
}

export function ConfirmClaim({ token, label, failed }: { token: string; label: string; failed: string }) {
  const { busy, act, message } = useAct(token, failed);
  return (
    <>
      <button type="button" disabled={busy} onClick={() => act({ action: "confirm" })} className={`${MAIN} mt-5 w-full sm:w-auto`}>
        {label}
      </button>
      {message}
    </>
  );
}

/** Confirms the address and makes the account in one go. */
export function CreateAccount({ token, email, t, failed }: { token: string; email: string; t: WelcomeStrings["account"]; failed: string }) {
  const { busy, act, message } = useAct(token, failed);
  const [password, setPassword] = useState("");
  return (
    <form
      className="mt-5"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!(await act({ action: "confirm", password }))) return;
        await signIn("credentials", { email, password, redirect: false }).catch(() => null);
        window.location.reload();
      }}
    >
      <label className="block text-sm font-semibold text-ink-900">
        Email
        <input type="email" name="email" value={email} readOnly autoComplete="username" className="mt-1 w-full rounded-2xl border border-ink-200 bg-mist-50 px-4 py-3 text-base text-ink-600" />
      </label>
      <label className="mt-4 block text-sm font-semibold text-ink-900">
        {t.password}
        <PasswordInput name="password" required minLength={8} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} wrapperClassName="mt-1" className="w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]" />
      </label>
      <p className="mt-1 text-sm text-ink-500">{t.hint}</p>
      <button type="submit" disabled={busy} className={`${MAIN} mt-4 w-full`}>
        {t.create}
      </button>
      {message}
    </form>
  );
}

export function AnswerClaim({ token, label, button, failed }: { token: string; label: string; button: string; failed: string }) {
  const { busy, act, message } = useAct(token, failed);
  const [text, setText] = useState("");
  return (
    <form
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        void act({ action: "answer", text });
      }}
    >
      <label className="block text-sm font-semibold text-ink-900">
        {label}
        <textarea required maxLength={2000} rows={4} value={text} onChange={(e) => setText(e.target.value)} className="mt-1 w-full rounded-2xl border border-ink-200 px-4 py-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b08a3e]" />
      </label>
      <button type="submit" disabled={busy} className={`${MAIN} mt-3 w-full sm:w-auto`}>
        {button}
      </button>
      {message}
    </form>
  );
}

export function LinkSalon({ token, salons, t, failed }: { token: string; salons: { id: string; name: string; city: string | null }[]; t: { choose: string; link: string; taken: string }; failed: string }) {
  const { busy, act, message } = useAct(token, failed, t.taken);
  const [id, setId] = useState(salons[0].id);
  return (
    <fieldset className="mt-4">
      <legend className="text-sm font-semibold text-ink-900">{t.choose}</legend>
      <div className="mt-2 space-y-2">
        {salons.map((s) => (
          <label key={s.id} className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl border border-ink-200 px-4 py-2 has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50">
            <input type="radio" name="salon" value={s.id} checked={id === s.id} onChange={() => setId(s.id)} className="h-5 w-5 accent-primary-600" />
            <span className="min-w-0 break-words font-semibold text-ink-900">
              {s.name}
              {s.city && <span className="block text-sm font-normal text-ink-500">{s.city}</span>}
            </span>
          </label>
        ))}
      </div>
      <button type="button" disabled={busy} onClick={() => act({ action: "link", businessId: id })} className={`${MAIN} mt-4 w-full sm:w-auto`}>
        {t.link}
      </button>
      {message}
    </fieldset>
  );
}

export function UnlinkSalon({ token, label, failed }: { token: string; label: string; failed: string }) {
  const { busy, act, message } = useAct(token, failed);
  return (
    <div>
      <button type="button" disabled={busy} onClick={() => act({ action: "unlink" })} className="min-h-[44px] text-sm font-semibold text-ink-600 underline underline-offset-4 disabled:opacity-60">
        {label}
      </button>
      {message}
    </div>
  );
}
