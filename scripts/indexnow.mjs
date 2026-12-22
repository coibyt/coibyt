// Sends every page of the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver).
// For the first submission or after a change to all pages; day-to-day changes go
// out from the reminders cron (src/lib/indexnow.ts).   node scripts/indexnow.mjs
const KEY = "cb43465eadd2561f56669c02f6540551";
const HOST = "varaaai.com";
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&")))].filter((u) => u.startsWith(`https://${HOST}/`) || u === `https://${HOST}`);
console.log("pages", urls.length);
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(i, urlList.length, res.status, (await res.text()).slice(0, 200));
}
