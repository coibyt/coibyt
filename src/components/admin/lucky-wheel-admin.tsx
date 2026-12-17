"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { WheelDisc } from "@/components/wheel/wheel-disc";
import { DEFAULT_WHEEL, type Opening, type Suspense, MAX_SPINS, PRIZE_KINDS, WHEEL_TEXTS, canLose, helsinkiDay, oddsTotal, pickPrize, wheelProblem, type Prize, type PrizeKind, type WheelConfig, type WheelTextKey } from "@/lib/wheel/config";
import { NOTEBOOK, euros, type PaidConfig } from "@/lib/academy/paid";
import { rulesDraft, wheelTexts } from "@/lib/wheel/strings";
import { WHEEL_STYLE_IDS, wheelStyle } from "@/lib/wheel/styles";

const IN = "mt-1 block min-h-[44px] w-full rounded-xl border border-ink-200 bg-white px-3 text-base text-ink-900";
const LB = "block text-[13px] font-semibold text-ink-700";
const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";
const H2 = "text-lg font-extrabold text-ink-900 sm:text-xl";
const BTN = "inline-flex min-h-[46px] items-center justify-center rounded-full px-5 text-sm font-bold transition disabled:opacity-50";
const MAIN = `${BTN} bg-primary-500 text-white hover:bg-primary-600`;
const PLAIN = `${BTN} bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50`;

const KIND: Record<PrizeKind, [string, string]> = {
  coupon: ["Giảm giá khóa học", "Course discount"],
  course: ["Tặng khóa học", "Free course"],
  pro: ["Tháng Pro", "Pro months"],
  again: ["Quay thêm", "Spin again"],
  cash: ["Tiền mặt", "Cash"],
  none: ["Không có quà", "No prize"],
};
const NO_VALUE: PrizeKind[] = ["course", "again", "none"];

const TEXT_FIELDS: [WheelTextKey, string, string][] = [
  ["title", "Tiêu đề", "Title"],
  ["intro", "Lời giới thiệu", "Introduction"],
  ["email", "Chữ trên ô email", "Label of the email field"],
  ["consent", "Câu bên ô đồng ý nhận ưu đãi", "Text next to the offers box"],
  ["send", "Chữ trên nút", "Button"],
  ["who", "Dòng điều kiện dưới nút", "Who can enter, under the button"],
  ["rulesTitle", "Chữ của link thể lệ", "Rules link"],
  ["rulesText", "Các điều trong thể lệ (mỗi dòng một điều)", "The rules (one per line)"],
  ["moreRules", "Thêm điều khoản vào thể lệ (mỗi dòng một điều)", "More rules (one per line)"],
];

async function call(url: string, method: string, body: unknown) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  const data = (await res?.json().catch(() => null)) as { error?: string; code?: string | null } | null;
  return { ok: !!res?.ok, data };
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] font-semibold text-ink-900">
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} className="h-6 w-6 shrink-0 accent-[#624f89]" />
      {label}
    </label>
  );
}

/** Admin › Vòng quay: prizes, odds, when it shows, referrals, and a trial of 1,000 spins. */
export function WheelSettings({ initial, vi, won }: { initial: WheelConfig; vi: boolean; won: Record<string, number> }) {
  const L = (a: string, b: string) => (vi ? a : b);
  const router = useRouter();
  const [c, setC] = useState(initial);
  const [lang, setLang] = useState<"vi" | "en" | "fi">(vi ? "vi" : "en");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [sim, setSim] = useState<{ rows: [string, number][]; cash: number } | null>(null);

  const set = <K extends keyof WheelConfig>(k: K, v: WheelConfig[K]) => setC((x) => ({ ...x, [k]: v }));
  const prize = (i: number, patch: Partial<Prize>) => setC((x) => ({ ...x, prizes: x.prizes.map((p, j) => (j === i ? { ...p, ...patch } : p)) }));
  const total = oddsTotal(c);
  const problem = wheelProblem(c);
  const why: Record<string, string> = {
    ODDS: L("Tổng tỷ lệ phải đúng 100%.", "The odds must add up to 100%."),
    NO_SAFE_PRIZE: L("Cần ít nhất một giải không giới hạn số lượng (không tính ô Quay thêm).", "At least one prize needs no limit (not counting Spin again)."),
    DATES: L("Ngày kết thúc phải sau ngày bắt đầu.", "The end date must be after the start."),
    VALUE: L("Có giải chưa ghi giá trị.", "A prize has no value yet."),
  };

  // Switched on does not mean visible: the dates decide.
  const today = helsinkiDay();
  const day = (d: string) => d.split("-").reverse().join(".");
  const early = initial.on && today < initial.from;
  const over = initial.on && today > initial.to;
  const live = initial.on && !early && !over;

  const save = async (on = c.on, from = c.from) => {
    if (from !== c.from && !window.confirm(L("Cho khách thấy vòng quay ngay từ hôm nay?", "Show the wheel to visitors from today?"))) return;
    if (on && !initial.on && !window.confirm(L("Bật vòng quay cho khách? Khách sẽ thấy hộp quà trên web trong thời gian đã cài.", "Switch the wheel on for visitors?"))) return;
    setBusy(true);
    setMsg(null);
    const r = await call("/api/admin/lucky-wheel", "PUT", { ...c, on, from });
    setBusy(false);
    if (!r.ok) return setMsg({ ok: false, text: why[r.data?.error ?? ""] ?? L("Chưa lưu được. Bạn thử lại giúp nhé.", "Couldn't save. Please try again.") });
    setC((x) => ({ ...x, on, from }));
    setMsg({ ok: true, text: L("Đã lưu.", "Saved.") });
    router.refresh();
  };

  const simulate = () => {
    const left = new Map(c.prizes.map((p) => [p.id, p.stock ?? Infinity]));
    const n = new Map<string, number>();
    const draw = (again: boolean): boolean => {
      const p = pickPrize(c.prizes.filter((x) => x.on && x.odds > 0 && left.get(x.id)! > 0 && (again || x.kind !== "again")), Math.random());
      if (!p) return again;
      left.set(p.id, left.get(p.id)! - 1);
      n.set(p.id, (n.get(p.id) ?? 0) + 1);
      return p.kind === "again" ? draw(false) : again;
    };
    for (let i = 0; i < 1000; i++) {
      // "Spin again" comes once at most for one person.
      let again = true;
      for (let k = 0; k < c.spins; k++) again = draw(again);
    }
    setSim({ rows: c.prizes.filter((p) => p.on).map((p) => [vi ? p.name.vi : p.name.en, n.get(p.id) ?? 0]), cash: c.prizes.reduce((t, p) => t + (p.kind === "cash" ? p.value * (n.get(p.id) ?? 0) : 0), 0) });
  };

  const topCash = c.top.reduce((t, x) => t + x.euros * (x.to - x.from + 1), 0);
  const num = (v: string) => (v === "" ? 0 : Number(v));

  return (
    <div className="space-y-6">
      <section className={`flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6 ${live ? "bg-emerald-50 ring-1 ring-emerald-200" : initial.on ? "bg-amber-50 ring-1 ring-amber-300" : "bg-[#2f2544] text-white"}`}>
        <div>
          <h2 className={`text-lg font-extrabold sm:text-xl ${live ? "text-emerald-900" : initial.on ? "text-amber-950" : ""}`}>{early ? L("Đã bật, nhưng khách chưa thấy", "On, but visitors don't see it yet") : over ? L("Đã hết thời gian, khách không thấy", "The dates are over, visitors don't see it") : live ? L("Vòng quay đang hiện cho khách", "Visitors see the wheel now") : L("Vòng quay đang tắt", "The wheel is off")}</h2>
          <p className={`text-[15px] ${live ? "text-emerald-900" : initial.on ? "text-amber-950" : "text-[#d9cdee]"}`}>{early ? L(`Vòng quay tự hiện từ ngày ${day(initial.from)}.`, `It appears by itself on ${day(initial.from)}.`) : over ? L(`Đã kết thúc ngày ${day(initial.to)}. Muốn chạy tiếp, bạn đổi ngày kết thúc ở phần Thời gian và cách hiện.`, `It ended on ${day(initial.to)}. Change the end date below to go on.`) : live ? L(`Hộp quà nằm ở góc dưới bên trái các trang công khai, đến hết ngày ${day(initial.to)}.`, `The gift button is at the bottom left of public pages until ${day(initial.to)}.`) : L("Khách chưa thấy gì. Chỉ admin chơi thử được.", "Visitors see nothing. Only admins can try it.")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {early && (
            <button type="button" disabled={busy || !!problem} onClick={() => void save(true, today)} className={MAIN}>
              {L("Cho hiện từ hôm nay", "Show it from today")}
            </button>
          )}
          <a href={vi ? "/vong-quay?thu" : "/en/vong-quay?thu"} target="_blank" rel="noopener noreferrer" className={PLAIN}>
            {L("Chơi thử", "Try it")}
          </a>
          <button type="button" disabled={busy || (!initial.on && !!problem)} onClick={() => void save(!initial.on)} className={initial.on ? PLAIN : `${BTN} bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] text-[#2f2544]`}>
            {initial.on ? L("Tắt vòng quay", "Switch off") : L("Bật cho khách", "Switch on")}
          </button>
        </div>
      </section>

      <section className={CARD}>
        <h2 className={H2}>{L("Mẫu vòng quay", "Look of the wheel")}</h2>
        <p className="mt-1 text-[15px] text-ink-700">{L("Bấm chọn một mẫu rồi bấm Lưu cài đặt. Nút Chơi thử cho bạn quay thử từng mẫu bao nhiêu lần cũng được.", "Pick a look, then save. With Try it you can spin each look as often as you like.")}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {WHEEL_STYLE_IDS.map((id) => {
            const t = wheelStyle(id);
            const name = vi ? t.name.vi : t.name.en;
            return (
              <button key={id} type="button" aria-pressed={c.style === id} onClick={() => set("style", id)} className={`flex flex-col justify-start overflow-hidden rounded-2xl text-left ${c.style === id ? "outline outline-[3px] outline-offset-2 outline-primary-500" : "ring-1 ring-ink-100"}`}>
                <span className="block w-full p-3" style={{ background: t.bg }}>
                  <WheelDisc names={c.prizes.filter((p) => p.on && p.odds > 0).map((p) => p.name[vi ? "vi" : "en"])} label={name} theme={t.disc} hubText={vi ? "QUAY" : "SPIN"} />
                </span>
                <span className="block px-3 py-2.5 text-[15px] font-bold text-ink-900">
                  {name}
                  {initial.style === id && <span className="block text-[13px] font-semibold text-emerald-700">{L("Đang dùng", "In use")}</span>}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className={LB}>
            {L("Cách mở quà", "How the prize opens")}
            <select value={c.opening} onChange={(e) => set("opening", e.target.value as Opening)} className={IN}>
              <option value="egg">{L("Đập trứng vàng", "Golden egg")}</option>
              <option value="box">{L("Mở hộp quà", "Gift box")}</option>
              <option value="none">{L("Hiện quà ngay", "Show it at once")}</option>
            </select>
          </label>
          <label className={LB}>
            {L("Quay trong mấy giây", "Seconds the wheel turns")}
            <select value={c.spinSeconds} onChange={(e) => set("spinSeconds", Number(e.target.value))} className={IN}>
              {Array.from({ length: 17 }, (_, i) => (
                <option key={i} value={i + 4}>
                  {i + 4}
                </option>
              ))}
            </select>
          </label>
          <label className={LB}>
            {L("Chậm lại ở cuối", "Slowing down at the end")}
            <select value={c.suspense} onChange={(e) => set("suspense", Number(e.target.value) as Suspense)} className={IN}>
              <option value={1}>{L("Ít", "A little")}</option>
              <option value={2}>{L("Vừa", "More")}</option>
              <option value={3}>{L("Nhiều, hồi hộp nhất", "Most")}</option>
            </select>
          </label>
        </div>
        <Toggle on={c.sound} onChange={(v) => set("sound", v)} label={L("Có nhạc khi quay và khi trúng quà", "Music while spinning and when someone wins")} />
        <label className={`${LB} mt-3 max-w-xs`}>
          {L("Mỗi khách được quay mấy lượt", "Turns for each visitor")}
          <select value={c.spins} onChange={(e) => set("spins", Number(e.target.value))} className={IN}>
            {Array.from({ length: MAX_SPINS }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">{L("Trúng lượt nào khách nhận quà lượt đó, nên nhiều lượt thì tốn nhiều giải hơn. Số lượt mới tính cho khách tham gia sau khi lưu.", "Visitors keep every prize they win, so more turns cost more prizes. A new number counts for people who join after you save.")}</p>
      </section>

      <section className={CARD}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className={H2}>{L("Giải thưởng", "Prizes")}</h2>
          <p className={`text-[15px] font-bold ${Math.abs(total - 100) < 0.001 ? "text-emerald-700" : "text-berry-600"}`} role="status">
            {L("Tổng tỷ lệ", "Total odds")}: {total.toLocaleString("fi-FI")}%
          </p>
        </div>
        <ul className="mt-4 space-y-4">
          {c.prizes.map((p, i) => (
            <li key={p.id} className={`rounded-2xl p-4 ring-1 ring-ink-100 ${p.on ? "bg-mist-50" : "bg-white opacity-70"}`}>
              <div className="grid gap-3 sm:grid-cols-3">
                {(["vi", "en", "fi"] as const).map((l) => (
                  <label key={l} className={LB}>
                    {L("Tên", "Name")} ({{ vi: "Tiếng Việt", en: "English", fi: "Suomi" }[l]})
                    <input value={p.name[l]} maxLength={60} onChange={(e) => prize(i, { name: { ...p.name, [l]: e.target.value } })} className={IN} />
                  </label>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className={LB}>
                  {L("Loại", "Kind")}
                  <select value={p.kind} onChange={(e) => prize(i, { kind: e.target.value as PrizeKind })} className={IN}>
                    {PRIZE_KINDS.map((k) => (
                      <option key={k} value={k}>
                        {vi ? KIND[k][0] : KIND[k][1]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={LB}>
                  {p.kind === "coupon" ? L("Giảm mấy %", "Percent off") : p.kind === "pro" ? L("Mấy tháng", "Months") : p.kind === "cash" ? L("Số tiền €", "Amount €") : L("Giá trị", "Value")}
                  <input type="number" min={0} value={NO_VALUE.includes(p.kind) ? "" : p.value} disabled={NO_VALUE.includes(p.kind)} onChange={(e) => prize(i, { value: num(e.target.value) })} className={`${IN} disabled:bg-ink-50`} />
                </label>
                <label className={LB}>
                  {L("Tỷ lệ %", "Odds %")}
                  <input type="number" min={0} max={100} step="0.1" value={p.odds} onChange={(e) => prize(i, { odds: num(e.target.value) })} className={IN} />
                </label>
                <label className={LB}>
                  {L("Số lượng", "How many")}
                  <input type="number" min={0} value={p.stock ?? ""} placeholder={L("Không giới hạn", "No limit")} onChange={(e) => prize(i, { stock: e.target.value === "" ? null : num(e.target.value) })} className={IN} />
                </label>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <Toggle on={p.on} onChange={(on) => prize(i, { on })} label={L("Có trên vòng quay", "On the wheel")} />
                <span className="flex items-center gap-4 text-sm text-ink-700">
                  {L("Đã trúng", "Won")}: {won[p.id] ?? 0}
                  {!won[p.id] && (
                    <button type="button" onClick={() => setC((x) => ({ ...x, prizes: x.prizes.filter((_, j) => j !== i) }))} className="min-h-[44px] font-bold text-berry-600 underline underline-offset-4">
                      {L("Xóa giải", "Remove")}
                    </button>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {c.prizes.length < 12 && !c.prizes.some((p) => p.kind === "none") && (
          <button
            type="button"
            onClick={() => setC((x) => ({ ...x, prizes: [...x.prizes, { id: `p${Date.now().toString(36)}`, kind: "none", name: { vi: "May mắn lần sau", en: "Next time", fi: "Ensi kerralla" }, odds: 0, stock: null, on: true, value: 0 }] }))}
            className={`${PLAIN} mr-2 mt-4`}
          >
            {L("Thêm ô không có quà", "Add a slice without a prize")}
          </button>
        )}
        {c.prizes.length < 12 && (
          <button
            type="button"
            onClick={() => setC((x) => ({ ...x, prizes: [...x.prizes, { id: `p${Date.now().toString(36)}`, kind: "cash", name: { vi: "Giải mới", en: "New prize", fi: "Uusi palkinto" }, odds: 0, stock: 1, on: false, value: 10 }] }))}
            className={`${PLAIN} mt-4`}
          >
            {L("Thêm giải", "Add a prize")}
          </button>
        )}
        {c.prizes.some((p) => p.kind === "none") && (
          <p className="mt-3 rounded-2xl bg-[#fbf4e2] px-4 py-3 text-[15px] leading-relaxed text-ink-900">
            {canLose(c.prizes)
              ? L("Vòng quay có ô không có quà, nên câu “Quay là có quà” tự đổi thành “Thử vận may của bạn”. Nếu bạn đã tự viết tiêu đề hay lời giới thiệu, hãy xem lại để không hứa lượt nào cũng có quà.", "With a slice without a prize, “Every spin wins” becomes “Try your luck” by itself. If you wrote your own title or introduction, check that it doesn't promise a prize every time.")
              : L("Ô không có quà đang ở 0% nên chưa hiện trên vòng quay. Ghi tỷ lệ cho ô đó và giảm ô khác để tổng vẫn là 100%.", "The slice without a prize is at 0%, so it isn't on the wheel yet. Give it odds and lower another so the total stays 100%.")}
          </p>
        )}
        <div className="mt-6 border-t border-ink-100 pt-5">
          <button type="button" onClick={simulate} className={PLAIN}>
            {L("Thử với 1.000 khách", "Try with 1,000 visitors")}
          </button>
          <p className="mt-2 text-sm text-ink-700">{L(`Máy quay ngẫu nhiên, mỗi khách ${c.spins} lượt, theo số liệu đang nhập. Không ghi vào đâu cả.`, `A random trial with the numbers above, ${c.spins} ${c.spins === 1 ? "turn" : "turns"} each. Nothing is saved.`)}</p>
          {sim && (
            <table className="mt-3 w-full max-w-md text-[15px] tabular-nums">
              <tbody>
                {sim.rows.map(([name, n], i) => (
                  <tr key={i} className="border-b border-ink-100">
                    <td className="py-2 pr-3">{name}</td>
                    <td className="py-2 text-right font-bold">{n}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 pr-3 font-bold">{L("Tiền mặt phải trả", "Cash to pay")}</td>
                  <td className="py-2 text-right font-bold">{sim.cash} €</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className={CARD}>
        <h2 className={H2}>{L("Chữ trên vòng quay", "Texts on the wheel")}</h2>
        <p className="mt-1 text-[15px] text-ink-700">{L("Ô để trống thì dùng câu có sẵn, là chữ mờ trong ô.", "An empty box uses the built-in text, shown in grey.")}</p>
        <div className="mt-4 flex gap-2">
          {(["vi", "en", "fi"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`${BTN} ${lang === l ? "bg-primary-500 text-white" : "bg-white text-primary-700 ring-1 ring-primary-200"}`}>
              {{ vi: "Tiếng Việt", en: "English", fi: "Suomi" }[l]}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {TEXT_FIELDS.map(([k, a, b]) => {
            const built = k === "moreRules" ? "" : k === "rulesText" ? rulesDraft(lang, c.spins) : wheelTexts(lang, { texts: DEFAULT_WHEEL.texts, prizes: c.prizes })[k];
            const field = {
              value: c.texts[k][lang],
              maxLength: WHEEL_TEXTS[k],
              placeholder: built,
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set("texts", { ...c.texts, [k]: { ...c.texts[k], [lang]: e.target.value } }),
            };
            return (
              <div key={`${k}-${lang}`}>
                <label className={LB}>
                  {L(a, b)}
                  {WHEEL_TEXTS[k] > 100 ? <textarea rows={k === "rulesText" ? 12 : k === "moreRules" ? 4 : 3} {...field} className={`${IN} py-2.5 leading-relaxed`} /> : <input {...field} className={IN} />}
                </label>
                {k === "rulesText" && (
                  <p className="mt-1 text-sm leading-relaxed text-ink-700">
                    {L("Giữ nguyên {from}, {to} và {friends}: web tự điền ngày bắt đầu, ngày kết thúc và số bạn cần mời. Nếu bạn đổi số lượt quay, nhớ sửa cả dòng nói về số lượt. Sửa riêng cho từng ngôn ngữ.", "Keep {from}, {to} and {friends}: the site fills in the dates and the number of friends. If you change the number of turns, change that line too. Each language is edited on its own.")}
                  </p>
                )}
                {built && (
                  <button type="button" onClick={() => set("texts", { ...c.texts, [k]: { ...c.texts[k], [lang]: c.texts[k][lang] ? "" : built } })} className="min-h-[40px] text-sm font-bold text-primary-700 underline underline-offset-4">
                    {c.texts[k][lang] ? L("Về câu có sẵn", "Back to the built-in text") : L("Sửa từ câu có sẵn", "Edit the built-in text")}
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          {L("Ô đồng ý phải nói rõ là nhận quảng cáo qua email và hủy được. Danh sách giải, tỷ lệ và số giải trong thể lệ tự lấy từ phần Giải thưởng, ngày lấy từ phần Thời gian và cách hiện.", "The offers box must say it is about offers by email and that people can stop. The prizes, odds and amounts in the rules come from Prizes, the dates from Dates and showing.")}
        </p>
      </section>

      <section className={CARD}>
        <h2 className={H2}>{L("Thời gian và cách hiện", "Dates and showing")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className={LB}>
            {L("Ngày bắt đầu", "First day")}
            <input type="date" value={c.from} onChange={(e) => set("from", e.target.value)} className={IN} />
          </label>
          <label className={LB}>
            {L("Ngày kết thúc", "Last day")}
            <input type="date" value={c.to} onChange={(e) => set("to", e.target.value)} className={IN} />
          </label>
        </div>
        <div className="mt-3 space-y-1">
          <Toggle on={c.finlandOnly} onChange={(v) => set("finlandOnly", v)} label={L("Chỉ cho người ở Phần Lan", "Only for people in Finland")} />
          <Toggle on={c.showTimer} onChange={(v) => set("showTimer", v)} label={L("Tự hiện khi khách ở lại đủ lâu", "Open by itself after a while")} />
          <Toggle on={c.showExit} onChange={(v) => set("showExit", v)} label={L("Tự hiện khi khách sắp thoát", "Open when the visitor is leaving")} />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className={LB}>
            {L("Hiện sau mấy giây", "Seconds before it opens")}
            <input type="number" min={5} max={900} value={c.seconds} onChange={(e) => set("seconds", num(e.target.value))} className={IN} />
          </label>
          <label className={LB}>
            {L("Canh lúc thoát sau mấy giây", "Seconds before leaving counts")}
            <input type="number" min={0} max={300} value={c.exitSeconds} onChange={(e) => set("exitSeconds", num(e.target.value))} className={IN} />
          </label>
          <label className={LB}>
            {L("Khách tắt thì mấy ngày sau hiện lại", "Days until it opens again")}
            <input type="number" min={1} max={90} value={c.againDays} onChange={(e) => set("againDays", num(e.target.value))} className={IN} />
          </label>
        </div>
      </section>

      <section className={CARD}>
        <h2 className={H2}>{L("Giới thiệu bạn bè", "Inviting friends")}</h2>
        <div className="mt-3">
          <Toggle on={c.inviteEmail} onChange={(v) => set("inviteEmail", v)} label={L("Gửi email mời chia sẻ (chỉ khách đã chọn nhận ưu đãi)", "Send the invite email (only to people who chose offers)")} />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className={LB}>
            {L("Gửi sau mấy phút", "Minutes after the spin")}
            <input type="number" min={0} max={1440} value={c.inviteMinutes} onChange={(e) => set("inviteMinutes", num(e.target.value))} className={IN} />
          </label>
          <label className={LB}>
            {L("Đủ mấy bạn thì có thẻ học", "Friends for a study card")}
            <input type="number" min={1} max={100} value={c.friendsPerCard} onChange={(e) => set("friendsPerCard", num(e.target.value))} className={IN} />
          </label>
        </div>
        <h3 className="mt-6 font-extrabold text-ink-900">{L("Quà TOP", "TOP prizes")}</h3>
        <ul className="mt-2 divide-y divide-ink-100">
          {c.top.map((t, i) => (
            <li key={i} className="grid grid-cols-[84px_1fr_1.4fr] items-end gap-3 py-3">
              <b className="pb-3 text-[15px]">{t.from === t.to ? `TOP ${t.from}` : `TOP ${t.from}–${t.to}`}</b>
              <label className={LB}>
                {L("Tiền €", "Cash €")}
                <input type="number" min={0} value={t.euros} onChange={(e) => set("top", c.top.map((x, j) => (j === i ? { ...x, euros: num(e.target.value) } : x)))} className={IN} />
              </label>
              <label className={LB}>
                {L("Thẻ học 1 năm", "Study card, 1 year")}
                <select value={t.card} onChange={(e) => set("top", c.top.map((x, j) => (j === i ? { ...x, card: e.target.value as "one" | "all" | "none" } : x)))} className={IN}>
                  <option value="all">{L("Tất cả khóa học", "All courses")}</option>
                  <option value="one">{L("1 khóa tự chọn", "1 course")}</option>
                  <option value="none">{L("Không có", "None")}</option>
                </select>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[15px] font-semibold text-ink-900">
          {L("Tổng tiền mặt cho TOP", "Cash for the TOP list")}: {topCash} €
        </p>
      </section>

      <div className="sticky bottom-3 z-10 flex flex-wrap items-center gap-3 rounded-3xl bg-white/95 p-3 shadow-popover ring-1 ring-ink-100">
        <button type="button" disabled={busy} onClick={() => void save()} className={MAIN}>
          {L("Lưu cài đặt", "Save settings")}
        </button>
        <span role="status" className={`min-w-0 flex-1 text-[15px] font-semibold ${msg ? (msg.ok ? "text-emerald-700" : "text-berry-600") : "text-berry-600"}`}>
          {msg?.text ?? (problem ? why[problem] : "")}
        </span>
      </div>
    </div>
  );
}

/** One button that asks the admin API to do something, after a question. */
export function WheelAction({ body, label, ask, done, danger }: { body: Record<string, unknown>; label: string; ask: string; done?: string; danger?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  return (
    <span className="inline-flex flex-col items-start">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          if (!window.confirm(ask)) return;
          setBusy(true);
          const r = await call("/api/admin/lucky-wheel", "POST", body);
          setBusy(false);
          setText(r.ok ? (done ?? "") : "Lỗi, thử lại. / Error, try again.");
          if (r.ok) router.refresh();
        }}
        className={`min-h-[40px] text-left text-sm font-bold underline underline-offset-4 disabled:opacity-50 ${danger ? "text-berry-600" : "text-primary-700"}`}
      >
        {label}
      </button>
      {text && <span className="text-[13px] text-ink-700">{text}</span>}
    </span>
  );
}

/** Admin › Học viện trả phí: the lock, the prices, and giving someone a course. */
export function PaidSettings({ initial, titles, vi, stripe }: { initial: PaidConfig; titles: Record<string, string>; vi: boolean; stripe: boolean }) {
  const L = (a: string, b: string) => (vi ? a : b);
  const router = useRouter();
  const [c, setC] = useState(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [gift, setGift] = useState({ email: "", courseId: "all", months: "", locale: "vi" });
  const [giftMsg, setGiftMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const course = (id: string, patch: Partial<PaidConfig["courses"][number]>) => setC((x) => ({ ...x, courses: x.courses.map((k) => (k.id === id ? { ...k, ...patch } : k)) }));

  const save = async () => {
    if (c.on && !initial.on && !window.confirm(L(`Khóa phần cuối của ${c.courses.length} khóa học và các bài wiki đi kèm? Người học cũ vẫn học miễn phí.`, `Lock the last part of the ${c.courses.length} courses and their articles? Earlier learners keep free access.`))) return;
    setBusy(true);
    const r = await call("/api/admin/paid-academy", "PUT", c);
    setBusy(false);
    setMsg({ ok: r.ok, text: r.ok ? L("Đã lưu.", "Saved.") : L("Chưa lưu được.", "Couldn't save.") });
    if (r.ok) router.refresh();
  };
  const give = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const r = await call("/api/admin/paid-academy", "POST", { ...gift, months: gift.months === "" ? null : Number(gift.months) });
    setBusy(false);
    setGiftMsg({ ok: r.ok, text: r.ok ? (r.data?.code ? L(`Email này chưa có tài khoản. Đã gửi mã ${r.data.code}.`, `No account yet. Code ${r.data.code} was emailed.`) : L("Đã tặng và gửi email.", "Given, and emailed.")) : L("Chưa tặng được. Kiểm tra email giúp nhé.", "Couldn't give it. Check the email.") });
    if (r.ok) {
      setGift((g) => ({ ...g, email: "" }));
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <section className={CARD}>
        <h2 className={H2}>{L("Khóa học trả phí", "Paid courses")}</h2>
        <div className="mt-3 space-y-1">
          <Toggle on={c.on} onChange={(on) => setC({ ...c, on, sell: on && c.sell })} label={L("Khóa các bài sau phần miễn phí", "Lock the lessons after the free part")} />
          <Toggle on={c.sell} onChange={(sell) => setC({ ...c, sell, on: sell || c.on })} label={L("Bán khóa học bằng thẻ", "Sell courses by card")} />
        </div>
        {!stripe && <p className="mt-2 text-[15px] font-semibold text-berry-600">{L("Máy chủ chưa có khóa Stripe nên chưa thu tiền được.", "Stripe isn't set up on the server, so nothing can be sold yet.")}</p>}
        <ul className="mt-4 divide-y divide-ink-100">
          {c.courses.map((k) => (
            <li key={k.id} className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[1fr_130px_130px] sm:items-end">
              <b className="text-[15px] sm:pb-3">{titles[k.id]}</b>
              <span className="contents max-sm:grid max-sm:grid-cols-2 max-sm:gap-3">
                <label className={LB}>
                  {L("Mấy bài miễn phí", "Free lessons")}
                  <input type="number" min={1} value={k.free} onChange={(e) => course(k.id, { free: Number(e.target.value) })} className={IN} />
                </label>
                <label className={LB}>
                  {L("Giá €", "Price €")}
                  <input type="number" min={1} step="0.5" value={k.cents / 100} onChange={(e) => course(k.id, { cents: Math.round(Number(e.target.value) * 100) })} className={IN} />
                </label>
              </span>
            </li>
          ))}
          <li className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[1fr_130px] sm:items-end">
            <b className="text-[15px] sm:pb-3">{L("Trọn bộ Sổ tay chủ tiệm (6 khóa)", "All 6 Notebook courses")}</b>
            <label className={LB}>
              {L("Giá €", "Price €")}
              <input type="number" min={1} step="0.5" value={c.notebookCents / 100} onChange={(e) => setC({ ...c, notebookCents: Math.round(Number(e.target.value) * 100) })} className={IN} />
            </label>
          </li>
          <li className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[1fr_130px] sm:items-end">
            <b className="text-[15px] sm:pb-3">{L("Tất cả khóa học", "All courses")}</b>
            <label className={LB}>
              {L("Giá €", "Price €")}
              <input type="number" min={1} step="0.5" value={c.bundleCents / 100} onChange={(e) => setC({ ...c, bundleCents: Math.round(Number(e.target.value) * 100) })} className={IN} />
            </label>
          </li>
        </ul>
        <p className="text-sm text-ink-700">{L(`Mua lẻ từng khóa: ${euros(c.courses.reduce((n, k) => n + k.cents, 0), "fi")}.`, `One by one: ${euros(c.courses.reduce((n, k) => n + k.cents, 0), "fi")}.`)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" disabled={busy} onClick={() => void save()} className={MAIN}>
            {L("Lưu", "Save")}
          </button>
          <span role="status" className={`text-[15px] font-semibold ${msg?.ok ? "text-emerald-700" : "text-berry-600"}`}>
            {msg?.text}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-700">
          {L("Xem trước ổ khóa:", "See the lock:")}{" "}
          <a className="font-bold text-primary-700 underline" href="/academy/ngay-khai-truong?xem-khoa" target="_blank" rel="noopener noreferrer">
            {L("bài học", "lesson")}
          </a>
          ,{" "}
          <a className="font-bold text-primary-700 underline" href="/academy/khoa-hoc-cua-toi" target="_blank" rel="noopener noreferrer">
            {L("Khóa học của tôi", "My courses")}
          </a>
        </p>
      </section>

      <section className={CARD}>
        <h2 className={H2}>{L("Tặng khóa học", "Give a course")}</h2>
        <form onSubmit={give} className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className={`${LB} sm:col-span-2`}>
            {L("Email người nhận", "Their email")}
            <input type="email" required value={gift.email} onChange={(e) => setGift({ ...gift, email: e.target.value })} className={IN} />
          </label>
          <label className={LB}>
            {L("Khóa học", "Course")}
            <select value={gift.courseId} onChange={(e) => setGift({ ...gift, courseId: e.target.value })} className={IN}>
              <option value="all">{L("Tất cả khóa học", "All courses")}</option>
              <option value={NOTEBOOK}>{L("Trọn bộ Sổ tay chủ tiệm (6 khóa)", "All 6 Notebook courses")}</option>
              {c.courses.map((k) => (
                <option key={k.id} value={k.id}>
                  {titles[k.id]}
                </option>
              ))}
            </select>
          </label>
          <label className={LB}>
            {L("Học trong mấy tháng (để trống là mãi)", "Months (empty = for good)")}
            <input type="number" min={1} max={60} value={gift.months} onChange={(e) => setGift({ ...gift, months: e.target.value })} className={IN} />
          </label>
          <label className={LB}>
            {L("Ngôn ngữ email", "Email language")}
            <select value={gift.locale} onChange={(e) => setGift({ ...gift, locale: e.target.value })} className={IN}>
              <option value="vi">Tiếng Việt</option>
              <option value="fi">Suomi</option>
              <option value="en">English</option>
            </select>
          </label>
          <div className="flex items-end">
            <button type="submit" disabled={busy} className={MAIN}>
              {L("Tặng và gửi email", "Give and email")}
            </button>
          </div>
        </form>
        <p role="status" className={`text-[15px] font-semibold [&:not(:empty)]:mt-3 ${giftMsg?.ok ? "text-emerald-700" : "text-berry-600"}`}>
          {giftMsg?.text}
        </p>
      </section>
    </div>
  );
}
