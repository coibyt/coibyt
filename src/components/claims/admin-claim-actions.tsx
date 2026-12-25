"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const DARK = "min-h-[44px] rounded-full bg-ink-900 px-5 text-sm font-semibold text-white disabled:opacity-60";
const LIGHT = "min-h-[44px] rounded-full border border-ink-200 px-5 text-sm font-semibold text-ink-700 disabled:opacity-60";
type Step = "approve" | "reject" | "ask" | "revoke";
const WRITE: Record<Exclude<Step, "approve">, { label: string; send: string }> = {
  reject: { label: "Lý do, gửi kèm trong email (không bắt buộc)", send: "Từ chối và gửi email" },
  ask: { label: "Câu hỏi gửi cho người xin", send: "Gửi câu hỏi" },
  revoke: { label: "Lý do, gửi kèm trong email (không bắt buộc)", send: "Gỡ quyền và gửi email" },
};

/** Admin: the buttons of one request (/admin/listing-claims). */
export function AdminClaimActions({ id, status, linked, sameDomain, paper }: { id: string; status: string; linked: boolean; sameDomain: boolean; paper: boolean }) {
  const router = useRouter();
  const [step, setStep] = useState<Step | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  async function send(body: Record<string, string>) {
    setBusy(true);
    setNote(null);
    const res = await fetch(`/api/admin/listing-claims/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { error?: string; mailed?: boolean } | null;
    setBusy(false);
    if (!res?.ok)
      return setNote(data?.error === "TAKEN" ? "Trang này đang có chủ khác. Hãy gỡ quyền của người đó trước." : data?.error === "STATUS" ? "Đơn này đã được xử lý. Hãy tải lại trang." : "Chưa lưu được, bạn bấm lại nhé.");
    setStep(null);
    setText("");
    if (data?.mailed === false) setNote("Đã lưu, nhưng email chưa gửi được. Bạn hãy báo cho người đó bằng cách khác.");
    router.refresh();
  }

  const open = status === "PENDING" || status === "ASKED";
  return (
    <div className="mt-4">
      {step === null && (
        <div className="flex flex-wrap gap-2">
          {open && (
            <>
              <button type="button" onClick={() => setStep("approve")} className={DARK}>Duyệt</button>
              <button type="button" onClick={() => setStep("ask")} className={LIGHT}>Hỏi thêm</button>
              <button type="button" onClick={() => setStep("reject")} className={LIGHT}>Từ chối</button>
            </>
          )}
          {status === "APPROVED" && (
            <>
              {linked && <button type="button" disabled={busy} onClick={() => send({ action: "unlink" })} className={LIGHT}>Bỏ gắn gian hàng</button>}
              <button type="button" onClick={() => setStep("revoke")} className={LIGHT}>Gỡ quyền</button>
            </>
          )}
        </div>
      )}
      {step === "approve" && (
        <div className="rounded-2xl bg-mist-50 p-4">
          <p className="text-sm font-semibold text-ink-900">Bạn đã kiểm tra bằng cách nào?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sameDomain && <button type="button" disabled={busy} onClick={() => send({ action: "approve", method: "EMAIL" })} className={DARK}>Email trùng website tiệm</button>}
            <button type="button" disabled={busy} onClick={() => send({ action: "approve", method: "PHONE" })} className={DARK}>Đã gọi số của tiệm</button>
            <button type="button" disabled={busy} onClick={() => send({ action: "approve", method: "PAPER" })} className={DARK}>{paper ? "Đã xem giấy tờ" : "Đã xem giấy tờ gửi cách khác"}</button>
            <button type="button" onClick={() => setStep(null)} className={LIGHT}>Quay lại</button>
          </div>
        </div>
      )}
      {step && step !== "approve" && (
        <form
          className="rounded-2xl bg-mist-50 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            void send({ action: step, message: text });
          }}
        >
          <label className="block text-sm font-semibold text-ink-900">
            {WRITE[step].label}
            <textarea value={text} onChange={(e) => setText(e.target.value)} required={step === "ask"} minLength={step === "ask" ? 3 : undefined} maxLength={2000} rows={3} className="mt-1 w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-base font-normal" />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" disabled={busy} className={DARK}>{WRITE[step].send}</button>
            <button type="button" onClick={() => setStep(null)} className={LIGHT}>Quay lại</button>
          </div>
        </form>
      )}
      {note && <p role="status" className="mt-2 text-sm font-semibold text-red-700">{note}</p>}
    </div>
  );
}
