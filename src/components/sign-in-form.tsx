"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { safeCallback } from "@/lib/safe-callback";
import { PasswordInput } from "@/components/password-input";

export function SignInForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallback(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError(t("invalidCredentials"));
      return;
    }
    // Pages outside the language routes (/estate, /life) must not get a /en prefix.
    if (/^\/(estate|life)(\/|\?|$)/.test(callbackUrl)) return void window.location.assign(callbackUrl);
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">{t("email")}</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="password">{t("password")}</label>
            <Link href="/auth/forgot-password" className="text-xs font-medium text-primary-500 hover:underline">
              {t("forgotPassword")}
            </Link>
          </div>
          <PasswordInput
            id="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </div>
        {error && <p className="text-sm text-berry-500">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {t("signInButton")}
        </button>
      </form>

      <p className="text-center text-sm text-ink-400">
        {t("noAccount")}{" "}
        <Link href={callbackUrl === "/" ? "/auth/sign-up" : `/auth/sign-up?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-medium text-primary-500">
          {t("createOne")}
        </Link>
      </p>
    </div>
  );
}
