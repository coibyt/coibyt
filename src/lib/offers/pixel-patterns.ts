/** Pixel ids are written into the page's scripts, so only the exact shapes
 * the ad networks use get through — never free text. */
export const PIXEL_PATTERNS = {
  metaPixelId: /^\d{6,20}$/,
  tiktokPixelId: /^[A-Z0-9]{10,32}$/i,
  googleAdsId: /^AW-\d{6,15}$/,
  googleAdsLabel: /^[\w-]{3,60}$/,
} as const;
