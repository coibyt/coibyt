import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { MARLOWE_DATA, MARLOWE_SLUG, marloweLots, marloweSeedState } from "./marlowe";
import type { Actor, EstateRole, EventView, LotStatus, LotView, ProjectData } from "./types";

export const DEMO_ROLE_COOKIE = "estate_demo_role";
/** The demo goes back to its starting state after this long. */
const DEMO_RESET_MS = 6 * 3600_000;

/** Creates the demo project on first use, in one statement so a page and
 * its metadata loading at the same moment can't create it twice. */
let creating: Promise<void> | null = null;
async function ensureDemo() {
  const found = await prisma.estateProject.findUnique({ where: { slug: MARLOWE_SLUG }, select: { id: true } });
  if (found) return;
  creating ??= prisma.estateProject
    .create({
      data: {
        slug: MARLOWE_SLUG,
        name: "Marlowe Riverside",
        isDemo: true,
        data: JSON.stringify(MARLOWE_DATA),
        resetAt: new Date(),
        lots: { createMany: { data: marloweLots().map((l) => ({ ...l, ...marloweSeedState(l.code, l.corner, l.zone) })) } },
      },
    })
    .then(
      () => undefined,
      () => undefined, // another server created it first
    )
    .finally(() => {
      creating = null;
    });
  await creating;
}

/** Puts the demo back: statuses, zones and prices as at the start. */
export async function resetDemo(projectId: string) {
  const lots = await prisma.estateLot.findMany({ where: { projectId }, select: { id: true, code: true, corner: true, zone: true } });
  await prisma.$transaction([
    prisma.estateReceipt.deleteMany({ where: { lot: { projectId } } }),
    prisma.estateEvent.deleteMany({ where: { projectId } }),
    prisma.estateProject.update({ where: { id: projectId }, data: { data: JSON.stringify(MARLOWE_DATA), resetAt: new Date() } }),
  ]);
  const base = new Map(marloweLots().map((l) => [l.code, l.price]));
  for (const l of lots) {
    await prisma.estateLot.update({
      where: { id: l.id },
      data: { ...marloweSeedState(l.code, l.corner, l.zone), customerIdNo: null, customerAddress: null, price: base.get(l.code) ?? undefined },
    });
  }
}

/** The project with expired holds released (and the demo reset when due). */
export async function loadProject(slug: string) {
  if (slug === MARLOWE_SLUG) await ensureDemo();
  let project = await prisma.estateProject.findUnique({ where: { slug } });
  if (!project) return null;
  if (project.isDemo && (!project.resetAt || Date.now() - project.resetAt.getTime() > DEMO_RESET_MS)) {
    await resetDemo(project.id);
    project = (await prisma.estateProject.findUnique({ where: { slug } }))!;
  }
  await releaseExpired(project.id);
  return { ...project, plan: JSON.parse(project.data) as ProjectData };
}

/** Holds whose time ran out go back on sale. No cron needed: every read does it. */
async function releaseExpired(projectId: string) {
  const expired = await prisma.estateLot.findMany({
    where: { projectId, status: "HOLD", holdUntil: { lt: new Date() } },
    select: { id: true, code: true, salesName: true },
  });
  for (const l of expired) {
    const done = await prisma.estateLot.updateMany({
      where: { id: l.id, status: "HOLD", holdUntil: { lt: new Date() } },
      data: { status: "AVAILABLE", holdUntil: null, salesId: null, salesName: null, customerName: null, customerPhone: null, customerIdNo: null, customerAddress: null },
    });
    if (done.count) await prisma.estateEvent.create({ data: { projectId, lotCode: l.code, type: "EXPIRE", actor: l.salesName ?? "-" } });
  }
}

/** Who is looking: in the demo anyone may try any role; in a real project the
 * role comes from the signed-in user's EstateMember row. */
export async function currentActor(project: { id: string; isDemo: boolean }): Promise<Actor> {
  if (project.isDemo) {
    const raw = (await cookies()).get(DEMO_ROLE_COOKIE)?.value;
    try {
      const a = JSON.parse(raw ?? "") as Actor;
      if (["CUSTOMER", "SALES", "ACCOUNTANT", "OWNER"].includes(a.role) && typeof a.id === "string" && typeof a.name === "string") return a;
    } catch {
      // fall through to a visitor
    }
    return { role: "CUSTOMER", id: "guest", name: "" };
  }
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { role: "CUSTOMER", id: "guest", name: "" };
  const m = await prisma.estateMember.findUnique({ where: { projectId_userId: { projectId: project.id, userId } } });
  return { role: (m?.role as EstateRole) ?? "CUSTOMER", id: userId, name: session?.user?.name ?? "" };
}

type LotRow = Awaited<ReturnType<typeof prisma.estateLot.findMany>>[number] & { receipts?: { id: string }[] };

/** A lot for the browser. Buyers' details are hidden from customers, and a
 * sales person sees only the customers of their own deals. */
export function lotView(l: LotRow, actor: Actor): LotView {
  const [x, y, w, h, a = 0] = l.shape.split(",").map(Number);
  const staff = actor.role === "ACCOUNTANT" || actor.role === "OWNER";
  const mine = actor.role === "SALES" && l.salesId === actor.id;
  const see = staff || mine;
  return {
    id: l.id,
    code: l.code,
    zone: l.zone,
    block: l.block,
    kind: l.kind as LotView["kind"],
    x,
    y,
    w,
    h,
    a: Number.isFinite(a) ? a : 0,
    area: l.area,
    frontage: l.frontage,
    depth: l.depth,
    facing: l.facing as LotView["facing"],
    corner: l.corner,
    price: Number(l.price),
    status: l.status as LotStatus,
    holdUntil: l.holdUntil?.toISOString() ?? null,
    salesId: actor.role === "CUSTOMER" ? null : l.salesId,
    salesName: actor.role === "CUSTOMER" ? null : l.salesName,
    customerName: see ? l.customerName : null,
    customerPhone: see ? l.customerPhone : null,
    customerIdNo: see ? l.customerIdNo : null,
    hasReceipt: !!l.receipts?.length,
    receiptId: see ? (l.receipts?.[0]?.id ?? null) : null,
  };
}

export async function projectState(projectId: string, actor: Actor) {
  const [lots, events] = await Promise.all([
    prisma.estateLot.findMany({ where: { projectId }, orderBy: { code: "asc" }, include: { receipts: { select: { id: true }, orderBy: { createdAt: "desc" }, take: 1 } } }),
    prisma.estateEvent.findMany({ where: { projectId }, orderBy: { createdAt: "desc" }, take: 30 }),
  ]);
  return {
    lots: lots.map((l) => lotView(l, actor)),
    events: events.map((e) => eventView(e, actor)),
    now: new Date().toISOString(),
  };
}

/** Events name the buyer only to staff; the public sees "a customer". */
export function eventView(e: { id: string; type: string; lotCode: string | null; actor: string; detail: string | null; createdAt: Date }, actor: Actor): EventView {
  const staff = actor.role !== "CUSTOMER";
  return { id: e.id, type: e.type, lotCode: e.lotCode, actor: staff ? e.actor : "", detail: e.type === "SOLD" ? maskName(e.detail) : staff ? e.detail : null, at: e.createdAt.toISOString() };
}

/** "Nguyễn Minh Anh" → "Anh N." so the big screen can congratulate without
 * showing a full name. */
export function maskName(name: string | null) {
  if (!name) return null;
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return parts[0];
  return `${parts[parts.length - 1]} ${parts[0][0]}.`;
}

export function normalizePhone(p: string) {
  const d = p.replace(/\D/g, "");
  return d.startsWith("84") ? `0${d.slice(2)}` : d;
}
