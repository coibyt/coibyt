"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { WebsitePackage } from "@/lib/website-service";

const S = {
  vi: { name: "Tên của bạn", email: "Email", phone: "Số điện thoại", salon: "Tên tiệm", city: "Thành phố", msg: "Bạn muốn website thế nào? (không bắt buộc)", pkg: "Gói", send: "Gửi yêu cầu", sending: "Đang gửi…", done: "Đã nhận yêu cầu. Chúng tôi sẽ liên hệ bạn trong vòng 1 ngày làm việc.", error: "Chưa gửi được, kiểm tra lại thông tin." },
  en: { name: "Your name", email: "Email", phone: "Phone", salon: "Salon name", city: "City", msg: "What would you like? (optional)", pkg: "Package", send: "Send request", sending: "Sending…", done: "Request received. We'll contact you within one working day.", error: "Couldn't send, please check your details." },
  fi: { name: "Nimesi", email: "Sähköposti", phone: "Puhelin", salon: "Liikkeen nimi", city: "Kaupunki", msg: "Millaisen sivuston haluat? (vapaaehtoinen)", pkg: "Paketti", send: "Lähetä pyyntö", sending: "Lähetetään…", done: "Pyyntö vastaanotettu. Otamme yhteyttä yhden arkipäivän sisällä.", error: "Lähetys ei onnistunut, tarkista tiedot." },
};

export function WebsiteRequestForm({
  locale,
  packages,
  initialPackage,
}: {
  locale: string;
  packages: { key: WebsitePackage; name: string }[];
  initialPackage: WebsitePackage;
}) {
  const s = S[locale as keyof typeof S] ?? S.en;
  const [f, setF] = useState({ name: "", email: "", phone: "", salonName: "", city: "", message: "", package: initialPackage as string });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const input = "w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-[15px] outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/website-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, locale }),
    });
    setState(res.ok ? "done" : "error");
  }

  if (state === "done")
    return (
      <div className="flex items-start gap-3 rounded-3xl bg-emerald-50 p-6 text-emerald-900">
        <CheckCircle2 className="h-6 w-6 shrink-0" /> <p className="font-medium">{s.done}</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2 flex flex-wrap gap-2">
        {packages.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setF({ ...f, package: p.key })}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${f.package === p.key ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700"}`}
          >
            {s.pkg}: {p.name}
          </button>
        ))}
      </div>
      <input required placeholder={s.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} />
      <input required type="email" placeholder={s.email} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} />
      <input placeholder={s.phone} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={input} />
      <input required placeholder={s.salon} value={f.salonName} onChange={(e) => setF({ ...f, salonName: e.target.value })} className={input} />
      <input placeholder={s.city} value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} className={`${input} sm:col-span-2`} />
      <textarea placeholder={s.msg} rows={3} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${input} sm:col-span-2`} />
      {state === "error" && <p className="text-sm text-berry-600 sm:col-span-2">{s.error}</p>}
      <button type="submit" disabled={state === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 font-semibold text-white shadow-lg hover:bg-primary-700 disabled:opacity-60 sm:col-span-2">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
        {state === "sending" ? s.sending : s.send}
      </button>
    </form>
  );
}
