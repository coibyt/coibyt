/** The industries the website library is sorted by. Each demo salon belongs to
 * one, by its slug (both the Vietnam and the Europe copy). Sectors without a
 * template yet still show, marked "coming soon", so visitors see what is
 * planned. */
export const SECTORS = [
  "beauty",
  "health",
  "fitness",
  "sports",
  "dining",
  "pet",
  "consulting",
  "education",
  "auto",
  "home",
  "creative",
  "fashion",
  "leisure",
] as const;
export type Sector = (typeof SECTORS)[number];

const DEMO_SECTOR: Record<string, Sector> = {
  "aurelia-beauty-lounge": "beauty",
  "aurelia-beauty-saigon": "beauty",
  "lumiere-spa-skin": "beauty",
  "lumiere-spa-hanoi": "beauty",
  "velvet-hair-atelier": "beauty",
  "velvet-hair-atelier-helsinki": "beauty",
  "pearl-nail-studio-helsinki": "beauty",
  "pearl-nail-studio-sai-gon": "beauty",
  "iron-oak-barbers-helsinki": "beauty",
  "iron-oak-barbers-ha-noi": "beauty",
  "kumo-head-spa-espoo": "beauty",
  "kumo-head-spa-da-nang": "beauty",
  "sen-vang-massage-tampere": "beauty",
  "sen-vang-massage-nha-trang": "beauty",
  "lumi-brow-lip-studio-turku": "beauty",
  "lumi-brow-lip-studio-ha-noi": "beauty",
  "glow-lab-beauty-oulu": "beauty",
  "glow-lab-beauty-sai-gon": "beauty",
  "little-bloom-mom-baby-kuopio": "health",
  "little-bloom-me-va-be-hai-phong": "health",
  "happy-paws-pet-spa-vantaa": "pet",
  "happy-paws-pet-spa-sai-gon": "pet",
  "paw-market-jyvaskyla": "pet",
  "paw-market-ha-noi": "pet",
  "aurum-accessories-lahti": "fashion",
  "aurum-accessories-da-nang": "fashion",
  "bright-smile-dental-vaasa": "health",
  "bright-smile-dental-ha-noi": "health",
  "forge-personal-training-espoo": "fitness",
  "forge-personal-training-sai-gon": "fitness",
  "nordic-pathway-helsinki": "consulting",
  "nordic-pathway-ha-noi": "consulting",
  "bella-beauty-academy-tampere": "education",
  "bella-beauty-academy-sai-gon": "education",
  "gloss-garage-oulu": "auto",
  "gloss-garage-da-nang": "auto",
  "sparkle-home-cleaning-vantaa": "home",
  "sparkle-home-cleaning-sai-gon": "home",
  "lumen-photo-studio-turku": "creative",
  "lumen-photo-studio-ha-noi": "creative",
  "clay-wick-workshop-porvoo": "leisure",
  "clay-wick-workshop-hoi-an": "leisure",
  "olive-ember-bistro-helsinki": "dining",
  "olive-ember-bistro-ha-noi": "dining",
  "smash-point-courts-espoo": "sports",
  "smash-point-courts-sai-gon": "sports",
  "silk-wax-laser-oulu": "beauty",
  "silk-wax-laser-da-nang": "beauty",
  "rose-bridal-makeup-helsinki": "beauty",
  "rose-bridal-makeup-sai-gon": "beauty",
  "black-lotus-tattoo-tampere": "beauty",
  "black-lotus-tattoo-ha-noi": "beauty",
  "harmony-acupuncture-espoo": "health",
  "harmony-acupuncture-ha-noi": "health",
  "motion-physio-turku": "health",
  "motion-physio-sai-gon": "health",
  "nordlys-clinic-helsinki": "health",
  "nordlys-clinic-da-nang": "health",
  "calm-mind-therapy-jyvaskyla": "health",
  "calm-mind-therapy-ha-noi": "health",
  "green-plate-nutrition-lahti": "health",
  "green-plate-nutrition-sai-gon": "health",
  "vitacheck-home-lab-vantaa": "health",
  "vitacheck-home-lab-sai-gon": "health",
};

export function sectorOf(slug: string): Sector {
  return DEMO_SECTOR[slug] ?? "beauty";
}

type SectorStrings = { all: string; soon: string; empty: string; names: Record<Sector, [string, string]> };

const vi: SectorStrings = {
  all: "Tất cả",
  soon: "Sắp có",
  empty: "Mẫu cho ngành này đang được làm. Trong lúc chờ, bạn có thể chọn một mẫu gần giống rồi đổi chữ, ảnh và dịch vụ theo tiệm của mình.",
  names: {
    beauty: ["💅", "Làm đẹp & Chăm sóc cá nhân"],
    health: ["🩺", "Y tế, Sức khỏe & Trị liệu"],
    fitness: ["🏋️", "Gym, PT & Huấn luyện"],
    sports: ["🏸", "Sân thể thao & Cho thuê phòng"],
    dining: ["🍽️", "Nhà hàng, Quán ăn & Cà phê"],
    pet: ["🐾", "Chăm sóc thú cưng"],
    consulting: ["💼", "Du học, Tư vấn & Dịch vụ doanh nghiệp"],
    education: ["🎓", "Học viện, Đào tạo & Năng khiếu"],
    auto: ["🚗", "Ô tô, Xe máy & Sửa chữa"],
    home: ["🏠", "Dịch vụ gia đình & Vệ sinh"],
    creative: ["📸", "Nhiếp ảnh, Sáng tạo & Cho thuê không gian"],
    fashion: ["👗", "Thời trang, Cưới hỏi & Sự kiện"],
    leisure: ["🎨", "Workshop, Giải trí & Trải nghiệm"],
  },
};

const en: SectorStrings = {
  all: "All",
  soon: "Coming soon",
  empty: "Templates for this industry are on the way. Meanwhile, pick a close one and change the text, photos and services to fit your business.",
  names: {
    beauty: ["💅", "Beauty & Personal Care"],
    health: ["🩺", "Healthcare & Wellness"],
    fitness: ["🏋️", "Gym, PT & Coaching"],
    sports: ["🏸", "Courts & Room Rental"],
    dining: ["🍽️", "Restaurants & Cafés"],
    pet: ["🐾", "Pet Care"],
    consulting: ["💼", "Study Abroad, Consulting & B2B"],
    education: ["🎓", "Education & Coaching"],
    auto: ["🚗", "Automotive & Repair"],
    home: ["🏠", "Home Services"],
    creative: ["📸", "Creative & Space Rental"],
    fashion: ["👗", "Fashion, Bridal & Events"],
    leisure: ["🎨", "Workshops, Leisure & Experiences"],
  },
};

const fi: SectorStrings = {
  all: "Kaikki",
  soon: "Tulossa",
  empty: "Tämän alan pohjat ovat tulossa. Valitse sillä välin lähin pohja ja vaihda tekstit, kuvat ja palvelut omiksesi.",
  names: {
    beauty: ["💅", "Kauneus & hyvinvointi"],
    health: ["🩺", "Terveys & terapia"],
    fitness: ["🏋️", "Kuntosali & valmennus"],
    sports: ["🏸", "Kentät & tilavuokraus"],
    dining: ["🍽️", "Ravintolat & kahvilat"],
    pet: ["🐾", "Lemmikit"],
    consulting: ["💼", "Opiskelu ulkomailla, neuvonta & yrityspalvelut"],
    education: ["🎓", "Koulutus & valmennus"],
    auto: ["🚗", "Autot & korjaamot"],
    home: ["🏠", "Kotipalvelut"],
    creative: ["📸", "Kuvaus, luova työ & tilavuokraus"],
    fashion: ["👗", "Muoti, häät & juhlat"],
    leisure: ["🎨", "Työpajat, vapaa-aika & elämykset"],
  },
};

export function sectorStrings(locale: string): SectorStrings {
  return locale === "vi" ? vi : locale === "fi" ? fi : en;
}
