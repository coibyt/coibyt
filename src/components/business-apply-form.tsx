"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { Loader2 } from "lucide-react";
import { AddressAutocomplete, type AddressSuggestion } from "@/components/address-autocomplete";
import { COUNTRIES } from "@/lib/countries";
import { PasswordInput } from "@/components/password-input";
import { trackAdsConversion } from "@/lib/ads-conversions";
import { firstTouch } from "@/lib/owner-start/first-touch";

export function BusinessApplyForm({
  categories,
  isAuthenticated,
  initialName = "",
  initialEmail = "",
}: {
  categories: { id: string; name: string }[];
  isAuthenticated: boolean;
  /** Prefilled when coming from Loyalty Lite's upgrade button. */
  initialName?: string;
  initialEmail?: string;
}) {
  const t = useTranslations("business");
  const tAuth = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  const [form, setForm] = useState({
    name: initialName,
    description: "",
    categoryId: categories[0]?.id ?? "",
    addressLine: "",
    city: "",
    phone: "",
  });
  // Only used when the visitor isn't signed in yet — this application also
  // creates their account, so it needs the same fields regular sign-up does.
  const [account, setAccount] = useState({
    ownerName: "",
    email: initialEmail,
    password: "",
    confirmPassword: "",
  });
  const [emailOptIn, setEmailOptIn] = useState(true);
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [country, setCountry] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onAddressSelect(s: AddressSuggestion) {
    setForm((f) => ({
      ...f,
      addressLine: s.addressLine ?? f.addressLine,
      city: s.city ?? f.city,
    }));
    setPin({ lat: s.lat, lng: s.lng });
    // Only pre-fill from the address — never override a country the owner
    // already picked by hand in the select below.
    if (!country && s.countryCode) setCountry(s.countryCode.toUpperCase());
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isAuthenticated && account.password !== account.confirmPassword) {
      setError(tAuth("passwordMismatch"));
      return;
    }
    setLoading(true);
    setError(null);
    const res = await fetch("/api/business/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        lat: pin?.lat,
        lng: pin?.lng,
        country,
        touch: firstTouch(),
        locale: ["vi", "en", "fi", "de"].includes(locale) ? locale : "en",
        ...(isAuthenticated
          ? {}
          : {
              ownerName: account.ownerName,
              email: account.email,
              password: account.password,
              emailMarketingOptIn: emailOptIn,
              smsMarketingOptIn: smsOptIn,
            }),
      }),
    });
    if (!res.ok) {
      setLoading(false);
      const data = await res.json().catch(() => ({}));
      setError(data.error === "EMAIL_IN_USE" ? tAuth("emailInUse") : locale === "vi" ? "Có lỗi xảy ra, vui lòng thử lại." : locale === "fi" ? "Jokin meni pieleen, yritä uudelleen." : "Something went wrong, please try again.");
      return;
    }
    // The salon exists now: count the sign-up for Google Ads before leaving the form.
    trackAdsConversion("businessSignup");
    if (!isAuthenticated) {
      await signIn("credentials", {
        email: account.email,
        password: account.password,
        redirect: false,
      });
    }
    // Already signed in with a verified email: the salon is live, straight to
    // the how-to videos. Everyone else sees "check your email" (with them).
    const live = isAuthenticated ? await res.json().catch(() => null) : null;
    setLoading(false);
    router.push(live?.first ? "/business/start?new=1" : "/business/apply");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      {!isAuthenticated && (
        <>
          <div>
            <p className="mb-1 font-semibold text-ink-900">
              {locale === "vi" ? "Tạo tài khoản của bạn" : locale === "fi" ? "Luo tilisi" : "Create your account"}
            </p>
            <p className="text-xs text-ink-400">
              {locale === "vi"
                ? "Tài khoản này sẽ là tài khoản đăng nhập của bạn với vai trò chủ salon, đồng thời cũng là tài khoản khách hàng của bạn trên VaraaAi."
                : locale === "fi" ? "Tästä tulee kirjautumisesi salongin omistajana – ja samalla se on oma VaraaAi-asiakastilisi." : "This becomes your login as the salon owner — and it's also your own VaraaAi customer account."}
            </p>
          </div>
          <div>
            <label className="label">{tAuth("name")}</label>
            <input
              required
              className="input"
              value={account.ownerName}
              onChange={(e) => setAccount({ ...account, ownerName: e.target.value })}
            />
          </div>
          <div>
            <label className="label">{tAuth("email")}</label>
            <input
              type="email"
              required
              className="input"
              value={account.email}
              onChange={(e) => setAccount({ ...account, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label">{tAuth("password")}</label>
            <PasswordInput
              required
              minLength={8}
              className="input"
              value={account.password}
              onChange={(e) => setAccount({ ...account, password: e.target.value })}
            />
          </div>
          <div>
            <label className="label">{tAuth("confirmPassword")}</label>
            <PasswordInput
              required
              className="input"
              value={account.confirmPassword}
              onChange={(e) => setAccount({ ...account, confirmPassword: e.target.value })}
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
          <hr className="border-ink-100" />
        </>
      )}
      <div>
        <label className="label">{t("name")}</label>
        <input
          required
          className="input"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div>
        <label className="label">{t("description")}</label>
        <textarea
          rows={3}
          className="input"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <div>
        <label className="label">{t("category")}</label>
        <select
          className="input"
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">{t("address")}</label>
        <AddressAutocomplete
          value={form.addressLine}
          onChange={(addressLine) => setForm({ ...form, addressLine })}
          onSelect={onAddressSelect}
          pin={pin}
          onPinDrag={(lat, lng) => setPin({ lat, lng })}
        />
      </div>
      <div>
        <label className="label">
          {t("country")}
        </label>
        <p className="mb-1 text-xs text-ink-400">
          {t("countryHint")}
        </p>
        <select
          required
          className="input"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="" disabled>
            {t("countryPlaceholder")}
          </option>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">{t("city")}</label>
        <input
          required
          className="input"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
      </div>
      <div>
        <label className="label">{t("phone")}</label>
        <input
          required
          className="input"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>
      {error && <p className="text-sm text-berry-500">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {t("submit")}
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
      {!isAuthenticated && (
        <p className="text-center text-xs text-ink-400">
          {tAuth("haveAccount")}{" "}
          <Link href={`/auth/sign-in?callbackUrl=/business/apply`} className="font-medium text-primary-500">
            {tAuth("signInInstead")}
          </Link>
        </p>
      )}
    </form>
  );
}
