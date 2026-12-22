/** Share with friends in numbers: pure sums over rows that stats-server.ts reads. Months are
 * yyyy-MM in the salon's zone. Only direct friends earn a sharer points; deeper levels are
 * counted for the owner to see, never paid. */
export type StatRows = {
  now: Date;
  thisMonth: string;
  /** The month the programme opened: a part month, so not used for the forecast. */
  startMonth: string;
  codes: { id: string; userId: string; code: string; clicks: number; month: string }[];
  opens: { codeId: string; month: string; n: number }[];
  friends: { codeId: string; userId: string; businessId: string; month: string; at: Date }[];
  /** Friends' visits that took place, oldest first. `discount`: what the friend's code took off. */
  visits: { userId: string; businessId: string; month: string; at: Date; cents: number; discount: number }[];
  points: { userId: string; kind: string; cents: number; month: string; businessId: string }[];
  giftsLeft: number;
};
export type StatFilter = { month: string | null; branch: string | null };

/** How long after a first visit we wait before asking "did they come back?" */
export const RETURN_DAYS = 45;
export const EARNED = new Set(["FIRST", "REPEAT"]);

const sum = <T,>(list: T[], f: (x: T) => number) => list.reduce((n, x) => n + f(x), 0);
export function monthsBetween(from: string, to: string) {
  const out: string[] = [];
  let [y, m] = from.split("-").map(Number);
  for (let i = 0; i < 240; i++) {
    const k = `${y}-${String(m).padStart(2, "0")}`;
    if (k > to) break;
    out.push(k);
    if (++m > 12) [y, m] = [y + 1, 1];
  }
  return out;
}

export function shareStats(r: StatRows, f: StatFilter) {
  const inMonth = (x: { month: string }) => !f.month || x.month === f.month;
  const inBranch = (x: { businessId: string }) => !f.branch || x.businessId === f.branch;
  const owner = new Map(r.codes.map((c) => [c.id, c.userId]));

  // Who brought whom: the first sharer counts, and nobody can be above themselves.
  const parent = new Map<string, string>();
  const rowOf = new Map<string, StatRows["friends"][number]>();
  for (const x of [...r.friends].sort((a, b) => a.at.getTime() - b.at.getTime())) {
    const by = owner.get(x.codeId);
    if (!by || parent.has(x.userId)) continue;
    let up: string | undefined = by;
    while (up && up !== x.userId) up = parent.get(up);
    if (up) continue;
    parent.set(x.userId, by);
    rowOf.set(x.userId, x);
  }
  const children = new Map<string, string[]>();
  for (const [child, by] of parent) children.set(by, [...(children.get(by) ?? []), child]);
  /** People under someone, by level: [direct friends, their friends, …]. */
  const levelsUnder = (id: string) => {
    const levels: number[] = [];
    for (let row = children.get(id) ?? []; row.length; row = row.flatMap((x) => children.get(x) ?? [])) levels.push(row.length);
    return levels;
  };

  const visitsOf = new Map<string, StatRows["visits"]>();
  for (const v of r.visits) if (parent.has(v.userId)) visitsOf.set(v.userId, [...(visitsOf.get(v.userId) ?? []), v]);
  const all = [...visitsOf.values()].flatMap((list) => list.map((v, i) => ({ ...v, first: i === 0 })));
  const visits = all.filter((v) => inMonth(v) && inBranch(v));
  const firsts = visits.filter((v) => v.first);
  const friends = [...rowOf.values()].filter((x) => inMonth(x) && inBranch(x));
  const points = r.points.filter((p) => inMonth(p) && inBranch(p));
  const given = sum(points.filter((p) => EARNED.has(p.kind)), (p) => p.cents);
  const discounts = sum(visits, (v) => v.discount);

  // Opens and codes belong to the whole programme, not to one salon.
  const opensBy = new Map<string, number>();
  const addOpens = (codeId: string, n: number) => {
    const u = owner.get(codeId);
    if (u && n) opensBy.set(u, (opensBy.get(u) ?? 0) + n);
  };
  if (f.month) r.opens.filter(inMonth).forEach((o) => addOpens(o.codeId, o.n));
  else r.codes.forEach((c) => addOpens(c.id, c.clicks));
  const joined = new Map<string, string>();
  for (const c of r.codes) if (!joined.has(c.userId) || c.month < joined.get(c.userId)!) joined.set(c.userId, c.month);

  const balance = new Map<string, number>();
  for (const p of r.points) balance.set(p.userId, (balance.get(p.userId) ?? 0) + p.cents);

  const came = friends.filter((x) => visitsOf.has(x.userId));
  const people = [...joined.keys()].map((id) => {
    const levels = levelsUnder(id);
    const mine = visits.filter((v) => parent.get(v.userId) === id);
    return {
      id,
      codes: r.codes.filter((c) => c.userId === id).map((c) => c.code),
      opens: opensBy.get(id) ?? 0,
      booked: friends.filter((x) => parent.get(x.userId) === id).length,
      came: mine.filter((v) => v.first).length,
      revenue: sum(mine, (v) => v.cents),
      earned: sum(points.filter((p) => p.userId === id && EARNED.has(p.kind)), (p) => p.cents),
      balance: balance.get(id) ?? 0,
      direct: levels[0] ?? 0,
      deeper: sum(levels.slice(1), (n) => n),
    };
  });
  const ranking = people.filter((x) => x.opens || x.booked || x.came || x.revenue || x.earned).sort((a, b) => b.came - a.came || b.revenue - a.revenue || b.booked - a.booked || b.opens - a.opens);

  // The tree: everyone who brought someone and was not brought by anyone.
  type Node = { id: string; month: string | null; visits: number; revenue: number; children: Node[] };
  const node = (id: string): Node => {
    const v = visitsOf.get(id) ?? [];
    return { id, month: rowOf.get(id)?.month ?? null, visits: v.length, revenue: sum(v, (x) => x.cents), children: (children.get(id) ?? []).map(node) };
  };
  const roots = [...children.keys()].filter((id) => !parent.has(id));
  const size = (id: string) => sum(levelsUnder(id), (n) => n);
  const tree = roots.sort((a, b) => size(b) - size(a)).map(node);
  const levels: number[] = [];
  for (const id of roots) levelsUnder(id).forEach((n, i) => (levels[i] = (levels[i] ?? 0) + n));

  // Planning: every salon together, whatever is picked above.
  const months = monthsBetween(r.startMonth, r.thisMonth).slice(-12).map((month) => {
    const v = all.filter((x) => x.month === month);
    const active = new Set([...r.opens.filter((o) => o.month === month && o.n > 0).map((o) => owner.get(o.codeId)), ...[...rowOf.values()].filter((x) => x.month === month).map((x) => parent.get(x.userId))]);
    active.delete(undefined);
    return {
      month,
      opens: sum(r.opens.filter((o) => o.month === month), (o) => o.n),
      active: active.size,
      newClients: v.filter((x) => x.first).length,
      revenue: sum(v, (x) => x.cents),
      cost: sum(v, (x) => x.discount) + sum(r.points.filter((p) => p.month === month && EARNED.has(p.kind)), (p) => p.cents),
    };
  });
  const full = months.filter((m) => m.month > r.startMonth && m.month < r.thisMonth).slice(-3);
  const avg = (g: (m: (typeof full)[number]) => number) => sum(full, g) / full.length;
  const forecast = full.length >= 2 ? { months: full.length, low: Math.min(...full.map((m) => m.newClients)), high: Math.max(...full.map((m) => m.newClients)), clients: avg((m) => m.newClients), revenue: avg((m) => m.revenue), cost: avg((m) => m.cost) } : null;
  const fullNew = sum(full, (m) => m.newClients);
  const allFirsts = all.filter((v) => v.first);
  const totalCost = sum(all, (v) => v.discount) + sum(r.points.filter((p) => EARNED.has(p.kind)), (p) => p.cents);
  const due = allFirsts.filter((v) => r.now.getTime() - v.at.getTime() >= RETURN_DAYS * 86_400_000);

  return {
    key: {
      sharers: joined.size,
      joined: [...joined.values()].filter((m) => !f.month || m === f.month).length,
      newClients: firsts.length,
      revenue: sum(visits, (v) => v.cents),
      firstRevenue: sum(firsts, (v) => v.cents),
      given,
      used: -sum(points.filter((p) => p.kind === "SPENT"), (p) => p.cents),
      discounts,
      owedPoints: sum([...balance.values()], (n) => Math.max(0, n)),
      owedGifts: r.giftsLeft,
    },
    funnel: { codes: [...joined.values()].filter((m) => !f.month || m === f.month).length, opens: sum([...opensBy.values()], (n) => n), booked: friends.length, came: came.length, returned: came.filter((x) => visitsOf.get(x.userId)!.length > 1).length },
    ranking,
    tree,
    levels,
    plan: {
      months,
      forecast,
      costPerNew: allFirsts.length ? totalCost / allFirsts.length : null,
      revenuePerNew: allFirsts.length ? sum(all, (v) => v.cents) / allFirsts.length : null,
      returned: due.length >= 5 ? due.filter((v) => visitsOf.get(v.userId)!.length > 1).length / due.length : null,
      /** Active sharers it took for each new client. */
      sharersPerClient: full.length >= 2 && fullNew >= 5 ? sum(full, (m) => m.active) / fullNew : null,
    },
  };
}
export type ShareStats = ReturnType<typeof shareStats>;
export type TreeNode = ShareStats["tree"][number];
