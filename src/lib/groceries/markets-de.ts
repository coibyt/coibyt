// The Dong Xuan Center in Berlin, from its own website.
import type { Market } from "./markets";

export const DE_MARKETS: Market[] = [
  {
    slug: "dong-xuan-center", region: "DE", city: "berlin", name: "Dong Xuan Center",
    title: { de: "Dong Xuan Center in Berlin: Öffnungszeiten, Läden, Anfahrt", en: "Dong Xuan Center in Berlin: hours, stores and how to get there", vi: "Chợ Đồng Xuân Berlin: giờ mở cửa, cửa hàng và đường đi" },
    lead: {
      de: "Asiatischer Großmarkt in Berlin-Lichtenberg mit sechs Hallen: Lebensmittel, vietnamesische Lokale, Nagel- und Friseurbedarf. Dienstags geschlossen.",
      en: "An Asian wholesale market in Berlin-Lichtenberg with six halls: food stores, Vietnamese places to eat, nail and hairdressing supplies. Closed on Tuesdays.",
      vi: "Khu chợ bán sỉ hàng châu Á ở quận Lichtenberg, Berlin, có sáu nhà chợ: thực phẩm, quán ăn Việt, đồ nghề làm nail và làm tóc. Thứ Ba nghỉ.",
    },
    address: "Herzbergstraße 128-139, 10365 Berlin", lat: 52.52879, lng: 13.48968,
    hours: [
      [{ de: "Montag, Mittwoch bis Sonntag", en: "Monday, Wednesday to Sunday", vi: "Thứ Hai, thứ Tư đến Chủ nhật" }, { de: "10:00–20:00", en: "10:00–20:00", vi: "10:00–20:00" }],
      [{ de: "Dienstag", en: "Tuesday", vi: "Thứ Ba" }, { de: "Geschlossen", en: "Closed", vi: "Nghỉ" }],
    ],
    text: {
      de: {
        sections: [
          { id: "gioi-thieu", title: "Was ist das Dong Xuan Center?", paragraphs: ["Das **Dong Xuan Center** ist kein einzelner Laden, sondern ein Großmarkt auf einem früheren Industriegelände in Lichtenberg. Es besteht seit **2005**. Nach eigenen Angaben arbeiten hier mehr als 400 Händler in sechs Verkaufshallen, unter anderem aus Vietnam, China, Indien, Pakistan und der Türkei.", "Auch Privatleute können hier einkaufen. Der Name bedeutet Frühlingswiese."] },
          { id: "mua-gi", title: "Was gibt es zu kaufen?", paragraphs: ["Lebensmittel: Reis und Nudeln, Gewürze und Saucen, Obst und Gemüse, Fleisch und Fisch, Tiefkühlware, Süßes, Kaffee, Tee und andere Getränke, dazu Reisschalen, Woks und Teegeschirr.", "Außerdem gibt es Bedarf für Nagelstudios und Friseure, Kleidung, Reisebüros, Steuerberater und mehrere vietnamesische Lokale."] },
          { id: "duong-di", title: "Anfahrt", paragraphs: ["Die Trams **M8, 18 und 21** halten vor dem Haupteingang."] },
        ],
        faq: [{ q: "Wann hat das Dong Xuan Center geöffnet?", a: "Montag und Mittwoch bis Sonntag von 10 bis 20 Uhr. Dienstags ist geschlossen. Einzelne Händler können andere Zeiten haben." }, { q: "Hat das Dong Xuan Center sonntags geöffnet?", a: "Ja, laut eigener Website von 10 bis 20 Uhr." }, { q: "Dürfen Privatkunden im Dong Xuan Center einkaufen?", a: "Ja, die Läden verkaufen auch an Privatkunden." }],
      },
      en: {
        sections: [
          { id: "gioi-thieu", title: "What is the Dong Xuan Center?", paragraphs: ["The **Dong Xuan Center** is not a single store but a wholesale market on a former industrial site in Lichtenberg. It opened in **2005**. By its own account more than 400 traders work here in six halls, from Vietnam, China, India, Pakistan, Turkey and elsewhere.", "Private customers can shop here too. The name means spring meadow."] },
          { id: "mua-gi", title: "What can you buy?", paragraphs: ["Food: rice and noodles, spices and sauces, fruit and vegetables, meat and fish, frozen food, sweets, coffee, tea and other drinks, as well as rice bowls, woks and tea sets.", "There are also supplies for nail salons and hairdressers, clothes, travel agencies, tax advisers and several Vietnamese places to eat."] },
          { id: "duong-di", title: "Getting there", paragraphs: ["Trams **M8, 18 and 21** stop at the main entrance."] },
        ],
        faq: [{ q: "When is the Dong Xuan Center open?", a: "Monday and Wednesday to Sunday, 10:00 to 20:00. It is closed on Tuesdays. Single traders may keep other hours." }, { q: "Is the Dong Xuan Center open on Sundays?", a: "Yes, from 10:00 to 20:00 according to its website." }, { q: "Can private customers shop at the Dong Xuan Center?", a: "Yes, the stores also sell to private customers." }],
      },
      vi: {
        sections: [
          { id: "gioi-thieu", title: "Chợ Đồng Xuân Berlin là gì?", paragraphs: ["**Dong Xuan Center** không phải một cửa hàng mà là khu chợ bán sỉ nằm trên khu nhà máy cũ ở quận Lichtenberg, mở từ năm **2005**. Theo trang web của chợ, có hơn 400 người buôn bán trong sáu nhà chợ, đến từ Việt Nam, Trung Quốc, Ấn Độ, Pakistan, Thổ Nhĩ Kỳ và nơi khác.", "Khách lẻ cũng mua được."] },
          { id: "mua-gi", title: "Ở chợ có bán gì?", paragraphs: ["Thực phẩm: gạo và bún mì, gia vị và nước chấm, rau quả, thịt cá, đồ đông lạnh, bánh kẹo, cà phê, trà và đồ uống khác, cùng bát, chảo và bộ ấm trà.", "Ngoài ra có đồ nghề cho tiệm nail và tiệm tóc, quần áo, văn phòng du lịch, tư vấn thuế và nhiều quán ăn Việt."] },
          { id: "duong-di", title: "Đường đến chợ", paragraphs: ["Tàu điện **M8, 18 và 21** dừng ngay trước cổng chính."] },
        ],
        faq: [{ q: "Chợ Đồng Xuân Berlin mở cửa mấy giờ?", a: "Thứ Hai và thứ Tư đến Chủ nhật, từ 10 giờ đến 20 giờ. Thứ Ba nghỉ. Từng cửa hàng trong chợ có thể có giờ khác." }, { q: "Chợ Đồng Xuân Berlin có mở Chủ nhật không?", a: "Có, theo trang web của chợ là từ 10 giờ đến 20 giờ." }, { q: "Khách lẻ có mua được ở chợ Đồng Xuân Berlin không?", a: "Được, các cửa hàng bán cả cho khách lẻ." }],
      },
    },
    sources: ["https://dong-xuan-berlin.de/", "https://dong-xuan-berlin.de/entdecken.html", "https://dong-xuan-berlin.de/ueber.html"],
    checked: "2026-12-24",
  },
];
