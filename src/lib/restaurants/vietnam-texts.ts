// The words of Vietnam's part of the guide where they differ from the Asian guide of the other countries.
import type { FoodLang } from "./types";

type VnLang = "vi" | "en";
const l = (lang: FoodLang): VnLang => (lang === "vi" ? "vi" : "en");

/** What replaces the texts of strings.ts. */
export const VN_STRINGS = {
  vi: {
    hub: "Nhà hàng món nước ngoài tại Việt Nam",
    intro: (n: number) => `${n.toLocaleString("vi")} quán món Nhật, Hàn, Ý, Ấn, Thái và nhiều nước khác ở TP.HCM, Hà Nội và Đà Nẵng. Xem quán nào đang mở, quán nào gần bạn, món ăn, giá và đường đi.`,
    buffets: "Buffet", otherCountries: "Nhà hàng châu Á ở các nước khác", similar: "Quán món nước ngoài gần đó",
    allCountries: "Mọi nền ẩm thực", country: "Nền ẩm thực", byCountry: "Chọn theo nền ẩm thực",
  },
  en: {
    hub: "International restaurants in Vietnam",
    intro: (n: number) => `${n.toLocaleString("en")} Japanese, Korean, Italian, Indian, Thai and other foreign restaurants in Ho Chi Minh City (Saigon), Hanoi and Da Nang. See which are open now, which are near you, and their dishes, prices and directions.`,
    buffets: "Buffets and all you can eat", otherCountries: "Asian restaurants in other countries", similar: "International restaurants nearby",
    allCountries: "All cuisines", country: "Cuisine", byCountry: "Browse by cuisine",
  },
};

export const VN_WORDS = {
  vi: {
    nav: "Món nước ngoài tại Việt Nam", halal: "Có món Halal", halalTitle: "Quán ăn Halal",
    halalLead: (n: string) => `${n} có món Halal. Trang của từng quán ghi rõ thông tin lấy từ đâu. Xem bản đồ, giờ mở cửa và đường đi.`,
    halalNote: "Thông tin Halal lấy từ website của quán, từ tên quán hoặc từ OpenStreetMap. Chúng tôi không kiểm tra giấy chứng nhận, nên bạn hãy hỏi quán nếu cần chứng nhận.",
    buffetLead: (n: string, from: string) => `${n} có buffet${from ? `, giá từ ${from} một người` : ""}. Xem giá, giờ mở cửa, bản đồ và đường đi.`,
    wards: (d: string, w: string) => `Từ ngày 1/7/2025, ${/^(Quận|Thủ Đức)/.test(d) ? d : `quận, huyện ${d}`} không còn là đơn vị hành chính. Khu này nay gồm: ${w}.`,
    halalQ: (n: string) => `${n} có món Halal không?`,
    halalSite: "Có, theo website của quán hoặc tên quán. Bạn hãy hỏi quán về giấy chứng nhận nếu cần.",
    halalOsm: "Có, theo OpenStreetMap. Bạn hãy hỏi lại quán trước khi đến.",
  },
  en: {
    nav: "International restaurants in Vietnam", halal: "Halal food", halalTitle: "Halal restaurants",
    halalLead: (n: string) => `${n} with halal food. Each page says where the information comes from. See the map, opening hours and directions.`,
    halalNote: "Halal information comes from the restaurant's website, its name or OpenStreetMap. We do not check certificates, so ask the restaurant if you need one.",
    buffetLead: (n: string, from: string) => `${n} with a buffet or all you can eat${from ? `, from ${from} per person` : ""}. See prices, opening hours, map and directions.`,
    wards: (d: string, w: string) => `Vietnam abolished its districts on 1 July 2025, but people still use the name ${d}. Today the area is made up of these wards and communes: ${w}.`,
    halalQ: (n: string) => `Does ${n} serve halal food?`,
    halalSite: "Yes, according to the restaurant's website or its name. Ask the restaurant if you need to see a certificate.",
    halalOsm: "Yes, according to OpenStreetMap. Please check with the restaurant before you go.",
  },
};
export const vnWords = (lang: FoodLang) => VN_WORDS[l(lang)];

/** Kitchens that only this part of the guide has, and what to try first. */
export const VN_KITCHENS: Record<string, Record<VnLang, { text: string; dishes: [string, string][] }>> = {
  italy: {
    vi: { text: "Quán Ý ở Việt Nam trải từ tiệm pizza nhỏ đến nhà hàng làm mì tươi trong ngày. Pizza nướng lò củi là món dễ gặp nhất; quán lớn hơn thường có thêm mì Ý, cơm risotto và rượu vang.", dishes: [["Pizza Margherita", "sốt cà chua, phô mai mozzarella và húng quế"], ["Spaghetti carbonara", "mì với trứng, phô mai và thịt má heo muối"], ["Lasagna", "các lớp mì lá, sốt thịt và phô mai nướng"], ["Tiramisu", "bánh lạnh với cà phê và kem mascarpone"]] },
    en: { text: "Italian places in Vietnam range from small pizzerias to restaurants that make fresh pasta every day. Wood-fired pizza is the easiest to find; bigger restaurants add pasta, risotto and a wine list.", dishes: [["Pizza Margherita", "tomato, mozzarella and basil"], ["Spaghetti carbonara", "pasta with egg, cheese and cured pork cheek"], ["Lasagna", "layers of pasta, meat sauce and cheese"], ["Tiramisu", "a chilled dessert with coffee and mascarpone"]] },
  },
  france: {
    vi: { text: "Món Pháp có mặt ở Việt Nam từ lâu, từ quán bistro ấm cúng đến nhà hàng phục vụ theo thực đơn nhiều món. Nhiều nơi có suất trưa giá mềm hơn buổi tối.", dishes: [["Steak frites", "bò áp chảo ăn cùng khoai tây chiên"], ["Bò hầm vang đỏ", "bò nấu lâu với rượu vang, cà rốt và nấm"], ["Súp hành tây", "nước dùng bò, hành tây và phô mai nướng"], ["Crème brûlée", "kem trứng với lớp đường cháy giòn"]] },
    en: { text: "French food has a long history in Vietnam, from relaxed bistros to restaurants with tasting menus. Many offer a set lunch that costs less than dinner.", dishes: [["Steak frites", "pan-fried beef with chips"], ["Boeuf bourguignon", "beef slowly cooked in red wine with carrots and mushrooms"], ["Onion soup", "beef broth, onions and melted cheese"], ["Crème brûlée", "baked custard under a crisp layer of sugar"]] },
  },
  usa: {
    vi: { text: "Nhóm này gồm quán burger, sườn nướng xông khói và quán ăn kiểu Mỹ. Danh sách không có các chuỗi gà rán và burger quốc tế, vì những nơi đó dễ tìm sẵn.", dishes: [["Burger bò", "bò băm nướng kẹp bánh mì mềm"], ["Sườn nướng BBQ", "sườn heo nướng chậm với sốt ngọt, khói"], ["Ức bò xông khói", "bò hun khói nhiều giờ, thái lát"], ["Cánh gà Buffalo", "cánh gà chiên với sốt cay"]] },
    en: { text: "This group holds burger places, smoked barbecue and American diners. The big international burger and fried chicken chains are left out, as they are easy to find anyway.", dishes: [["Beef burger", "a grilled patty in a soft bun"], ["BBQ ribs", "slow-cooked pork ribs in a sweet, smoky sauce"], ["Smoked brisket", "beef smoked for hours and sliced"], ["Buffalo wings", "fried chicken wings in hot sauce"]] },
  },
  mexico: {
    vi: { text: "Quán Mexico hợp đi theo nhóm: gọi nhiều đĩa nhỏ, ăn bằng tay và tự thêm sốt. Phần lớn món cay nhẹ, sốt cay để riêng.", dishes: [["Tacos", "bánh ngô nhỏ với thịt, hành và rau mùi"], ["Burrito", "bánh cuốn lớn với cơm, đậu và thịt"], ["Quesadilla", "bánh kẹp phô mai áp chảo"], ["Guacamole", "bơ nghiền với chanh, ăn cùng bánh ngô giòn"]] },
    en: { text: "Mexican places suit a group: order several small plates, eat with your hands and add your own salsa. Most dishes are mild, with the hot sauce on the side.", dishes: [["Tacos", "small corn tortillas with meat, onion and coriander"], ["Burrito", "a large wrap with rice, beans and meat"], ["Quesadilla", "a pan-fried tortilla filled with cheese"], ["Guacamole", "mashed avocado with lime, served with corn chips"]] },
  },
  germany: {
    vi: { text: "Quán Đức ở Việt Nam thường đi cùng bia tươi nấu tại chỗ. Món ăn no, nhiều thịt, hợp để chia cho cả bàn.", dishes: [["Giò heo nướng", "giò heo da giòn, ăn với bắp cải chua"], ["Xúc xích Đức", "nhiều loại xúc xích nướng với mù tạt"], ["Schnitzel", "thịt cốt lết lăn bột chiên"]] },
    en: { text: "German places in Vietnam often come with beer brewed on site. The food is filling and meaty, made for sharing.", dishes: [["Pork knuckle", "crisp roasted knuckle with sauerkraut"], ["Bratwurst", "grilled sausages with mustard"], ["Schnitzel", "a breaded, fried cutlet"]] },
  },
  spain: {
    vi: { text: "Bữa ăn Tây Ban Nha xoay quanh tapas: nhiều đĩa nhỏ cho cả bàn, uống cùng vang hoặc sangria.", dishes: [["Paella", "cơm nấu chảo với hải sản và nghệ tây"], ["Gambas al ajillo", "tôm áp chảo với dầu ô liu và tỏi"], ["Jamón", "đùi heo muối thái lát mỏng"]] },
    en: { text: "Spanish meals are about tapas: many small plates for the table, with wine or sangria.", dishes: [["Paella", "rice cooked in a pan with seafood and saffron"], ["Gambas al ajillo", "prawns in olive oil and garlic"], ["Jamón", "thinly sliced cured ham"]] },
  },
  turkey: {
    vi: { text: "Quán Thổ Nhĩ Kỳ và quán kebab bán thịt nướng xiên, bánh mì dẹt và rau trộn. Nhiều nơi bán nhanh, mua mang đi.", dishes: [["Doner kebab", "thịt nướng trục thái mỏng kẹp bánh"], ["Şiş kebab", "thịt xiên nướng than"], ["Baklava", "bánh ngọt nhiều lớp với hạt và mật"]] },
    en: { text: "Turkish restaurants and kebab shops serve grilled meat, flatbread and salads. Many are quick places to take food away.", dishes: [["Doner kebab", "meat from the spit, sliced into bread"], ["Şiş kebab", "skewers grilled over charcoal"], ["Baklava", "layered pastry with nuts and syrup"]] },
  },
  middleeast: {
    vi: { text: "Món Trung Đông gồm các quán kiểu Liban, Ai Cập, Ả Rập và Ba Tư: đĩa khai vị ăn chung, thịt nướng và bánh dẹt. Nhiều quán phục vụ món Halal.", dishes: [["Hummus", "đậu gà nghiền với mè, ăn cùng bánh dẹt"], ["Falafel", "viên đậu gà chiên"], ["Shawarma", "thịt nướng trục cuốn bánh"]] },
    en: { text: "Middle Eastern places cook Lebanese, Egyptian, Arab or Persian food: starters to share, grilled meat and flatbread. Many of them serve halal food.", dishes: [["Hummus", "chickpeas and sesame, with flatbread"], ["Falafel", "fried chickpea balls"], ["Shawarma", "meat from the spit in a wrap"]] },
  },
  russia: {
    vi: { text: "Quán Nga và Đông Âu tập trung ở nơi có nhiều khách Nga. Món ăn ấm bụng, nhiều súp và bột.", dishes: [["Borsch", "súp củ dền với kem chua"], ["Pelmeni", "bánh bột nhân thịt luộc"], ["Bò Stroganoff", "bò xào sốt kem nấm"]] },
    en: { text: "Russian and Eastern European places are found where many Russian guests stay. The food is warming, with soups and dumplings.", dishes: [["Borscht", "beetroot soup with sour cream"], ["Pelmeni", "boiled meat dumplings"], ["Beef Stroganoff", "beef in a creamy mushroom sauce"]] },
  },
  greece: {
    vi: { text: "Món Hy Lạp nhẹ và nhiều rau: dầu ô liu, chanh, phô mai feta và thịt nướng.", dishes: [["Gyros", "thịt nướng cuốn bánh pita"], ["Souvlaki", "thịt xiên nướng"], ["Salad Hy Lạp", "cà chua, dưa leo, ô liu và phô mai feta"]] },
    en: { text: "Greek food is light, with olive oil, lemon, feta and grilled meat.", dishes: [["Gyros", "meat from the spit in pita bread"], ["Souvlaki", "grilled skewers"], ["Greek salad", "tomato, cucumber, olives and feta"]] },
  },
  brazil: {
    vi: { text: "Quán Brazil nổi tiếng với churrasco: nhân viên mang từng xiên thịt nướng đến bàn và cắt cho khách.", dishes: [["Picanha", "nắp mông bò nướng muối hột"], ["Feijoada", "đậu đen hầm với thịt heo"], ["Pão de queijo", "bánh phô mai nhỏ"]] },
    en: { text: "Brazilian restaurants are known for churrasco: staff bring skewers of grilled meat to the table and carve it for you.", dishes: [["Picanha", "top sirloin cap grilled with coarse salt"], ["Feijoada", "black beans stewed with pork"], ["Pão de queijo", "small cheese breads"]] },
  },
  argentina: {
    vi: { text: "Quán Argentina chuyên bò nướng than với gia vị rất đơn giản, thường uống cùng vang đỏ.", dishes: [["Bife de chorizo", "thăn ngoại bò nướng than"], ["Empanada", "bánh nướng nhân thịt"], ["Chimichurri", "sốt rau mùi tây, tỏi và dầu"]] },
    en: { text: "Argentine restaurants specialise in beef grilled over charcoal with very little seasoning, often with red wine.", dishes: [["Bife de chorizo", "sirloin grilled over charcoal"], ["Empanada", "a baked pastry with a meat filling"], ["Chimichurri", "a parsley, garlic and oil sauce"]] },
  },
  britain: {
    vi: { text: "Quán Anh và Ireland thường là pub: ăn no, uống bia và xem thể thao. Chủ nhật nhiều nơi có thịt nướng truyền thống.", dishes: [["Fish and chips", "cá chiên bột với khoai tây"], ["Sunday roast", "thịt nướng với khoai và nước sốt"], ["Pie", "bánh nướng nhân thịt"]] },
    en: { text: "British and Irish places are mostly pubs, with filling food, beer and sport on screen. Many serve a roast on Sundays.", dishes: [["Fish and chips", "battered fish with chips"], ["Sunday roast", "roast meat with potatoes and gravy"], ["Pie", "pastry with a meat filling"]] },
  },
  singapore: {
    vi: { text: "Món Singapore pha giữa bếp Hoa, Mã Lai và Ấn Độ. Cơm gà và cua sốt ớt là hai món được gọi nhiều nhất.", dishes: [["Cơm gà", "gà luộc với cơm nấu nước dùng gà"], ["Cua sốt ớt", "cua xào sốt cà chua, ớt"], ["Laksa", "bún nước cốt dừa cay"]] },
    en: { text: "Singaporean food mixes Chinese, Malay and Indian cooking. Chicken rice and chilli crab are the dishes most people order.", dishes: [["Chicken rice", "poached chicken with rice cooked in its broth"], ["Chilli crab", "crab in a tomato and chilli sauce"], ["Laksa", "spicy coconut noodle soup"]] },
  },
  europe: {
    vi: { text: "Nhóm này gồm nhà hàng bít tết và những quán nấu món Âu của nhiều nước trên cùng một thực đơn.", dishes: [["Bít tết", "chọn phần thịt và độ chín, sốt để riêng"], ["Mì Ý", "món quen thuộc ở hầu hết quán Âu"], ["Salad và súp", "thường có trong suất trưa"]] },
    en: { text: "This group holds steakhouses and restaurants that cook dishes from several European countries on one menu.", dishes: [["Steak", "choose the cut and how it is cooked, with sauce on the side"], ["Pasta", "found on most European menus"], ["Salads and soups", "often part of a set lunch"]] },
  },
};
