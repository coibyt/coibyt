"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Check, ChevronLeft, ChevronRight, Loader2, MapPin, Phone, Send } from "lucide-react";
import { agencyStrings } from "@/lib/agency/strings";
import { FACINGS, LEGALS, type AgencyLocale } from "@/lib/agency/types";

type Post = (body: Record<string, unknown> | FormData) => Promise<{ ok?: boolean; error?: string; [k: string]: unknown }>;

function usePost(slug: string): [Post, boolean] {
  const [busy, setBusy] = useState(false);
  const post: Post = async (body) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/estate/agency/${slug}`, {
        method: "POST",
        ...(body instanceof FormData ? { body } : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
      });
      return (await res.json().catch(() => ({ error: "BAD_INPUT" }))) as Awaited<ReturnType<Post>>;
    } finally {
      setBusy(false);
    }
  };
  return [post, busy];
}

const input = "w-full rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100";
const btn = "inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition disabled:opacity-50";
const btnDark = `${btn} bg-ink-900 text-white hover:bg-ink-800`;
const btnLight = `${btn} bg-white text-ink-800 ring-1 ring-ink-100 hover:bg-ink-50`;
const btnGold = `${btn} bg-gradient-to-r from-[#b08a3e] to-[#cfae6a] text-white shadow-sm`;

/** Swipeable photo strip with arrows and a counter. */
export function Gallery({ photos, alt }: { photos: string[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const n = Math.min(photos.length - 1, Math.max(0, i + d));
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  return (
    <div className="relative overflow-hidden rounded-3xl bg-ink-100">
      <div
        ref={ref}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {photos.map((p, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p + k} src={p} alt={`${alt} ${k + 1}`} className="aspect-[3/2] w-full shrink-0 snap-center object-cover" loading={k ? "lazy" : "eager"} />
        ))}
      </div>
      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="prev" className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow sm:flex">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="next" className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow sm:flex">
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            {i + 1}/{photos.length}
          </span>
        </>
      )}
    </div>
  );
}

/** Buyer's request: goes straight to the next free sales person. */
export function LeadForm({ slug, locale, listingId, compact = false }: { slug: string; locale: AgencyLocale; listingId?: string; compact?: boolean }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState("");
  if (done !== null)
    return (
      <p className="flex items-start gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
        <Check className="mt-0.5 h-4 w-4 shrink-0" />
        {done ? s.sent(done) : s.sentNoName}
      </p>
    );
  return (
    <form
      className="space-y-2.5"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const r = await post({ action: "lead", listingId, name: f.get("name"), phone: f.get("phone"), need: f.get("need") });
        if (r.ok) setDone((r.agent as string) ?? "");
        else setError(s.errors[r.error ?? "BAD_INPUT"] ?? s.errors.BAD_INPUT);
      }}
    >
      <input name="name" required placeholder={s.yourName} className={input} autoComplete="name" />
      <input name="phone" required type="tel" inputMode="tel" placeholder={s.yourPhone} className={input} autoComplete="tel" />
      {!compact && <textarea name="need" rows={2} placeholder={s.yourNeed} className={input} />}
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button disabled={busy} className={`${btnGold} w-full py-3`}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {s.send}
      </button>
    </form>
  );
}

export function LoanCalc({ price, locale }: { price: number; locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  const [pct, setPct] = useState(70);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(9.5);
  const loan = (price * pct) / 100;
  const n = years * 12;
  const first = loan / n + (loan * rate) / 100 / 12;
  const fmt = (v: number) => `${Math.round(v).toLocaleString("vi-VN")} ₫`;
  const row = (label: string, value: string, el: React.ReactNode) => (
    <label className="block">
      <span className="flex justify-between text-xs font-semibold text-ink-600">
        {label} <span className="text-ink-900">{value}</span>
      </span>
      {el}
    </label>
  );
  return (
    <div className="space-y-3">
      {row(s.loanPct, `${pct}% · ${fmt(loan)}`, <input type="range" min={10} max={80} step={5} value={pct} onChange={(e) => setPct(+e.target.value)} className="w-full accent-[#b08a3e]" />)}
      {row(s.loanYears, `${years} ${s.years}`, <input type="range" min={5} max={35} value={years} onChange={(e) => setYears(+e.target.value)} className="w-full accent-[#b08a3e]" />)}
      {row(s.rate, `${rate}%`, <input type="range" min={5} max={15} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full accent-[#b08a3e]" />)}
      <div className="rounded-2xl bg-ink-900 p-4 text-white">
        <p className="text-xs text-white/70">{s.monthly}</p>
        <p className="text-2xl font-bold">{fmt(first)}</p>
      </div>
      <p className="text-xs text-ink-500">{s.loanNote}</p>
    </div>
  );
}

/** Demo only: act as one of the sample people. */
export function RolePicker({ slug, locale, members, current, base }: { slug: string; locale: AgencyLocale; members: { id: string; name: string; role: string; team: string; hint: string }[]; current: string | null; base: string }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const router = useRouter();
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {members.map((m) => (
        <button
          key={m.id}
          disabled={busy}
          onClick={async () => {
            await post({ action: "role", memberId: m.id });
            router.push(base);
            router.refresh();
          }}
          className={`flex items-center gap-3 rounded-2xl p-3 text-left ring-1 transition ${current === m.id ? "bg-ink-900 text-white ring-ink-900" : "bg-white ring-ink-100 hover:ring-[#b08a3e]"}`}
        >
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${current === m.id ? "bg-white/15" : "bg-[#f4efe3] text-[#8a6a2c]"}`}>
            {m.name.split(" ").slice(-1)[0].slice(0, 2)}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold">{m.name}</span>
            <span className={`block text-xs ${current === m.id ? "text-white/70" : "text-ink-500"}`}>
              {s.roles[m.role as keyof typeof s.roles]}
              {m.hint ? ` · ${m.hint}` : ""}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function SignOut({ slug, locale, reset = false }: { slug: string; locale: AgencyLocale; reset?: boolean }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const router = useRouter();
  return (
    <button
      disabled={busy}
      className="text-xs font-semibold text-ink-500 underline underline-offset-2"
      onClick={async () => {
        await post(reset ? { action: "reset" } : { action: "role", memberId: "" });
        router.refresh();
      }}
    >
      {reset ? s.resetDemo : s.switchRole}
    </button>
  );
}

/** A call button: logs the call on the server, then opens the phone app. */
export function CallButton({ slug, locale, body, label, dark = true }: { slug: string; locale: AgencyLocale; body: Record<string, unknown>; label: string; dark?: boolean }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const router = useRouter();
  return (
    <button
      disabled={busy}
      className={dark ? btnDark : btnLight}
      onClick={async () => {
        const r = await post(body);
        if (r.phone) window.location.href = `tel:${r.phone}`;
        router.refresh();
      }}
    >
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />} {busy ? s.calling : label}
    </button>
  );
}

/** Any one-press action (approve, check, pay…). */
export function ActButton({ slug, body, label, tone = "light", confirmText }: { slug: string; body: Record<string, unknown>; label: string; tone?: "light" | "dark" | "gold"; confirmText?: string }) {
  const [post, busy] = usePost(slug);
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <span className="inline-flex flex-col">
      <button
        disabled={busy}
        className={tone === "dark" ? btnDark : tone === "gold" ? btnGold : btnLight}
        onClick={async () => {
          if (confirmText && !window.confirm(confirmText)) return;
          const r = await post(body);
          if (r.error) setError(r.error);
          else router.refresh();
        }}
      >
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} {label}
      </button>
      {error && <span className="mt-1 text-xs text-rose-600">{error}</span>}
    </span>
  );
}

/** A small form behind a button: price change, note, hold, reject, reassign, deal. */
export function ActForm({
  slug,
  locale,
  label,
  base,
  fields,
  tone = "light",
}: {
  slug: string;
  locale: AgencyLocale;
  label: string;
  base: Record<string, unknown>;
  fields: { name: string; label: string; type?: "text" | "number" | "select" | "textarea"; options?: { value: string; label: string }[]; value?: string; required?: boolean }[];
  tone?: "light" | "dark" | "gold";
}) {
  const s = agencyStrings(locale);
  const [open, setOpen] = useState(false);
  const [post, busy] = usePost(slug);
  const [error, setError] = useState("");
  const router = useRouter();
  if (!open)
    return (
      <button className={tone === "dark" ? btnDark : tone === "gold" ? btnGold : btnLight} onClick={() => setOpen(true)}>
        {label}
      </button>
    );
  return (
    <form
      className="w-full space-y-2 rounded-2xl bg-ink-50 p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const r = await post({ ...base, ...Object.fromEntries(fields.map((x) => [x.name, f.get(x.name)])) });
        if (r.error) setError(s.errors[r.error] ?? r.error);
        else {
          setOpen(false);
          router.refresh();
        }
      }}
    >
      {fields.map((x) => (
        <label key={x.name} className="block text-xs font-semibold text-ink-600">
          {x.label}
          {x.type === "select" ? (
            <select name={x.name} defaultValue={x.value} className={`${input} mt-1`}>
              {x.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : x.type === "textarea" ? (
            <textarea name={x.name} defaultValue={x.value} rows={2} required={x.required} className={`${input} mt-1`} />
          ) : (
            <input name={x.name} defaultValue={x.value} required={x.required} inputMode={x.type === "number" ? "numeric" : undefined} className={`${input} mt-1`} />
          )}
        </label>
      ))}
      {error && <p className="text-xs text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button disabled={busy} className={btnDark}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} {s.save}
        </button>
        <button type="button" className={btnLight} onClick={() => setOpen(false)}>
          {s.cancel}
        </button>
      </div>
    </form>
  );
}

/** Phones send 4–12 MB photos; shrink them before upload. */
async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob((b) => res(b ?? file), "image/jpeg", 0.8));
  } catch {
    return file;
  }
}

function PhotoPicker({ label, files, setFiles, max }: { label: string; files: File[]; setFiles: (f: File[]) => void; max: number }) {
  return (
    <div>
      <label className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-dashed border-ink-200 bg-white p-3 text-sm font-semibold text-ink-700 hover:border-[#b08a3e]">
        <Camera className="h-5 w-5 text-[#b08a3e]" /> {label}
        <span className="ml-auto text-xs text-ink-500">
          {files.length}/{max}
        </span>
        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, max))} />
      </label>
      {files.length > 0 && (
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {files.map((f, i) => (
            <button key={i} type="button" onClick={() => setFiles(files.filter((_, k) => k !== i))} className="relative shrink-0" aria-label="remove">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={URL.createObjectURL(f)} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink-900 text-[10px] text-white">×</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** The field form: filled at the owner's home on a phone. */
export function IntakeForm({ slug, locale, holdMonths, district }: { slug: string; locale: AgencyLocale; holdMonths: number; district: string[] }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const router = useRouter();
  const [deal, setDeal] = useState("SALE");
  const [kind, setKind] = useState("HOUSE");
  const [photos, setPhotos] = useState<File[]>([]);
  const [book, setBook] = useState<File[]>([]);
  const [consign, setConsign] = useState<File[]>([]);
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const field = (name: string, label: string, opts: { required?: boolean; numeric?: boolean; ph?: string } = {}) => (
    <label className="block text-xs font-semibold text-ink-600">
      {label}
      {opts.required && " *"}
      <input name={name} required={opts.required} inputMode={opts.numeric ? "decimal" : undefined} placeholder={opts.ph} className={`${input} mt-1`} />
    </label>
  );
  const toggle = (v: string, set: (x: string) => void, cur: string, items: [string, string][]) => (
    <div className="flex rounded-xl bg-ink-50 p-1">
      {items.map(([k, l]) => (
        <button key={k} type="button" onClick={() => set(k)} className={`flex-1 rounded-lg py-2 text-sm font-semibold ${cur === k ? "bg-white text-ink-900 shadow-sm" : "text-ink-500"}`}>
          {l}
        </button>
      ))}
    </div>
  );
  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg(null);
        if (photos.length < 5) return setMsg({ ok: false, text: s.needPhotos });
        const f = new FormData(e.currentTarget);
        f.set("action", "intake");
        f.set("deal", deal);
        f.set("kind", kind);
        if (gps) {
          f.set("lat", String(gps.lat));
          f.set("lng", String(gps.lng));
        }
        for (const [key, list] of [["PHOTO", photos], ["BOOK", book], ["CONSIGN", consign]] as const) for (const p of list) f.append(key, await shrink(p), "p.jpg");
        const r = await post(f);
        if (r.ok) {
          setMsg({ ok: true, text: s.added(r.code as string) + (r.dupOf ? ` ${s.dupWarn(r.dupOf as string)}` : "") });
          (e.target as HTMLFormElement).reset();
          setPhotos([]);
          setBook([]);
          setConsign([]);
          router.refresh();
        } else setMsg({ ok: false, text: r.error === "BAD_INPUT" ? s.required : (s.errors[r.error ?? ""] ?? s.required) });
      }}
    >
      <div className="grid grid-cols-2 gap-2">
        {toggle("deal", setDeal, deal, [["SALE", s.buy], ["RENT", s.rent]])}
        {toggle("kind", setKind, kind, [["HOUSE", s.kinds.HOUSE], ["APARTMENT", s.kinds.APARTMENT]])}
      </div>
      {field("title", s.title, { required: true, ph: s.titlePh })}
      <div className="grid grid-cols-2 gap-2">
        {field("houseNo", s.houseNo)}
        {field("street", s.street, { required: true })}
        {field("ward", s.ward)}
        <label className="block text-xs font-semibold text-ink-600">
          {s.district} *
          <input name="district" required list="agency-districts" className={`${input} mt-1`} />
          <datalist id="agency-districts">
            {district.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </label>
      </div>
      <button
        type="button"
        className={btnLight}
        onClick={() => navigator.geolocation?.getCurrentPosition((p) => setGps({ lat: p.coords.latitude, lng: p.coords.longitude }), () => setGps(null), { enableHighAccuracy: true, timeout: 10000 })}
      >
        <MapPin className="h-4 w-4" /> {gps ? `${s.gpsOk} (${gps.lat.toFixed(4)}, ${gps.lng.toFixed(4)})` : s.useGps}
      </button>
      <div className="grid grid-cols-3 gap-2">
        {field("area", `${s.area} m²`, { required: true, numeric: true })}
        {field("floors", s.floors, { numeric: true })}
        {field("bedrooms", s.bedrooms, { numeric: true })}
        {field("bathrooms", s.bathrooms, { numeric: true })}
        {field("frontage", `${s.frontage} m`, { numeric: true })}
        {field("alley", `${s.alley} m`, { numeric: true })}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="block text-xs font-semibold text-ink-600">
          {s.facing}
          <select name="facing" className={`${input} mt-1`}>
            <option value="">—</option>
            {FACINGS.map((f) => (
              <option key={f} value={f}>
                {s.facings[f]}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold text-ink-600">
          {s.legal}
          <select name="legal" className={`${input} mt-1`}>
            {LEGALS.map((l) => (
              <option key={l} value={l}>
                {s.legals[l]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {field("bookNo", s.bookNo)}
      <div className="grid grid-cols-2 gap-2">
        {field("price", deal === "RENT" ? s.priceRent : s.price, { required: true, numeric: true })}
        {field("minPrice", s.minPrice, { numeric: true })}
        {field("feePct", `${s.feePct} (%)`, { numeric: true, ph: deal === "RENT" ? "50" : "2" })}
        <label className="block text-xs font-semibold text-ink-600">
          {s.holdMonths}
          <input name="holdMonths" defaultValue={holdMonths} inputMode="numeric" className={`${input} mt-1`} />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {field("ownerName", s.ownerName, { required: true })}
        {field("ownerPhone", s.ownerPhone, { required: true, numeric: true })}
      </div>
      <label className="block text-xs font-semibold text-ink-600">
        {s.description}
        <textarea name="description" rows={4} className={`${input} mt-1`} />
      </label>
      <PhotoPicker label={`${s.addPhotos} *`} files={photos} setFiles={setPhotos} max={15} />
      <PhotoPicker label={s.addBook} files={book} setFiles={setBook} max={4} />
      <PhotoPicker label={s.addConsign} files={consign} setFiles={setConsign} max={2} />
      {msg && <p className={`rounded-xl p-3 text-sm font-medium ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-700"}`}>{msg.text}</p>}
      <button disabled={busy} className={`${btnGold} w-full py-3`}>
        {busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> {s.submitting}
          </>
        ) : (
          s.submit
        )}
      </button>
    </form>
  );
}

/** Director's settings: commission split and rules. */
export function SettingsForm({ slug, locale, initial }: { slug: string; locale: AgencyLocale; initial: { split: Record<string, number>; intakeBonus: number; holdMonths: number; leadTimeoutMin: number; staleDays: number } }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const router = useRouter();
  const [split, setSplit] = useState(initial.split);
  const [msg, setMsg] = useState("");
  const sum = Object.values(split).reduce((a, b) => a + (Number(b) || 0), 0);
  return (
    <form
      className="space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const r = await post({ action: "settings", split, intakeBonus: f.get("intakeBonus"), holdMonths: f.get("holdMonths"), leadTimeoutMin: f.get("leadTimeoutMin"), staleDays: f.get("staleDays") });
        setMsg(r.ok ? s.saved : (s.errors[r.error ?? ""] ?? s.errors.BAD_INPUT));
        if (r.ok) router.refresh();
      }}
    >
      <div>
        <p className="mb-2 text-sm font-bold text-ink-900">{s.splitTitle}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(["SOURCE", "CLOSER", "LEADER", "FIRM"] as const).map((k) => (
            <label key={k} className="block rounded-2xl bg-white p-3 text-xs font-semibold text-ink-600 ring-1 ring-ink-100">
              {s.splitRoles[k]}
              <span className="mt-1 flex items-baseline gap-1">
                <input value={split[k]} onChange={(e) => setSplit({ ...split, [k]: Number(e.target.value.replace(/[^\d.]/g, "")) || 0 })} inputMode="decimal" className="w-full bg-transparent text-2xl font-bold text-ink-900 outline-none" />
                <span className="text-lg font-bold text-ink-400">%</span>
              </span>
            </label>
          ))}
        </div>
        <p className={`mt-2 text-xs font-semibold ${sum === 100 ? "text-emerald-700" : "text-rose-600"}`}>{s.splitSum(sum)}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            ["intakeBonus", s.intakeBonus, initial.intakeBonus],
            ["holdMonths", s.defaultHold, initial.holdMonths],
            ["leadTimeoutMin", s.leadTimeout, initial.leadTimeoutMin],
            ["staleDays", s.staleDays, initial.staleDays],
          ] as const
        ).map(([name, label, v]) => (
          <label key={name} className="block text-xs font-semibold text-ink-600">
            {label}
            <input name={name} defaultValue={v} inputMode="numeric" className={`${input} mt-1`} />
          </label>
        ))}
      </div>
      <p className="text-xs text-ink-500">{s.settingsNote}</p>
      <div className="flex items-center gap-3">
        <button disabled={busy || sum !== 100} className={btnDark}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} {s.save}
        </button>
        {msg && <span className="text-sm font-semibold text-ink-700">{msg}</span>}
      </div>
    </form>
  );
}

/** Ticks while a lead waits, so the sales person sees the hand-over coming. */
export function LeadTimer({ assignedAt, timeoutMin, locale }: { assignedAt: string; timeoutMin: number; locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  const [now] = useState(() => Date.now());
  const left = Math.ceil((new Date(assignedAt).getTime() + timeoutMin * 60_000 - now) / 60_000);
  return <span className={`text-xs font-semibold ${left <= 5 ? "text-rose-600" : "text-amber-700"}`}>{s.minsLeft(left)}</span>;
}

/** Director's staff list: add a person, copy their join link, let them go. */
export function StaffAdd({ slug, locale }: { slug: string; locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  return (
    <ActForm
      slug={slug}
      locale={locale}
      label={`+ ${s.addMember}`}
      tone="dark"
      base={{ action: "addMember" }}
      fields={[
        { name: "name", label: s.memberName, required: true },
        { name: "phone", label: s.memberPhone, type: "number" },
        { name: "role", label: s.memberRole, type: "select", value: "SALE", options: (["SALE", "LEADER", "DIRECTOR"] as const).map((r) => ({ value: r, label: s.roles[r] })) },
        { name: "team", label: s.memberTeam },
      ]}
    />
  );
}

export function CopyLink({ url, locale }: { url: string; locale: AgencyLocale }) {
  const s = agencyStrings(locale);
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={btnLight}
      onClick={async () => {
        const full = new URL(url, window.location.origin).toString();
        try {
          await navigator.clipboard.writeText(full);
        } catch {
          window.prompt("", full);
        }
        setDone(true);
      }}
    >
      {done ? s.copied : s.copy}
    </button>
  );
}

export function JoinButton({ slug, locale, token, to }: { slug: string; locale: AgencyLocale; token: string; to: string }) {
  const s = agencyStrings(locale);
  const [post, busy] = usePost(slug);
  const [bad, setBad] = useState(false);
  return (
    <div>
      <button
        disabled={busy}
        className={`${btnGold} w-full py-3`}
        onClick={async () => {
          const r = await post({ action: "join", token });
          if (r.ok) window.location.href = to;
          else setBad(true);
        }}
      >
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} {s.joinBtn}
      </button>
      {bad && <p className="mt-2 text-sm text-rose-600">{s.joinBad}</p>}
    </div>
  );
}

/** "Use this template" on /website: name the firm, become its director. */
export function StartAgency({ locale, signedIn, signInHref }: { locale: AgencyLocale; signedIn: boolean; signInHref: string }) {
  const s = agencyStrings(locale);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary-700 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary-900/20 hover:bg-primary-800">
        {s.useTemplate}
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-900/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-t-[28px] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-[28px] sm:p-7">
            <h2 className="text-xl font-extrabold text-ink-900">{s.startTitle}</h2>
            <p className="mb-4 mt-1 text-sm text-ink-600">{s.startText}</p>
            {signedIn ? (
              <form
                className="space-y-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  setBusy(true);
                  setError("");
                  const res = await fetch("/api/estate/agency/start", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: f.get("name"), hotline: f.get("hotline"), city: f.get("city") }),
                  }).catch(() => null);
                  const data = (await res?.json().catch(() => null)) as { ok?: boolean; slug?: string; error?: string } | null;
                  if (data?.ok && data.slug) window.location.href = `/estate/agency/${data.slug}/team${locale === "vi" ? "" : `?locale=${locale}`}`;
                  else {
                    setBusy(false);
                    setError(s.errors[data?.error ?? "BAD_INPUT"] ?? s.errors.BAD_INPUT);
                  }
                }}
              >
                <input name="name" required minLength={2} placeholder={s.firmName} className={input} />
                <div className="grid grid-cols-2 gap-2">
                  <input name="hotline" type="tel" placeholder={s.hotline} className={input} />
                  <input name="city" placeholder={s.cityLabel} className={input} />
                </div>
                {error && <p className="text-sm text-rose-600">{error}</p>}
                <button disabled={busy} className={`${btnGold} w-full py-3`}>
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />} {s.create}
                </button>
              </form>
            ) : (
              <>
                <p className="rounded-2xl bg-ink-50 p-3 text-sm text-ink-700">{s.needSignIn}</p>
                <a href={signInHref} className={`${btnDark} mt-3 w-full py-3`}>
                  {s.signIn}
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
