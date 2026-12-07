"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus, Loader2, Star, X } from "lucide-react";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { MAX_SERVICE_IMAGES, serviceImageUrl } from "@/lib/service-images";

const T = {
  vi: {
    title: "Ảnh dịch vụ",
    hint: `Nên có 2–${MAX_SERVICE_IMAGES} ảnh. Ảnh đầu tiên là ảnh chính, hiện trên website và trang đặt lịch.`,
    saveFirst: "Lưu dịch vụ trước, sau đó mở lại để thêm ảnh.",
    add: "Thêm ảnh",
    cover: "Ảnh chính",
    error: "Không tải được ảnh. Hãy thử lại.",
  },
  en: {
    title: "Service photos",
    hint: `Add 2–${MAX_SERVICE_IMAGES} photos. The first one is the main photo on your website and booking page.`,
    saveFirst: "Save the service first, then open it again to add photos.",
    add: "Add photos",
    cover: "Main photo",
    error: "Could not upload the photo. Please try again.",
  },
  fi: {
    title: "Palvelun kuvat",
    hint: `Lisää 2–${MAX_SERVICE_IMAGES} kuvaa. Ensimmäinen on pääkuva verkkosivulla ja ajanvarauksessa.`,
    saveFirst: "Tallenna palvelu ensin ja avaa se sitten uudelleen lisätäksesi kuvia.",
    add: "Lisää kuvia",
    cover: "Pääkuva",
    error: "Kuvan lataus epäonnistui. Yritä uudelleen.",
  },
};

/** Upload, order and remove a service's photos. Saves straight away, apart
 * from the rest of the service form. */
export function ServicePhotosEditor({
  serviceId,
  imageIds,
  locale,
  onChange,
}: {
  serviceId: string | null;
  imageIds: string[];
  locale: string;
  onChange: (ids: string[]) => void;
}) {
  const t = T[locale as keyof typeof T] ?? T.en;
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function call(init: RequestInit, query = "") {
    if (!serviceId) return;
    setBusy(true);
    setError(false);
    const res = await fetch(`/api/business/services/${serviceId}/images${query}`, init).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      setError(true);
      return;
    }
    const data = (await res.json()) as { imageIds: string[] };
    onChange(data.imageIds);
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    const room = MAX_SERVICE_IMAGES - imageIds.length;
    const form = new FormData();
    for (const f of Array.from(files).slice(0, room)) {
      const blob = await shrinkPhoto(f).catch(() => f);
      form.append("images", new File([blob], "photo.jpg", { type: blob.type || "image/jpeg" }));
    }
    if (input.current) input.current.value = "";
    await call({ method: "POST", body: form });
  }

  function move(index: number, by: -1 | 1) {
    const order = [...imageIds];
    const [item] = order.splice(index, 1);
    order.splice(index + by, 0, item);
    onChange(order);
    void call({ method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ order }) });
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink-900">{t.title}</p>
      <p className="mb-3 mt-0.5 text-[11px] text-ink-400">{serviceId ? t.hint : t.saveFirst}</p>
      {serviceId && (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {imageIds.map((id, i) => (
            <div key={id} className="group relative aspect-square overflow-hidden rounded-2xl bg-mist-50 ring-1 ring-ink-100">
              <Image src={serviceImageUrl(id)} alt="" fill sizes="120px" className="object-cover" unoptimized />
              {i === 0 && (
                <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-[#b08a3e]">
                  <Star className="h-2.5 w-2.5 fill-current" />
                  {t.cover}
                </span>
              )}
              <button
                type="button"
                aria-label="✕"
                disabled={busy}
                onClick={() => call({ method: "DELETE" }, `?imageId=${id}`)}
                className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900/70 text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between">
                {i > 0 ? (
                  <button type="button" aria-label="←" disabled={busy} onClick={() => move(i, -1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-ink-700">
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                ) : <span />}
                {i < imageIds.length - 1 && (
                  <button type="button" aria-label="→" disabled={busy} onClick={() => move(i, 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-ink-700">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {imageIds.length < MAX_SERVICE_IMAGES && (
            <button
              type="button"
              disabled={busy}
              onClick={() => input.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-primary-200 text-[11px] font-semibold text-primary-600 transition hover:bg-primary-50 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
              {t.add}
            </button>
          )}
        </div>
      )}
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => upload(e.target.files)} />
      {error && <p className="mt-2 text-xs text-berry-500">{t.error}</p>}
    </div>
  );
}
