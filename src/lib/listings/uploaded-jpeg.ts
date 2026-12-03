export const MAX_PHOTO = 4 * 1024 * 1024;

/** The bytes of a photo sent by shrinkPhoto(), or null when it isn't a JPEG of a sane size. */
export async function uploadedJpeg(file: Blob): Promise<Buffer<ArrayBuffer> | null> {
  if (file.size > MAX_PHOTO) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  return bytes.subarray(0, 3).toString("hex") === "ffd8ff" ? bytes : null;
}
