import { prisma } from "@/lib/prisma";
import { generateGeminiText } from "@/lib/gemini";
import { formatMoney } from "@/lib/money";

const LANG: Record<string, string> = { vi: "Vietnamese", en: "English", fi: "Finnish" };

/** Drafts a News article for a salon's website with Gemini: a heading, a
 * short summary and the text (with ## subheadings and - lists), grounded in
 * the salon's own services and prices. Null when AI is unavailable or fails. */
export async function draftArticle(businessId: string, rawTopic: string, rawLocale: string): Promise<{ title: string; excerpt: string; content: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const topic = rawTopic.trim().slice(0, 300);
  const locale = LANG[rawLocale] ? rawLocale : "en";

  const [business, services] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { name: true, city: true, description: true } }),
    prisma.service.findMany({
      where: { businessId: businessId, active: true },
      select: { name: true, description: true, priceCents: true, currency: true, durationMin: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      take: 30,
    }),
  ]);
  const facts = {
    business: business.name,
    city: business.city,
    about: business.description?.slice(0, 600),
    services: services.map((s) => `${s.name} (${formatMoney(s.priceCents, s.currency, locale)}, ${s.durationMin} min)${s.description ? `: ${s.description.slice(0, 120)}` : ""}`),
  };

  const prompt = `You write blog articles for a small local business's own website, in ${LANG[locale]}. The goal is to help customers and to be found on Google for searches people in ${business.city ?? "the city"} really make.
${topic ? `Topic chosen by the owner: ${topic}` : "Pick one useful topic yourself, based on the services below (for example care tips, how a treatment works, how to choose, what to expect at the first visit)."}

Rules:
- Natural, warm, practical language a real owner would write. No hype, no exclamation marks, no emojis, no em dashes.
- Only facts from the list below about this business; never invent prices, awards, years, brands or guarantees. General know-how about the topic is fine.
- Mention the business name and city naturally once or twice, and link the advice to one or two of its services.
- title: max 70 characters, a clear search-friendly heading.
- excerpt: one or two sentences, max 155 characters, for Google and share previews.
- content: 350 to 600 words. Short paragraphs separated by a blank line. 3 or 4 subheadings, each on its own line starting with "## ". Lists as lines starting with "- ". You may use **bold** for a few key words. End with a short paragraph inviting the reader to book.

Facts about the business:
${JSON.stringify(facts)}

Return JSON only: {"title": "...", "excerpt": "...", "content": "..."}`;

  const text = await generateGeminiText({
    apiKey,
    logTag: "post-ai",
    timeoutMs: 50000,
    body: {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", maxOutputTokens: 4096, temperature: 0.7 },
    },
  });
  if (!text) return null;
  try {
    const parsed = JSON.parse(text.replace(/^```(?:json)?|```$/g, "").trim()) as { title?: unknown; excerpt?: unknown; content?: unknown };
    const title = String(parsed.title ?? "").trim().slice(0, 200);
    const excerpt = String(parsed.excerpt ?? "").trim().slice(0, 300);
    const content = String(parsed.content ?? "").trim().slice(0, 5000);
    if (!title || !content) throw new Error("empty");
    return { title, excerpt, content };
  } catch {
    return null;
  }
}
