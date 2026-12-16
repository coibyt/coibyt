"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

/** Admin: take a course back from someone, or give it back. */
export function GrantToggle({ id, revoked, vi }: { id: string; revoked: boolean; vi: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        if (!revoked && !window.confirm(vi ? "Thu lại khóa học này? Người học sẽ không vào được phần khóa nữa." : "Take this course back?")) return;
        setBusy(true);
        await fetch("/api/admin/paid-academy", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, revoked: !revoked }) }).catch(() => {});
        setBusy(false);
        router.refresh();
      }}
      className={`min-h-[40px] text-sm font-bold underline underline-offset-4 disabled:opacity-50 ${revoked ? "text-primary-700" : "text-berry-600"}`}
    >
      {revoked ? (vi ? "Mở lại" : "Give back") : vi ? "Thu lại" : "Take back"}
    </button>
  );
}
