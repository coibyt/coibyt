"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LayoutTemplate, Loader2 } from "lucide-react";
import { TEMPLATES, TEMPLATE_KEYS, type TemplateKey } from "@/lib/offers/templates";

const S = {
  vi: {
    title: "Kho mẫu theo ngành",
    text: "Chọn mẫu hợp với tiệm: màu sắc, chữ giới thiệu và ảnh được điền sẵn với tên và thành phố của tiệm. Dịch vụ, giá, thợ và đánh giá tự lấy từ dữ liệu của tiệm. Ảnh bạn đã tải lên được giữ nguyên.",
    confirm: "Dùng mẫu này? Chữ ở phần đầu trang, giới thiệu và 3 điểm nổi bật sẽ được thay bằng chữ của mẫu.",
    done: "Đã áp dụng mẫu",
  },
  en: {
    title: "Industry templates",
    text: "Pick a template for your salon: colours, intro text and photos filled in with your salon's name and city. Services, prices, team and reviews come from your own data. Photos you uploaded are kept.",
    confirm: "Use this template? The text of the top section, intro and three highlights will be replaced.",
    done: "Template applied",
  },
  fi: {
    title: "Alan pohjat",
    text: "Valitse liikkeellesi sopiva pohja: värit, esittelyteksti ja kuvat täytetään liikkeen nimellä ja kaupungilla. Palvelut, hinnat, tiimi ja arvostelut tulevat omista tiedoistasi. Lataamasi kuvat säilyvät.",
    confirm: "Käytetäänkö tätä pohjaa? Yläosan, esittelyn ja kolmen nostot tekstit korvataan.",
    done: "Pohja käytössä",
  },
};

export function LandingTemplatePicker({ locale }: { locale: string }) {
  const s = S[locale as keyof typeof S] ?? S.en;
  const router = useRouter();
  const [busy, setBusy] = useState<TemplateKey | null>(null);
  const [done, setDone] = useState<TemplateKey | null>(null);

  async function apply(k: TemplateKey) {
    if (!confirm(s.confirm)) return;
    setBusy(k);
    const res = await fetch("/api/business/landing/template", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ template: k }),
    });
    setBusy(null);
    if (res.ok) {
      setDone(k);
      router.refresh();
    }
  }

  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
        <LayoutTemplate className="h-5 w-5 text-primary-600" /> {s.title}
      </h2>
      <p className="mt-1.5 max-w-3xl text-sm text-ink-500">{s.text}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {TEMPLATE_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            disabled={!!busy}
            onClick={() => apply(k)}
            className="group relative overflow-hidden rounded-2xl text-left ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary-300 disabled:opacity-60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={TEMPLATES[k].hero} alt="" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 text-sm font-semibold text-white">
              {TEMPLATES[k].name[locale] ?? TEMPLATES[k].name.en}
            </span>
            {(busy === k || done === k) && (
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-white/80 text-xs font-semibold text-primary-700">
                {busy === k ? <Loader2 className="h-6 w-6 animate-spin" /> : <Check className="h-6 w-6" />}
                {done === k && s.done}
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
