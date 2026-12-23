"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminAdButtons({ id, seen, status, flagged }: { id: string; seen: string; status: string; flagged: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function act(action: "approve" | "reject" | "keep" | "delete") {
    if (action === "delete" && !window.confirm("Xóa hẳn tin này và ảnh? Không lấy lại được.")) return;
    setBusy(true);
    const res = await fetch(`/api/admin/market/${id}`, action === "delete" ? { method: "DELETE" } : { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, seen }) }).catch(() => null);
    setBusy(false);
    setError(res?.ok ? null : res?.status === 409 ? "Người đăng vừa sửa tin này. Trang đã tải lại, hãy đọc lại tin." : "Chưa lưu được, bấm lại.");
    if (res?.ok || res?.status === 409) router.refresh();
  }
  const b = "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold disabled:opacity-60";
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        {status !== "LIVE" && <button type="button" disabled={busy} onClick={() => act("approve")} className={`${b} bg-primary-500 text-white`}>Duyệt, cho hiện</button>}
        {flagged && status === "LIVE" && <button type="button" disabled={busy} onClick={() => act("keep")} className={`${b} bg-primary-500 text-white`}>Tin ổn, giữ lại</button>}
        {status !== "REJECTED" && <button type="button" disabled={busy} onClick={() => act("reject")} className={`${b} bg-white text-ink-900 ring-1 ring-ink-100`}>{status === "LIVE" ? "Gỡ xuống" : "Không duyệt"}</button>}
        <button type="button" disabled={busy} onClick={() => act("delete")} className={`${b} text-red-700`}>Xóa hẳn</button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}
