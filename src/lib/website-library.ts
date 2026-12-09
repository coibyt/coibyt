import { existsSync } from "node:fs";
import { join } from "node:path";
import { prisma } from "@/lib/prisma";
import { LIBRARY_GROUP } from "@/lib/website-library-groups";

/** Complete demo websites (salons flagged isDemo with a published landing
 * page) that a salon can copy as a starting point. */
export type LibraryWebsite = {
  slug: string;
  name: string;
  city: string | null;
  locale: string;
  currency: string;
  heroImage: string | null;
  /** A screenshot of the demo's home page, in public/website-previews. */
  preview: string | null;
  /** The demo's service groups, e.g. "Nối mi", "Nail". */
  kinds: string[];
  /** Library shelf it is shown on (LIBRARY_CATEGORIES). */
  category: LibraryCategory;
  services: number;
  products: number;
  offers: number;
};

/** Shelves of the template library, in display order. */
export const LIBRARY_CATEGORIES = ["hair", "nails", "beauty", "spa", "health", "fitness", "sports", "dining", "pets", "home", "education", "consulting", "workshop", "auto", "creative", "fashion", "other"] as const;
export type LibraryCategory = (typeof LIBRARY_CATEGORIES)[number];

// Demo websites by slug prefix (each has a Finnish-city and a Vietnamese twin).
const CATEGORY_BY_PREFIX: [string, LibraryCategory][] = [
  ["velvet-hair-atelier", "hair"],
  ["iron-oak-barbers", "hair"],
  ["pearl-nail-studio", "nails"],
  ["lily-nails", "nails"],
  ["aurelia-beauty", "beauty"],
  ["lumi-brow-lip-studio", "beauty"],
  ["glow-lab-beauty", "beauty"],
  ["silk-wax-laser", "beauty"],
  ["rose-bridal-makeup", "beauty"],
  ["black-lotus-tattoo", "beauty"],
  ["kumo-head-spa", "spa"],
  ["sen-vang-massage", "spa"],
  ["lumiere-spa", "spa"],
  ["bright-smile-dental", "health"],
  ["harmony-acupuncture", "health"],
  ["motion-physio", "health"],
  ["nordlys-clinic", "health"],
  ["calm-mind-therapy", "health"],
  ["green-plate-nutrition", "health"],
  ["vitacheck-home-lab", "health"],
  ["little-bloom", "health"],
  ["forge-personal-training", "fitness"],
  ["smash-point-courts", "sports"],
  ["still-flow-yoga", "fitness"],
  ["iron-fist-boxing", "fitness"],
  ["pulse-dance-studio", "fitness"],
  ["fairway-golf-padel", "sports"],
  ["blue-lane-swim-school", "sports"],
  ["kind-paws-vet", "pets"],
  ["good-boy-dog-school", "pets"],
  ["olive-ember-bistro", "dining"],
  ["happy-paws-pet-spa", "pets"],
  ["paw-market", "pets"],
  ["sparkle-home-cleaning", "home"],
  ["bella-beauty-academy", "education"],
  ["nordic-pathway", "consulting"],
  ["clay-wick-workshop", "workshop"],
  ["gloss-garage", "auto"],
  ["lumen-photo-studio", "creative"],
  ["aurum-accessories", "fashion"],
  ["flutter-lash-studio", "beauty"],
  ["clarity-skin-clinic", "beauty"],
  ["cozy-tails-pet-hotel", "pets"],
  ["torque-auto-service", "auto"],
  ["fixpoint-repair", "auto"],
  ["coolfix-home", "home"],
  ["maison-blanche-bridal", "fashion"],
  ["thread-needle-tailor", "fashion"],
  ["lingo-bridge", "education"],
  ["echo-lounge-karaoke", "dining"],
];

export function libraryCategory(slug: string): LibraryCategory {
  return CATEGORY_BY_PREFIX.find(([prefix]) => slug.startsWith(prefix))?.[1] ?? "other";
}

const VERTICAL_GROUP: Record<string, string> = { DINING: "dining", COURTS: "sports", PET_HOTEL: "pets", CLASSES: "learning", AT_HOME: "home" };

/**
 * The salon's broad industry for the template library (LIBRARY_GROUP), or
 * null when unknown: its VaraaAi Life sector, else the template its
 * services came from (matched by service names), else beauty when it has
 * a beauty category.
 */
export async function salonLibraryGroup(businessId: string, library: LibraryWebsite[]): Promise<string | null> {
  const b = await prisma.business.findUnique({
    where: { id: businessId },
    select: { vertical: true, services: { where: { active: true }, select: { name: true } }, _count: { select: { categories: true } } },
  });
  if (!b) return null;
  if (VERTICAL_GROUP[b.vertical]) return VERTICAL_GROUP[b.vertical];
  const own = new Set(b.services.map((s) => s.name.trim().toLowerCase()));
  if (own.size) {
    const demos = await prisma.service.findMany({
      where: { business: { isDemo: true, slug: { in: library.map((w) => w.slug) } }, active: true },
      select: { name: true, business: { select: { slug: true } } },
    });
    const hits = new Map<string, number>();
    for (const d of demos) if (own.has(d.name.trim().toLowerCase())) hits.set(d.business.slug, (hits.get(d.business.slug) ?? 0) + 1);
    const best = [...hits.entries()].sort((x, y) => y[1] - x[1])[0];
    if (best && best[1] >= 2) return LIBRARY_GROUP[libraryCategory(best[0])] ?? null;
  }
  return b._count.categories > 0 ? "beauty" : null;
}

function hasPreview(slug: string) {
  try {
    return existsSync(join(process.cwd(), "public", "website-previews", `${slug}.jpg`));
  } catch {
    return false;
  }
}

export async function listLibraryWebsites(): Promise<LibraryWebsite[]> {
  const demos = await prisma.business.findMany({
    where: { isDemo: true, landingPage: { published: true } },
    orderBy: { createdAt: "asc" },
    select: {
      slug: true,
      name: true,
      city: true,
      defaultLocale: true,
      defaultCurrency: true,
      landingPage: { select: { id: true, images: { select: { slot: true, updatedAt: true } } } },
      serviceGroups: { where: { services: { some: { active: true } } }, orderBy: { sortOrder: "asc" }, select: { name: true } },
      _count: { select: { services: { where: { active: true } }, products: { where: { active: true } }, offerPages: true } },
    },
  });
  return demos.map((d) => {
    const imgs = d.landingPage?.images ?? [];
    const hero = imgs.find((i) => i.slot === "hero-slide-0") ?? imgs.find((i) => i.slot === "hero") ?? imgs[0];
    return {
      slug: d.slug,
      name: d.name,
      city: d.city,
      locale: d.defaultLocale,
      currency: d.defaultCurrency,
      heroImage: hero && d.landingPage ? `/api/landing-image/${d.landingPage.id}/${hero.slot}?v=${hero.updatedAt.getTime()}` : null,
      preview: hasPreview(d.slug) ? `/website-previews/${d.slug}.jpg` : null,
      kinds: d.serviceGroups.map((g) => g.name),
      category: libraryCategory(d.slug),
      services: d._count.services,
      products: d._count.products,
      offers: d._count.offerPages,
    };
  });
}

export type LibraryParts = {
  design: boolean; // colours and layout
  texts: boolean; // hero, intro, highlight and section texts
  photos: boolean; // website photos (empty slots only, unless replacePhotos)
  replacePhotos: boolean;
  services: boolean;
  products: boolean;
  offers: boolean; // copied as drafts
};

export type LibraryResult = { photos: number; services: number; products: number; offers: number; skipped: number };

const TEXT_FIELDS = [
  "heroEyebrow",
  "heroTitle",
  "heroText",
  "heroButtonLabel",
  "introTitle",
  "introText",
  "introButtonLabel",
  "highlightsTitle",
  "servicesTitle",
  "galleryTitle",
] as const;

/** Copies the chosen parts of a demo website into the salon's account.
 * Nothing the salon already has is deleted: services, groups and products
 * with the same name are skipped, photos only fill empty slots unless the
 * owner asks to replace them, and offers arrive unpublished. */
export async function applyLibraryWebsite(businessId: string, demoSlug: string, parts: LibraryParts): Promise<LibraryResult> {
  const demo = await prisma.business.findFirst({
    where: { slug: demoSlug, isDemo: true },
    select: {
      id: true,
      slug: true,
      name: true,
      city: true,
      defaultCurrency: true,
      landingPage: { include: { highlights: { orderBy: [{ sortOrder: "asc" }, { id: "asc" }] } } },
    },
  });
  if (!demo?.landingPage) throw new Error("NOT_FOUND");
  const salon = await prisma.business.findUniqueOrThrow({
    where: { id: businessId },
    select: { slug: true, name: true, city: true, defaultCurrency: true },
  });
  const sameCurrency = demo.defaultCurrency === salon.defaultCurrency;
  const result: LibraryResult = { photos: 0, services: 0, products: 0, offers: 0, skipped: 0 };

  // The demo's own name and city become the salon's.
  const swaps: [string, string][] = [[demo.name, salon.name]];
  const short = demo.name.split(" ")[0];
  if (short && short.length > 3) swaps.push([short, salon.name]);
  if (demo.city && salon.city) swaps.push([demo.city, salon.city]);
  const fix = (v: string | null | undefined): string | null => {
    if (v == null) return null;
    let out = v.split(`/site/${demo.slug}`).join(`/site/${salon.slug}`);
    for (const [a, b] of swaps) out = out.split(a).join(b);
    return out;
  };
  const fixDeep = (v: unknown): unknown =>
    typeof v === "string" ? fix(v) : Array.isArray(v) ? v.map(fixDeep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fixDeep(x)])) : v;

  const src = demo.landingPage;
  const landing = await prisma.landingPage.upsert({
    where: { businessId },
    update: {},
    create: { businessId },
    include: { images: { select: { slot: true } } },
  });

  // Design and texts
  const data: Record<string, unknown> = {};
  if (parts.design) {
    Object.assign(data, { theme: src.theme, design: src.design, heroLayout: src.heroLayout, introLayout: src.introLayout });
  }
  if (parts.texts) {
    for (const f of TEXT_FIELDS) data[f] = fix(src[f]);
    Object.assign(data, {
      heroButtonTarget: src.heroButtonTarget,
      heroButtonUrl: fix(src.heroButtonUrl),
      introEnabled: src.introEnabled,
      introButtonTarget: src.introButtonTarget,
      introButtonUrl: fix(src.introButtonUrl),
      highlightsEnabled: src.highlightsEnabled,
      servicesEnabled: src.servicesEnabled,
      teamEnabled: src.teamEnabled,
      reviewsEnabled: src.reviewsEnabled,
      galleryEnabled: src.galleryEnabled,
    });
  }
  if (Object.keys(data).length) await prisma.landingPage.update({ where: { id: landing.id }, data });

  const have = new Set(landing.images.map((i) => i.slot));
  const copyImage = async (fromSlot: string, toSlot: string) => {
    if (have.has(toSlot) && !parts.replacePhotos) return;
    const img = await prisma.landingImage.findUnique({ where: { landingPageId_slot: { landingPageId: src.id, slot: fromSlot } } });
    if (!img) return;
    await prisma.landingImage.upsert({
      where: { landingPageId_slot: { landingPageId: landing.id, slot: toSlot } },
      update: { data: img.data, mimeType: img.mimeType },
      create: { landingPageId: landing.id, slot: toSlot, data: img.data, mimeType: img.mimeType },
    });
    result.photos++;
  };

  if (parts.texts) {
    // Highlights are replaced as a set; their photos travel with them.
    const old = await prisma.landingHighlight.findMany({ where: { landingPageId: landing.id }, select: { id: true } });
    await prisma.landingImage.deleteMany({ where: { landingPageId: landing.id, slot: { in: old.map((h) => h.id) } } });
    await prisma.landingHighlight.deleteMany({ where: { landingPageId: landing.id } });
    for (const h of src.highlights) {
      const nh = await prisma.landingHighlight.create({
        data: {
          landingPageId: landing.id,
          sortOrder: h.sortOrder,
          title: fix(h.title) ?? "",
          description: fix(h.description),
          buttonLabel: fix(h.buttonLabel),
          buttonTarget: h.buttonTarget,
          buttonUrl: fix(h.buttonUrl),
        },
      });
      if (parts.photos) await copyImage(h.id, nh.id);
    }
  }

  if (parts.photos) {
    const slots = await prisma.landingImage.findMany({ where: { landingPageId: src.id }, select: { slot: true } });
    const highlightIds = new Set(src.highlights.map((h) => h.id));
    const own = slots.map((s) => s.slot).filter((s) => !highlightIds.has(s));
    // A salon with its own hero photo keeps it: the demo's slideshow would
    // otherwise sit in front of it.
    const ownHero = [...have].some((s) => s === "hero" || s.startsWith("hero-slide-"));
    for (const slot of own) {
      if (!parts.replacePhotos && ownHero && (slot === "hero" || slot.startsWith("hero-slide-"))) continue;
      await copyImage(slot, slot);
    }
  }

  // Services, matched by name so nothing is doubled.
  const serviceIdByName = new Map<string, string>();
  const key = (s: string) => s.trim().toLowerCase();
  const existing = await prisma.service.findMany({ where: { businessId }, select: { id: true, name: true } });
  for (const s of existing) serviceIdByName.set(key(s.name), s.id);

  if (parts.services && sameCurrency) {
    const groups = await prisma.serviceGroup.findMany({ where: { businessId: demo.id }, orderBy: { sortOrder: "asc" } });
    const ownGroups = await prisma.serviceGroup.findMany({ where: { businessId }, select: { id: true, name: true, sortOrder: true } });
    const groupByName = new Map(ownGroups.map((g) => [key(g.name), g.id]));
    let groupOrder = ownGroups.reduce((m, g) => Math.max(m, g.sortOrder + 1), 0);
    const groupMap = new Map<string, string>();
    for (const g of groups) {
      let id = groupByName.get(key(g.name));
      if (!id) id = (await prisma.serviceGroup.create({ data: { businessId, name: g.name, sortOrder: groupOrder++ } })).id;
      groupMap.set(g.id, id);
    }
    const last = await prisma.service.aggregate({ where: { businessId }, _max: { sortOrder: true } });
    let order = (last._max.sortOrder ?? -1) + 1;
    const services = await prisma.service.findMany({
      where: { businessId: demo.id, active: true },
      orderBy: { sortOrder: "asc" },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        resources: { select: { resource: { select: { name: true, kind: true, capacity: true } } } },
        classSchedules: { where: { active: true }, select: { weekday: true, startMinute: true } },
      },
    });
    // VaraaAi Life templates (tables, courts, pet hotel, classes, at-home):
    // the salon gets the same kind of business and the same booking modes,
    // so the copied services can be booked right away.
    const lifeDemo = await prisma.business.findUnique({ where: { id: demo.id }, select: { vertical: true } });
    if (lifeDemo && lifeDemo.vertical !== "BEAUTY") {
      await prisma.business.updateMany({ where: { id: businessId, vertical: "BEAUTY" }, data: { vertical: lifeDemo.vertical } });
    }
    const resourceIdByName = new Map(
      (await prisma.resource.findMany({ where: { businessId }, select: { id: true, name: true } })).map((r) => [key(r.name), r.id]),
    );
    for (const s of services) {
      if (serviceIdByName.has(key(s.name))) {
        result.skipped++;
        continue;
      }
      const ns = await prisma.service.create({
        data: {
          businessId,
          groupId: s.groupId ? groupMap.get(s.groupId) ?? null : null,
          categoryId: s.categoryId,
          name: s.name,
          description: fix(s.description),
          durationMin: s.durationMin,
          bufferMin: s.bufferMin,
          priceCents: s.priceCents,
          currency: salon.defaultCurrency,
          sortOrder: order++,
          bookingMode: s.bookingMode,
          capacity: s.capacity,
          maxPartySize: s.maxPartySize,
          atCustomerAddress: s.atCustomerAddress,
          images: { create: s.images.map((i) => ({ imageData: i.imageData, imageMimeType: i.imageMimeType, sortOrder: i.sortOrder })) },
        },
      });
      for (const { resource } of s.resources) {
        let rid = resourceIdByName.get(key(resource.name));
        if (!rid) {
          rid = (await prisma.resource.create({ data: { businessId, name: resource.name, kind: resource.kind, capacity: resource.capacity, sortOrder: resourceIdByName.size } })).id;
          resourceIdByName.set(key(resource.name), rid);
        }
        await prisma.resourceService.create({ data: { resourceId: rid, serviceId: ns.id } });
      }
      if (s.classSchedules.length) {
        await prisma.classSchedule.createMany({ data: s.classSchedules.map((c) => ({ businessId, serviceId: ns.id, weekday: c.weekday, startMinute: c.startMinute })) });
      }
      serviceIdByName.set(key(s.name), ns.id);
      result.services++;
    }
  }

  if (parts.products && sameCurrency) {
    const groups = await prisma.productGroup.findMany({ where: { businessId: demo.id }, orderBy: { sortOrder: "asc" } });
    const ownGroups = await prisma.productGroup.findMany({ where: { businessId }, select: { id: true, name: true, sortOrder: true } });
    const groupByName = new Map(ownGroups.map((g) => [key(g.name), g.id]));
    let groupOrder = ownGroups.reduce((m, g) => Math.max(m, g.sortOrder + 1), 0);
    const groupMap = new Map<string, string>();
    for (const g of groups) {
      let id = groupByName.get(key(g.name));
      if (!id) id = (await prisma.productGroup.create({ data: { businessId, name: g.name, sortOrder: groupOrder++ } })).id;
      groupMap.set(g.id, id);
    }
    const ownNames = new Set((await prisma.product.findMany({ where: { businessId }, select: { name: true } })).map((p) => key(p.name)));
    const last = await prisma.product.aggregate({ where: { businessId }, _max: { sortOrder: true } });
    let order = (last._max.sortOrder ?? -1) + 1;
    const products = await prisma.product.findMany({ where: { businessId: demo.id, active: true }, orderBy: { sortOrder: "asc" }, select: { id: true } });
    for (const { id } of products) {
      const p = await prisma.product.findUniqueOrThrow({ where: { id }, include: { images: { orderBy: { sortOrder: "asc" } } } });
      const name = fix(p.name) ?? p.name;
      if (ownNames.has(key(name))) {
        result.skipped++;
        continue;
      }
      await prisma.product.create({
        data: {
          businessId,
          groupId: p.groupId ? groupMap.get(p.groupId) ?? null : null,
          name,
          brand: p.brand && swaps.some(([a]) => p.brand === a) ? null : p.brand,
          description: fix(p.description),
          priceCents: p.priceCents,
          compareAtCents: p.compareAtCents,
          currency: salon.defaultCurrency,
          featured: p.featured,
          sortOrder: order++,
          images: { create: p.images.map((i) => ({ imageData: i.imageData, imageMimeType: i.imageMimeType, sortOrder: i.sortOrder })) },
        },
      });
      result.products++;
    }
  }

  if (parts.offers && sameCurrency) {
    const demoServices = new Map((await prisma.service.findMany({ where: { businessId: demo.id }, select: { id: true, name: true } })).map((s) => [s.id, s.name]));
    const slugs = new Set((await prisma.offerPage.findMany({ where: { businessId }, select: { slug: true } })).map((o) => o.slug));
    const offers = await prisma.offerPage.findMany({ where: { businessId: demo.id }, orderBy: { createdAt: "asc" }, select: { id: true } });
    for (const { id } of offers) {
      const o = await prisma.offerPage.findUniqueOrThrow({ where: { id }, include: { image: true } });
      let slug = o.slug;
      for (let n = 2; slugs.has(slug); n++) slug = `${o.slug}-${n}`.slice(0, 80);
      slugs.add(slug);
      const name = o.serviceId ? demoServices.get(o.serviceId) : undefined;
      const days = o.endsAt ? Math.max(7, Math.round((o.endsAt.getTime() - o.createdAt.getTime()) / 864e5)) : null;
      await prisma.offerPage.create({
        data: {
          businessId,
          slug,
          published: false,
          template: o.template,
          theme: o.theme,
          serviceId: name ? serviceIdByName.get(key(name)) ?? null : null,
          discountPercent: o.discountPercent,
          endsAt: days ? new Date(Date.now() + days * 864e5) : null,
          defaultLocale: o.defaultLocale,
          content: fixDeep(o.content) as object,
          ...(o.image ? { image: { create: { data: o.image.data, mimeType: o.image.mimeType } } } : {}),
        },
      });
      result.offers++;
    }
  }

  return result;
}
