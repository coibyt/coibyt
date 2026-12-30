import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureOwnerStart } from "@/lib/owner-start/setup";

const text = (max: number) => z.string().trim().max(max).optional().catch(undefined);
const touchSchema = z
  .object({ source: text(60), medium: text(60), campaign: text(120), referrer: text(120), landing: text(190) })
  .catch({});

const SITES: [RegExp, string][] = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)(facebook\.com|fb\.com|messenger\.com)$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)zalo\.me$/, "zalo"],
  [/(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|gemini\.google\.com)$/, "ai"],
];

/** Saves a new salon owner's source and starts their how-to emails. Called for
 * the first salon only; must never break the sign-up. */
export async function recordOwnerStart(userId: string, via: "quick" | "form" | "signed_in" | "claim", raw: unknown) {
  try {
    if (!(await ensureOwnerStart())) return;
    const t = touchSchema.parse(raw ?? {});
    // The AI assistants first: gemini.google.com is also a Google address.
    const site = t.referrer ? ([...SITES].reverse().find(([re]) => re.test(t.referrer!))?.[1] ?? "website") : raw ? "direct" : "unknown";
    await prisma.ownerStart.upsert({
      where: { userId },
      create: { userId, via, ...t, source: t.source?.toLowerCase() || site },
      update: {},
    });
  } catch (err) {
    console.error("[owner-start] record", err);
  }
}
