// Videos from the YouTube channel a directory salon names on its own website
// (tools: C:/Hiep/varaaai-seo/youtube-salons), by listing id.
import data from "@/content/salon-videos.json";
import type { ShopVideos } from "@/lib/shop-videos";

export const salonVideos = (id: string): ShopVideos | null => (data as unknown as Record<string, ShopVideos>)[id] ?? null;
