import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

// Words people actually type, per category, in the platform's main
// languages (Vietnamese with and without accents, English, Finnish, German, Polish, Czech).
// Salons name their services in their own language — a Finnish salon's
// "Geelilakkaus" never contains "nail" — so a query is also matched to
// categories through these lists, not just to literal service names.
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  nails: [
    "nail", "nails", "ネイル", "ネイルサロン", "ジェルネイル", "ネイルアート", "ทำเล็บ", "ร้านทำเล็บ", "เล็บเจล", "ต่อเล็บ", "nail salon", "nail salons", "nail bar", "nail technician", "nail spa", "sns", "shellac", "dip powder", "mani pedi", "biab", "acrylics", "acrylic nails", "móng", "mong", "sơn gel", "son gel", "gel", "manicure", "pedicure", "nối móng",
    "kynsi", "kynnet", "kynsien", "rakennekynnet", "geelilakka", "geelilakkaus", "manikyyri", "jalkahoito", "pedikyyri",
    "geelikynnet", "geelikynsi", "jalkahoidot", "kestolakkaus",
    "nagel", "nägel", "naegel", "fingernägel", "gelnägel", "gelnaegel", "gellack", "shellac", "maniküre", "manikuere", "pediküre", "pedikuere", "fußpflege", "fusspflege", "neumodellage",
    "paznokcie", "paznokci", "hybryda", "hybrydowy", "hybrydowe",
    "nehty", "nehtů", "nehtu", "nehtové studio", "gelové", "gelove", "manikúra", "manikura", "pedikúra", "pedikura",
  ],
  "eyebrows-lashes": [
    "lash", "lashes", "lash tech", "lash technician", "russian volume", "threading", "brow", "brows", "eyelash", "mi", "nối mi", "noi mi", "lông mi", "chân mày", "lông mày",
    "ripset", "ripsi", "ripsien", "ripsienpidennys", "pidennys", "kulmat", "kulmien",
    "wimper", "wimpern", "wimpernverlängerung", "augenbrauen", "brauen",
    "rzęsy", "rzęs", "rzesy", "rzes", "brwi",
    "řasy", "řas", "rasy", "prodloužení řas", "obočí", "oboci",
  ],
  "hair-salon": ["hair", "haircut", "hairdresser", "hairdressers", "hairdressing", "hair stylist", "blow dry", "blow-dry", "highlights", "tóc", "toc", "cắt tóc", "cat toc", "nhuộm", "uốn", "kampaamo", "hius", "hiukset", "hiustenleikkaus", "parturi-kampaamo", "friseur", "frisör", "frisoer", "damenfriseur", "haare", "haarschnitt", "haarverlängerung", "strähnen", "balayage", "fryzjer", "włosy", "włosów", "wlosy", "strzyżenie", "strzyzenie", "kadeřnictví", "kadernictvi", "kadeřník", "vlasy", "střih", "strih"],
  barber: ["barber", "barbers", "barbershop", "gents hairdresser", "skin fade", "beard trim", "cắt tóc nam", "râu", "parturi", "parta", "barbier", "herrenfriseur", "bart", "bartpflege", "broda", "brody", "holičství", "holicstvi", "vousy"],
  "spa-massage": ["spa", "spas", "massage", "thaimassage", "mát xa", "mat xa", "matxa", "hieronta", "hierova", "hieroja", "masaż", "masaz", "masáž", "masáže", "masaze"],
  skincare: ["facial", "skincare", "beautician", "beauticians", "beauty salon", "beauty salons", "beauty therapist", "waxing", "dermaplaning", "da mặt", "chăm sóc da", "kasvohoito", "kasvohoidot", "ihonhoito", "kosmetologi", "kosmetik", "gesichtsbehandlung", "gesichtspflege", "gesichtsreinigung", "hautpflege", "kosmetyczny", "kosmetyczka", "twarz", "kosmetika", "pleť", "čištění pleti"],
  makeup: ["makeup", "make-up", "make up", "make up artist", "trang điểm", "trang diem", "meikki", "meikkaus", "ehostus", "schminken", "visagist", "brautstyling", "makijaż", "makijaz", "líčení", "liceni"],
  wellness: ["wellness", "thư giãn", "hyvinvointi", "rentoutus"],
};

const MAX_TERMS = 6;
const MAX_RESULTS = 24;

function normalize(s: string) {
  return s.toLowerCase().normalize("NFC").trim();
}

/** Category slugs a free-text term points at (e.g. "kynnet" → nails). Keywords
 * under 4 letters only match whole: "mi" must not claim "Mitte", nor "gel" "Gelsenkirchen". */
export function categoriesForTerm(term: string): string[] {
  const t = normalize(term);
  if (t.length < 2) return [];
  // A whole keyword beats a beginning: "nối mi" is lashes only, "parturi-kampaamo" hair only.
  const exact = Object.entries(CATEGORY_KEYWORDS).filter(([, words]) => words.includes(t));
  if (exact.length) return exact.map(([slug]) => slug);
  return Object.entries(CATEGORY_KEYWORDS)
    .filter(([, words]) => words.some((w) => w === t || (t.length >= 3 && w.startsWith(t)) || (w.length >= 4 && t.startsWith(w))))
    .map(([slug]) => slug);
}

function termCondition(term: string): Prisma.BusinessWhereInput {
  const cats = categoriesForTerm(term);
  // A 2-letter word ("mi" = lashes in Vietnamese) would substring-match half
  // of every description — only use it through its category, or a salon name.
  if (term.length < 3) {
    return cats.length
      ? { categories: { some: { category: { slug: { in: cats } } } } }
      : { name: { contains: term } };
  }
  return {
    OR: [
      { name: { contains: term } },
      { description: { contains: term } },
      { city: { contains: term } },
      { addressLine: { contains: term } },
      { services: { some: { active: true, OR: [{ name: { contains: term } }, { description: { contains: term } }] } } },
      { categories: { some: { category: { OR: [{ nameVi: { contains: term } }, { nameEn: { contains: term } }] } } } },
      ...(cats.length ? [{ categories: { some: { category: { slug: { in: cats } } } } }] : []),
    ],
  };
}

export interface SearchParams {
  q?: string;
  city?: string;
  category?: string;
  /** ISO country code — only salons in this country (the visitor's own). */
  country?: string | null;
}

/** Approved salons matching the query — every word of `q` has to match
 * somewhere (name, description, address, a service, or a category via its
 * synonyms), so "nail helsinki" narrows instead of returning nothing. Results
 * are ranked by how directly they match, then by rating. */
export async function searchBusinesses({ q, city, category, country }: SearchParams) {
  const terms = (q ?? "")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, MAX_TERMS);

  const where: Prisma.BusinessWhereInput = {
    status: "APPROVED",
    isDemo: false,
    ...(country ? { country } : {}),
    AND: [
      ...(city ? [{ OR: [{ city: { contains: city } }, { addressLine: { contains: city } }] }] : []),
      ...(category ? [{ categories: { some: { category: { slug: category } } } }] : []),
      ...terms.map(termCondition),
    ],
  };

  const businesses = await prisma.business.findMany({
    where,
    take: 80,
    orderBy: { createdAt: "desc" },
    include: {
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
      categories: { include: { category: true } },
      services: { where: { active: true }, select: { name: true, priceCents: true, currency: true } },
    },
  });

  const lowered = terms.map(normalize);
  const scored = businesses.map((b) => {
    const name = normalize(b.name);
    const catSlugs = b.categories.map((c) => c.category.slug);
    let score = 0;
    for (const t of lowered) {
      if (name.includes(t)) score += 6;
      if (categoriesForTerm(t).some((s) => catSlugs.includes(s))) score += 4;
      if (b.services.some((s) => normalize(s.name).includes(t))) score += 2;
      if (b.city && normalize(b.city).includes(t)) score += 1;
    }
    const avg = b.reviews.length ? b.reviews.reduce((s, r) => s + r.rating, 0) / b.reviews.length : 0;
    return { b, score, avg };
  });
  scored.sort((x, y) => y.score - x.score || y.avg - x.avg || y.b.reviews.length - x.b.reviews.length);

  return scored.slice(0, MAX_RESULTS).map(({ b }) => ({
    id: b.id,
    slug: b.slug,
    name: b.name,
    coverUrl: b.coverUrl,
    city: b.city,
    lat: b.lat,
    lng: b.lng,
    reviews: b.reviews,
    categories: b.categories,
    minPriceCents: b.services.length > 0 ? Math.min(...b.services.map((s) => s.priceCents)) : null,
    currency: b.services[0]?.currency ?? "VND",
  }));
}

/** Countries that have at least one approved salon, most salons first. */
export async function countriesWithSalons(): Promise<string[]> {
  const rows = await prisma.business.groupBy({
    by: ["country"],
    where: { status: "APPROVED", isDemo: false },
    _count: true,
    orderBy: { _count: { country: "desc" } },
  });
  return rows.map((r) => r.country);
}

/** Cities that actually have approved salons — for "browse by city" links. */
export async function citiesWithSalons(category?: string, country?: string | null) {
  const rows = await prisma.business.groupBy({
    by: ["city"],
    where: {
      status: "APPROVED",
      isDemo: false,
      city: { not: null },
      ...(country ? { country } : {}),
      ...(category ? { categories: { some: { category: { slug: category } } } } : {}),
    },
    _count: true,
    orderBy: { _count: { city: "desc" } },
    take: 12,
  });
  return rows.filter((r) => r.city && r.city.trim()).map((r) => r.city as string);
}
