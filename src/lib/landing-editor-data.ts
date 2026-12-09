import { prisma } from "@/lib/prisma";
import { isSiteDesign } from "@/lib/site-designs";
import { isSiteTheme } from "@/lib/site-theme";
import type { LandingData } from "@/components/landing-editor";
import type { LandingLayout } from "@/components/landing-section-card";

/** The salon's landing page (its website) and the data the editor needs.
 * Shared by the landing page editor and "My website" (website templates). */
export async function loadLandingEditor(businessId: string) {
  const [landing, services, staff, reviews] = await Promise.all([
    prisma.landingPage.upsert({
      where: { businessId },
      update: {},
      create: { businessId },
      include: {
        highlights: { orderBy: [{ sortOrder: "asc" }, { id: "asc" }] },
        images: { select: { slot: true, updatedAt: true } },
      },
    }),
    prisma.service.count({ where: { businessId, active: true } }),
    prisma.staff.count({ where: { businessId, active: true } }),
    prisma.review.count({ where: { businessId, status: "APPROVED", comment: { not: null } } }),
  ]);
  const imageUrl = (slot: string) => {
    const img = landing.images.find((i) => i.slot === slot);
    return img ? `/api/landing-image/${landing.id}/${slot}?v=${img.updatedAt.getTime()}` : null;
  };

  const data: LandingData = {
    id: landing.id,
    theme: isSiteTheme(landing.theme) ? landing.theme : "ROSE",
    design: isSiteDesign(landing.design) ? landing.design : "CLASSIC",
    heroLayout: landing.heroLayout as LandingLayout,
    heroEyebrow: landing.heroEyebrow,
    heroTitle: landing.heroTitle,
    heroText: landing.heroText,
    heroButtonLabel: landing.heroButtonLabel,
    heroButtonTarget: landing.heroButtonTarget as "BOOKING" | "URL",
    heroButtonUrl: landing.heroButtonUrl,
    introEnabled: landing.introEnabled,
    introLayout: landing.introLayout as LandingLayout,
    introTitle: landing.introTitle,
    introText: landing.introText,
    introButtonLabel: landing.introButtonLabel,
    introButtonTarget: landing.introButtonTarget as "BOOKING" | "URL",
    introButtonUrl: landing.introButtonUrl,
    highlightsEnabled: landing.highlightsEnabled,
    highlightsTitle: landing.highlightsTitle,
    servicesEnabled: landing.servicesEnabled,
    servicesTitle: landing.servicesTitle,
    teamEnabled: landing.teamEnabled,
    reviewsEnabled: landing.reviewsEnabled,
    galleryEnabled: landing.galleryEnabled,
    galleryTitle: landing.galleryTitle,
    heroImageUrl: imageUrl("hero"),
    heroSlideUrls: [0, 1, 2, 3, 4].map((i) => imageUrl(`hero-slide-${i}`)),
    introImageUrl: imageUrl("intro"),
    galleryUrls: Array.from({ length: 8 }, (_, i) => imageUrl(`gallery-${i}`)),
    highlights: landing.highlights.map((h) => ({
      id: h.id,
      title: h.title,
      description: h.description,
      buttonLabel: h.buttonLabel,
      buttonTarget: h.buttonTarget as "BOOKING" | "URL",
      buttonUrl: h.buttonUrl,
      imageUrl: imageUrl(h.id),
    })),
    counts: { services, staff, reviews },
  };
  return { landing, data };
}
