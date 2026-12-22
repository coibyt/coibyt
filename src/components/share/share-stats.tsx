import type { ReactNode } from "react";
import { formatMoney } from "@/lib/money";
import { shortName } from "@/lib/share/server";
import { RETURN_DAYS, type ShareStats, type TreeNode } from "@/lib/share/stats";

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";
type People = Map<string, { name: string | null; email: string }>;

const TEXT = {
  vi: {
    sharers: "Người tham gia", sharersNote: (n: number) => `${n} người mới trong kỳ này`, newClients: "Khách mới đã đến", revenue: "Tiền từ khách được giới thiệu", revenueNote: (x: string) => `${x} từ lần đầu đến`,
    given: "Điểm đã phát", used: "Điểm khách đã dùng", owed: "Còn nợ khách", owedNote: (p: string, g: string) => `Điểm ${p} · thẻ quà ${g}. Tính đến hôm nay.`, group: "Tính chung các tiệm",
    funnel: "Khách đi qua từng bước", funnelNote: "Xem khách dừng lại ở bước nào.", steps: ["Lấy mã giới thiệu", "Lượt mở link", "Bạn bè đã đặt lịch", "Đã đến làm", "Đã quay lại"],
    funnelGroup: "Hai bước đầu tính chung cho tất cả tiệm.", opensNote: "Lượt mở theo từng tháng chỉ có từ ngày 22.12.2026.",
    ranking: "Bảng xếp hạng", client: "Khách", opens: "Mở link", booked: "Đặt lịch", came: "Đã đến", brought: "Tiền mang về", earned: "Điểm nhận", balance: "Điểm còn", under: "Cấp dưới", underNote: "Cấp dưới: số bạn mời trực tiếp + số người ở các cấp sau, tính từ đầu.", nobody: "Chưa có số liệu trong kỳ này.", excel: "Tải file Excel",
    tree: "Cây giới thiệu", treeNote: "Bấm vào một khách để xem người họ đã mời. Chỉ người mời trực tiếp được điểm. Tính từ đầu, tất cả tiệm.", level: (n: number) => `Cấp ${n}`, visits: (n: number) => `${n} lần đến`, invited: (n: number) => `mời ${n} người`, noTree: "Chưa có bạn bè nào đặt lịch qua link.",
    plan: "Lên kế hoạch", planNote: "Tính cho tất cả tiệm, từ đầu chương trình.", month: "Tháng", cost: "Chi phí", costNote: "Chi phí = tiền giảm cho bạn bè + điểm đã phát.", perNew: "Chi phí cho mỗi khách mới", perNewNote: (x: string) => `Mỗi khách mới đã mang về ${x}`, back: "Khách mới quay lại", backNote: `Khách đến lần đầu từ ${RETURN_DAYS} ngày trước trở lên`, wait: "Chưa đủ số liệu",
    forecast: "Dự đoán tháng sau", forecastText: (n: string, low: number, high: number, rev: string, cost: string, m: number) => `Khoảng ${n} khách mới (thấp nhất ${low}, cao nhất ${high}), tiền khoảng ${rev}, chi phí khoảng ${cost}. Lấy trung bình ${m} tháng gần đây.`,
    forecastWait: "Dự đoán hiện ra khi có ít nhất 2 tháng đầy đủ.", target: (n: number) => `Muốn có thêm 10 khách mới một tháng, cần thêm khoảng ${n} người chia sẻ link.`,
  },
  en: {
    sharers: "People taking part", sharersNote: (n: number) => `${n} new in this period`, newClients: "New clients who came", revenue: "Income from invited clients", revenueNote: (x: string) => `${x} from first visits`,
    given: "Points given", used: "Points spent", owed: "Still owed to clients", owedNote: (p: string, g: string) => `Points ${p} · gift cards ${g}. As of today.`, group: "All salons together",
    funnel: "Step by step", funnelNote: "See where people stop.", steps: ["Got a code", "Link opens", "Friends who booked", "Came to the salon", "Came back"],
    funnelGroup: "The first two steps are for all salons together.", opensNote: "Opens per month are only known from 22 December 2026.",
    ranking: "Top sharers", client: "Client", opens: "Opens", booked: "Booked", came: "Came", brought: "Income brought", earned: "Points earned", balance: "Balance", under: "Below them", underNote: "Below them: friends they invited + people on deeper levels, since the start.", nobody: "Nothing in this period yet.", excel: "Download for Excel",
    tree: "Who invited whom", treeNote: "Press a client to see who they invited. Only direct invites earn points. Since the start, all salons.", level: (n: number) => `Level ${n}`, visits: (n: number) => `${n} visits`, invited: (n: number) => `invited ${n}`, noTree: "No friend has booked through a link yet.",
    plan: "Planning", planNote: "All salons, since the programme began.", month: "Month", cost: "Cost", costNote: "Cost = friends' discounts + points given.", perNew: "Cost of each new client", perNewNote: (x: string) => `Each new client has brought ${x}`, back: "New clients who came back", backNote: `Clients whose first visit was at least ${RETURN_DAYS} days ago`, wait: "Not enough data yet",
    forecast: "Next month's estimate", forecastText: (n: string, low: number, high: number, rev: string, cost: string, m: number) => `About ${n} new clients (lowest ${low}, highest ${high}), income about ${rev}, cost about ${cost}. The average of the last ${m} months.`,
    forecastWait: "The estimate appears after at least 2 full months.", target: (n: number) => `For 10 more new clients a month you need about ${n} more people sharing their link.`,
  },
  fi: {
    sharers: "Osallistujia", sharersNote: (n: number) => `${n} uutta tällä jaksolla`, newClients: "Käyneet uudet asiakkaat", revenue: "Tulot kutsutuilta asiakkailta", revenueNote: (x: string) => `${x} ensikäynneistä`,
    given: "Annetut pisteet", used: "Käytetyt pisteet", owed: "Asiakkaille velkaa", owedNote: (p: string, g: string) => `Pisteet ${p} · lahjakortit ${g}. Tilanne tänään.`, group: "Kaikki salongit yhteensä",
    funnel: "Vaihe vaiheelta", funnelNote: "Näet, mihin vaiheeseen asiakkaat jäävät.", steps: ["Haki koodin", "Linkin avaukset", "Ystävä varasi ajan", "Kävi salongissa", "Tuli uudelleen"],
    funnelGroup: "Kaksi ensimmäistä vaihetta koskevat kaikkia salonkeja yhteensä.", opensNote: "Avaukset kuukausittain ovat saatavilla vasta 22.12.2026 alkaen.",
    ranking: "Parhaat suosittelijat", client: "Asiakas", opens: "Avaukset", booked: "Varasi", came: "Kävi", brought: "Tuodut tulot", earned: "Pisteet", balance: "Saldo", under: "Alatasot", underNote: "Alatasot: itse kutsutut ystävät + seuraavien tasojen ihmiset, alusta asti.", nobody: "Ei vielä tietoja tältä jaksolta.", excel: "Lataa Exceliin",
    tree: "Kuka kutsui kenet", treeNote: "Paina asiakasta, niin näet kenet hän on kutsunut. Vain suorista kutsuista saa pisteitä. Alusta asti, kaikki salongit.", level: (n: number) => `Taso ${n}`, visits: (n: number) => `${n} käyntiä`, invited: (n: number) => `kutsui ${n}`, noTree: "Kukaan ystävä ei ole vielä varannut linkin kautta.",
    plan: "Suunnittelu", planNote: "Kaikki salongit, ohjelman alusta asti.", month: "Kuukausi", cost: "Kulut", costNote: "Kulut = ystävien alennukset + annetut pisteet.", perNew: "Kulu uutta asiakasta kohden", perNewNote: (x: string) => `Jokainen uusi asiakas on tuonut ${x}`, back: "Uudelleen tulleet uudet asiakkaat", backNote: `Asiakkaat, joiden ensikäynnistä on vähintään ${RETURN_DAYS} päivää`, wait: "Tietoja ei ole vielä tarpeeksi",
    forecast: "Arvio ensi kuusta", forecastText: (n: string, low: number, high: number, rev: string, cost: string, m: number) => `Noin ${n} uutta asiakasta (vähintään ${low}, enintään ${high}), tulot noin ${rev}, kulut noin ${cost}. Viimeisten ${m} kuukauden keskiarvo.`,
    forecastWait: "Arvio näkyy, kun kokonaisia kuukausia on vähintään 2.", target: (n: number) => `10 uutta asiakasta lisää kuussa vaatii noin ${n} linkin jakajaa lisää.`,
  },
};
export const shareStatsText = (locale: string) => TEXT[locale as keyof typeof TEXT] ?? TEXT.en;
export const monthLabel = (m: string) => `${m.slice(5)}.${m.slice(0, 4)}`;

function Figure({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-2xl bg-ink-50 p-4">
      <p className="text-sm font-semibold text-ink-600">{label}</p>
      <p className="mt-1 text-xl font-extrabold tabular-nums sm:text-2xl text-ink-900">{value}</p>
      {note && <p className="mt-1 text-xs leading-relaxed text-ink-600">{note}</p>}
    </div>
  );
}
const Section = ({ title, note, side, children }: { title: string; note?: string; side?: ReactNode; children: ReactNode }) => (
  <section className={CARD}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-lg font-extrabold text-ink-900">{title}</h2>
        {note && <p className="mt-1 text-sm leading-relaxed text-ink-600">{note}</p>}
      </div>
      {side}
    </div>
    <div className="mt-4">{children}</div>
  </section>
);

/** The owner's numbers for share with friends. Drawn on the server: nothing here needs a script. */
export function ShareStatsView({ stats, people, currency, locale, filtered, excelUrl }: { stats: ShareStats; people: People; currency: string; locale: string; filtered: { month: boolean; branch: boolean }; excelUrl: ((kind: "sharers" | "months") => string) | null }) {
  const t = shareStatsText(locale);
  const money = (c: number) => formatMoney(Math.round(c), currency, locale);
  const name = (id: string) => shortName(people.get(id)?.name) || "—";
  const { key, funnel, ranking, tree, levels, plan } = stats;
  const steps = [funnel.codes, funnel.opens, funnel.booked, funnel.came, funnel.returned];
  const top = Math.max(1, ...steps);
  const best = Math.max(1, ...plan.months.map((m) => m.newClients));
  const excel = (kind: "sharers" | "months") =>
    excelUrl && (
      <a href={excelUrl(kind)} className="btn-outline shrink-0 !px-4 !py-2 text-sm">
        {t.excel}
      </a>
    );
  const branch = (n: TreeNode, depth: number): ReactNode => {
    const line = (
      <>
        <b className="text-ink-900">{name(n.id)}</b>
        <span className="text-ink-600">
          {depth > 0 && ` · ${t.level(depth)} · ${t.visits(n.visits)} · ${money(n.revenue)}`}
          {n.children.length > 0 && ` · ${t.invited(n.children.length)}`}
        </span>
      </>
    );
    return (
      <li key={n.id}>
        {n.children.length ? (
          <details>
            <summary className="flex min-h-[44px] cursor-pointer items-center rounded-xl px-2 hover:bg-ink-50">
              <span aria-hidden className="mr-2 font-bold text-primary-700">+</span>
              <span className="min-w-0">{line}</span>
            </summary>
            <ul className="ml-3 border-l-2 border-primary-100 pl-3">{n.children.map((c) => branch(c, depth + 1))}</ul>
          </details>
        ) : (
          <div className="flex min-h-[44px] items-center px-2">
            <span>{line}</span>
          </div>
        )}
      </li>
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 [&>div]:bg-white [&>div]:shadow-card [&>div]:ring-1 [&>div]:ring-ink-100">
        <Figure label={t.sharers} value={String(key.sharers)} note={[filtered.month && t.sharersNote(key.joined), filtered.branch && t.group].filter(Boolean).join(". ")} />
        <Figure label={t.newClients} value={String(key.newClients)} />
        <Figure label={t.revenue} value={money(key.revenue)} note={t.revenueNote(money(key.firstRevenue))} />
        <Figure label={t.given} value={money(key.given)} />
        <Figure label={t.used} value={money(key.used)} />
        <Figure label={t.owed} value={money(key.owedPoints + key.owedGifts)} note={`${t.owedNote(money(key.owedPoints), money(key.owedGifts))}${filtered.branch ? ` ${t.group}.` : ""}`} />
      </div>

      <Section title={t.funnel} note={t.funnelNote}>
        <ol className="space-y-3">
          {t.steps.map((label, i) => (
            <li key={label}>
              <div className="flex justify-between gap-3 text-[15px]">
                <span className="font-semibold text-ink-800">{label}</span>
                <b className="tabular-nums text-ink-900">{steps[i]}</b>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-ink-100">
                <div className="h-full rounded-full bg-primary-700" style={{ width: `${(steps[i] / top) * 100}%` }} />
              </div>
            </li>
          ))}
        </ol>
        {(filtered.branch || filtered.month) && <p className="mt-3 text-xs text-ink-600">{[filtered.branch && t.funnelGroup, filtered.month && t.opensNote].filter(Boolean).join(" ")}</p>}
      </Section>

      <Section title={t.ranking} note={t.underNote} side={excel("sharers")}>
        {ranking.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-ink-600">
                <tr>
                  {["#", t.client, t.opens, t.booked, t.came, t.brought, t.earned, t.balance, t.under].map((h) => (
                    <th key={h} scope="col" className="py-2 pr-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100 tabular-nums">
                {ranking.slice(0, 100).map((r, i) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-3 font-bold">{i + 1}</td>
                    <td className="py-2.5 pr-3">
                      <b>{name(r.id)}</b>
                      <span className="block text-xs text-ink-600">{people.get(r.id)?.email}</span>
                    </td>
                    <td className="py-2.5 pr-3">{r.opens}</td>
                    <td className="py-2.5 pr-3">{r.booked}</td>
                    <td className="py-2.5 pr-3 font-bold">{r.came}</td>
                    <td className="py-2.5 pr-3">{money(r.revenue)}</td>
                    <td className="py-2.5 pr-3">{money(r.earned)}</td>
                    <td className="py-2.5 pr-3">{money(r.balance)}</td>
                    <td className="py-2.5">{r.direct} + {r.deeper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-ink-600">{t.nobody}</p>
        )}
      </Section>

      <Section title={t.tree} note={t.treeNote}>
        {tree.length ? (
          <>
            <p className="mb-2 flex flex-wrap gap-2 text-sm font-bold text-primary-800">
              {levels.map((n, i) => (
                <span key={i} className="rounded-full bg-primary-50 px-3 py-1.5">{t.level(i + 1)}: {n}</span>
              ))}
            </p>
            <ul className="text-[15px]">{tree.slice(0, 100).map((n) => branch(n, 0))}</ul>
          </>
        ) : (
          <p className="text-sm text-ink-600">{t.noTree}</p>
        )}
      </Section>

      <Section title={t.plan} note={t.planNote} side={excel("months")}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Figure label={t.perNew} value={plan.costPerNew === null ? "—" : money(plan.costPerNew)} note={plan.revenuePerNew === null ? t.wait : t.perNewNote(money(plan.revenuePerNew))} />
          <Figure label={t.back} value={plan.returned === null ? "—" : `${Math.round(plan.returned * 100)} %`} note={plan.returned === null ? t.wait : t.backNote} />
        </div>
        <div className="mt-3 rounded-2xl bg-primary-50 p-4 text-[15px] leading-relaxed text-ink-900">
          <b>{t.forecast}:</b>{" "}
          {plan.forecast
            ? t.forecastText(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(plan.forecast.clients), plan.forecast.low, plan.forecast.high, money(plan.forecast.revenue), money(plan.forecast.cost), plan.forecast.months)
            : t.forecastWait}
          {plan.sharersPerClient !== null && ` ${t.target(Math.ceil(plan.sharersPerClient * 10))}`}
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-ink-600">
              <tr>
                {[t.month, t.newClients, t.opens, t.revenue, t.cost].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 tabular-nums">
              {plan.months.map((m) => (
                <tr key={m.month}>
                  <td className="py-2.5 pr-3 font-bold">{monthLabel(m.month)}</td>
                  <td className="py-2.5 pr-3">
                    <span className="flex items-center gap-2">
                      <span className="w-6 text-right font-bold">{m.newClients}</span>
                      <span aria-hidden className="h-2.5 rounded-full bg-primary-700" style={{ width: `${(m.newClients / best) * 80}px` }} />
                    </span>
                  </td>
                  <td className="py-2.5 pr-3">{m.opens}</td>
                  <td className="py-2.5 pr-3">{money(m.revenue)}</td>
                  <td className="py-2.5">{money(m.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-600">{t.costNote}</p>
      </Section>
    </div>
  );
}
