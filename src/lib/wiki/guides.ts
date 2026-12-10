/** Wiki articles that are not written from an Academy lesson: the how-to
 * guides for the website templates (owner, 2026-12-10). Their `lesson` field
 * is one of these ids. It ties the translations together and names the
 * picture folder public/wiki/<id>/. A video can be added later as an
 * Academy lesson with the same slug. */
export const WEBSITE_GUIDES = ["web-chon-mau", "web-tinh-nang", "web-nail", "web-toc", "web-spa", "web-lam-dep", "web-nha-hang", "web-phong-kham", "web-tri-lieu", "web-gym-yoga", "web-san-the-thao", "web-thu-cung", "web-tai-nha", "web-sua-xe", "web-dao-tao", "web-studio", "web-thoi-trang", "web-moi-gioi", "web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-du-an", "web-du-an-quan-ly"] as const;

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
  "web-lam-dep": { vi: "lam-website-tiem-mi-may-trang-diem", en: "lash-brow-and-makeup-studio-website", fi: "ripsi-kulmakarva-ja-meikkistudion-verkkosivut" },
  "web-tri-lieu": { vi: "lam-website-cham-cuu-tam-ly-dinh-duong", en: "therapy-acupuncture-and-nutrition-website", fi: "terapian-akupunktion-ja-ravitsemuksen-verkkosivut" },
  "web-tai-nha": { vi: "lam-website-dich-vu-tai-nha-don-dep-sua-chua", en: "home-cleaning-and-repair-service-website", fi: "kotisiivouksen-ja-korjauspalvelun-verkkosivut" },
  "web-sua-xe": { vi: "lam-website-garage-rua-xe-sua-chua", en: "car-wash-garage-and-repair-shop-website", fi: "autokorjaamon-ja-autopesulan-verkkosivut" },
  "web-dao-tao": { vi: "lam-website-trung-tam-dao-tao-day-hoc", en: "training-academy-and-language-school-website", fi: "koulutuskeskuksen-ja-kielikoulun-verkkosivut" },
  "web-studio": { vi: "lam-website-studio-anh-workshop-tu-van", en: "photo-studio-workshop-and-consulting-website", fi: "valokuvastudion-tyopajan-ja-konsultin-verkkosivut" },
  "web-thoi-trang": { vi: "lam-website-thoi-trang-ao-cuoi-may-do", en: "fashion-bridal-and-tailor-website", fi: "muodin-morsiuspukujen-ja-raatalin-verkkosivut" },
  "web-moi-gioi": { vi: "website-cong-ty-moi-gioi-nha-dat", en: "real-estate-agency-website", fi: "kiinteistonvalitystoimiston-verkkosivut" },
  "web-moi-gioi-nhap-can": { vi: "nhap-can-quan-ly-kho-hang-moi-gioi", en: "real-estate-listing-management-on-your-phone", fi: "myyntikohteiden-hallinta-valittajalle" },
  "web-moi-gioi-hoa-hong": { vi: "chia-khach-tinh-hoa-hong-moi-gioi", en: "real-estate-commission-split-and-lead-sharing", fi: "liidien-jako-ja-valityspalkkion-laskeminen" },
  "web-du-an": { vi: "phan-mem-gio-hang-du-an-bat-dong-san", en: "real-estate-project-sales-plan-and-reservations", fi: "kiinteistoprojektin-myyntikartta-ja-varaukset" },
  "web-du-an-quan-ly": { vi: "tao-du-an-nhap-lo-moi-sales-bat-dong-san", en: "set-up-a-real-estate-project-lots-and-team", fi: "kiinteistoprojektin-perustaminen-ja-myyntitiimi" },
};

/** Link to a guide in the visitor's language (vi has no locale prefix). */
export function guideHref(id: (typeof WEBSITE_GUIDES)[number], locale: string) {
  const l = locale === "en" || locale === "fi" ? locale : "vi";
  return `${l === "vi" ? "" : `/${l}`}/wiki/${GUIDE_SLUGS[id][l]}`;
}
