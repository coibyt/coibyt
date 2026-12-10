/** Wiki articles that are not written from an Academy lesson: the how-to
 * guides for the website templates (owner, 2026-12-10). Their `lesson` field
 * is one of these ids. It ties the translations together and names the
 * picture folder public/wiki/<id>/. A video can be added later as an
 * Academy lesson with the same slug. */
export const WEBSITE_GUIDES = ["web-chon-mau", "web-tinh-nang", "web-nail", "web-toc", "web-spa", "web-nha-hang", "web-phong-kham", "web-gym-yoga", "web-san-the-thao", "web-thu-cung", "web-moi-gioi", "web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong"] as const;

/** The guide's article slug per language, for links from client components
 * (importing the articles there would ship the whole wiki to the browser). */
export const GUIDE_SLUGS: Record<(typeof WEBSITE_GUIDES)[number], Record<"vi" | "en" | "fi", string>> = {
  "web-chon-mau": { vi: "chon-website-mau-mien-phi", en: "free-website-templates-guide", fi: "ilmainen-verkkosivupohja-opas" },
  "web-tinh-nang": { vi: "tinh-nang-website-mau-dat-lich-cua-hang", en: "website-template-features-booking-shop-offers", fi: "verkkosivupohjan-ominaisuudet-ajanvaraus-kauppa" },
  "web-nail": { vi: "lam-website-tiem-nail-co-dat-lich", en: "nail-salon-website-with-online-booking", fi: "kynsistudion-verkkosivut-ajanvarauksella" },
  "web-toc": { vi: "lam-website-salon-toc-barbershop", en: "hair-salon-and-barbershop-website", fi: "kampaamon-ja-parturin-verkkosivut" },
  "web-spa": { vi: "lam-website-spa-massage-co-dat-lich", en: "spa-and-massage-website", fi: "kylpylan-ja-hierontapaikan-verkkosivut" },
  "web-nha-hang": { vi: "lam-website-nha-hang-quan-cafe-dat-ban", en: "restaurant-and-cafe-website-with-table-booking", fi: "ravintolan-ja-kahvilan-verkkosivut-poytavarauksella" },
  "web-phong-kham": { vi: "lam-website-phong-kham-nha-khoa-dat-lich", en: "clinic-and-dental-website-with-online-booking", fi: "klinikan-ja-hammaslaakarin-verkkosivut-ajanvarauksella" },
  "web-gym-yoga": { vi: "lam-website-phong-gym-yoga-lop-hoc", en: "gym-yoga-and-fitness-class-website", fi: "kuntosalin-ja-joogastudion-verkkosivut" },
  "web-san-the-thao": { vi: "lam-website-cho-thue-san-the-thao", en: "sports-court-booking-website", fi: "urheilukenttien-varaussivusto" },
  "web-thu-cung": { vi: "lam-website-spa-thu-cung-thu-y-khach-san", en: "pet-grooming-vet-and-pet-hotel-website", fi: "lemmikkipalveluiden-verkkosivut" },
  "web-moi-gioi": { vi: "website-cong-ty-moi-gioi-nha-dat", en: "real-estate-agency-website", fi: "kiinteistonvalitystoimiston-verkkosivut" },
  "web-moi-gioi-nhap-can": { vi: "nhap-can-quan-ly-kho-hang-moi-gioi", en: "real-estate-listing-management-on-your-phone", fi: "myyntikohteiden-hallinta-valittajalle" },
  "web-moi-gioi-hoa-hong": { vi: "chia-khach-tinh-hoa-hong-moi-gioi", en: "real-estate-commission-split-and-lead-sharing", fi: "liidien-jako-ja-valityspalkkion-laskeminen" },
};

/** Link to a guide in the visitor's language (vi has no locale prefix). */
export function guideHref(id: (typeof WEBSITE_GUIDES)[number], locale: string) {
  const l = locale === "en" || locale === "fi" ? locale : "vi";
  return `${l === "vi" ? "" : `/${l}`}/wiki/${GUIDE_SLUGS[id][l]}`;
}
