import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { draftArticle } from "@/lib/post-ai";

/** Drafts a News article for the salon website with AI (see draftArticle).
 * The owner reads and edits it in the composer before posting; nothing is
 * saved here. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: "AI_UNAVAILABLE" }, { status: 503 });
  const body = (await req.json().catch(() => ({}))) as { topic?: string; locale?: string };
  const draft = await draftArticle(owned.businessId, String(body.topic ?? ""), String(body.locale ?? "en"));
  if (!draft) return NextResponse.json({ error: "AI_FAILED" }, { status: 502 });
  return NextResponse.json(draft);
}
