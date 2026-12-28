// IndexNow (indexnow.org): tells Bing, Yandex, Seznam and Naver which pages are
// new or changed, so they need not wait for their next crawl. Google does not
// take part; it reads the sitemap. The key is public by design: the engines
// fetch /<key>.txt (public/) to check that the sender owns the site.
import sitemap from "@/app/sitemap";
import { salonPageEntries } from "@/lib/listings/sitemap";
import { prisma } from "@/lib/prisma";
import { REGION_LIST } from "@/lib/restaurants/regions";
import { regionSitemapXml } from "@/lib/restaurants/sitemap";

export const INDEXNOW_KEY = "cb43465eadd2561f56669c02f6540551";
const HOST = "varaaai.com";
const SETTING = "indexNowSince";
const DAY = 24 * 60 * 60 * 1000;

/** POSTs the URLs (https://varaaai.com/… only), 10,000 a request as the protocol allows. */
export async function submitToIndexNow(urls: string[]) {
  let sent = 0;
  for (let i = 0; i < urls.length; i += 10000) {
    const urlList = urls.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList }),
    });
    // 200 = taken, 202 = taken, key not checked yet.
    if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow ${res.status}`);
    sent += urlList.length;
  }
  return sent;
}

/** The restaurant guide of the countries with a sitemap file of their own, when their data is from
 * the day of the last run or later. Their date has no time of day, so the last day may go out twice. */
async function changedRegionPages(since: Date) {
  const urls: string[] = [];
  for (const region of REGION_LIST) {
    if (!region.path || region.day < since.toISOString().slice(0, 10)) continue;
    for (const m of (await regionSitemapXml(region)).matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1].replace(/&amp;/g, "&"));
  }
  return urls;
}

/**
 * Once a day (called from the reminders cron): sends the sitemap pages whose
 * date is newer than the last run. The first run only looks one day back —
 * the whole site was sent by hand (scripts/indexnow.mjs) when this was set up.
 */
export async function submitChangedPages(now = new Date()) {
  if (process.env.NODE_ENV !== "production") return 0;
  const row = await prisma.platformSetting.findUnique({ where: { key: SETTING } });
  const last = row ? new Date(row.value) : null;
  if (last && !Number.isNaN(last.getTime()) && now.getTime() - last.getTime() < DAY) return 0;
  const since = last && !Number.isNaN(last.getTime()) ? last : new Date(now.getTime() - DAY);
  // Saved before the work, so a slow or failing run is not repeated every few minutes.
  const value = now.toISOString();
  await prisma.platformSetting.upsert({ where: { key: SETTING }, update: { value }, create: { key: SETTING, value } });
  const urls = [...(await sitemap()), ...(await salonPageEntries())]
    .filter((e) => e.lastModified && new Date(e.lastModified).getTime() > since.getTime() && e.url.startsWith(`https://${HOST}/`))
    .map((e) => e.url)
    .concat(await changedRegionPages(since));
  return urls.length ? submitToIndexNow([...new Set(urls)]) : 0;
}
