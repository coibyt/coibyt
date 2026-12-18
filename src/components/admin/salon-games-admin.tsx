"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

/** One button on Admin › Salon games: it asks first, then switches a game off or on. */
export function GameSwitch({ body, label, ask, danger }: { body: Record<string, unknown>; label: string; ask: string; danger?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  return (
    <span className="inline-flex flex-col items-start">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          if (!window.confirm(ask)) return;
          setBusy(true);
          setError(false);
          const r = await fetch("/api/admin/salon-games", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
          setBusy(false);
          if (r?.ok) router.refresh();
          else setError(true);
        }}
        className={`min-h-[44px] rounded-full px-5 text-sm font-bold text-white disabled:opacity-50 ${danger ? "bg-berry-600" : "bg-emerald-700"}`}
      >
        {label}
      </button>
      {error && <span className="mt-1 text-[13px] text-berry-600">Lỗi, thử lại. / Error, try again.</span>}
    </span>
  );
}
