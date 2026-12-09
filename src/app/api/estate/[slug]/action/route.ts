import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEMO_SALES } from "@/lib/estate/marlowe";
import { DEMO_ROLE_COOKIE, currentActor, loadProject, normalizePhone, resetDemo } from "@/lib/estate/server";
import type { Actor, EstateRole, ProjectData } from "@/lib/estate/types";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE = 6 * 1024 * 1024;
/** One sales person may hold at most this many lots at once. */
const MAX_HOLDS = 3;

type Body = {
  action?: string;
  lotId?: string;
  role?: EstateRole;
  salesId?: string;
  customerName?: string;
  customerPhone?: string;
  customerIdNo?: string;
  customerAddress?: string;
  zone?: string;
  open?: boolean;
  pct?: number;
};

const err = (error: string, status = 400, extra: Record<string, unknown> = {}) => NextResponse.json({ error, ...extra }, { status });

/** Every change to a project's inventory: demo role switch, hold, release,
 * receipt upload, deposit approval, lot and zone locks, price changes. Each
 * status change is a conditional update, so two people pressing at the same
 * second can't both win the same lot. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) return err("NOT_FOUND", 404);
  const actor = await currentActor(project);
  const plan = project.plan;

  let body: Body = {};
  let file: File | null = null;
  if ((req.headers.get("content-type") ?? "").includes("multipart/form-data")) {
    const form = await req.formData().catch(() => null);
    body = { action: String(form?.get("action") ?? ""), lotId: String(form?.get("lotId") ?? "") };
    const f = form?.get("file");
    file = f instanceof File ? f : null;
  } else {
    body = ((await req.json().catch(() => ({}))) ?? {}) as Body;
  }

  const log = (type: string, lotCode: string | null, detail: string | null = null) =>
    prisma.estateEvent.create({ data: { projectId: project.id, lotCode, type, actor: actor.name || actor.role, detail } });

  if (body.action === "role") {
    if (!project.isDemo) return err("FORBIDDEN", 403);
    const role = body.role ?? "CUSTOMER";
    if (!["CUSTOMER", "SALES", "ACCOUNTANT", "OWNER"].includes(role)) return err("BAD_ROLE");
    const sales = DEMO_SALES.find((s) => s.id === body.salesId) ?? DEMO_SALES[0];
    const next: Actor =
      role === "SALES" ? { role, id: sales.id, name: sales.name } : role === "ACCOUNTANT" ? { role, id: "acc-1", name: "Kế toán Thu Trang" } : role === "OWNER" ? { role, id: "owner-1", name: "Marlowe Land" } : { role, id: "guest", name: "" };
    const res = NextResponse.json({ ok: true, actor: next });
    res.cookies.set(DEMO_ROLE_COOKIE, JSON.stringify(next), { path: "/", httpOnly: true, sameSite: "lax", maxAge: 7 * 86400 });
    return res;
  }

  const isStaff = actor.role === "ACCOUNTANT" || actor.role === "OWNER";

  if (body.action === "zone" || body.action === "price") {
    if (actor.role !== "OWNER") return err("FORBIDDEN", 403);
    const zone = plan.zones.find((z) => z.key === body.zone);
    if (!zone) return err("BAD_ZONE");
    if (body.action === "zone") {
      zone.open = !!body.open;
      await saveData(project.id, plan);
      await log(zone.open ? "OPEN_ZONE" : "CLOSE_ZONE", null, zone.name);
      return NextResponse.json({ ok: true });
    }
    const pct = Math.max(-20, Math.min(30, Math.round(Number(body.pct) * 10) / 10));
    if (!Number.isFinite(pct)) return err("BAD_PCT");
    const factor = (1 + pct / 100) / (1 + zone.priceAdjust / 100);
    const lots = await prisma.estateLot.findMany({ where: { projectId: project.id, zone: zone.key, status: { in: ["AVAILABLE", "LOCKED"] } }, select: { id: true, price: true } });
    for (const l of lots) {
      await prisma.estateLot.update({ where: { id: l.id }, data: { price: BigInt(Math.round((Number(l.price) * factor) / 10_000_000) * 10_000_000) } });
    }
    zone.priceAdjust = pct;
    await saveData(project.id, plan);
    await log("PRICE", null, `${zone.name} ${pct > 0 ? "+" : ""}${pct}%`);
    return NextResponse.json({ ok: true });
  }

  if (body.action === "reset") {
    if (!project.isDemo || actor.role !== "OWNER") return err("FORBIDDEN", 403);
    await resetDemo(project.id);
    return NextResponse.json({ ok: true });
  }

  const lot = body.lotId ? await prisma.estateLot.findFirst({ where: { id: body.lotId, projectId: project.id } }) : null;
  if (!lot) return err("NO_LOT", 404);
  const zone = plan.zones.find((z) => z.key === lot.zone);
  const ownDeal = actor.role === "SALES" && lot.salesId === actor.id;

  switch (body.action) {
    case "hold": {
      if (actor.role !== "SALES" && actor.role !== "OWNER") return err("FORBIDDEN", 403);
      if (!zone?.open) return err("ZONE_CLOSED", 409);
      const name = (body.customerName ?? "").trim().slice(0, 120);
      const phone = normalizePhone(body.customerPhone ?? "");
      if (name.length < 2) return err("NEED_NAME");
      if (!/^0\d{9,10}$/.test(phone)) return err("BAD_PHONE");
      const idNo = (body.customerIdNo ?? "").replace(/\D/g, "").slice(0, 12) || null;
      // The same buyer registered by another sales person: stop, so nobody
      // fights over the commission later.
      const taken = await prisma.estateLot.findFirst({
        where: {
          projectId: project.id,
          status: { in: ["HOLD", "PENDING", "SOLD"] },
          NOT: { salesId: actor.id },
          OR: [{ customerPhone: phone }, ...(idNo ? [{ customerIdNo: idNo }] : [])],
        },
        select: { salesName: true, code: true },
      });
      if (taken) return err("DUPLICATE", 409, { salesName: taken.salesName, code: taken.code });
      if (actor.role === "SALES") {
        const holding = await prisma.estateLot.count({ where: { projectId: project.id, status: "HOLD", salesId: actor.id } });
        if (holding >= MAX_HOLDS) return err("TOO_MANY_HOLDS", 409, { max: MAX_HOLDS });
      }
      const until = new Date(Date.now() + plan.holdMinutes * 60_000);
      const won = await prisma.estateLot.updateMany({
        where: { id: lot.id, status: "AVAILABLE" },
        data: {
          status: "HOLD",
          holdUntil: until,
          salesId: actor.id,
          salesName: actor.name || "Marlowe Land",
          customerName: name,
          customerPhone: phone,
          customerIdNo: idNo,
          customerAddress: (body.customerAddress ?? "").trim().slice(0, 200) || null,
        },
      });
      if (!won.count) return err("TAKEN", 409);
      await log("HOLD", lot.code);
      return NextResponse.json({ ok: true, holdUntil: until.toISOString() });
    }
    case "release": {
      if (!ownDeal && !isStaff) return err("FORBIDDEN", 403);
      const done = await prisma.estateLot.updateMany({
        where: { id: lot.id, status: { in: ["HOLD", "PENDING"] } },
        data: { status: "AVAILABLE", holdUntil: null, salesId: null, salesName: null, customerName: null, customerPhone: null, customerIdNo: null, customerAddress: null },
      });
      if (!done.count) return err("STALE", 409);
      await prisma.estateReceipt.deleteMany({ where: { lotId: lot.id } });
      await log("RELEASE", lot.code);
      return NextResponse.json({ ok: true });
    }
    case "upload": {
      if (!ownDeal && actor.role !== "OWNER") return err("FORBIDDEN", 403);
      if (!file) return err("NO_FILE");
      if (!IMAGE_TYPES.includes(file.type)) return err("BAD_TYPE");
      if (file.size > MAX_IMAGE) return err("TOO_BIG", 413);
      const done = await prisma.estateLot.updateMany({ where: { id: lot.id, status: "HOLD", holdUntil: { gt: new Date() } }, data: { status: "PENDING" } });
      if (!done.count) return err("STALE", 409);
      await prisma.estateReceipt.create({ data: { lotId: lot.id, imageData: Buffer.from(await file.arrayBuffer()), imageMimeType: file.type } });
      await log("UPLOAD", lot.code);
      return NextResponse.json({ ok: true });
    }
    case "approve": {
      if (!isStaff) return err("FORBIDDEN", 403);
      const done = await prisma.estateLot.updateMany({ where: { id: lot.id, status: "PENDING" }, data: { status: "SOLD", soldAt: new Date(), holdUntil: null } });
      if (!done.count) return err("STALE", 409);
      await log("SOLD", lot.code, lot.customerName);
      return NextResponse.json({ ok: true });
    }
    case "reject": {
      if (!isStaff) return err("FORBIDDEN", 403);
      // Money not seen yet: back to the sales person with a fresh hold.
      const done = await prisma.estateLot.updateMany({
        where: { id: lot.id, status: "PENDING" },
        data: { status: "HOLD", holdUntil: new Date(Date.now() + plan.holdMinutes * 60_000) },
      });
      if (!done.count) return err("STALE", 409);
      await prisma.estateReceipt.deleteMany({ where: { lotId: lot.id } });
      await log("REJECT", lot.code);
      return NextResponse.json({ ok: true });
    }
    case "lock":
    case "unlock": {
      if (actor.role !== "OWNER") return err("FORBIDDEN", 403);
      const lock = body.action === "lock";
      const done = await prisma.estateLot.updateMany({ where: { id: lot.id, status: lock ? "AVAILABLE" : "LOCKED" }, data: { status: lock ? "LOCKED" : "AVAILABLE" } });
      if (!done.count) return err("STALE", 409);
      await log(lock ? "LOCK" : "UNLOCK", lot.code);
      return NextResponse.json({ ok: true });
    }
  }
  return err("BAD_ACTION");
}

async function saveData(id: string, plan: ProjectData) {
  await prisma.estateProject.update({ where: { id }, data: { data: JSON.stringify(plan) } });
}
