"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, UserRound, X } from "lucide-react";

export interface WarrantyCustomer {
  /** A customer of the salon, once picked from the suggestions. */
  customerId: string | null;
  name: string;
  phone: string;
  email: string;
}

interface Match {
  id: string;
  name: string;
  phone: string | null;
  email: string;
}

type Field = "name" | "phone" | "email";

const TEXT = {
  vi: {
    title: "Khách được bảo hành",
    hint: "Chọn khách từ gợi ý để lần bảo hành này hiện trong lịch sử của khách. Chỉ chủ salon và nhân viên nhìn thấy.",
    name: "Tên khách hàng",
    phone: "Số điện thoại",
    email: "Email",
    hidden: "Khách cũ · thông tin liên hệ được ẩn",
    linked: "Đã nối với hồ sơ khách",
    unlink: "Bỏ chọn",
  },
  en: {
    title: "Customer under warranty",
    hint: "Pick the customer from the suggestions so this fix shows in their history. Only the salon owner and staff see it.",
    name: "Customer name",
    phone: "Phone number",
    email: "Email",
    hidden: "Existing customer · contact details hidden",
    linked: "Linked to the customer's profile",
    unlink: "Unlink",
  },
  fi: {
    title: "Takuuasiakas",
    hint: "Valitse asiakas ehdotuksista, niin takuukorjaus näkyy hänen historiassaan. Vain salongin omistaja ja henkilökunta näkevät sen.",
    name: "Asiakkaan nimi",
    phone: "Puhelinnumero",
    email: "Sähköposti",
    hidden: "Vanha asiakas · yhteystiedot piilotettu",
    linked: "Yhdistetty asiakkaan tietoihin",
    unlink: "Poista valinta",
  },
} as const;

/** Name, phone and email of the customer a warranty fix is for, with the same
 * suggestions as booking for a customer (customers who have booked here). */
export function WarrantyCustomerFields({
  value,
  onChange,
  locale,
}: {
  value: WarrantyCustomer;
  onChange: (v: WarrantyCustomer) => void;
  locale: string;
}) {
  const T = TEXT[locale as keyof typeof TEXT] ?? TEXT.en;
  const [active, setActive] = useState<Field | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const seq = useRef(0);
  // Contact details the viewer may not see: a picked customer with none.
  const hidden = !!value.customerId && !value.phone && !value.email;

  const q = active === "email" ? value.email : active === "phone" ? value.phone : active === "name" ? value.name : "";
  useEffect(() => {
    const term = q.trim();
    if (!active || term.length < 2 || value.customerId) {
      setMatches([]);
      return;
    }
    const mine = ++seq.current;
    const t = setTimeout(() => {
      fetch(`/api/business/customers/search?q=${encodeURIComponent(term)}`)
        .then((r) => r.json())
        .then((d) => mine === seq.current && setMatches(Array.isArray(d.customers) ? d.customers : []))
        .catch(() => mine === seq.current && setMatches([]));
    }, 250);
    return () => clearTimeout(t);
  }, [q, active, value.customerId]);

  function pick(m: Match) {
    // Walk-ins booked without an email get a made-up one: not worth showing.
    const email = m.email && !m.email.includes("@walkin.") ? m.email : "";
    onChange({ customerId: m.id, name: m.name, phone: m.phone ?? "", email });
    setMatches([]);
    setActive(null);
  }

  function input(field: Field, label: string, type = "text") {
    return (
      <div className="relative">
        <label className="label">{label}</label>
        <input
          type={type}
          inputMode={field === "phone" ? "tel" : field === "email" ? "email" : undefined}
          autoComplete="off"
          autoCapitalize={field === "name" ? "words" : "none"}
          spellCheck={false}
          className="input"
          value={value[field]}
          onFocus={() => setActive(field)}
          onBlur={() => setTimeout(() => setActive((a) => (a === field ? null : a)), 150)}
          onChange={(e) => onChange({ ...value, [field]: e.target.value, customerId: null })}
        />
        {active === field && matches.length > 0 && (
          <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-ink-100 bg-white shadow-popover">
            {matches.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(m)}
                  className="flex w-full flex-col px-3 py-2 text-left text-sm hover:bg-mist-50"
                >
                  <span className="font-medium text-ink-900">{m.name}</span>
                  {(m.phone || m.email) && (
                    <span className="truncate text-xs text-ink-400">{[m.phone, m.email].filter(Boolean).join(" · ")}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-2xl bg-teal-50/60 p-3.5 ring-1 ring-teal-200">
      <div>
        <p className="flex items-center gap-1.5 text-sm font-bold text-teal-800">
          <ShieldCheck className="h-4 w-4" />
          {T.title}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-teal-700/80">{T.hint}</p>
      </div>
      {hidden ? (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2.5 ring-1 ring-teal-200">
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-ink-900">{value.name}</span>
            <span className="block truncate text-xs text-ink-400">{T.hidden}</span>
          </span>
          <button
            type="button"
            onClick={() => onChange({ customerId: null, name: "", phone: "", email: "" })}
            className="flex shrink-0 items-center gap-1 text-xs font-semibold text-ink-500 hover:text-berry-500"
          >
            <X className="h-3.5 w-3.5" />
            {T.unlink}
          </button>
        </div>
      ) : (
        <>
          {input("name", T.name)}
          {input("phone", T.phone, "tel")}
          {input("email", T.email, "email")}
          {value.customerId && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <UserRound className="h-3.5 w-3.5" />
              {T.linked}
            </p>
          )}
        </>
      )}
    </div>
  );
}
