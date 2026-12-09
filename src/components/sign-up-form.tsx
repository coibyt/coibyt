"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { safeCallback } from "@/lib/safe-callback";
import { PasswordInput } from "@/components/password-input";

export function SignUpForm() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  // Where to go once the account exists, e.g. back to the Academy lesson.
  const callbackUrl = safeCallback(useSearchParams().get("callbackUrl"));

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [emailOptIn, setEmailOptIn] = useState(true);
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        locale,
        emailMarketingOptIn: emailOptIn,
        smsMarketingOptIn: smsOptIn,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setLoading(false);
      setError(
        data?.error === "EMAIL_IN_USE" ? t("emailInUse") : t("invalidCredentials")
      );
      return;
    }

    await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    setLoading(false);
    // Pages outside the language routes (/estate, /life) must not get a /en prefix.
    if (/^\/(estate|life)(\/|\?|$)/.test(callbackUrl)) return void window.location.assign(callbackUrl);
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="name">{t("name")}</label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="email">{t("email")}</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="phone">{t("phone")}</label>
          <input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="password">{t("password")}</label>
          <PasswordInput
            id="password"
            required
            minLength={8}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="confirmPassword">{t("confirmPassword")}</label>
          <PasswordInput
            id="confirmPassword"
            required
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            className="input"
          />
        </div>
        <div>
          <p className="label">
            {locale === "vi"
              ? "Bạn muốn nhận tin nhắn và thông báo tiếp thị bằng cách nào?"
              : locale === "fi" ? "Miten haluat vastaanottaa markkinointiviestejä?" : "How would you like to receive marketing messages?"}
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-ink-700">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={emailOptIn}
                onChange={(e) => setEmailOptIn(e.target.checked)}
              />
              {locale === "vi" ? "Qua email" : locale === "fi" ? "Sähköpostilla" : "By email"}
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={smsOptIn}
                onChange={(e) => setSmsOptIn(e.target.checked)}
              />
              {locale === "vi" ? "Qua tin nhắn văn bản" : locale === "fi" ? "Tekstiviestillä" : "By text message"}
            </label>
          </div>
        </div>

        {error && <p className="text-sm text-berry-500">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {t("signUpButton")}
        </button>

        <p className="text-center text-xs text-ink-400">
          {locale === "vi" ? "Bằng việc tiếp tục, tôi đồng ý " : locale === "fi" ? "Jatkamalla hyväksyn VaraaAi.comin " : "By continuing, I agree to "}
          <Link
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-600 underline hover:no-underline"
          >
            {locale === "vi" ? "Điều khoản sử dụng" : locale === "fi" ? "käyttöehdot" : "Terms of Use"}
          </Link>
          {locale === "vi" ? " và " : locale === "fi" ? " ja " : " and "}
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-600 underline hover:no-underline"
          >
            {locale === "vi" ? "Chính sách bảo mật" : locale === "fi" ? "tietosuojakäytännön" : "Privacy Policy"}
          </Link>
          {locale === "vi" ? " của VaraaAi.com." : locale === "fi" ? "." : " of VaraaAi.com."}
        </p>
      </form>

      <p className="text-center text-sm text-ink-400">
        {t("haveAccount")}{" "}
        <Link href={callbackUrl === "/" ? "/auth/sign-in" : `/auth/sign-in?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-medium text-primary-500">
          {t("signInInstead")}
        </Link>
      </p>
    </div>
  );
}
