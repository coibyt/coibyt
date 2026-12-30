/** Where a salon came from, in words for the admin. */
import { prisma } from "@/lib/prisma";

const NAMES: Record<string, string> = {
  google: "Google (tìm kiếm)",
  "google-ads": "Quảng cáo Google",
  bing: "Bing",
  facebook: "Facebook",
  fb: "Facebook",
  instagram: "Instagram",
  ig: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  zalo: "Zalo",
  ai: "Trợ lý AI (ChatGPT, Claude…)",
  direct: "Vào thẳng web",
  website: "Từ website khác",
  unknown: "Không rõ",
};
export const sourceName = (source: string) => NAMES[source] ?? source;

export const VIA_NAMES: Record<string, string> = { claim: "Nhận trang tiệm trong danh bạ",
  quick: "Form nhanh ở trang chủ salon",
  form: "Form đăng ký đầy đủ",
  signed_in: "Có tài khoản trước, rồi mở salon",
};

/** For salons registered before sources were saved: the quick form counted its
 * success at the same moment, with the ad's name. Null when nothing, or more
 * than one sign-up, was counted around then. */
export async function guessedSource(createdAt: Date) {
  const hits = await prisma.toolEvent.findMany({
    where: { tool: "business_signup", event: { startsWith: "success" }, createdAt: { gte: new Date(+createdAt - 5_000), lte: new Date(+createdAt + 45_000) } },
    select: { event: true },
    take: 2,
  });
  if (hits.length !== 1) return null;
  return { ad: hits[0].event.split(":")[1] ?? null };
}
