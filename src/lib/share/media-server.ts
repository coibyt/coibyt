import { cleanMedia, type ShareMedia } from "@/lib/share/media";
import { saveSharedSetting, sharedSetting } from "@/lib/share/server";

const mediaKey = (businessId: string) => `shareMedia:${businessId}`;

export async function loadShareMedia(businessId: string): Promise<ShareMedia> {
  const row = await sharedSetting(mediaKey, businessId);
  try {
    return row ? cleanMedia(JSON.parse(row.value)) : {};
  } catch {
    return {};
  }
}

export async function saveShareMedia(businessId: string, raw: unknown): Promise<ShareMedia> {
  const media = cleanMedia(raw);
  await saveSharedSetting(mediaKey, businessId, media);
  return media;
}
