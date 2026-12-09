import { NextResponse } from "next/server";
import { getStayCalendar } from "@/lib/life/stays";

// Free places per night of a pet hotel stay service. GET ?serviceId=…
export async function GET(req: Request) {
  const serviceId = new URL(req.url).searchParams.get("serviceId");
  if (!serviceId) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const cal = await getStayCalendar(serviceId);
  if (!cal) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json(cal);
}
