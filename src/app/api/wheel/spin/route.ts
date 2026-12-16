import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { openWheel, playerState, spinWheel } from "@/lib/wheel/server";

/** One turn of the wheel: { token }. The prize is drawn here. */
export async function POST(req: Request) {
  const open = await openWheel();
  if (!open) return NextResponse.json({ error: "CLOSED" }, { status: 403 });
  const { token } = (await req.json().catch(() => ({}))) as { token?: unknown };
  if (typeof token !== "string" || !token || token.length > 64) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (!rateLimit(`wheel-spin:${token}`, 20, 60_000)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
  const r = await spinWheel(token, open.config);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.error === "ERROR" ? 500 : r.error === "NOT_FOUND" ? 404 : 409 });
  return NextResponse.json({ prizeId: r.spin.prizeId, again: r.again, lost: r.spin.kind === "none", state: await playerState(token) });
}
