"use client";

import { Plus } from "lucide-react";
import { FormDialog, inputClass, postJson } from "@/components/groceries/form-dialog";
import { IMPORTS } from "@/lib/imports/strings";
import type { Lang } from "@/lib/imports/types";

/** "Add a missing place": goes to the support inbox; an admin checks the place first. */
export function MissingImport({ lang }: { lang: Lang }) {
  const t = IMPORTS[lang].missing;
  const label = "mt-4 block text-sm font-semibold";
  return (
    <section className="rounded-3xl bg-primary-800 p-6 text-white sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight">{t.heading}</h2>
      <p className="mt-2 max-w-xl leading-relaxed text-white/85">{t.text}</p>
      <FormDialog
        id="missing-import"
        button={<><Plus className="h-5 w-5" aria-hidden /> {t.button}</>}
        buttonClass="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#e8d3a6] px-6 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]"
        title={t.title}
        t={t}
        thanksClass="text-[#e8d3a6]"
        send={async (form) => ((await postJson("/api/groceries/missing", { ...Object.fromEntries(form), locale: lang, guide: "import", country: "VN" })) ? null : t.failed)}
      >
        <label className={label}>
          {t.store}
          <input name="store" required minLength={2} maxLength={120} className={inputClass} />
        </label>
        <label className={label}>
          {t.address}
          <input name="address" required minLength={2} maxLength={200} className={inputClass} />
        </label>
        <label className={label}>
          {t.link}
          <input name="link" maxLength={300} inputMode="url" className={inputClass} />
        </label>
        <label className={label}>
          {t.more}
          <textarea name="more" maxLength={1000} rows={2} className={inputClass} />
        </label>
        <label className={label}>
          {t.email}
          <input name="email" type="email" maxLength={180} autoComplete="email" aria-describedby="missing-email" className={inputClass} />
        </label>
        <p id="missing-email" className="mt-1 text-sm text-ink-500">{t.emailHint}</p>
      </FormDialog>
    </section>
  );
}
