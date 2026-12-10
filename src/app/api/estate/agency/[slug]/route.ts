import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import {
  AGENCY_ROLE_COOKIE,
  assignLead,
  computeSplits,
  currentActor,
  isManager,
  isMember,
  loadFirm,
  normalizeAddress,
  normalizePhone,
  resetDemo,
} from "@/lib/agency/server";
import { FACINGS, LEAD_STATUSES, LEGALS, type FirmSettings } from "@/lib/agency/types";

const err = (error: string, status = 400) => NextResponse.json({ error }, { status });
const DAY = 86400_000;
const MAX_FILE = 8 * 1024 * 1024;
const LIMITS = { PHOTO: 15, BOOK: 4, CONSIGN: 2 } as const;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v: unknown) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : NaN;
};

/** Everything the brokerage site and its team app change. The demo firm lets
 * anyone act as any of its sample people; a real firm needs a signed-in member. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const firm = await loadFirm(slug);
  if (!firm) return err("NOT_FOUND", 404);
  const actor = await currentActor(firm);
  const s = firm.settings;
  const multipart = (req.headers.get("content-type") ?? "").includes("multipart/form-data");
  const form = multipart ? await req.formData().catch(() => null) : null;
  const body: Record<string, unknown> = form ? Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")) : ((await req.json().catch(() => ({}))) ?? {});
  const action = str(body.action, 20);
  const log = (type: string, detail = "", listingId: string | null = null, leadId: string | null = null) =>
    prisma.brokerLog.create({ data: { firmId: firm.id, listingId, leadId, actor: actor.name || "Web", type, detail: detail.slice(0, 500) } });

  // ── public ─────────────────────────────────────────────
  if (action === "role") {
    if (!firm.isDemo) return err("FORBIDDEN", 403);
    const id = str(body.memberId, 40);
    const res = NextResponse.json({ ok: true });
    if (!id) res.cookies.delete(AGENCY_ROLE_COOKIE);
    else {
      const m = await prisma.brokerMember.findFirst({ where: { id, firmId: firm.id } });
      if (!m) return err("NOT_FOUND", 404);
      res.cookies.set(AGENCY_ROLE_COOKIE, m.id, { path: "/", httpOnly: true, sameSite: "lax", maxAge: 7 * DAY / 1000 });
    }
    return res;
  }

  if (action === "lead") {
    if (!rateLimit(`agency-lead:${await clientIp()}`, 5, 10 * 60_000)) return err("TOO_MANY", 429);
    const name = str(body.name, 120);
    const phone = normalizePhone(str(body.phone, 30));
    if (!name || phone.length < 9) return err("BAD_INPUT");
    const listingId = str(body.listingId, 40) || null;
    const listing = listingId ? await prisma.brokerListing.findFirst({ where: { id: listingId, firmId: firm.id }, select: { id: true, code: true } }) : null;
    const lead = await prisma.brokerLead.create({
      data: { firmId: firm.id, name, phone, need: str(body.need, 1000), listingId: listing?.id ?? null, source: "WEB" },
    });
    const m = await assignLead(firm.id, lead.id);
    await log("LEAD", `${name}${listing ? ` · ${listing.code}` : ""}${m ? ` → ${m.name}` : ""}`, listing?.id ?? null, lead.id);
    return NextResponse.json({ ok: true, agent: m?.name ?? null });
  }

  if (action === "join") {
    // A staff member opens their join link while signed in.
    const userId = (await auth())?.user?.id;
    if (!userId || firm.isDemo) return err("FORBIDDEN", 403);
    const token = str(body.token, 60);
    const memberId = token ? s.invites?.[token] : undefined;
    if (!memberId) return err("NOT_FOUND", 404);
    if (await prisma.brokerMember.findFirst({ where: { firmId: firm.id, userId, active: true } })) return NextResponse.json({ ok: true });
    const done = await prisma.brokerMember.updateMany({ where: { id: memberId, firmId: firm.id, userId: null }, data: { userId } });
    if (!done.count) return err("NOT_FOUND", 404);
    const invites = { ...s.invites };
    delete invites[token];
    await prisma.brokerFirm.update({ where: { id: firm.id }, data: { settings: JSON.stringify({ ...s, invites }) } });
    return NextResponse.json({ ok: true });
  }

  // ── members only ───────────────────────────────────────
  if (!isMember(actor)) return err("FORBIDDEN", 403);
  const manager = isManager(actor);
  const director = actor.role === "DIRECTOR";

  if (action === "reset") {
    if (!firm.isDemo) return err("FORBIDDEN", 403);
    await resetDemo(firm.id);
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(AGENCY_ROLE_COOKIE);
    return res;
  }

  if (action === "intake") return intake(firm, actor, form, body);

  if (action === "addLead") {
    const name = str(body.name, 120);
    const phone = normalizePhone(str(body.phone, 30));
    if (!name || phone.length < 9) return err("BAD_INPUT");
    const source = ["FACEBOOK", "ZALO", "REFERRAL", "WALKIN"].includes(str(body.source)) ? str(body.source) : "WALKIN";
    // A sales person who found the buyer keeps them; others go round robin.
    const mine = actor.role === "SALE";
    const lead = await prisma.brokerLead.create({
      data: { firmId: firm.id, name, phone, need: str(body.need, 1000), source, memberId: mine ? actor.memberId : null, assignedAt: mine ? new Date() : null },
    });
    if (!mine) await assignLead(firm.id, lead.id);
    await log("LEAD", name, null, lead.id);
    return NextResponse.json({ ok: true });
  }

  const leadId = str(body.leadId, 40);
  if (leadId) {
    const lead = await prisma.brokerLead.findFirst({ where: { id: leadId, firmId: firm.id } });
    if (!lead) return err("NOT_FOUND", 404);
    const own = lead.memberId === actor.memberId;
    if (!own && !manager) return err("FORBIDDEN", 403);
    if (action === "callLead") {
      await prisma.brokerLead.update({ where: { id: lead.id }, data: { calledAt: lead.calledAt ?? new Date(), status: lead.status === "NEW" ? "CALLED" : lead.status } });
      await log("CALL", lead.name, lead.listingId, lead.id);
      return NextResponse.json({ ok: true, phone: lead.phone });
    }
    if (action === "leadStatus") {
      const status = str(body.status) as (typeof LEAD_STATUSES)[number];
      if (!LEAD_STATUSES.includes(status)) return err("BAD_INPUT");
      await prisma.brokerLead.update({ where: { id: lead.id }, data: { status, calledAt: status !== "NEW" ? (lead.calledAt ?? new Date()) : lead.calledAt } });
      await log("LEAD_STATUS", `${lead.name}: ${status}`, lead.listingId, lead.id);
      return NextResponse.json({ ok: true });
    }
    if (action === "reassign") {
      if (!manager) return err("FORBIDDEN", 403);
      const m = await prisma.brokerMember.findFirst({ where: { id: str(body.memberId, 40), firmId: firm.id, active: true } });
      if (!m) return err("NOT_FOUND", 404);
      await prisma.$transaction([
        prisma.brokerLead.update({ where: { id: lead.id }, data: { memberId: m.id, assignedAt: new Date() } }),
        prisma.brokerMember.update({ where: { id: m.id }, data: { lastLeadAt: new Date() } }),
      ]);
      await log("REASSIGN", `${lead.name} → ${m.name}`, lead.listingId, lead.id);
      return NextResponse.json({ ok: true });
    }
    return err("BAD_INPUT");
  }

  if (action === "dealStatus") {
    if (!director) return err("FORBIDDEN", 403);
    const deal = await prisma.brokerDeal.findFirst({ where: { id: str(body.dealId, 40), firmId: firm.id } });
    if (!deal) return err("NOT_FOUND", 404);
    const status = str(body.status);
    if (status === "EARNED" && deal.status === "PENDING") {
      await prisma.$transaction([
        prisma.brokerDeal.update({ where: { id: deal.id }, data: { status, earnedAt: new Date() } }),
        prisma.brokerListing.update({ where: { id: deal.listingId }, data: { status: "SOLD" } }),
      ]);
    } else if (status === "PAID" && deal.status === "EARNED") {
      await prisma.brokerDeal.update({ where: { id: deal.id }, data: { status, paidAt: new Date() } });
    } else return err("BAD_INPUT");
    await log("DEAL", status, deal.listingId);
    return NextResponse.json({ ok: true });
  }

  if (action === "settings") {
    if (!director) return err("FORBIDDEN", 403);
    const raw = (body.split ?? {}) as Record<string, unknown>;
    const split = { SOURCE: num(raw.SOURCE), CLOSER: num(raw.CLOSER), LEADER: num(raw.LEADER), FIRM: num(raw.FIRM) };
    if (Object.values(split).some((v) => !(v >= 0 && v <= 100))) return err("BAD_INPUT");
    if (Math.abs(split.SOURCE + split.CLOSER + split.LEADER + split.FIRM - 100) > 0.001) return err("BAD_SPLIT");
    const clamp = (v: unknown, lo: number, hi: number, d: number) => {
      const n = num(v);
      return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : d;
    };
    const next: FirmSettings = {
      ...s,
      split,
      intakeBonus: clamp(body.intakeBonus, 0, 100_000_000, s.intakeBonus),
      holdMonths: clamp(body.holdMonths, 1, 24, s.holdMonths),
      leadTimeoutMin: clamp(body.leadTimeoutMin, 5, 24 * 60, s.leadTimeoutMin),
      staleDays: clamp(body.staleDays, 7, 365, s.staleDays),
    };
    await prisma.brokerFirm.update({ where: { id: firm.id }, data: { settings: JSON.stringify(next) } });
    await log("SETTINGS", `${split.SOURCE}/${split.CLOSER}/${split.LEADER}/${split.FIRM} · ${next.intakeBonus}`);
    return NextResponse.json({ ok: true });
  }

  if (action === "addMember") {
    if (!director) return err("FORBIDDEN", 403);
    const name = str(body.name, 80);
    const role = ["LEADER", "SALE", "DIRECTOR"].includes(str(body.role)) ? str(body.role) : "SALE";
    if (!name) return err("BAD_INPUT");
    const m = await prisma.brokerMember.create({ data: { firmId: firm.id, name, phone: normalizePhone(str(body.phone, 30)), role, team: str(body.team, 40) } });
    if (!firm.isDemo) {
      const token = randomBytes(12).toString("base64url");
      await prisma.brokerFirm.update({ where: { id: firm.id }, data: { settings: JSON.stringify({ ...s, invites: { ...s.invites, [token]: m.id } }) } });
    }
    await log("MEMBER", `+ ${name} (${role})`);
    return NextResponse.json({ ok: true });
  }

  if (action === "memberActive") {
    if (!director) return err("FORBIDDEN", 403);
    const id = str(body.memberId, 40);
    if (id === actor.memberId) return err("FORBIDDEN", 403);
    const done = await prisma.brokerMember.updateMany({ where: { id, firmId: firm.id }, data: { active: body.active === true || body.active === "true" } });
    if (!done.count) return err("NOT_FOUND", 404);
    await log("MEMBER", `${id}: ${String(body.active)}`);
    return NextResponse.json({ ok: true });
  }

  // ── listing actions ────────────────────────────────────
  const listing = await prisma.brokerListing.findFirst({ where: { id: str(body.listingId, 40), firmId: firm.id } });
  if (!listing) return err("NOT_FOUND", 404);
  const source = listing.sourceId === actor.memberId;
  const L = listing.id;

  switch (action) {
    case "callOwner": {
      await log("CALL", "", L);
      return NextResponse.json({ ok: true, phone: listing.ownerPhone });
    }
    case "check": {
      await prisma.brokerListing.update({ where: { id: L }, data: { checkedAt: new Date(), status: listing.status === "STALE" ? "ACTIVE" : listing.status } });
      await log("CHECK", "", L);
      return NextResponse.json({ ok: true });
    }
    case "note": {
      const text = str(body.text, 500);
      if (!text) return err("BAD_INPUT");
      await log("NOTE", text, L);
      return NextResponse.json({ ok: true });
    }
    case "price": {
      if (!source && !manager) return err("FORBIDDEN", 403);
      const price = Math.round(num(body.price));
      if (!(price >= 1_000_000)) return err("BAD_INPUT");
      await prisma.brokerListing.update({ where: { id: L }, data: { price: BigInt(price), checkedAt: new Date() } });
      await log("PRICE", `${Number(listing.price).toLocaleString("vi-VN")} → ${price.toLocaleString("vi-VN")}`, L);
      return NextResponse.json({ ok: true });
    }
    case "hold": {
      if (!source && !manager) return err("FORBIDDEN", 403);
      const months = num(body.months);
      if (!(months >= 1 && months <= 24)) return err("BAD_INPUT");
      const until = new Date(Date.now() + Math.round(months) * 30 * DAY);
      await prisma.brokerListing.update({ where: { id: L }, data: { holdUntil: until } });
      await log("HOLD", until.toISOString().slice(0, 10), L);
      return NextResponse.json({ ok: true });
    }
    case "status": {
      const status = str(body.status);
      const allowed = manager ? ["ACTIVE", "DEAL", "DEPOSIT", "PAUSED", "SOLD"] : source ? ["ACTIVE", "DEAL", "PAUSED"] : [];
      if (!allowed.includes(status) || ["PENDING", "REJECTED"].includes(listing.status)) return err("FORBIDDEN", 403);
      await prisma.brokerListing.update({ where: { id: L }, data: { status, checkedAt: new Date() } });
      await log("STATUS", `${listing.status} → ${status}`, L);
      return NextResponse.json({ ok: true });
    }
    case "approve": {
      if (!manager || listing.status !== "PENDING") return err("FORBIDDEN", 403);
      await prisma.brokerListing.update({
        where: { id: L },
        data: { status: "ACTIVE", approvedAt: new Date(), approvedBy: actor.name, bonus: BigInt(s.intakeBonus), checkedAt: new Date(), rejectNote: null },
      });
      await log("APPROVE", `+${s.intakeBonus.toLocaleString("vi-VN")} ₫`, L);
      return NextResponse.json({ ok: true });
    }
    case "reject": {
      if (!manager || listing.status !== "PENDING") return err("FORBIDDEN", 403);
      const note = str(body.note, 300);
      await prisma.brokerListing.update({ where: { id: L }, data: { status: "REJECTED", rejectNote: note || null } });
      await log("REJECT", note, L);
      return NextResponse.json({ ok: true });
    }
    case "payBonus": {
      if (!director || !listing.approvedAt || listing.bonusPaidAt) return err("FORBIDDEN", 403);
      await prisma.brokerListing.update({ where: { id: L }, data: { bonusPaidAt: new Date() } });
      await log("BONUS", `${Number(listing.bonus).toLocaleString("vi-VN")} ₫`, L);
      return NextResponse.json({ ok: true });
    }
    case "deal": {
      if (!manager || !["ACTIVE", "DEAL"].includes(listing.status)) return err("FORBIDDEN", 403);
      const price = Math.round(num(body.price));
      if (!(price >= 1_000_000)) return err("BAD_INPUT");
      const members = await prisma.brokerMember.findMany({ where: { firmId: firm.id } });
      const closer = members.find((m) => m.id === str(body.closerId, 40));
      if (!closer) return err("BAD_INPUT");
      const fee = Math.round((price * listing.feePct) / 100);
      const splits = computeSplits(s, fee, members, listing.sourceId, closer.id);
      const lead = str(body.leadId, 40) ? await prisma.brokerLead.findFirst({ where: { id: str(body.leadId, 40), firmId: firm.id } }) : null;
      await prisma.$transaction([
        prisma.brokerDeal.create({
          data: { firmId: firm.id, listingId: L, leadId: lead?.id ?? null, buyerName: str(body.buyerName, 120) || lead?.name || "", price: BigInt(price), fee: BigInt(fee), splits: JSON.stringify(splits) },
        }),
        prisma.brokerListing.update({ where: { id: L }, data: { status: "DEPOSIT" } }),
        ...(lead ? [prisma.brokerLead.update({ where: { id: lead.id }, data: { status: "WON" } })] : []),
      ]);
      await log("DEAL", `${price.toLocaleString("vi-VN")} · ${closer.name}`, L);
      return NextResponse.json({ ok: true });
    }
  }
  return err("BAD_INPUT");
}

type FirmRef = { id: string; slug: string; settings: FirmSettings };

/** A new listing from the field: details, photos, land title, consignment. */
async function intake(firm: FirmRef, actor: { memberId: string | null; name: string }, form: FormData | null, body: Record<string, unknown>) {
  if (!form || !actor.memberId) return err("BAD_INPUT");
  const kind = str(body.kind) === "APARTMENT" ? "APARTMENT" : "HOUSE";
  const deal = str(body.deal) === "RENT" ? "RENT" : "SALE";
  const f = {
    title: str(body.title, 160),
    street: str(body.street, 120),
    district: str(body.district, 80),
    ownerName: str(body.ownerName, 120),
    ownerPhone: normalizePhone(str(body.ownerPhone, 30)),
    price: Math.round(num(body.price)),
    area: num(body.area),
  };
  if (!f.title || !f.street || !f.district || !f.ownerName || f.ownerPhone.length < 9 || !(f.price >= 1_000_000) || !(f.area > 0)) return err("BAD_INPUT");

  const files = (key: keyof typeof LIMITS) => form.getAll(key).filter((v): v is File => v instanceof File && v.size > 0 && v.size <= MAX_FILE).slice(0, LIMITS[key]);
  const photos = files("PHOTO");
  if (photos.length < 5) return err("BAD_INPUT");
  const images: { kind: string; data: Buffer; sortOrder: number }[] = [];
  for (const key of ["PHOTO", "BOOK", "CONSIGN"] as const) {
    for (const [i, file] of files(key).entries()) {
      try {
        // Re-encode: strips anything that isn't an image and keeps the DB small.
        const data = await sharp(Buffer.from(await file.arrayBuffer())).rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 78 }).toBuffer();
        images.push({ kind: key, data, sortOrder: i });
      } catch {
        return err("BAD_INPUT");
      }
    }
  }

  const houseNo = str(body.houseNo, 60);
  const ward = str(body.ward, 80);
  const bookNo = str(body.bookNo, 40);
  // Same owner phone, same title number or same address: flag for the manager.
  const others = await prisma.brokerListing.findMany({
    where: { firmId: firm.id, status: { not: "REJECTED" } },
    select: { code: true, ownerPhone: true, bookNo: true, houseNo: true, street: true, ward: true, district: true },
  });
  const addr = normalizeAddress(`${houseNo}${f.street}${ward}${f.district}`);
  const dup = others.find((o) => normalizePhone(o.ownerPhone) === f.ownerPhone || (bookNo && o.bookNo === bookNo) || (houseNo && normalizeAddress(`${o.houseNo}${o.street}${o.ward}${o.district}`) === addr));

  const lat = num(body.lat);
  const lng = num(body.lng);
  const months = Math.min(24, Math.max(1, Math.round(num(body.holdMonths)) || firm.settings.holdMonths));
  const legal = (LEGALS as string[]).includes(str(body.legal)) ? str(body.legal) : "SO_HONG";
  const facing = (FACINGS as readonly string[]).includes(str(body.facing)) ? str(body.facing) : "";
  const prefix = firm.slug.split("-").slice(0, 2).map((p) => p[0] ?? "").join("").toUpperCase() || "BK";
  const opt = (v: unknown) => (Number.isFinite(num(v)) && num(v) > 0 ? num(v) : null);

  for (let attempt = 0; attempt < 5; attempt++) {
    const count = await prisma.brokerListing.count({ where: { firmId: firm.id } });
    const code = `${prefix}${101 + count + attempt}`;
    try {
      const row = await prisma.brokerListing.create({
        data: {
          firmId: firm.id,
          code,
          status: "PENDING",
          deal,
          kind,
          title: f.title,
          description: str(body.description, 4000),
          houseNo,
          street: f.street,
          ward,
          district: f.district,
          city: str(body.city, 80) || firm.settings.city,
          lat: Number.isFinite(lat) && lat !== 0 ? lat : null,
          lng: Number.isFinite(lng) && lng !== 0 ? lng : null,
          area: f.area,
          floors: Math.max(1, Math.round(num(body.floors)) || 1),
          bedrooms: Math.max(0, Math.round(num(body.bedrooms)) || 0),
          bathrooms: Math.max(0, Math.round(num(body.bathrooms)) || 0),
          facing,
          frontage: opt(body.frontage),
          alley: opt(body.alley),
          legal,
          bookNo,
          price: BigInt(f.price),
          minPrice: opt(body.minPrice) ? BigInt(Math.round(opt(body.minPrice)!)) : null,
          feePct: Math.min(100, opt(body.feePct) ?? 2),
          ownerName: f.ownerName,
          ownerPhone: f.ownerPhone,
          sourceId: actor.memberId,
          holdUntil: new Date(Date.now() + months * 30 * DAY),
          dupOf: dup?.code ?? null,
          images: {
            create: images.map((im) => ({
              kind: im.kind,
              imageData: im.data,
              imageMimeType: "image/jpeg",
              sortOrder: im.sortOrder,
              takenLat: Number.isFinite(lat) && lat !== 0 ? lat : null,
              takenLng: Number.isFinite(lng) && lng !== 0 ? lng : null,
            })),
          },
        },
      });
      await prisma.brokerLog.create({ data: { firmId: firm.id, listingId: row.id, actor: actor.name, type: "INTAKE", detail: dup ? `dup? ${dup.code}` : "" } });
      return NextResponse.json({ ok: true, code, dupOf: dup?.code ?? null });
    } catch (e) {
      if (!(e instanceof Error && e.message.includes("Unique constraint"))) throw e;
    }
  }
  return err("BAD_INPUT");
}
