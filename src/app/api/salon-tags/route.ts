import { SALON_ADS_PAGES, loadSalonAds, salonExists, type SalonAdsPage } from "@/lib/salon-ads";

/** The page inside the hidden frame of <SalonAds>: loads one salon's Meta Pixel and Google tag.
 * The page opens it only after the visitor's yes, and from another origin (salonTagsOrigin), so
 * its private address (a card's token, a friend's link) stays out of the ad networks' reach. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const id = q.get("b") ?? "";
  const from = q.get("from") as SalonAdsPage;
  const s = /^[a-z0-9]{10,40}$/i.test(id) && SALON_ADS_PAGES.includes(from) && (await salonExists(id)) ? await loadSalonAds(id) : null;
  if (!s?.on || (!s.meta && !s.google.length)) return new Response("", { status: 404, headers: { "Cache-Control": "no-store" } });
  // s holds only checked ids (cleanSalonAds); `from` and `id` are checked above.
  const js = `(function(){
var add=function(u){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s);};
var from=${JSON.stringify(from)},meta=${JSON.stringify(s.meta)},google=${JSON.stringify(s.google)};
if(meta){var n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
add('https://connect.facebook.net/en_US/fbevents.js');fbq('init',meta);fbq('track','PageView');fbq('track','ViewContent',{content_name:from,content_category:'varaaai'});}
if(google.length){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});gtag('js',new Date());
google.forEach(function(g){gtag('config',g)});gtag('event','varaaai_link_open',{link_type:from});add('https://www.googletagmanager.com/gtag/js?id='+google[0]);}
window.addEventListener('message',function(e){if(e.source!==window.parent||!e.data||e.data.type!=='salon-booked')return;
var v=Number(e.data.value)||0,c=String(e.data.currency||'EUR').slice(0,3);
if(meta)fbq('track','Schedule',{value:v,currency:c});if(google.length)gtag('event','booking_created',{value:v,currency:c});});
})();`;
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Salon</title><script>${js}</script></head><body></body></html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "origin" },
  });
}
