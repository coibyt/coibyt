import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { DEMO_LEADS, DEMO_LISTINGS, DEMO_MEMBERS, DEMO_NAME, DEMO_SETTINGS, DEMO_SLUG } from "./demo";
import { DEFAULT_SETTINGS, type Actor, type FirmSettings, type MemberRole, type Split } from "./types";

export const AGENCY_ROLE_COOKIE = "agency_demo_member";
/** The demo goes back to its starting state after this long. */
const DEMO_RESET_MS = 6 * 3600_000;
const DAY = 86400_000;

export function parseSettings(raw: string): FirmSettings {
  try {
    const s = JSON.parse(raw) as Partial<FirmSettings>;
    return { ...DEFAULT_SETTINGS, ...s, split: { ...DEFAULT_SETTINGS.split, ...(s.split ?? {}) } };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

let creating: Promise<void> | null = null;
async function ensureDemo() {
  const found = await prisma.brokerFirm.findUnique({ where: { slug: DEMO_SLUG }, select: { id: true } });
  if (found) return;
  creating ??= prisma.brokerFirm
    .create({ data: { slug: DEMO_SLUG, name: DEMO_NAME, isDemo: true, settings: JSON.stringify(DEMO_SETTINGS), resetAt: new Date() } })
    .then((f) => seedDemo(f.id))
    .catch(() => undefined) // another server created it first
    .finally(() => {
      creating = null;
    });
  await creating;
}

/** Fills the demo firm with its people, listings, leads and deals. */
async function seedDemo(firmId: string) {
  const now = Date.now();
  const ids: Record<string, string> = {};
  for (const [i, m] of DEMO_MEMBERS.entries()) {
    const row = await prisma.brokerMember.create({
      data: { firmId, name: m.name, phone: m.phone, role: m.role, team: m.team, lastLeadAt: new Date(now - (10 - i) * 60_000) },
    });
    ids[m.key] = row.id;
  }
  const listingIds: Record<string, string> = {};
  for (const l of DEMO_LISTINGS) {
    const created = new Date(now - l.ago * DAY);
    const approved = l.status !== "PENDING" && l.status !== "REJECTED";
    const row = await prisma.brokerListing.create({
      data: {
        firmId,
        code: l.code,
        status: l.status,
        deal: l.deal,
        kind: l.kind,
        title: l.title,
        description: l.description,
        houseNo: l.houseNo,
        street: l.street,
        ward: l.ward,
        district: l.district,
        city: DEMO_SETTINGS.city,
        area: l.area,
        floors: l.floors,
        bedrooms: l.bedrooms,
        bathrooms: l.bathrooms,
        facing: l.facing,
        frontage: l.frontage,
        alley: l.alley,
        legal: l.legal,
        bookNo: `DEMO-${l.code}`,
        price: BigInt(Math.round(l.price)),
        minPrice: l.minPrice ? BigInt(Math.round(l.minPrice)) : null,
        feePct: l.feePct,
        ownerName: l.owner,
        ownerPhone: l.ownerPhone,
        sourceId: ids[l.source],
        holdUntil: new Date(created.getTime() + DEMO_SETTINGS.holdMonths * 30 * DAY),
        approvedAt: approved ? new Date(created.getTime() + 3600_000) : null,
        approvedBy: approved ? DEMO_MEMBERS[1].name : null,
        bonus: approved ? BigInt(DEMO_SETTINGS.intakeBonus) : BigInt(0),
        bonusPaidAt: approved && l.ago > 20 ? new Date(created.getTime() + 7 * DAY) : null,
        checkedAt: new Date(now - l.checked * DAY),
        featured: !!l.featured,
        createdAt: created,
        images: {
          create: [
            ...l.photos.map((n, i) => ({ kind: "PHOTO", url: `/estate/ancu/${n}.jpg`, sortOrder: i })),
            { kind: "BOOK", url: "/estate/ancu/book.svg", sortOrder: 0 },
            { kind: "CONSIGN", url: "/estate/ancu/consign.svg", sortOrder: 0 },
          ],
        },
      },
    });
    listingIds[l.code] = row.id;
  }
  for (const d of DEMO_LEADS) {
    const at = new Date(now - d.minsAgo * 60_000);
    await prisma.brokerLead.create({
      data: {
        firmId,
        name: d.name,
        phone: d.phone,
        need: d.need,
        listingId: d.listing ? listingIds[d.listing] : null,
        source: d.source,
        memberId: d.member ? ids[d.member] : null,
        assignedAt: d.member ? at : null,
        calledAt: d.status === "NEW" ? null : new Date(at.getTime() + 5 * 60_000),
        status: d.status,
        createdAt: at,
      },
    });
  }
  const settings = DEMO_SETTINGS;
  const members = await prisma.brokerMember.findMany({ where: { firmId } });
  const mk = async (code: string, closer: string, price: number, status: "PENDING" | "EARNED" | "PAID", daysAgo: number, buyer: string) => {
    const l = DEMO_LISTINGS.find((x) => x.code === code)!;
    const fee = Math.round((price * l.feePct) / 100);
    const splits = computeSplits(settings, fee, members, ids[l.source], ids[closer]);
    await prisma.brokerDeal.create({
      data: {
        firmId,
        listingId: listingIds[code],
        buyerName: buyer,
        price: BigInt(price),
        fee: BigInt(fee),
        splits: JSON.stringify(splits),
        status,
        createdAt: new Date(now - daysAgo * DAY),
        earnedAt: status !== "PENDING" ? new Date(now - (daysAgo - 3) * DAY) : null,
        paidAt: status === "PAID" ? new Date(now - (daysAgo - 5) * DAY) : null,
      },
    });
  };
  await mk("AC103", "huy", 21_000_000_000, "PENDING", 2, "Anh Sơn");
  await mk("AC109", "vy", 31_200_000_000, "EARNED", 9, "Gia đình chị Ánh");
  const log = (code: string | null, actor: string, type: string, detail: string, minsAgo: number) =>
    prisma.brokerLog.create({ data: { firmId, listingId: code ? listingIds[code] : null, actor, type, detail, createdAt: new Date(now - minsAgo * 60_000) } });
  await log("AC101", "Nguyễn Thảo Vy", "CALL", "", 120);
  await log("AC101", "Nguyễn Thảo Vy", "NOTE", "Chủ nhà đồng ý giảm thêm 200 triệu nếu khách cọc trong tuần.", 115);
  await log("AC102", "Võ Thanh Bình", "PRICE", "4.800.000.000 → 4.600.000.000", 60 * 30);
  await log("AC108", "Võ Thanh Bình", "CHECK", "", 60 * 24);
}

/** Puts the demo back as it was. */
export async function resetDemo(firmId: string) {
  await prisma.$transaction([
    prisma.brokerLog.deleteMany({ where: { firmId } }),
    prisma.brokerDeal.deleteMany({ where: { firmId } }),
    prisma.brokerLead.deleteMany({ where: { firmId } }),
    prisma.brokerListing.deleteMany({ where: { firmId } }),
    prisma.brokerMember.deleteMany({ where: { firmId } }),
    prisma.brokerFirm.update({ where: { id: firmId }, data: { settings: JSON.stringify(DEMO_SETTINGS), resetAt: new Date() } }),
  ]);
  await seedDemo(firmId);
}

/** The firm, with time-based chores done first: demo reset, stale listings
 * hidden, leads nobody called passed on. No cron needed: every read does it. */
export async function loadFirm(slug: string) {
  if (slug === DEMO_SLUG) await ensureDemo();
  let firm = await prisma.brokerFirm.findUnique({ where: { slug } });
  if (!firm) return null;
  if (firm.isDemo && (!firm.resetAt || Date.now() - firm.resetAt.getTime() > DEMO_RESET_MS)) {
    await resetDemo(firm.id);
    firm = (await prisma.brokerFirm.findUnique({ where: { slug } }))!;
  }
  const settings = parseSettings(firm.settings);
  await prisma.brokerListing.updateMany({
    where: { firmId: firm.id, status: "ACTIVE", checkedAt: { lt: new Date(Date.now() - settings.staleDays * DAY) } },
    data: { status: "STALE" },
  });
  await passOnLeads(firm.id, settings, firm.isDemo ? firm.resetAt : null);
  return { ...firm, settings };
}

export type Firm = NonNullable<Awaited<ReturnType<typeof loadFirm>>>;

/** The next sales person in turn (the one who waited longest for a lead). */
export async function nextSales(firmId: string, exclude?: string | null) {
  const list = await prisma.brokerMember.findMany({
    where: { firmId, active: true, role: { in: ["SALE", "LEADER"] }, ...(exclude ? { id: { not: exclude } } : {}) },
    orderBy: [{ lastLeadAt: "asc" }, { createdAt: "asc" }],
    take: 1,
  });
  return list[0] ?? null;
}

export async function assignLead(firmId: string, leadId: string, exclude?: string | null) {
  const m = await nextSales(firmId, exclude);
  if (!m) return null;
  const now = new Date();
  await prisma.$transaction([
    prisma.brokerLead.update({ where: { id: leadId }, data: { memberId: m.id, assignedAt: now } }),
    prisma.brokerMember.update({ where: { id: m.id }, data: { lastLeadAt: now } }),
  ]);
  return m;
}

/** Leads still not called after the timeout go to the next person. In the
 * demo only leads made after the last reset move, so the samples stay put. */
async function passOnLeads(firmId: string, s: FirmSettings, since: Date | null) {
  const late = await prisma.brokerLead.findMany({
    where: { firmId, status: "NEW", calledAt: null, assignedAt: { lt: new Date(Date.now() - s.leadTimeoutMin * 60_000) }, ...(since ? { createdAt: { gt: since } } : {}) },
    select: { id: true, memberId: true, name: true },
    take: 20,
  });
  for (const l of late) {
    const m = await assignLead(firmId, l.id, l.memberId);
    if (m) await prisma.brokerLog.create({ data: { firmId, leadId: l.id, actor: "VaraaAi", type: "REASSIGN", detail: `${l.name} → ${m.name}` } });
  }
}

/** Who is looking. In the demo anyone may act as any sample person; in a real
 * firm it is the signed-in user's member row. */
export async function currentActor(firm: { id: string; isDemo: boolean }): Promise<Actor> {
  const visitor: Actor = { memberId: null, name: "", role: "VISITOR", team: "" };
  if (firm.isDemo) {
    const id = (await cookies()).get(AGENCY_ROLE_COOKIE)?.value;
    if (!id) return visitor;
    const m = await prisma.brokerMember.findFirst({ where: { id, firmId: firm.id } });
    return m ? { memberId: m.id, name: m.name, role: m.role as MemberRole, team: m.team } : visitor;
  }
  const userId = (await auth())?.user?.id;
  if (!userId) return visitor;
  const m = await prisma.brokerMember.findFirst({ where: { firmId: firm.id, userId, active: true } });
  return m ? { memberId: m.id, name: m.name, role: m.role as MemberRole, team: m.team } : visitor;
}

export const isManager = (a: Actor) => a.role === "DIRECTOR" || a.role === "LEADER";
export const isMember = (a: Actor) => a.role !== "VISITOR";
/** Owner's name, phone, land title and floor price: the source and managers only. */
export const seesOwner = (a: Actor, l: { sourceId: string }) => isManager(a) || (!!a.memberId && a.memberId === l.sourceId);

/** The commission split of a fee: the source, the closer, the closer's team
 * leader and the firm. One person in two roles gets both shares; with no
 * leader on the team the leader's share stays with the firm. */
export function computeSplits(
  s: FirmSettings,
  fee: number,
  members: { id: string; name: string; role: string; team: string }[],
  sourceId: string,
  closerId: string,
): Split[] {
  const by = new Map(members.map((m) => [m.id, m]));
  const source = by.get(sourceId);
  const closer = by.get(closerId);
  const leader = closer?.team ? members.find((m) => m.role === "LEADER" && m.team === closer.team && m.id !== closerId) : undefined;
  const out: Split[] = [];
  const add = (m: { id: string; name: string } | undefined, role: Split["role"], pct: number) => {
    if (!pct) return;
    out.push({ memberId: m?.id ?? null, name: m?.name ?? "", role, pct, amount: Math.round((fee * pct) / 100) });
  };
  add(source, "SOURCE", s.split.SOURCE);
  add(closer, "CLOSER", s.split.CLOSER);
  if (leader) add(leader, "LEADER", s.split.LEADER);
  const firmPct = 100 - out.reduce((t, x) => t + x.pct, 0);
  out.push({ memberId: null, name: "", role: "FIRM", pct: firmPct, amount: fee - out.reduce((t, x) => t + x.amount, 0) });
  return out;
}

export function normalizePhone(v: string) {
  return v.replace(/[^\d+]/g, "").replace(/^\+84/, "0").slice(0, 15);
}

export function normalizeAddress(v: string) {
  return v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]/g, "");
}
