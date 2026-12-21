/** Pictures and short videos a salon picks for friends' invites, one per kind of service, for
 * services without their own photo. Addresses on the web (often the salon's own website),
 * kept with the platform settings, one row per salon (media-server.ts). No server code here:
 * the owner's editor uses it too. */
export const MEDIA_KINDS = ["nails", "feet", "lashes", "brows", "salon"] as const;
export type MediaKind = (typeof MEDIA_KINDS)[number];
export type ShareMedia = Partial<Record<MediaKind, { image?: string; video?: string }>>;

/** Which kind a service is, from words in its name (Finnish, English, Vietnamese). */
export function mediaKindOf(name: string): MediaKind {
  const n = name.toLowerCase();
  if (/kulm|brow|lông mày|chân mày/.test(n)) return "brows";
  if (/varpa|jalka|pedi|toe|foot|feet|móng chân/.test(n)) return "feet";
  if (/rips|lash|nối mi|uốn mi/.test(n)) return "lashes";
  if (/kyn|geel|lakk|manik|käsi|nail|gel|móng/.test(n)) return "nails";
  return "salon";
}

const url = (raw: unknown, video: boolean) => {
  if (typeof raw !== "string") return undefined;
  const v = raw.trim().slice(0, 500);
  if (!/^https:\/\/[^\s"'<>]+$/.test(v)) return undefined;
  // A video is an .mp4/.webm file or a YouTube link; anything else would not play here.
  if (video && !/\.(mp4|webm)(\?|$)|youtube\.com\/|youtu\.be\//i.test(v)) return undefined;
  return v;
};

export function cleanMedia(raw: unknown): ShareMedia {
  const out: ShareMedia = {};
  if (!raw || typeof raw !== "object") return out;
  for (const k of MEDIA_KINDS) {
    const r = (raw as Record<string, unknown>)[k];
    if (!r || typeof r !== "object") continue;
    const image = url((r as Record<string, unknown>).image, false);
    const video = url((r as Record<string, unknown>).video, true);
    if (image || video) out[k] = { ...(image ? { image } : {}), ...(video ? { video } : {}) };
  }
  return out;
}

/** The picture and video for a service: its own photo first, then the salon's pick for its kind,
 * then the salon's general pick. */
export function pickMedia(media: ShareMedia, serviceName: string | null | undefined) {
  const kind = serviceName ? media[mediaKindOf(serviceName)] : undefined;
  return { image: kind?.image ?? media.salon?.image ?? null, video: kind?.video ?? media.salon?.video ?? null };
}

export const youTubeId = (u: string) => u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/)?.[1] ?? null;
