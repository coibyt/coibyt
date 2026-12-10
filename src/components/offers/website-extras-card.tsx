"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Globe, Loader2, RefreshCw, Trash2, Wand2 } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Domain = { id: string; hostname: string; status: string };
type Check = { dnsOk: boolean; served: boolean; status: string; found: string[]; expected: string[] };

const S = {
  vi: {
    domainTitle: "Tên miền riêng",
    domainText: "Dùng tên miền của tiệm (ví dụ mojabeauty.fi) cho website này. Khách gõ tên miền là vào thẳng website có đặt lịch.",
    placeholder: "tenmiencuatiem.com",
    add: "Thêm",
    steps: "Cách cài: vào nơi bạn mua tên miền, phần DNS, tạo 2 bản ghi:",
    stepA: "Bản ghi A · Tên: @ · Giá trị:",
    stepWww: "Bản ghi CNAME · Tên: www · Giá trị: varaaai.com",
    stepAfter: "Sau đó VaraaAi thêm tên miền vào máy chủ và bật https (thường trong 24 giờ). Bấm Kiểm tra để xem tình trạng.",
    check: "Kiểm tra",
    active: "Đang hoạt động",
    pending: "Đang chờ",
    dnsOk: "DNS đã trỏ đúng. Đang chờ VaraaAi bật trên máy chủ.",
    dnsBad: "DNS chưa trỏ về VaraaAi. Hiện đang trỏ tới:",
    invalid: "Tên miền không hợp lệ.",
    taken: "Tên miền này đã được dùng.",
    proNote: "Tên miền riêng thuộc gói Pro trả phí. Bạn có thể nhập tên miền và trỏ DNS ngay; VaraaAi kích hoạt sau khi bạn thanh toán.",
    proCta: "Xem gói Pro",
    awaiting: "Chờ thanh toán",
    paused: "Tạm ngừng",
    dnsOkUnpaid: "DNS đã trỏ đúng. Tên miền sẽ được kích hoạt sau khi bạn thanh toán gói Pro.",
    pausedNote: "Gói Pro đã hết hạn nên tên miền tạm ngừng; khách vào sẽ thấy địa chỉ varaaai.com của tiệm. Gia hạn để bật lại.",
    helpTitle: "Nhờ VaraaAi làm website hộ",
    helpText: "Bận quá? Đội VaraaAi dựng website, viết nội dung nhiều thứ tiếng, gắn tên miền và trang ưu đãi chạy quảng cáo cho bạn.",
    helpCta: "Xem các gói",
  },
  en: {
    domainTitle: "Your own domain",
    domainText: "Use your salon's domain (e.g. mojabeauty.fi) for this website. Visitors who type it land on your site with booking.",
    placeholder: "yoursalon.com",
    add: "Add",
    steps: "Setup: where you bought the domain, open DNS and add 2 records:",
    stepA: "A record · Name: @ · Value:",
    stepWww: "CNAME record · Name: www · Value: varaaai.com",
    stepAfter: "VaraaAi then adds the domain to the server and turns on https (usually within 24 hours). Press Check to see the status.",
    check: "Check",
    active: "Active",
    pending: "Pending",
    dnsOk: "DNS points to us. Waiting for VaraaAi to switch it on.",
    dnsBad: "DNS doesn't point to VaraaAi yet. It now points to:",
    invalid: "Not a valid domain.",
    taken: "This domain is already in use.",
    proNote: "An own domain is part of the paid Pro plan. You can add it and set up DNS now; VaraaAi connects it once you've paid.",
    proCta: "See Pro",
    awaiting: "Awaiting payment",
    paused: "Paused",
    dnsOkUnpaid: "DNS points to us. The domain is connected once you pay for Pro.",
    pausedNote: "Your Pro plan has ended, so the domain is paused; visitors see your varaaai.com address. Renew to switch it back on.",
    helpTitle: "Let VaraaAi build it for you",
    helpText: "Too busy? The VaraaAi team builds your website, writes it in several languages, connects your domain and sets up ad landing pages.",
    helpCta: "See packages",
  },
  fi: {
    domainTitle: "Oma verkkotunnus",
    domainText: "Käytä liikkeesi verkkotunnusta (esim. mojabeauty.fi) tälle sivustolle. Kävijät pääsevät suoraan sivullesi ajanvarauksineen.",
    placeholder: "liikkeesi.fi",
    add: "Lisää",
    steps: "Asennus: avaa verkkotunnuksen DNS-asetukset ja lisää 2 tietuetta:",
    stepA: "A-tietue · Nimi: @ · Arvo:",
    stepWww: "CNAME-tietue · Nimi: www · Arvo: varaaai.com",
    stepAfter: "VaraaAi lisää verkkotunnuksen palvelimelle ja ottaa https:n käyttöön (yleensä 24 tunnissa). Paina Tarkista nähdäksesi tilan.",
    check: "Tarkista",
    active: "Käytössä",
    pending: "Odottaa",
    dnsOk: "DNS osoittaa meille. Odotetaan, että VaraaAi ottaa sen käyttöön.",
    dnsBad: "DNS ei vielä osoita VaraaAi:hin. Nyt se osoittaa:",
    invalid: "Verkkotunnus ei kelpaa.",
    taken: "Verkkotunnus on jo käytössä.",
    proNote: "Oma verkkotunnus kuuluu maksulliseen Pro-pakettiin. Voit lisätä sen ja tehdä DNS-asetukset jo nyt; VaraaAi ottaa sen käyttöön maksun jälkeen.",
    proCta: "Katso Pro",
    awaiting: "Odottaa maksua",
    paused: "Tauolla",
    dnsOkUnpaid: "DNS osoittaa meille. Verkkotunnus otetaan käyttöön, kun Pro on maksettu.",
    pausedNote: "Pro-paketti on päättynyt, joten verkkotunnus on tauolla; kävijät näkevät varaaai.com-osoitteesi. Uusi paketti ottaaksesi sen taas käyttöön.",
    helpTitle: "Anna VaraaAi:n tehdä se",
    helpText: "Liian kiire? VaraaAi-tiimi rakentaa sivustosi, kirjoittaa sen usealla kielellä, liittää verkkotunnuksen ja tekee tarjoussivut mainoksille.",
    helpCta: "Katso paketit",
  },
};

export function WebsiteExtrasCard({ locale, slug }: { locale: string; slug: string }) {
  const s = S[locale as keyof typeof S] ?? S.en;
  const [domains, setDomains] = useState<Domain[]>([]);
  const [paid, setPaid] = useState(true);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checks, setChecks] = useState<Record<string, Check | "loading">>({});
  const [ip, setIp] = useState<string>("…");

  useEffect(() => {
    fetch("/api/business/domains")
      .then((r) => r.json())
      .then((d) => {
        setDomains(d.domains ?? []);
        setPaid(d.paid !== false);
      })
      .catch(() => {});
  }, []);

  async function add() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/business/domains", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hostname: value }),
    });
    const d = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok) {
      setError(d?.error === "TAKEN" ? s.taken : s.invalid);
      return;
    }
    setDomains((x) => [...x, d.domain]);
    setValue("");
    check(d.domain.id);
  }

  async function check(id: string) {
    setChecks((c) => ({ ...c, [id]: "loading" }));
    const res = await fetch("/api/business/domains/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const d = (await res.json().catch(() => null)) as Check | null;
    if (d) {
      setChecks((c) => ({ ...c, [id]: d }));
      if (d.expected[0]) setIp(d.expected[0]);
      setDomains((x) => x.map((dm) => (dm.id === id ? { ...dm, status: d.status } : dm)));
    }
  }

  async function remove(id: string) {
    await fetch(`/api/business/domains?id=${id}`, { method: "DELETE" });
    setDomains((x) => x.filter((d) => d.id !== id));
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <section id="ten-mien" className="scroll-mt-24 rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
          <Globe className="h-5 w-5 text-primary-600" /> {s.domainTitle}
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">{s.domainText}</p>
        {!paid && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-[#e8d3a6] bg-[#fbf6ea] px-4 py-3 text-sm text-[#6b5320]">
            <span className="min-w-0 flex-1">{s.proNote}</span>
            <a href="#website-plan" className="shrink-0 rounded-full bg-[#b08a3e] px-4 py-1.5 text-xs font-bold text-white">
              {s.proCta}
            </a>
          </div>
        )}

        {domains.map((d) => {
          const c = checks[d.id];
          const label = d.status === "ACTIVE" ? (paid ? s.active : s.paused) : paid ? s.pending : s.awaiting;
          return (
            <div key={d.id} className="mt-4 rounded-2xl border border-ink-100 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink-900">{d.hostname}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${d.status === "ACTIVE" && paid ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {d.status === "ACTIVE" && paid ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                  {label}
                </span>
                <span className="ml-auto flex gap-1">
                  <button type="button" onClick={() => check(d.id)} className="inline-flex items-center gap-1 rounded-full border border-ink-200 px-3 py-1 text-xs font-semibold text-ink-700">
                    {c === "loading" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />} {s.check}
                  </button>
                  <button type="button" onClick={() => remove(d.id)} className="rounded-full p-1.5 text-ink-400 hover:text-berry-600" aria-label="x">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </span>
              </div>
              {d.status !== "ACTIVE" && (
                <div className="mt-3 space-y-1 rounded-xl bg-ink-50 p-3 text-sm text-ink-700">
                  <p>{s.steps}</p>
                  <p className="font-mono text-xs">
                    {s.stepA} {c && c !== "loading" && c.expected[0] ? c.expected[0] : ip}
                  </p>
                  <p className="font-mono text-xs">{s.stepWww}</p>
                  <p className="pt-1 text-xs text-ink-500">{s.stepAfter}</p>
                  {c && c !== "loading" && (
                    <p className={`pt-1 text-xs font-semibold ${c.dnsOk ? "text-emerald-700" : "text-berry-600"}`}>
                      {c.dnsOk ? (paid ? s.dnsOk : s.dnsOkUnpaid) : `${s.dnsBad} ${c.found.join(", ") || "—"}`}
                    </p>
                  )}
                </div>
              )}
              {d.status === "ACTIVE" && !paid && <p className="mt-2 text-xs font-semibold text-amber-800">{s.pausedNote}</p>}
              {d.status === "ACTIVE" && paid && (
                <a href={`https://${d.hostname}`} target="_blank" rel="noopener" className="mt-2 inline-block text-sm font-semibold text-primary-700 hover:underline">
                  https://{d.hostname}
                </a>
              )}
            </div>
          );
        })}

        {domains.length < 2 && (
          <div className="mt-4 flex gap-2">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={s.placeholder}
              className="min-w-0 flex-1 rounded-full border border-ink-200 px-4 py-2.5 text-sm outline-none focus:border-primary-400"
            />
            <button type="button" onClick={add} disabled={busy || !value.trim()} className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : s.add}
            </button>
          </div>
        )}
        {error && <p className="mt-2 text-sm text-berry-600">{error}</p>}
        <p className="mt-3 text-xs text-ink-400">varaaai.com/site/{slug}</p>
      </section>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-primary-900 to-primary-700 p-6 text-white shadow-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/templates/general/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="relative">
          <Wand2 className="h-7 w-7 text-[#e8d3a6]" />
          <h2 className="mt-3 text-xl font-bold">{s.helpTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-primary-100">{s.helpText}</p>
          <Link href="/website-service" className="mt-5 inline-flex rounded-full bg-[#e8d3a6] px-5 py-2.5 text-sm font-bold text-ink-900 hover:bg-white">
            {s.helpCta}
          </Link>
        </div>
      </section>
    </div>
  );
}
