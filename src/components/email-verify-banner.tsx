"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

const S = {
  vi: {
    text: "Vui lòng xác minh địa chỉ email {email}. Mở hộp thư (cả mục thư rác) và bấm vào link xác minh.",
    resend: "Gửi lại email",
    change: "Đổi email",
    placeholder: "Email đúng của bạn",
    save: "Lưu và gửi",
    cancel: "Hủy",
    sent: "Đã gửi email xác minh tới {email}.",
    inUse: "Email này đã có tài khoản khác.",
    invalid: "Email không hợp lệ.",
    error: "Không gửi được, vui lòng thử lại.",
  },
  en: {
    text: "Please verify your email address {email}. Open your inbox (and spam folder) and tap the verification link.",
    resend: "Send again",
    change: "Change email",
    placeholder: "Your correct email",
    save: "Save and send",
    cancel: "Cancel",
    sent: "Verification email sent to {email}.",
    inUse: "This email already belongs to another account.",
    invalid: "This email is not valid.",
    error: "Could not send it, please try again.",
  },
  fi: {
    text: "Vahvista sähköpostiosoitteesi {email}. Avaa saapuneet viestit (myös roskaposti) ja napauta vahvistuslinkkiä.",
    resend: "Lähetä uudelleen",
    change: "Vaihda sähköposti",
    placeholder: "Oikea sähköpostisi",
    save: "Tallenna ja lähetä",
    cancel: "Peruuta",
    sent: "Vahvistusviesti lähetetty osoitteeseen {email}.",
    inUse: "Tällä sähköpostilla on jo toinen tili.",
    invalid: "Sähköposti ei kelpaa.",
    error: "Lähetys ei onnistunut, yritä uudelleen.",
  },
};

/** Red reminder for an owner whose email is not verified yet: send the
 * verification email again, or correct the address and send it there. */
export function EmailVerifyBanner({ locale, email: initialEmail, className = "" }: { locale: string; email: string; className?: string }) {
  const t = S[locale as keyof typeof S] ?? S.en;
  const [email, setEmail] = useState(initialEmail);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function send(newEmail?: string) {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/auth/unverified-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEmail ? { email: newEmail } : {}),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { ok?: boolean; email?: string; error?: string } | null;
    setBusy(false);
    if (res?.ok && data?.ok) {
      const to = data.email ?? email;
      setEmail(to);
      setEditing(false);
      setMsg({ ok: true, text: t.sent.replace("{email}", to) });
    } else {
      setMsg({ ok: false, text: data?.error === "EMAIL_IN_USE" ? t.inUse : data?.error === "INVALID_EMAIL" ? t.invalid : t.error });
    }
  }

  return (
    <div role="alert" className={`rounded-2xl px-4 py-3 text-white shadow-sm ${className}`} style={{ backgroundColor: "#c2334d" }}>
      <p className="flex items-start gap-2 text-sm font-semibold leading-snug">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{t.text.replace("{email}", email)}</span>
      </p>
      {editing ? (
        <form
          className="mt-3 flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) void send(draft.trim());
          }}
        >
          <input
            type="email"
            required
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t.placeholder}
            className="min-w-0 flex-1 rounded-full bg-white px-4 py-2 text-sm text-ink-900 outline-none"
          />
          <button type="submit" disabled={busy} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#a0263c] disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {t.save}
          </button>
          <button type="button" onClick={() => setEditing(false)} className="rounded-full px-3 py-2 text-sm font-semibold text-white/90">
            {t.cancel}
          </button>
        </form>
      ) : (
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button type="button" disabled={busy} onClick={() => send()} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#a0263c] disabled:opacity-60">
            {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {t.resend}
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(email);
              setEditing(true);
              setMsg(null);
            }}
            className="rounded-full border border-white/60 px-4 py-1.5 text-xs font-bold text-white"
          >
            {t.change}
          </button>
        </div>
      )}
      {msg && <p className={`mt-2 text-xs font-semibold ${msg.ok ? "text-white" : "text-amber-200"}`}>{msg.text}</p>}
    </div>
  );
}
