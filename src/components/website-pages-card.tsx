import { ExternalLink, FileText, PenLine } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { WebsiteSettingsLinks } from "@/components/website-settings-links";
import { SITE_PAGE_EDITORS, editHref, pageLabel, type SiteEditPage } from "@/lib/site-page-editors";

const T = {
  vi: ["Các trang trên website", "Chọn trang muốn sửa. Sửa xong bấm “Quay lại website” để xem ngay kết quả.", "Xem", "Sửa", "Sửa trực tiếp"],
  en: ["Pages of your website", "Pick a page to edit. When you're done, tap “Back to website” to see it right away.", "View", "Edit", "Edit on page"],
  fi: ["Sivustosi sivut", "Valitse muokattava sivu. Kun olet valmis, napauta “Takaisin sivustolle” ja näet tuloksen heti.", "Näytä", "Muokkaa", "Muokkaa sivulla"],
};

/** "My website" in the dashboard: every page of the salon's website with
 * View (opens it) and Edit (opens the place where that page's content lives,
 * with a way back to the page). The home page is edited right on the page. */
export async function WebsitePagesCard({ businessId, slug, locale }: { businessId: string; slug: string; locale: string }) {
  const [products, articles, offers, posts] = await Promise.all([
    prisma.product.count({ where: { businessId, active: true, hidden: false } }),
    prisma.article.count({ where: { businessId, status: "PUBLISHED", publishAt: { lte: new Date() } } }),
    prisma.offerPage.count({ where: { businessId, published: true } }),
    prisma.post.count({ where: { businessId } }),
  ]);
  const lang = (["vi", "en", "fi"].includes(locale) ? locale : "en") as keyof typeof T;
  const [title, hint, view, edit, inline] = T[lang];
  // Shop, News and Offers show on the website once they have something; the
  // owner can still start them from here.
  const pages: { key: SiteEditPage; live: boolean }[] = [
    { key: "home", live: true },
    { key: "services", live: true },
    { key: "shop", live: products > 0 },
    { key: "booking", live: true },
    { key: "news", live: articles > 0 },
    { key: "fanpage", live: posts > 0 },
    { key: "offers", live: offers > 0 },
    { key: "about", live: true },
    { key: "contact", live: true },
  ];

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
        <FileText className="h-5 w-5 text-primary-600" /> {title}
      </h2>
      <p className="mt-1 text-sm text-ink-500">{hint}</p>
      <ul className="mt-4 divide-y divide-ink-100">
        {pages.map(({ key, live }) => {
          const e = SITE_PAGE_EDITORS[key];
          const site = key === "fanpage" ? `/${lang}/b/${slug}/fanpage` : `/site/${slug}${e.sitePath}`;
          return (
            <li key={key} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink-900">{pageLabel(lang, e.name)}</p>
                <p className="truncate text-xs text-ink-500">{pageLabel(lang, e.what)}</p>
              </div>
              {live && (
                <a href={site} className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-mist-50">
                  <ExternalLink className="h-4 w-4" />
                  {view}
                </a>
              )}
              <a
                href={key === "home" ? `${site}?edit=1` : editHref(lang, key, live && key !== "fanpage" ? site : `/site/${slug}`)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-800"
              >
                <PenLine className="h-4 w-4" /> {key === "home" ? inline : edit}
              </a>
            </li>
          );
        })}
      </ul>
      <WebsiteSettingsLinks locale={lang} />
    </section>
  );
}
