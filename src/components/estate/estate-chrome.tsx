import Link from "next/link";
import { Building2 } from "lucide-react";
import type { EstateLocale } from "@/lib/estate/types";

/** Language links that keep the current page. */
export function LangSwitch({ locale, path, dark = false }: { locale: EstateLocale; path: string; dark?: boolean }) {
  return (
    <span className={`flex gap-1 rounded-full p-1 text-xs font-bold ${dark ? "bg-white/10" : "bg-white ring-1 ring-ink-100"}`}>
      {(["vi", "en", "fi"] as const).map((l) => (
        <a key={l} href={`${path}?locale=${l}`} className={`rounded-full px-2.5 py-1 ${l === locale ? (dark ? "bg-white text-ink-900" : "bg-ink-900 text-white") : dark ? "text-white/80" : "text-ink-600"}`}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
}

export function EstateLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/estate" className={`flex items-center gap-2 font-bold ${dark ? "text-white" : "text-ink-900"}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#b08a3e] to-[#e8d3a6]">
        <Building2 className="h-4 w-4 text-white" />
      </span>
      VaraaAi <span className="font-serif italic text-[#b08a3e]">Estate</span>
    </Link>
  );
}
