"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Download, Gift, Link2, Mail, MessageCircle, Share2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { shareStrings, type PostVars } from "@/lib/share/strings";
import { fillText, type TextKind } from "@/lib/share/texts";

export type ShareKitData = {
  locale: string;
  businessId: string;
  salon: string;
  address: string;
  code: string;
  linkKey: string;
  renamesLeft: number;
  reportEmails: boolean;
  me: string;
  total: number;
  friend: number;
  choices: number[];
  repeatPercent: number;
  bookingLink: string;
  /** The salon's booking page without the sharer's link, for gifts. */
  salonLink: string;
  services: { id: string; name: string; price: string; video: string | null; link: string }[];
  imageBase: string;
  balance: string;
  /** The owner's branches where the points work, when there is more than one. */
  pointsAt: string[];
  currency: string;
  stats: { clicks: number; booked: number; came: number };
  friends: { name: string; date: string; status: string }[];
  history: { id: string; kind: string; amount: string; date: string }[];
  gifts: { id: string; code: string; amount: string; toName: string; state: "OPEN" | "USED" | "BACK" }[];
  salons: { id: string; name: string }[];
  /** What clients send, in this language: the salon's own words or VaraaAi's. */
  texts: Record<TextKind, string>;
};

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";
const H2 = "text-lg font-extrabold text-ink-900";
const BTN = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold";

function useCopy() {
  const [done, setDone] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(key);
    setTimeout(() => setDone((d) => (d === key ? null : d)), 1800);
  };
  return { done, copy };
}

async function post(body: Record<string, unknown>) {
  const res = await fetch("/api/share/me", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  return { ok: !!res?.ok, data: ((await res?.json().catch(() => null)) ?? {}) as Record<string, string> };
}

export function ShareKit({ data: d }: { data: ShareKitData }) {
  const s = shareStrings(d.locale);
  const router = useRouter();
  const { done, copy } = useCopy();
  const [serviceId, setServiceId] = useState(d.services[0]?.id ?? "");
  const service = d.services.find((x) => x.id === serviceId) ?? null;
  const [kind, setKind] = useState<"short" | "long" | "video">("short");
  const vars: PostVars = {
    salon: d.salon,
    service: service?.name ?? d.salon,
    price: service?.price ?? "",
    address: d.address,
    percent: d.friend,
    code: d.code,
    link: service?.link ?? d.bookingLink,
    video: service?.video ?? null,
    me: d.me,
  };
  const fill = (k: TextKind) => fillText(d.texts[k], vars);
  const generated = fill(kind === "long" ? "long" : kind === "video" && vars.video ? "video" : "short");
  const [edited, setEdited] = useState<Record<string, string>>({});
  const postKey = `${serviceId}:${kind}`;
  const text = edited[postKey] ?? generated;
  const image = `${d.imageBase}${service ? `&s=${service.id}` : ""}`;
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  // Changing the code.
  const [renaming, setRenaming] = useState(false);
  const [newCode, setNewCode] = useState(d.code);
  const [renameErr, setRenameErr] = useState<string | null>(null);
  const rename = async () => {
    const r = await post({ action: "rename", businessId: d.businessId, code: newCode });
    if (!r.ok) return setRenameErr(s.renameErr[r.data.error] ?? s.renameErr.LENGTH);
    setRenaming(false);
    router.refresh();
  };

  // Gifts.
  const [giftAmount, setGiftAmount] = useState("");
  const [giftTo, setGiftTo] = useState("");
  const [giftErr, setGiftErr] = useState<string | null>(null);
  const [newGift, setNewGift] = useState<{ code: string; amount: string } | null>(null);
  const unit = d.currency === "VND" ? 1 : 100;
  const makeGift = async () => {
    const amountCents = Math.round(Number(giftAmount.replace(",", ".")) * unit);
    const r = await post({ action: "gift", businessId: d.businessId, amountCents, toName: giftTo });
    if (!r.ok) return setGiftErr(s.giftErr[r.data.error] ?? s.giftErr.AMOUNT);
    setGiftErr(null);
    setNewGift({ code: r.data.code, amount: `${giftAmount} ${d.currency === "EUR" ? "€" : d.currency}` });
    setGiftAmount("");
    router.refresh();
  };
  const giftText = newGift ? s.giftMsg(newGift.amount, newGift.code, d.salon, d.salonLink) : "";

  const channels = useMemo(
    () => [
      { key: "fb", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(vars.link)}` },
      { key: "wa", label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(text)}` },
      { key: "mail", label: s.email, href: `mailto:?subject=${encodeURIComponent(fill("mailSubject"))}&body=${encodeURIComponent(fill("mail"))}` },
      { key: "sms", label: s.sms, href: `sms:?&body=${encodeURIComponent(fill("sms"))}` },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [text, vars.link, d.locale]
  );

  return (
    <div className="container max-w-3xl space-y-5 py-8 sm:py-10">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{s.title}</h1>
        {d.salons.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {d.salons.map((x) => (
              <Link key={x.id} href={`/account/share?b=${x.id}`} className={`${BTN} !min-h-[36px] ${x.id === d.businessId ? "bg-primary-700 text-white" : "bg-ink-50 text-ink-700 ring-1 ring-ink-100"}`}>
                {x.name}
              </Link>
            ))}
          </div>
        )}
        <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{s.intro(d.friend, d.total - d.friend)}</p>
      </div>

      {/* Points */}
      <section className={`${CARD} flex flex-wrap items-center justify-between gap-4 bg-gradient-to-br from-primary-50 to-white`}>
        <div>
          <p className="text-sm font-semibold text-ink-600">{d.pointsAt.length ? s.balance : `${s.balance} · ${d.salon}`}</p>
          <p className="text-3xl font-extrabold tracking-tight text-primary-800">{d.balance}</p>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-ink-600">
          {d.pointsAt.length ? <span className="font-semibold text-ink-800">{s.pointsAt(d.pointsAt.join(", "))} </span> : null}
          {s.pointsNote}
        </p>
      </section>

      {/* Code and link */}
      <section className={CARD}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-ink-600">{s.yourCode}</p>
            {renaming ? (
              <div className="mt-1.5 space-y-2">
                <input value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase())} maxLength={12} className="input font-mono text-lg font-bold uppercase" />
                <p className="text-xs text-ink-500">{s.renameHint(d.renamesLeft)}</p>
                {renameErr && <p className="text-sm text-berry-600">{renameErr}</p>}
                <div className="flex gap-2">
                  <button type="button" onClick={rename} className={`${BTN} bg-primary-700 text-white`}>{s.save}</button>
                  <button type="button" onClick={() => setRenaming(false)} className={`${BTN} bg-ink-50 text-ink-700`}>{s.cancel}</button>
                </div>
              </div>
            ) : (
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="rounded-2xl bg-ink-900 px-4 py-2 font-mono text-xl font-extrabold tracking-wider text-white">{d.code}</span>
                <button type="button" onClick={() => copy("code", d.code)} className={`${BTN} bg-ink-50 text-ink-800 ring-1 ring-ink-100`}>
                  {done === "code" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {done === "code" ? s.copied : s.copy}
                </button>
                {d.renamesLeft > 0 && (
                  <button type="button" onClick={() => setRenaming(true)} className="text-sm font-semibold text-primary-700 underline">
                    {s.change}
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink-600">{s.yourLink}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate rounded-2xl bg-ink-50 px-3 py-2.5 text-sm text-ink-700 ring-1 ring-ink-100">{vars.link}</span>
              <button type="button" onClick={() => copy("link", vars.link)} className={`${BTN} shrink-0 bg-ink-50 text-ink-800 ring-1 ring-ink-100`} aria-label={s.copy}>
                {done === "link" ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {d.choices.length > 1 && (
          <div className="mt-5 border-t border-ink-100 pt-4">
            <p className="font-bold text-ink-900">{s.splitTitle}</p>
            <p className="text-sm text-ink-600">{s.splitHint(d.total)}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {d.choices.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={async () => {
                    if (f === d.friend) return;
                    await post({ action: "split", businessId: d.businessId, friend: f });
                    router.refresh();
                  }}
                  className={`${BTN} ${f === d.friend ? "bg-primary-700 text-white" : "bg-white text-ink-800 ring-1 ring-ink-200"}`}
                >
                  {s.splitOption(f, d.total - f)}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Ready posts */}
      <section className={CARD}>
        <h2 className={H2}>{s.posts}</h2>
        <label className="mt-3 block text-sm font-semibold text-ink-600">
          {s.pickService}
          <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="input mt-1.5">
            <option value="">{s.allServices}</option>
            {d.services.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
                {x.price ? ` · ${x.price}` : ""}
              </option>
            ))}
          </select>
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["short", "long", ...(service?.video ? (["video"] as const) : [])] as const).map((k) => (
            <button key={k} type="button" onClick={() => setKind(k)} className={`${BTN} !min-h-[36px] ${kind === k ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700 ring-1 ring-ink-100"}`}>
              {s[k]}
            </button>
          ))}
        </div>
        <textarea value={text} onChange={(e) => setEdited({ ...edited, [postKey]: e.target.value })} rows={kind === "long" ? 12 : 8} className="input mt-3 !rounded-2xl text-[15px] leading-relaxed" />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => copy("post", text)} className={`${BTN} bg-primary-700 text-white`}>
            {done === "post" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {done === "post" ? s.copied : s.copy}
          </button>
          {canShare && (
            <button type="button" onClick={() => navigator.share({ text, url: vars.link }).catch(() => {})} className={`${BTN} bg-ink-900 text-white`}>
              <Share2 className="h-4 w-4" />
              {s.share}
            </button>
          )}
        </div>
        <p className="mt-4 text-sm font-semibold text-ink-600">{s.shareTo}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {channels.map((c) => (
            <a key={c.key} href={c.href} target={c.key === "fb" || c.key === "wa" ? "_blank" : undefined} rel="noopener noreferrer" className={`${BTN} bg-white text-ink-800 ring-1 ring-ink-200`}>
              {c.key === "mail" ? <Mail className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
              {c.label}
            </a>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-600">{s.previewNote}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" width={1200} height={630} loading="lazy" className="mt-2 w-full rounded-2xl ring-1 ring-ink-100" />
        <a href={`${image}&d=1`} className={`${BTN} mt-3 bg-ink-50 text-ink-800 ring-1 ring-ink-100`}>
          <Download className="h-4 w-4" />
          {s.download}
        </a>
      </section>

      {/* Results */}
      <section className={CARD}>
        <h2 className={H2}>{s.stats}</h2>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            [s.clicks, d.stats.clicks],
            [s.booked, d.stats.booked],
            [s.came, d.stats.came],
          ].map(([label, n]) => (
            <div key={label as string} className="rounded-2xl bg-ink-50 px-2 py-3">
              <p className="text-2xl font-extrabold text-ink-900">{n}</p>
              <p className="text-xs font-semibold text-ink-600">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 font-bold text-ink-900">{s.friends}</p>
        {d.friends.length ? (
          <ul className="mt-2 divide-y divide-ink-100">
            {d.friends.map((f, i) => (
              <li key={i} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
                <span className="font-semibold text-ink-900">{f.name}</span>
                <span className="text-sm text-ink-600">
                  {f.date} · <b className={f.status === "DONE" ? "text-emerald-700" : f.status === "CANCELLED" ? "text-ink-400" : "text-amber-700"}>{s.status[f.status]}</b>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-ink-500">{s.noFriends}</p>
        )}
        <label className="mt-5 flex items-start gap-3 text-sm text-ink-700">
          <input type="checkbox" defaultChecked={d.reportEmails} onChange={(e) => post({ action: "reports", businessId: d.businessId, on: e.target.checked })} className="mt-0.5 h-5 w-5 accent-primary-700" />
          {s.reports}
        </label>
      </section>

      {/* Gifts */}
      <section className={CARD}>
        <h2 className={`${H2} flex items-center gap-2`}>
          <Gift className="h-5 w-5 text-primary-700" />
          {s.giftTitle}
        </h2>
        <p className="mt-1 text-sm text-ink-600">{s.giftHint}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[140px_1fr_auto] sm:items-end">
          <label className="text-sm font-semibold text-ink-600">
            {s.giftAmount} ({d.currency === "EUR" ? "€" : d.currency})
            <input inputMode="decimal" value={giftAmount} onChange={(e) => setGiftAmount(e.target.value)} className="input mt-1.5" />
          </label>
          <label className="text-sm font-semibold text-ink-600">
            {s.giftTo}
            <input value={giftTo} onChange={(e) => setGiftTo(e.target.value)} maxLength={80} className="input mt-1.5" />
          </label>
          <button type="button" onClick={makeGift} disabled={!giftAmount} className={`${BTN} bg-primary-700 text-white disabled:opacity-50`}>
            {s.giftMake}
          </button>
        </div>
        {giftErr && <p className="mt-2 text-sm text-berry-600">{giftErr}</p>}
        {newGift && (
          <div className="mt-4 rounded-2xl bg-primary-50 p-4">
            <p className="font-mono text-xl font-extrabold text-primary-800">{newGift.code}</p>
            <p className="mt-2 whitespace-pre-line text-sm text-ink-700">{giftText}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy("gift", giftText)} className={`${BTN} bg-primary-700 text-white`}>
                {done === "gift" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {done === "gift" ? s.copied : s.copy}
              </button>
              <a href={`mailto:?subject=${encodeURIComponent(d.salon)}&body=${encodeURIComponent(giftText)}`} className={`${BTN} bg-white text-ink-800 ring-1 ring-ink-200`}>
                <Mail className="h-4 w-4" />
                {s.email}
              </a>
            </div>
          </div>
        )}
        {d.gifts.length > 0 && (
          <>
            <p className="mt-5 font-bold text-ink-900">{s.giftList}</p>
            <ul className="mt-2 divide-y divide-ink-100">
              {d.gifts.map((g) => (
                <li key={g.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[15px]">
                  <span>
                    <b className="font-mono">{g.code}</b> · {g.amount}
                    {g.toName && <span className="text-ink-500"> · {g.toName}</span>}
                  </span>
                  {g.state === "OPEN" ? (
                    <button
                      type="button"
                      onClick={async () => {
                        await post({ action: "cancelGift", giftId: g.id });
                        router.refresh();
                      }}
                      className="text-sm font-semibold text-primary-700 underline"
                    >
                      {s.giftTakeBack}
                    </button>
                  ) : (
                    <span className="text-sm text-ink-500">{g.state === "USED" ? s.giftUsed : s.giftBack}</span>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {d.history.length > 0 && (
        <section className={CARD}>
          <h2 className={H2}>{s.history}</h2>
          <ul className="mt-2 divide-y divide-ink-100">
            {d.history.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
                <span className="text-ink-700">
                  {s.kinds[h.kind] ?? h.kind} <span className="text-sm text-ink-400">· {h.date}</span>
                </span>
                <b className={h.amount.startsWith("+") ? "text-emerald-700" : "text-ink-700"}>{h.amount}</b>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
