import type { CityId, ImportStore, Lang, Text2 } from "./types";

const t = (vi: string, en: string): Text2 => ({ vi, en });

export const CITIES: Record<CityId, { name: Text2; in: Text2 }> = {
  "ho-chi-minh-city": { name: t("TP.HCM", "Ho Chi Minh City"), in: t("ở TP.HCM", "in Ho Chi Minh City") },
  hanoi: { name: t("Hà Nội", "Hanoi"), in: t("ở Hà Nội", "in Hanoi") },
};
const NAMED: Record<string, string> = {
  "binh-tan": "Bình Tân", "binh-thanh": "Bình Thạnh", "go-vap": "Gò Vấp", "phu-nhuan": "Phú Nhuận", "tan-binh": "Tân Bình", "tan-phu": "Tân Phú", "thu-duc": "Thủ Đức", "binh-chanh": "Bình Chánh", "nha-be": "Nhà Bè", "hoc-mon": "Hóc Môn",
  "ba-dinh": "Ba Đình", "bac-tu-liem": "Bắc Từ Liêm", "cau-giay": "Cầu Giấy", "dong-da": "Đống Đa", "ha-dong": "Hà Đông", "hai-ba-trung": "Hai Bà Trưng", "hoan-kiem": "Hoàn Kiếm", "hoang-mai": "Hoàng Mai", "long-bien": "Long Biên", "nam-tu-liem": "Nam Từ Liêm", "tay-ho": "Tây Hồ", "thanh-xuan": "Thanh Xuân", "gia-lam": "Gia Lâm", "dong-anh": "Đông Anh", "thanh-tri": "Thanh Trì", "thanh-oai": "Thanh Oai",
};
/** "Quận 7" / "District 7", "Cầu Giấy". */
export const areaName = (a: string, lang: Lang) => (a.startsWith("quan-") ? `${lang === "vi" ? "Quận" : "District"} ${a.slice(5)}` : (NAMED[a] ?? a));

/** Countries and regions the goods come from, in the order of the filter. */
export const ORIGINS: Record<string, Text2> = {
  KR: t("Hàn Quốc", "South Korea"), JP: t("Nhật Bản", "Japan"), TH: t("Thái Lan", "Thailand"), EU: t("Châu Âu", "Europe"), US: t("Mỹ", "United States"), AU: t("Úc", "Australia"),
  NZ: t("New Zealand", "New Zealand"), CA: t("Canada", "Canada"), CL: t("Chile", "Chile"), ZA: t("Nam Phi", "South Africa"),
};
export const GOODS: Record<string, Text2> = {
  fruit: t("Trái cây", "Fruit"), meat: t("Thịt bò, thịt cừu", "Beef and lamb"), seafood: t("Hải sản, cá hồi", "Seafood and salmon"), dairy: t("Phô mai, bơ sữa", "Cheese and dairy"), pantry: t("Gia vị, đồ khô, mì", "Seasoning, dry food, noodles"),
  snacks: t("Bánh kẹo, đồ ăn vặt", "Sweets and snacks"), drinks: t("Đồ uống, rượu", "Drinks and wine"), baby: t("Đồ cho bé", "Baby products"), household: t("Đồ gia dụng, tiêu dùng", "Household goods"), cosmetics: t("Mỹ phẩm", "Cosmetics"),
};
/** `what` finishes "X is …". */
export const KINDS: Record<string, { name: Text2; what: Text2 }> = {
  korean: { name: t("Siêu thị Hàn Quốc", "Korean supermarket"), what: t("siêu thị hàng Hàn Quốc", "a Korean supermarket") },
  japanese: { name: t("Cửa hàng Nhật Bản", "Japanese store"), what: t("cửa hàng bán hàng Nhật Bản", "a store for Japanese goods") },
  fruit: { name: t("Trái cây nhập khẩu", "Imported fruit"), what: t("cửa hàng trái cây nhập khẩu", "a shop for imported fruit") },
  food: { name: t("Thịt, cá nhập khẩu", "Imported meat and fish"), what: t("cửa hàng thực phẩm nhập khẩu", "a shop for imported food") },
  gourmet: { name: t("Siêu thị cao cấp", "Gourmet supermarket"), what: t("siêu thị thực phẩm cao cấp, nhiều hàng nhập khẩu", "a gourmet supermarket with many imported goods") },
  general: { name: t("Siêu thị có hàng nhập khẩu", "Supermarket with imported goods"), what: t("siêu thị có bán hàng nhập khẩu", "a supermarket that also sells imported goods") },
};

export interface Chain {
  name: string;
  kind: keyof typeof KINDS;
  website: string;
  /** Page of the chain that says it sells imported goods: the reason it is in the guide. */
  proof: string;
  /** Only what the chain's own pages name. */
  origins: string[];
  goods: string[];
  story: Text2;
}
/** Only chains whose own pages say imported goods are their business, or a clear part of what they sell. */
export const CHAINS: Record<string, Chain> = {
  annam: { name: "Annam Gourmet", kind: "gourmet", website: "https://shop.annam-gourmet.com/", proof: "https://shop.annam-gourmet.com/", origins: ["EU"], goods: ["dairy", "meat", "seafood", "fruit", "pantry", "snacks", "drinks", "household"],
    story: t("Có quầy phô mai, thịt, cá, bánh mì, rượu vang và đồ bếp. Trên trang bán hàng có các hãng châu Âu như Loison, Lindt và Milka.", "Cheese, meat, fish, bakery, wine and kitchenware. Its online shop carries European brands such as Loison, Lindt and Milka.") },
  kmarket: { name: "K-Market", kind: "korean", website: "https://k-market.vn/", proof: "https://k-market.vn/", origins: ["KR"], goods: ["pantry", "household"],
    story: t("Chuỗi phân phối thực phẩm và hàng tiêu dùng Hàn Quốc. Dòng K-Food của chuỗi có món ăn kèm (banchan), salad và bánh mì.", "A distributor of Korean food and consumer goods. Its K-Food line covers side dishes (banchan), salads and bread.") },
  sakuko: { name: "Sakuko", kind: "japanese", website: "https://sakukostore.com.vn/", proof: "https://sakukostore.com.vn/", origins: ["JP"], goods: ["baby", "pantry", "snacks", "drinks", "cosmetics", "household"],
    story: t("Chuỗi bán hàng nội địa Nhật: tã và sữa cho bé, đồ ăn, đồ chăm sóc da và đồ dùng trong nhà.", "Sells goods made for the Japanese market: nappies and formula, food, skin care and household items.") },
  hachi: { name: "Hachi Hachi", kind: "japanese", website: "https://hachihachi.com.vn/", proof: "https://hachihachi.com.vn/gioi-thieu/gioi-thieu-chung", origins: ["JP"], goods: ["household", "pantry", "snacks", "drinks", "cosmetics"],
    story: t("Bán hàng Nhật ở TP.HCM từ năm 2007. Từ ngày 28/10/2026 chuỗi bán thêm hàng của nước khác, nên bạn xem nước sản xuất trên nhãn từng món.", "Has sold Japanese goods in Ho Chi Minh City since 2007. Since 28 October 2026 it also sells goods from other countries, so check the country of origin on each label.") },
  klever: { name: "Klever Fruit", kind: "fruit", website: "https://kleverfruits.com.vn/", proof: "https://kleverfruits.com.vn/", origins: ["NZ", "AU", "KR", "JP", "US", "CA", "EU", "CL", "ZA"], goods: ["fruit"],
    story: t("Chuỗi trái cây nhập khẩu và giỏ quà. Trang của chuỗi cho lọc trái cây theo nước, như New Zealand, Úc, Hàn Quốc, Nhật Bản, Mỹ và Chile. Ở đây cũng có trái cây Việt Nam.", "Imported fruit and gift baskets. Its site lets you filter fruit by country, such as New Zealand, Australia, South Korea, Japan, the United States and Chile. It sells Vietnamese fruit too.") },
  homefarm: { name: "Homefarm", kind: "food", website: "https://homefarm.vn/", proof: "https://homefarm.vn/", origins: ["US", "AU", "CA", "EU"], goods: ["meat", "seafood", "dairy"],
    story: t("Chuỗi thực phẩm nhập khẩu với thịt bò Mỹ, Úc và Canada, cá hồi Na Uy, bơ sữa và phô mai.", "Imported food: beef from the United States, Australia and Canada, Norwegian salmon, butter and cheese.") },
  gofood: { name: "Gofood", kind: "food", website: "https://gofood.vn/", proof: "https://gofood.vn/", origins: ["AU", "US", "JP", "CA", "KR", "EU", "TH"], goods: ["meat", "seafood", "dairy", "pantry", "drinks"],
    story: t("Bán thịt bò Úc, Mỹ, Nhật và Canada, cừu Úc, hải sản và phô mai. Có riêng mục gia vị Hàn, Nhật, Thái, Ý và Tây Ban Nha.", "Beef from Australia, the United States, Japan and Canada, Australian lamb, seafood and cheese. It has sections for Korean, Japanese, Thai, Italian and Spanish seasoning.") },
  finelife: { name: "Finelife", kind: "gourmet", website: "https://finelife.vn/", proof: "https://finelife.vn/pages/ve-chung-toi", origins: [], goods: [],
    story: t("Chuỗi siêu thị cao cấp, theo trang của chuỗi thì hàng nhập khẩu chiếm hơn 40% số mặt hàng.", "A premium supermarket chain. By its own account, imported goods make up more than 40% of its range.") },
  tops: { name: "Tops Market", kind: "general", website: "https://topsmarket.vn/", proof: "https://topsmarket.vn/", origins: [], goods: [],
    story: t("Siêu thị giới thiệu mình là nơi mua hàng nhập khẩu từ nhiều nước. Trang của siêu thị không nói rõ nước nào.", "Presents itself as a place for imported products from all over the world. Its site doesn't name the countries.") },
  naman: { name: "Nam An Market", kind: "general", website: "https://namanmarket.com/", proof: "https://namanmarket.com/", origins: ["AU", "NZ", "KR", "JP", "US", "EU", "CL"], goods: ["fruit"],
    story: t("Cửa hàng thực phẩm sạch, có mục riêng cho trái cây nhập khẩu từ Úc, New Zealand, Hàn Quốc, Nhật Bản, Mỹ, Pháp và Chile. Ở đây cũng bán nhiều hàng Việt Nam.", "A natural food store with its own section of imported fruit from Australia, New Zealand, South Korea, Japan, the United States, France and Chile. It sells many Vietnamese products too.") },
  emart: { name: "Emart", kind: "general", website: "https://emartmall.com.vn/", proof: "https://emartmall.com.vn/", origins: ["KR"], goods: ["fruit", "pantry"],
    story: t("Đại siêu thị có mục riêng cho sản phẩm Hàn Quốc và trái cây nhập khẩu, bên cạnh hàng Việt Nam.", "A hypermarket with sections for Korean products and imported fruit, next to Vietnamese goods.") },
  lotte: { name: "Lotte Mart", kind: "general", website: "https://lottemart.com.vn/", proof: "https://lottemart.com.vn/tin-tuc/dong-hanh-cung-lotte-mart/san-pham-nhap-khau-han-quoc-tai-lotte-mart/", origins: ["KR"], goods: ["pantry", "snacks", "drinks"],
    story: t("Đại siêu thị có khu hàng nhập khẩu Hàn Quốc như mì, miến, bánh kẹo, trà và soju (theo bài giới thiệu năm 2021 của siêu thị), bên cạnh hàng Việt Nam.", "A hypermarket with a section of goods imported from South Korea such as noodles, sweets, tea and soju (from the chain's own 2021 article), next to Vietnamese goods.") },
  aeon: { name: "AEON", kind: "general", website: "https://www.aeon.com.vn/", proof: "https://www.aeon.com.vn/thuong-hieu-aeon/aeon-eshop", origins: ["JP"], goods: [],
    story: t("Siêu thị Nhật Bản, bán nhiều hàng Việt Nam. Hàng nhập có TOPVALU, nhãn hiệu riêng của AEON; một số sản phẩm được nhập thẳng từ Nhật.", "A Japanese supermarket that sells many Vietnamese goods. Its imports include AEON's own brand TOPVALU, with products brought in directly from Japan.") },
  maxvalu: { name: "AEON MaxValu", kind: "general", website: "https://www.aeon.com.vn/", proof: "https://www.aeon.com.vn/thuong-hieu-aeon/aeon-eshop", origins: ["JP"], goods: [],
    story: t("Siêu thị nhỏ của AEON gần khu dân cư. Theo trang của chuỗi, ở đây có cả sản phẩm nhập thẳng từ Nhật, bên cạnh hàng Việt Nam.", "AEON's small neighbourhood supermarkets. The chain says they carry products imported directly from Japan, next to Vietnamese goods.") },
  fujimart: { name: "FujiMart", kind: "general", website: "https://fujimart.vn/", proof: "https://fujimart.vn/ve-fujimart/4chinhkinh/", origins: ["JP"], goods: [],
    story: t("Siêu thị ở Hà Nội có bán hàng nhập từ Nhật Bản và nước khác, theo bài giới thiệu chi nhánh Chính Kinh. Phần lớn là đồ tươi và hàng dùng hằng ngày.", "A Hanoi supermarket that sells goods from Japan and other countries, according to the chain's page on its Chính Kinh branch. Most of the range is fresh food and everyday items.") },
};
export const importName = (p: Pick<ImportStore, "chain" | "branch">) => `${CHAINS[p.chain].name} ${p.branch}`;
export const list = (items: string[], lang: Lang) => new Intl.ListFormat(lang, { type: "conjunction" }).format(items);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
export const goodsText = (goods: string[], lang: Lang) => list(goods.map((g) => lower(GOODS[g][lang])), lang);
export const originsText = (o: string[], lang: Lang) => list(o.map((x) => ORIGINS[x][lang]), lang);
