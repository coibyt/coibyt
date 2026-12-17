import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { sendMail } from "@/lib/mailer";
import { cleanWheel, openingOf, wheelProblem } from "@/lib/wheel/config";
import { WHEEL_STYLE_IDS, wheelStyleId } from "@/lib/wheel/styles";
import { wheelTopEmail } from "@/lib/wheel/emails";
import { board, getWheel, rewardUrl, saveWheel, studyCard } from "@/lib/wheel/server";

/** Admin: save the lucky wheel's settings. It can only be switched on when the odds and dates are right. */
export async function PUT(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const config = cleanWheel(await req.json().catch(() => null));
  const problem = wheelProblem(config);
  if (config.on && problem) return NextResponse.json({ error: problem }, { status: 400 });
  await saveWheel(config);
  return NextResponse.json({ ok: true });
}

/** Admin: { action, id }: choose the look (id = its name, opening = how the prize comes out), mark a cash prize as paid, block someone, remove a trial entry, or give a TOP prize. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { action, id, opening } = (await req.json().catch(() => ({}))) as { action?: unknown; id?: unknown; opening?: unknown };
  if (typeof id !== "string") return NextResponse.json({ error: "INVALID" }, { status: 400 });

  if (action === "style") {
    if (!WHEEL_STYLE_IDS.some((s) => s === id)) return NextResponse.json({ error: "INVALID" }, { status: 400 });
    await saveWheel({ ...(await getWheel(true)), style: wheelStyleId(id), opening: openingOf(opening) });
    return NextResponse.json({ ok: true });
  }
  if (action === "paid") {
    await prisma.wheelSpin.updateMany({ where: { id, kind: "cash", paidAt: null }, data: { paidAt: new Date() } });
    return NextResponse.json({ ok: true });
  }
  if (action === "block" || action === "unblock") {
    await prisma.wheelPlayer.update({ where: { id }, data: { blocked: action === "block" } });
    return NextResponse.json({ ok: true });
  }
  if (action === "remove") {
    // For trial entries: the prize goes back and its codes stop working.
    const player = await prisma.wheelPlayer.findUnique({ where: { id }, include: { spins: true } });
    if (!player) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    const codes = player.spins.flatMap((s) => (s.rewardCode ? [s.rewardCode] : []));
    await prisma.$transaction([
      prisma.courseCode.updateMany({ where: { OR: [{ code: { in: codes } }, { sourceRef: { startsWith: `friends:${id}:` } }, { sourceRef: `top:${id}` }] }, data: { active: false, sourceRef: null } }),
      prisma.websiteGiftCode.updateMany({ where: { code: { in: codes } }, data: { active: false } }),
      ...player.spins.map((s) => prisma.wheelPrizeCount.updateMany({ where: { prizeId: s.prizeId, won: { gt: 0 } }, data: { won: { decrement: 1 } } })),
      prisma.wheelPlayer.delete({ where: { id } }),
    ]);
    return NextResponse.json({ ok: true });
  }
  if (action === "top") {
    const [config, rows, player] = await Promise.all([getWheel(true), board(), prisma.wheelPlayer.findUnique({ where: { id } })]);
    const place = rows.findIndex((r) => r.id === id) + 1;
    const prize = config.top.find((t) => place >= t.from && place <= t.to);
    if (!player || !prize) return NextResponse.json({ error: "NOT_IN_TOP" }, { status: 409 });
    const card = prize.card === "none" ? null : await studyCard(prize.card, `top:${id}`, `TOP ${place}`);
    await sendMail({ to: player.email, ...wheelTopEmail({ locale: player.locale, place, euros: prize.euros, card: card?.code ?? null, cardAll: prize.card === "all", url: card ? rewardUrl(player.locale, "course", card.code) : null }), replyTo: "info@varaaai.com" });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "INVALID" }, { status: 400 });
}
