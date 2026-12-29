// Videos from the YouTube channel that a restaurant or store names on its own website: the newest ones
// that YouTube lets other sites show. Data: src/content/shop-videos.json, by the id of the place.
import data from "@/content/shop-videos.json";

export interface ShopVideos {
  /** Address of the channel. */
  url: string;
  name: string;
  /** [YouTube id, title], newest first. */
  videos: [string, string][];
}
export const shopVideos = (id: string): ShopVideos | null => (data as unknown as Record<string, ShopVideos>)[id] ?? null;
