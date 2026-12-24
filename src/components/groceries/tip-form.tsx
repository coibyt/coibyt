"use client";

import { Eye } from "lucide-react";
import { FormDialog, inputClass, postJson } from "@/components/groceries/form-dialog";
import { GOODS, GOOD_KEYS } from "@/lib/groceries/names";
import { SHOP } from "@/lib/groceries/strings";
import type { Lang } from "@/lib/groceries/types";
import { DAYS } from "@/lib/restaurants/strings";

/** "I saw them selling …": shown on the page once an admin has approved it (/admin/grocery-tips). */
export function TipForm({ id, name, lang }: { id: string; name: string; lang: Lang }) {
  const t = SHOP[lang].tip;
  async function send(form: FormData) {
    const goods = form.getAll("goods");
    const note = String(form.get("note") ?? "").trim();
    const fresh = form.get("fresh");
    const vietnamese = form.get("vietnamese") === "1";
    if (!goods.length && !note && !fresh && !vietnamese) return t.empty;
    if (/https?:|www\./i.test(note)) return t.link;
    const ok = await postJson("/api/groceries/tip", { id, goods, ...(note ? { note } : {}), ...(fresh ? { fresh: Number(fresh) } : {}), ...(vietnamese ? { vietnamese } : {}) });
    return ok ? null : t.failed;
  }
  return (
    <FormDialog
      id="tip-form"
      button={<><Eye className="h-5 w-5" aria-hidden /> {t.button}</>}
      buttonClass="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary-900 px-6 text-sm font-bold text-white hover:bg-primary-800"
      title={t.title}
      subtitle={name}
      t={t}
      send={send}
    >
      <fieldset className="mt-4">
        <legend className="text-sm font-semibold">{t.pick}</legend>
        <div className="mt-2 grid gap-x-3 sm:grid-cols-2">
          {GOOD_KEYS.map((g) => (
            <label key={g} className="flex min-h-[44px] items-center gap-3 text-sm">
              <input type="checkbox" name="goods" value={g} className="h-5 w-5 shrink-0 accent-[#4a2a72]" />
              {GOODS[g][lang]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-3 block text-sm font-semibold">
        {t.fresh}
        <select name="fresh" defaultValue="" className={inputClass}>
          <option value="">{t.freshAny}</option>
          {DAYS[lang].map((d, i) => (
            <option key={d} value={i}>{d}</option>
          ))}
        </select>
      </label>
      <label className="mt-3 flex min-h-[44px] items-center gap-3 text-sm">
        <input type="checkbox" name="vietnamese" value="1" className="h-5 w-5 shrink-0 accent-[#4a2a72]" />
        {t.vietnamese}
      </label>
      <label className="mt-2 block text-sm font-semibold">
        {t.note}
        <textarea name="note" maxLength={300} rows={2} aria-describedby="tip-note" className={inputClass} />
      </label>
      <p id="tip-note" className="mt-1 text-sm text-ink-500">{t.noteHint}</p>
    </FormDialog>
  );
}
