"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Admin: approve or drop a visitor's tip (/admin/grocery-tips). */
export function TipButtons({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function set(next: "VISIBLE" | "HIDDEN") {
    setBusy(true);
    const ok = await fetch(`/api/admin/listing-reviews/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: next }) }).then((r) => r.ok, () => false);
    setBusy(false);
    setFailed(!ok);
    if (ok) router.refresh();
  }
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {status !== "VISIBLE" && (
        <button type="button" disabled={busy} onClick={() => set("VISIBLE")} className="min-h-[44px] rounded-full bg-ink-900 px-5 text-sm font-semibold text-white disabled:opacity-60">
          Duyệt, cho hiện
        </button>
      )}
      {status !== "HIDDEN" && (
        <button type="button" disabled={busy} onClick={() => set("HIDDEN")} className="min-h-[44px] rounded-full border border-ink-200 px-5 text-sm font-semibold text-ink-700 disabled:opacity-60">
          {status === "VISIBLE" ? "Gỡ xuống" : "Bỏ"}
        </button>
      )}
      {failed && <span className="text-sm text-red-700">Chưa lưu được, bạn bấm lại nhé.</span>}
    </div>
  );
}
