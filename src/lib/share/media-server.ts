import { prisma } from "@/lib/prisma";
import { cleanMedia, type ShareMedia } from "@/lib/share/media";

const mediaKey = (businessId: string) => `shareMedia:${businessId}`;

export async function loadShareMedia(businessId: string): Promise<ShareMedia> {
  const row = await prisma.platformSetting.findUnique({ where: { key: mediaKey(businessId) } });
  try {
    return row ? cleanMedia(JSON.parse(row.value)) : {};
  } catch {
    return {};
  }
}

export async function saveShareMedia(businessId: string, raw: unknown): Promise<ShareMedia> {
  const media = cleanMedia(raw);
  const key = mediaKey(businessId);
  if (!Object.keys(media).length) await prisma.platformSetting.deleteMany({ where: { key } });
  else await prisma.platformSetting.upsert({ where: { key }, update: { value: JSON.stringify(media) }, create: { key, value: JSON.stringify(media) } });
  return media;
}
