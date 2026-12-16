import { createHmac } from "node:crypto";

/** The locked videos live under a folder nobody can guess once they have been moved (scripts/paid-videos.ts). */
export const protectedSrc = (src: string, videoKey: string | null) =>
  videoKey ? src.replace(/\/academy\/(.+)$/, (_, file: string) => `/hoc/${createHmac("sha256", videoKey).update(file).digest("hex").slice(0, 24)}/${file.split("/").pop()}`) : src;
