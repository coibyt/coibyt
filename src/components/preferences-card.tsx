"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Loader2, Check } from "lucide-react";
import { routing } from "@/i18n/routing";
import { SUPPORTED_CURRENCIES } from "@/lib/money";

const LOCALE_LABELS: Record<string, string> = {
  vi: "Vietnamese",
  en: "English",
  fi: "Finnish",
  pl: "Polish",
  de: "German",
  km: "Khmer",
  th: "Thai",
  sv: "Swedish",
  fr: "French",
  ko: "Korean",
  ja: "Japanese",
  zh: "Chinese",
  lv: "Latvian",
  et: "Estonian",
  be: "Belarusian",
  bg: "Bulgarian",
  cs: "Czech",
  hu: "Hungarian",
  ro: "Romanian",
  ru: "Russian",
  sk: "Slovak",
  uk: "Ukrainian",
  no: "Norwegian",
  da: "Danish",
  nl: "Dutch",
  it: "Italian",
  es: "Spanish",
  he: "Hebrew",
  hi: "Hindi",
  id: "Indonesian",
  ms: "Malay",
  fil: "Filipino",
  ar: "Arabic",
  tr: "Turkish",
  pt: "Portuguese",
};

/** Language names for the Finnish dashboard. */
const LOCALE_LABELS_FI: Record<string, string> = {
  vi: "Vietnam",
  en: "Englanti",
  fi: "Suomi",
  pl: "Puola",
  de: "Saksa",
  km: "Khmer",
  th: "Thai",
  sv: "Ruotsi",
  fr: "Ranska",
  ko: "Korea",
  ja: "Japani",
  zh: "Kiina",
  lv: "Latvia",
  et: "Viro",
  be: "Valkovenäjä",
  bg: "Bulgaria",
  cs: "Tšekki",
  hu: "Unkari",
  ro: "Romania",
  ru: "Venäjä",
  sk: "Slovakki",
  uk: "Ukraina",
  no: "Norja",
  da: "Tanska",
  nl: "Hollanti",
  it: "Italia",
  es: "Espanja",
  he: "Heprea",
  hi: "Hindi",
  id: "Indonesia",
  ms: "Malaiji",
  fil: "Filipino",
  ar: "Arabia",
  tr: "Turkki",
  pt: "Portugali",
};

const CANCEL_WINDOW_OPTIONS = [2, 6, 12, 24, 48, 72];

export interface BusinessPreferences {
  defaultLocale: string;
  defaultCurrency: string;
  cancellationWindowHours: number;
  cancellationPolicy: string;
}

export function PreferencesCard({ preferences }: { preferences: BusinessPreferences }) {
  const t = useTranslations("settingsCards");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const [form, setForm] = useState(preferences);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save() {
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/business/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div className="card p-5">
      <h2 className="mb-1 font-semibold text-ink-900">{t("prefsTitle")}</h2>
      <p className="mb-3 text-xs text-ink-400">{t("prefsSubtitle")}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="label">{t("defaultLanguage")}</label>
          <select
            className="input"
            value={form.defaultLocale}
            onChange={(e) => setForm({ ...form, defaultLocale: e.target.value })}
          >
            {routing.locales.map((l) => (
              <option key={l} value={l}>
                {(locale === "fi" ? LOCALE_LABELS_FI[l] : undefined) ?? LOCALE_LABELS[l] ?? l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">{t("defaultCurrency")}</label>
          <select
            className="input"
            value={form.defaultCurrency}
            onChange={(e) => setForm({ ...form, defaultCurrency: e.target.value })}
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">{t("cancelUpTo")}</label>
          <select
            className="input"
            value={form.cancellationWindowHours}
            onChange={(e) =>
              setForm({ ...form, cancellationWindowHours: Number(e.target.value) })
            }
          >
            {CANCEL_WINDOW_OPTIONS.map((h) => (
              <option key={h} value={h}>
                {t("hoursBefore", { hours: h })}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-ink-400">
            {locale === "vi"
              ? "Trễ hơn mốc này, khách vẫn báo hủy được từ email nhắc 24 giờ, và lần đó được tính là hủy trễ."
              : locale === "fi"
                ? "Tämän jälkeen asiakas voi vielä perua 24 tunnin muistutuksesta, ja se kirjataan myöhäiseksi perumiseksi."
                : "After this, customers can still cancel from the 24-hour reminder, and it counts as a late cancellation."}
          </p>
        </div>
      </div>

      <div className="mt-3">
        <label className="label">{t("policyLabel")}</label>
        <p className="mb-1 text-xs text-ink-400">{t("policyHint")}</p>
        <textarea
          rows={3}
          className="input"
          value={form.cancellationPolicy}
          onChange={(e) => setForm({ ...form, cancellationPolicy: e.target.value })}
        />
      </div>

      <button onClick={save} disabled={saving} className="btn-primary mt-4 !px-4 !py-2 text-xs">
        {saving ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : saved ? (
          <Check className="h-3.5 w-3.5" />
        ) : null}
        {tCommon("save")}
      </button>
    </div>
  );
}
