"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";

export function ReportHandledButton({ id }: { id: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  return (
    <button
      type="button"
      disabled={state === "busy"}
      onClick={async () => {
        setState("busy");
        const ok = await fetch(`/api/admin/listing-reports/${id}`, { method: "PATCH" }).then((r) => r.ok, () => false);
        setState(ok ? "idle" : "error");
        if (ok) router.refresh();
      }}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink-900 px-4 text-sm font-semibold text-white disabled:opacity-60"
    >
      <Check className="h-4 w-4" aria-hidden />
      {state === "error" ? "Chưa lưu được, bấm lại" : "Đã kiểm tra"}
    </button>
  );
}
