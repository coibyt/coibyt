import { NextResponse } from "next/server";

/** Answers on any host that reaches this app — the domain check calls it on
 * the salon's own domain to see that the hosting already serves it. */
export async function GET() {
  return NextResponse.json({ app: "varaaai" }, { headers: { "Cache-Control": "no-store" } });
}
