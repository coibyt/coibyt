/** Where each page of a salon's website is edited in the dashboard, so the
 * owner can go from a page straight to its editor ("Edit this page") and
 * back again (?back=<website address>, see BackToSite). */

export type SiteEditPage = "home" | "services" | "shop" | "booking" | "news" | "fanpage" | "offers" | "about" | "contact";

export const SITE_PAGE_EDITORS: Record<SiteEditPage, { sitePath: string; editPath: string; name: [string, string, string]; what: [string, string, string] }> = {
  home: {
    sitePath: "",
    editPath: "/business/dashboard/website",
    name: ["Trang chủ", "Home", "Etusivu"],
    what: ["Chữ, ảnh và giao diện", "Words, photos and design", "Tekstit, kuvat ja ulkoasu"],
  },
  services: {
    sitePath: "/services",
    editPath: "/business/dashboard/services",
    name: ["Dịch vụ", "Services", "Palvelut"],
    what: ["Tên dịch vụ, giá, thời gian, ảnh", "Names, prices, duration, photos", "Nimet, hinnat, kesto, kuvat"],
  },
  shop: {
    sitePath: "/shop",
    editPath: "/business/dashboard/products",
    name: ["Cửa hàng", "Shop", "Kauppa"],
    what: ["Sản phẩm, giá, ảnh, tồn kho", "Products, prices, photos, stock", "Tuotteet, hinnat, kuvat, varasto"],
  },
  booking: {
    sitePath: "/booking",
    editPath: "/business/dashboard/hours",
    name: ["Đặt lịch", "Booking", "Ajanvaraus"],
    what: ["Giờ mở cửa, ngày nghỉ", "Opening hours, days off", "Aukioloajat, vapaapäivät"],
  },
  news: {
    sitePath: "/news",
    editPath: "/business/dashboard/news",
    name: ["Tin tức", "News", "Ajankohtaista"],
    what: ["Bài viết, danh mục, thẻ, SEO", "Articles, categories, tags, SEO", "Artikkelit, kategoriat, tunnisteet, SEO"],
  },
  // The fanpage lives on varaaai.com (/b/<salon>/fanpage), not under /site.
  fanpage: {
    sitePath: "",
    editPath: "/business/dashboard/fanpage",
    name: ["Fanpage", "Fanpage", "Fanisivu"],
    what: ["Bài ngắn, ảnh, khuyến mãi cho khách theo dõi", "Short posts, photos and offers for followers", "Lyhyet julkaisut, kuvat ja tarjoukset seuraajille"],
  },
  offers: {
    sitePath: "/offers",
    editPath: "/business/dashboard/offers",
    name: ["Ưu đãi", "Offers", "Tarjoukset"],
    what: ["Trang ưu đãi, giảm giá", "Offer pages and discounts", "Tarjoussivut ja alennukset"],
  },
  about: {
    sitePath: "/about",
    editPath: "/business/dashboard/staff",
    name: ["Giới thiệu", "About", "Meistä"],
    what: ["Đội ngũ, ảnh và mô tả nhân viên", "Team, photos and bios", "Tiimi, kuvat ja esittelyt"],
  },
  contact: {
    sitePath: "/contact",
    editPath: "/business/dashboard/settings",
    name: ["Liên hệ", "Contact", "Yhteystiedot"],
    what: ["Địa chỉ, điện thoại, mạng xã hội", "Address, phone, social links", "Osoite, puhelin, some"],
  },
};

export function pageLabel(locale: string, pair: [string, string, string]) {
  return locale === "vi" ? pair[0] : locale === "fi" ? pair[2] : pair[1];
}

/** Which page of the website a path like /site/<salon>/shop/123 is. */
export function siteEditPageFromPath(slug: string, pathname: string): SiteEditPage {
  const rest = pathname.replace(/\/$/, "").replace(new RegExp(`^/site/${slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`), "");
  const seg = rest.split("/")[1] ?? "";
  if (seg === "services" || seg === "book") return "services";
  if (seg === "shop") return "shop";
  if (seg === "booking") return "booking";
  if (seg === "news") return "news";
  if (seg === "offers" || seg === "o") return "offers";
  if (seg === "about") return "about";
  if (seg === "contact") return "contact";
  return "home";
}

/** The dashboard editor of a page, with the way back to the website. */
export function editHref(lang: string, page: SiteEditPage, back: string) {
  return `/${lang}${SITE_PAGE_EDITORS[page].editPath}?back=${encodeURIComponent(back)}`;
}

/** Only our own website pages are a valid "back" address. */
export function safeBack(back: string | null | undefined) {
  return back && !back.includes("..") && /^\/site\/[a-z0-9-]+(\/[^?#]*)?(\?[^#]*)?$/i.test(back) ? back : null;
}
