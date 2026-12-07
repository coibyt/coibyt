import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { generateGeminiText } from "@/lib/gemini";
import { formatMoney } from "@/lib/money";
import { OFFER_LOCALE_NAMES, readContent, type OfferContent } from "@/lib/offers/types";
import { TEMPLATES, isTemplateKey } from "@/lib/offers/templates";

const RULES = `Rules:
- Plain, warm, concrete language a real salon owner would use. No hype words (amazing, unbelievable, luxurious experience), no exclamation marks, no emojis, no em dashes.
- Only promise what the facts say. Never invent awards, years in business, brands or guarantees.
- title: max 60 characters, says the service and the discount.
- subtitle: one or two short sentences, max 160 characters, mentions the salon and city.
- bullets: exactly 3, each max 50 characters, concrete reasons to book.
- cta: 2-3 words, a booking button label.
- terms: one short line of small print.`;

/** Writes (mode "write") or translates (mode "translate") the offer text with
 * Gemini, for the languages asked for. Returns the content map; the editor
 * shows it for the owner to check before saving. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "AI_UNAVAILABLE" }, { status: 503 });

  const b = (await req.json().catch(() => ({}))) as {
    offerId?: string;
    mode?: "write" | "translate";
    locales?: string[];
    sourceLocale?: string;
    content?: unknown;
    serviceId?: string;
    discountPercent?: number;
    template?: string;
  };
  const offer = await prisma.offerPage.findFirst({ where: { id: b.offerId ?? "", businessId: owned.businessId } });
  if (!offer) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const locales = (b.locales ?? []).filter((l) => OFFER_LOCALE_NAMES[l]).slice(0, 8);
  if (!locales.length) return NextResponse.json({ error: "NO_LOCALES" }, { status: 400 });

  const business = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { name: true, city: true, description: true },
  });
  const service = await prisma.service.findFirst({
    where: { id: b.serviceId ?? offer.serviceId ?? "", businessId: owned.businessId },
    select: { name: true, description: true, priceCents: true, currency: true, durationMin: true },
  });
  const pct = Math.min(90, Math.max(0, Math.round(Number(b.discountPercent ?? offer.discountPercent)) || 0));
  const template = isTemplateKey(b.template) ? b.template : isTemplateKey(offer.template) ? offer.template : "GENERAL";
  const current = readContent(b.content ?? offer.content);
  const schema = `Return JSON only: {"<language code>": {"title": "...", "subtitle": "...", "bullets": ["...","...","..."], "cta": "...", "terms": "..."}} with exactly these language codes: ${locales.join(", ")}.`;

  let prompt: string;
  if (b.mode === "translate") {
    const src = b.sourceLocale && current[b.sourceLocale] ? b.sourceLocale : Object.keys(current)[0];
    if (!src) return NextResponse.json({ error: "NOTHING_TO_TRANSLATE" }, { status: 400 });
    prompt = `Translate this beauty salon ad landing page text from ${OFFER_LOCALE_NAMES[src]} into ${locales
      .map((l) => `${OFFER_LOCALE_NAMES[l]} (${l})`)
      .join(", ")}. Keep the meaning, prices and numbers. Use natural, local wording a salon in that country would use, not word-for-word translation. Keep the salon name and service name as they are unless a common local name exists.\n\n${RULES}\n\nText:\n${JSON.stringify(current[src])}\n\n${schema}`;
  } else {
    const facts = {
      salon: business.name,
      city: business.city,
      salonDescription: business.description?.slice(0, 600),
      industry: TEMPLATES[template].name.en,
      service: service?.name,
      serviceDescription: service?.description?.slice(0, 400),
      regularPrice: service ? formatMoney(service.priceCents, service.currency, "en") : null,
      offerPrice: service ? formatMoney(Math.round(service.priceCents * (1 - pct / 100)), service.currency, "en") : null,
      discountPercent: pct,
      durationMinutes: service?.durationMin,
      offerEnds: offer.endsAt?.toISOString().slice(0, 10) ?? null,
    };
    prompt = `Write the text for a one-offer ad landing page of a beauty salon, in ${locales
      .map((l) => `${OFFER_LOCALE_NAMES[l]} (${l})`)
      .join(", ")}. People arrive from a Facebook, TikTok or Google ad on their phone and should book the discounted service right on the page. Write each language natively, as a local salon would.\n\n${RULES}\n\nFacts:\n${JSON.stringify(facts)}\n\n${schema}`;
  }

  const text = await generateGeminiText({
    apiKey,
    logTag: "offer-ai",
    timeoutMs: 45000,
    body: {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", maxOutputTokens: 4096, temperature: b.mode === "translate" ? 0.2 : 0.6 },
    },
  });
  if (!text) return NextResponse.json({ error: "AI_FAILED" }, { status: 502 });
  let parsed: unknown;
  try {
    parsed = JSON.parse(text.replace(/^```(?:json)?|```$/g, "").trim());
  } catch {
    return NextResponse.json({ error: "AI_FAILED" }, { status: 502 });
  }
  const out = readContent(parsed);
  const result: Record<string, OfferContent> = {};
  for (const l of locales) if (out[l]?.title) result[l] = { ...out[l], bullets: out[l].bullets.slice(0, 4) };
  if (!Object.keys(result).length) return NextResponse.json({ error: "AI_FAILED" }, { status: 502 });
  return NextResponse.json({ content: result });
}
