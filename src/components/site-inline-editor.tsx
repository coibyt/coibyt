"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronRight, ImagePlus, List, Loader2, Pencil, RotateCcw, X } from "lucide-react";

/**
 * "Edit right on the website" for the salon owner (opened from SiteOwnerBar).
 * It works with every home-page design without touching them: the words the
 * owner wrote (hero, intro, section titles, highlights) are found on the page
 * by their text, and the photos by their /api/landing-image/<id>/<slot> URL.
 * Those get a gold dashed outline; a tap opens a small editor at the bottom.
 * Nothing is saved until "Save" — then the previous version is kept, so it
 * can be put back.
 */

type Lang = "vi" | "en" | "fi";
type Service = { id: string; name: string; durationMin: number; price: string };
type Data = {
  businessId: string;
  landingId: string;
  services: Service[];
  fields: Record<string, string>;
  highlights: { id: string; title: string; description: string; buttonLabel: string }[];
  previousAt: string | null;
};
type Sheet = { kind: "text"; key: string } | { kind: "image"; slot: string } | { kind: "service"; id: string } | { kind: "list" } | null;

const T = {
  vi: {
    hint: "Bấm vào chữ hoặc ảnh có viền vàng để sửa",
    list: "Danh sách",
    cancel: "Hủy",
    save: "Lưu",
    saving: "Đang lưu…",
    done: "Xong",
    pickPhoto: "Chọn ảnh khác",
    photo: "Ảnh",
    allTexts: "Tất cả chữ trên trang chủ",
    empty: "(trống)",
    discard: "Bỏ các thay đổi chưa lưu?",
    undo: "Quay lại bản trước",
    undoConfirm: "Đưa website về bản trước lần lưu gần nhất?",
    more: "Mở trang quản trị website",
    error: "Lưu chưa được. Vui lòng thử lại.",
    loadError: "Không mở được chế độ sửa. Vui lòng tải lại trang.",
    required: "Mục này không được để trống.",
    tooBig: "Ảnh quá lớn hoặc không đọc được.",
    leave: "Bạn có thay đổi chưa lưu.",
    serviceTitle: "Dịch vụ",
    serviceHint: "Tên, giá, thời gian, nhân viên và ảnh của dịch vụ được sửa trong trang quản trị dịch vụ.",
    editService: "Sửa dịch vụ này",
    allServices: "Tất cả dịch vụ & giá",
    min: "phút",
    servicesHeading: "Dịch vụ",
  },
  en: {
    hint: "Tap any text or photo with a gold outline to edit it",
    list: "List",
    cancel: "Cancel",
    save: "Save",
    saving: "Saving…",
    done: "Done",
    pickPhoto: "Choose another photo",
    photo: "Photo",
    allTexts: "All texts on the home page",
    empty: "(empty)",
    discard: "Discard unsaved changes?",
    undo: "Go back to the previous version",
    undoConfirm: "Put the website back to how it was before the last save?",
    more: "Open the website editor",
    error: "Couldn't save. Please try again.",
    loadError: "Couldn't open edit mode. Please reload the page.",
    required: "This can't be empty.",
    tooBig: "The photo is too large or couldn't be read.",
    leave: "You have unsaved changes.",
    serviceTitle: "Service",
    serviceHint: "A service's name, price, duration, staff and photos are edited on the services page of the dashboard.",
    editService: "Edit this service",
    allServices: "All services & prices",
    min: "min",
    servicesHeading: "Services",
  },
  fi: {
    hint: "Napauta kultareunaista tekstiä tai kuvaa muokataksesi",
    list: "Lista",
    cancel: "Peruuta",
    save: "Tallenna",
    saving: "Tallennetaan…",
    done: "Valmis",
    pickPhoto: "Valitse toinen kuva",
    photo: "Kuva",
    allTexts: "Kaikki etusivun tekstit",
    empty: "(tyhjä)",
    discard: "Hylätäänkö tallentamattomat muutokset?",
    undo: "Palaa edelliseen versioon",
    undoConfirm: "Palautetaanko sivusto viimeistä tallennusta edeltäneeseen versioon?",
    more: "Avaa sivuston muokkain",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    loadError: "Muokkaustilaa ei voitu avata. Lataa sivu uudelleen.",
    required: "Tämä ei voi olla tyhjä.",
    tooBig: "Kuva on liian suuri tai sitä ei voitu lukea.",
    leave: "Sinulla on tallentamattomia muutoksia.",
    serviceTitle: "Palvelu",
    serviceHint: "Palvelun nimeä, hintaa, kestoa, työntekijöitä ja kuvia muokataan hallinnan palvelusivulla.",
    editService: "Muokkaa tätä palvelua",
    allServices: "Kaikki palvelut ja hinnat",
    min: "min",
    servicesHeading: "Palvelut",
  },
} as const;

const LABELS: Record<string, [string, string, string, number]> = {
  // key: [vi, en, fi, max length]
  heroEyebrow: ["Dòng chữ nhỏ trên tiêu đề", "Small line above the title", "Pieni rivi otsikon yllä", 120],
  heroTitle: ["Tiêu đề lớn", "Main title", "Pääotsikko", 150],
  heroText: ["Đoạn giới thiệu ngắn", "Short introduction", "Lyhyt esittely", 2000],
  heroButtonLabel: ["Chữ trên nút chính", "Main button text", "Pääpainikkeen teksti", 60],
  introTitle: ["Tiêu đề phần giới thiệu", "About section title", "Esittelyosion otsikko", 150],
  introText: ["Nội dung phần giới thiệu", "About section text", "Esittelyosion teksti", 2000],
  introButtonLabel: ["Chữ trên nút phần giới thiệu", "About section button", "Esittelyosion painike", 60],
  highlightsTitle: ["Tiêu đề phần điểm nổi bật", "Highlights title", "Kohokohtien otsikko", 150],
  servicesTitle: ["Tiêu đề phần dịch vụ", "Services title", "Palveluiden otsikko", 150],
  galleryTitle: ["Tiêu đề thư viện ảnh", "Gallery title", "Kuvagallerian otsikko", 150],
  title: ["Điểm nổi bật – tiêu đề", "Highlight – title", "Kohokohta – otsikko", 150],
  description: ["Điểm nổi bật – nội dung", "Highlight – text", "Kohokohta – teksti", 2000],
  buttonLabel: ["Điểm nổi bật – chữ trên nút", "Highlight – button", "Kohokohta – painike", 60],
};

const squash = (s: string) => s.replace(/\s+/g, "").toLowerCase();
const SLOT_RE = /\/api\/landing-image\/[^/]+\/([^?&/"')]+)/;

function labelOf(key: string, lang: Lang) {
  const k = key.startsWith("hl:") ? key.split(":")[2] : key;
  const l = LABELS[k];
  return l ? l[lang === "vi" ? 0 : lang === "fi" ? 2 : 1] : k;
}
function maxOf(key: string) {
  const k = key.startsWith("hl:") ? key.split(":")[2] : key;
  return LABELS[k]?.[3] ?? 150;
}

function insideFixed(el: Element) {
  for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
    const p = getComputedStyle(n).position;
    if (p === "fixed" || p === "sticky") return true;
  }
  return false;
}

function visible(el: Element) {
  let depth = 0;
  for (let n: Element | null = el; n && depth < 6; n = n.parentElement, depth++) {
    const cs = getComputedStyle(n);
    if (cs.opacity === "0" || cs.visibility === "hidden" || cs.display === "none") return false;
  }
  return true;
}

/** A phone photo is often larger than the 5 MB limit: scale it to 2000 px and save as JPEG. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/jpeg", 0.85));
}

export function SiteInlineEditor({ slug, lang, onExit }: { slug: string; lang: Lang; onExit: () => void }) {
  const t = T[lang];
  const [data, setData] = useState<Data | null>(null);
  const [pending, setPending] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Record<string, { blob: Blob; url: string }>>({});
  const [sheet, setSheet] = useState<Sheet>(null);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  // Set right before we reload or leave on purpose, so the "unsaved changes" warning stays quiet.
  const leaving = useRef(false);
  const changes = Object.keys(pending).length + Object.keys(photos).length;

  // Current value of every editable text: the page's own fields and each highlight's.
  const values = useMemo(() => {
    if (!data) return {} as Record<string, string>;
    const v: Record<string, string> = { ...data.fields };
    for (const h of data.highlights) {
      v[`hl:${h.id}:title`] = h.title;
      v[`hl:${h.id}:description`] = h.description;
      v[`hl:${h.id}:buttonLabel`] = h.buttonLabel;
    }
    return v;
  }, [data]);
  const current = useCallback((key: string) => pending[key] ?? values[key] ?? "", [pending, values]);

  useEffect(() => {
    let live = true;
    fetch(`/api/site/inline-edit?slug=${encodeURIComponent(slug)}&lang=${lang}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Data) => live && setData(d))
      .catch(() => live && setError(t.loadError));
    return () => {
      live = false;
    };
  }, [slug, lang, t.loadError]);

  // Mark the texts and photos on the page.
  useEffect(() => {
    if (!data) return;
    const main = document.querySelector("main");
    if (!main) return;
    const style = document.createElement("style");
    style.textContent =
      ".ie-text{outline:2px dashed #b08a3e!important;outline-offset:3px;border-radius:4px;cursor:pointer}" +
      ".ie-img{outline:3px dashed #b08a3e!important;outline-offset:-3px;cursor:pointer}" +
      ".ie-svc{outline:2px solid rgba(176,138,62,.55)!important;outline-offset:2px;border-radius:12px;cursor:pointer}" +
      "body{padding-bottom:96px}";
    document.head.appendChild(style);

    const els = Array.from(main.querySelectorAll<HTMLElement>("*")).filter((e) => !["SCRIPT", "STYLE", "svg", "path", "IMG"].includes(e.tagName));
    const text = new Map(els.map((e) => [e, squash(e.textContent ?? "")]));
    for (const [key, value] of Object.entries(values)) {
      const sv = squash(value);
      if (sv.length < 2) continue;
      for (const el of els) {
        if (text.get(el) !== sv || el.dataset.ieKey) continue;
        if (Array.from(el.children).some((c) => squash(c.textContent ?? "") === sv)) continue;
        if (insideFixed(el)) continue;
        el.dataset.ieKey = key;
        el.classList.add("ie-text");
      }
    }
    // Service rows link to their booking page: /book/<serviceId>.
    const serviceIds = new Set(data.services.map((s) => s.id));
    main.querySelectorAll<HTMLAnchorElement>("a[href*='/book/']").forEach((a) => {
      const id = a.getAttribute("href")?.match(/\/book\/([^/?#]+)/)?.[1];
      if (id && serviceIds.has(id) && !insideFixed(a)) {
        a.dataset.ieSvc = id;
        a.classList.add("ie-svc");
      }
    });
    const marked: HTMLElement[] = [];
    main.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
      const m = decodeURIComponent(img.currentSrc || img.src).match(SLOT_RE);
      if (m && !m[1].startsWith("prev-")) {
        img.dataset.ieSlot = m[1];
        img.classList.add("ie-img");
        marked.push(img);
      }
    });
    main.querySelectorAll<HTMLElement>("[style*='landing-image']").forEach((el) => {
      const m = decodeURIComponent(el.style.backgroundImage).match(SLOT_RE);
      if (m && !m[1].startsWith("prev-")) {
        el.dataset.ieSlot = m[1];
        el.classList.add("ie-img");
        marked.push(el);
      }
    });

    return () => {
      style.remove();
      main.querySelectorAll<HTMLElement>("[data-ie-key],[data-ie-slot],[data-ie-svc]").forEach((el) => {
        delete el.dataset.ieKey;
        delete el.dataset.ieSlot;
        delete el.dataset.ieSvc;
        el.classList.remove("ie-text", "ie-img", "ie-svc");
      });
    };
  }, [data, values]);

  const openText = useCallback(
    (key: string) => {
      setDraft(current(key));
      setError(null);
      setSheet({ kind: "text", key });
    },
    [current],
  );

  // In edit mode a tap on the page edits instead of following links.
  useEffect(() => {
    if (!data) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || target.closest("[data-ie-ui]")) return;
      const main = document.querySelector("main");
      if (!main || !main.contains(target)) return;
      e.preventDefault();
      e.stopPropagation();
      const textEl = target.closest<HTMLElement>("[data-ie-key]");
      if (textEl?.dataset.ieKey) return openText(textEl.dataset.ieKey);
      const svcEl = target.closest<HTMLElement>("[data-ie-svc]");
      if (svcEl?.dataset.ieSvc) {
        setError(null);
        return setSheet({ kind: "service", id: svcEl.dataset.ieSvc });
      }
      // Photos often sit under an overlay: take the smallest visible marked photo under the finger.
      const hits = Array.from(main.querySelectorAll<HTMLElement>("[data-ie-slot]"))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom && visible(el);
        })
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.width * ra.height - rb.width * rb.height;
        });
      if (hits[0]?.dataset.ieSlot) {
        setError(null);
        setSheet({ kind: "image", slot: hits[0].dataset.ieSlot });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [data, openText]);

  useEffect(() => {
    if (!changes) return;
    const warn = (e: BeforeUnloadEvent) => {
      if (leaving.current) return;
      e.preventDefault();
      e.returnValue = t.leave;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changes, t.leave]);

  const applyText = () => {
    if (sheet?.kind !== "text") return;
    const key = sheet.key;
    if (key.endsWith(":title") && !draft.trim()) return setError(t.required);
    setPending((p) => ({ ...p, [key]: draft }));
    document.querySelectorAll<HTMLElement>(`[data-ie-key="${CSS.escape(key)}"]`).forEach((el) => (el.textContent = draft));
    setSheet(null);
  };

  const pickPhoto = async (file: File | undefined) => {
    if (sheet?.kind !== "image" || !file) return;
    const slot = sheet.slot;
    try {
      const blob = await shrink(file);
      if (blob.size > 5 * 1024 * 1024) throw new Error("big");
      const url = URL.createObjectURL(blob);
      setPhotos((p) => ({ ...p, [slot]: { blob, url } }));
      document.querySelectorAll<HTMLElement>(`[data-ie-slot="${CSS.escape(slot)}"]`).forEach((el) => {
        if (el instanceof HTMLImageElement) {
          el.srcset = "";
          el.src = url;
        } else el.style.backgroundImage = `url("${url}")`;
      });
      setSheet(null);
    } catch {
      setError(t.tooBig);
    }
  };

  const save = async () => {
    if (!changes) return onExit();
    setBusy(true);
    setError(null);
    const fields: Record<string, string> = {};
    const highlights: Record<string, Record<string, string>> = {};
    for (const [key, value] of Object.entries(pending)) {
      if (key.startsWith("hl:")) {
        const [, id, prop] = key.split(":");
        (highlights[id] ??= {})[prop] = value;
      } else fields[key] = value;
    }
    const form = new FormData();
    form.set("slug", slug);
    form.set("fields", JSON.stringify(fields));
    form.set("highlights", JSON.stringify(highlights));
    for (const [slot, p] of Object.entries(photos)) form.set(`img:${slot}`, p.blob, `${slot}.jpg`);
    const res = await fetch("/api/site/inline-edit", { method: "POST", body: form }).catch(() => null);
    if (!res?.ok) {
      setBusy(false);
      return setError(t.error);
    }
    setPending({});
    setPhotos({});
    leaving.current = true;
    window.location.reload();
  };

  const cancel = () => {
    if (!changes) return onExit();
    if (!window.confirm(t.discard)) return;
    setPending({});
    setPhotos({});
    leaving.current = true;
    window.location.reload();
  };

  const undo = async () => {
    if (!window.confirm(t.undoConfirm)) return;
    setBusy(true);
    const res = await fetch(`/api/site/inline-edit?slug=${encodeURIComponent(slug)}`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      setBusy(false);
      return setError(t.error);
    }
    leaving.current = true;
    window.location.reload();
  };

  // The dashboard shows the active branch: make this salon the active one first.
  const openServices = async (serviceId?: string) => {
    if (changes && !window.confirm(t.discard)) return;
    setBusy(true);
    await fetch("/api/business/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessId: data?.businessId }),
    }).catch(() => null);
    setPending({});
    setPhotos({});
    leaving.current = true;
    window.location.href = `/${lang}/business/dashboard/services${serviceId ? `?edit=${encodeURIComponent(serviceId)}` : ""}`;
  };
  const sheetService = sheet?.kind === "service" ? data?.services.find((s) => s.id === sheet.id) : undefined;

  const listKeys = Object.keys(values).filter((k) => !k.endsWith(":buttonLabel") || values[k]);

  return createPortal(
    <div data-ie-ui className="font-sans">
      {/* Bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-[1000] border-t border-black/10 bg-ink-900 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-white shadow-[0_-10px_30px_rgba(0,0,0,0.25)]">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <p className="min-w-0 flex-1 text-xs leading-snug text-white/80">
            {error && !sheet ? <span className="text-rose-300">{error}</span> : data ? t.hint : <Loader2 className="h-4 w-4 animate-spin" />}
          </p>
          <button type="button" onClick={() => setSheet({ kind: "list" })} disabled={!data} className="inline-flex items-center gap-1 rounded-full border border-white/25 px-3 py-2 text-xs font-semibold">
            <List className="h-4 w-4" /> {t.list}
          </button>
          <button type="button" onClick={cancel} disabled={busy} className="rounded-full border border-white/25 px-3 py-2 text-xs font-semibold">
            {t.cancel}
          </button>
          <button type="button" onClick={save} disabled={busy} className="inline-flex items-center gap-1 rounded-full bg-[#b08a3e] px-4 py-2 text-xs font-bold text-white disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            {busy ? t.saving : changes ? `${t.save} (${changes})` : t.save}
          </button>
        </div>
      </div>

      {/* Bottom sheet */}
      {sheet && (
        <div className="fixed inset-0 z-[1001] flex items-end justify-center bg-black/40" onClick={() => setSheet(null)}>
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 text-ink-900 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-bold">
                {sheet.kind === "text" ? labelOf(sheet.key, lang) : sheet.kind === "image" ? t.photo : sheet.kind === "service" ? t.serviceTitle : t.allTexts}
              </p>
              <button type="button" onClick={() => setSheet(null)} className="rounded-full p-1.5 hover:bg-ink-100" aria-label={t.cancel}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {sheet.kind === "text" && (
              <>
                {maxOf(sheet.key) > 200 ? (
                  <textarea value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={maxOf(sheet.key)} rows={6} autoFocus className="w-full rounded-2xl border border-ink-200 p-3 text-base focus:border-[#b08a3e] focus:outline-none" />
                ) : (
                  <input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={maxOf(sheet.key)} autoFocus onKeyDown={(e) => e.key === "Enter" && applyText()} className="w-full rounded-2xl border border-ink-200 p-3 text-base focus:border-[#b08a3e] focus:outline-none" />
                )}
                <div className="mt-1 flex justify-between text-xs text-ink-400">
                  <span className="text-rose-600">{error}</span>
                  <span>
                    {draft.length}/{maxOf(sheet.key)}
                  </span>
                </div>
                <button type="button" onClick={applyText} className="mt-3 w-full rounded-full bg-ink-900 py-3 text-sm font-bold text-white">
                  {t.done}
                </button>
              </>
            )}

            {sheet.kind === "image" && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview or the salon's own image */}
                <img
                  src={photos[sheet.slot]?.url ?? `/api/landing-image/${data?.landingId}/${sheet.slot}`}
                  alt=""
                  className="max-h-64 w-full rounded-2xl bg-ink-50 object-contain"
                />
                {error && <p className="mt-2 text-xs text-rose-600">{error}</p>}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
                <button type="button" onClick={() => fileRef.current?.click()} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 py-3 text-sm font-bold text-white">
                  <ImagePlus className="h-4 w-4" /> {t.pickPhoto}
                </button>
              </>
            )}

            {sheet.kind === "service" && sheetService && (
              <>
                <div className="rounded-2xl border border-ink-100 bg-ink-50 p-4">
                  <p className="font-semibold">{sheetService.name}</p>
                  <p className="mt-1 text-sm text-ink-500">
                    {sheetService.durationMin} {t.min} · {sheetService.price}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-500">{t.serviceHint}</p>
                <button type="button" onClick={() => openServices(sheetService.id)} disabled={busy} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 py-3 text-sm font-bold text-white disabled:opacity-60">
                  <Pencil className="h-4 w-4" /> {t.editService}
                </button>
                <button type="button" onClick={() => openServices()} disabled={busy} className="mt-2 w-full rounded-full border border-ink-200 py-3 text-sm font-semibold text-ink-800 disabled:opacity-60">
                  {t.allServices}
                </button>
              </>
            )}

            {sheet.kind === "list" && (
              <>
                <ul className="divide-y divide-ink-100">
                  {listKeys.map((key) => (
                    <li key={key}>
                      <button type="button" onClick={() => openText(key)} className="flex w-full flex-col items-start gap-0.5 py-3 text-left">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#b08a3e]">{labelOf(key, lang)}</span>
                        <span className="line-clamp-2 text-sm text-ink-800">{current(key) || <span className="text-ink-400">{t.empty}</span>}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {!!data?.services.length && (
                  <>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-ink-400">{t.servicesHeading}</p>
                    <ul className="divide-y divide-ink-100">
                      {data.services.map((s) => (
                        <li key={s.id}>
                          <button type="button" onClick={() => setSheet({ kind: "service", id: s.id })} className="flex w-full items-center gap-3 py-3 text-left">
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm text-ink-800">{s.name}</span>
                              <span className="block text-xs text-ink-400">
                                {s.durationMin} {t.min} · {s.price}
                              </span>
                            </span>
                            <ChevronRight className="h-4 w-4 shrink-0 text-ink-300" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="mt-4 flex flex-col gap-2 border-t border-ink-100 pt-4 text-sm font-semibold">
                  <a href={`/${lang}/business/dashboard/website`} className="text-ink-800 underline">
                    {t.more}
                  </a>
                  {data?.previousAt && (
                    <button type="button" onClick={undo} disabled={busy} className="inline-flex items-center gap-1.5 text-left text-rose-700">
                      <RotateCcw className="h-4 w-4" /> {t.undo}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
