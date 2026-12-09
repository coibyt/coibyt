/** Home page designs of a salon's public website (LandingPage.design). Every
 * design but CLASSIC renders from the same data (SereneHomeProps). */
export const SITE_DESIGNS = ["CLASSIC", "SERENE", "ATELIER", "GLOSS", "BARBER", "ZEN", "ORIENT", "STUDIO", "PLAYFUL", "SHOP", "CLINIC", "PRO", "SPORT", "MAGAZINE", "BRUTAL", "NEON", "BENTO", "WAVE", "SPLIT", "COLLAGE"] as const;
export type SiteDesign = (typeof SITE_DESIGNS)[number];

export function isSiteDesign(v: unknown): v is SiteDesign {
  return typeof v === "string" && (SITE_DESIGNS as readonly string[]).includes(v);
}
