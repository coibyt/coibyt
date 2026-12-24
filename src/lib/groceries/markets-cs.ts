// Sapa in Prague, from the website of the company that owns and runs it, and from its shops' own pages.
import type { Market } from "./markets";

export const CZ_MARKETS: Market[] = [
  {
    slug: "sapa", region: "CZ", city: "praha", name: "Sapa",
    title: { cs: "Sapa Praha: tržnice, obchody s potravinami a jak se tam dostat", en: "Sapa in Prague: the market, its food stores and how to get there", vi: "Chợ Sapa Praha: giờ mở cửa, cửa hàng thực phẩm và đường đi" },
    lead: {
      cs: "Vietnamská tržnice a obchodní areál v Praze-Písnici: asi 780 provozoven na zhruba 30 hektarech, s potravinami, restauracemi, oděvy i službami.",
      en: "The Vietnamese market and trade centre in Prague-Písnice: about 780 businesses on roughly 30 hectares, with food, places to eat, clothes and services.",
      vi: "Khu chợ và trung tâm thương mại của người Việt ở Písnice, Praha: khoảng 780 gian hàng trên chừng 30 hecta, có thực phẩm, quán ăn, quần áo và dịch vụ.",
    },
    address: "Libušská 319/126, 142 00 Praha 4", lat: 50.001662, lng: 14.467208,
    hours: [[{ cs: "Podle webu společnosti Saparia", en: "According to the website of Saparia, the owner", vi: "Theo trang web của công ty Saparia, chủ khu chợ" }, { cs: "Pondělí až neděle 9:00–17:30", en: "Monday to Sunday 9:00–17:30", vi: "Thứ Hai đến Chủ nhật 9:00–17:30" }]],
    text: {
      cs: {
        sections: [
          { id: "gioi-thieu", title: "Co je Sapa?", paragraphs: ["**Sapa** není jeden obchod, ale velký areál na jihu Prahy. Vlastní a provozuje ho společnost Saparia, která uvádí asi **780 provozoven**, plochu kolem 30 hektarů a 1 000 až 1 500 pracujících lidí.", "Areál vznikl spojením dvou potravinářských podniků, masokombinátu v Písnici a drůbežáren Xaverov. Drůbežárny převzala Saparia v roce 2008."] },
          { id: "mua-gi", title: "Co se tu dá koupit?", paragraphs: ["Prodávají se tu hlavně potraviny, oděvy, obuv, elektronika a domácí potřeby. V areálu jsou také restaurace, kadeřnictví, cestovní služby, lékařské ordinace a knihkupectví.", "Na potraviny můžete zajít třeba do prodejen Tamda Foods a Jasmino. Obě uvádějí, že u nich nakoupíte i bez IČO nebo živnostenského listu."] },
          { id: "duong-di", title: "Jak se do Sapy dostanete?", paragraphs: ["Autobusem na zastávku **Sídliště Písnice**, kam podle prodejny Tamda Foods jezdí mimo jiné linky 113 a 331. Autem můžete parkovat na vyznačených místech u západní nebo jižní brány, případně v areálu."] },
        ],
        faq: [{ q: "Kdy má Sapa otevřeno?", a: "Společnost Saparia na svém webu uvádí pondělí až neděli 9:00–17:30. Jednotlivé obchody mají vlastní otevírací dobu, například Tamda Foods otevírá ve všední dny v 8 hodin." }, { q: "Může v Sapě nakupovat každý?", a: "Tamda Foods a Jasmino uvádějí, že prodávají i zákazníkům bez IČO nebo živnostenského listu. U ostatních prodejců se zeptejte na místě." }, { q: "Má Sapa otevřeno v neděli?", a: "Ano, podle webu společnosti Saparia od 9:00 do 17:30." }],
      },
      en: {
        sections: [
          { id: "gioi-thieu", title: "What is Sapa?", paragraphs: ["**Sapa** is not a single store but a large site in the south of Prague. It is owned and run by the company Saparia, which counts about **780 businesses**, some 30 hectares and 1,000 to 1,500 people working there.", "The site was formed from two former food plants, the Písnice meat works and the Xaverov poultry works. Saparia took over the poultry works in 2008."] },
          { id: "mua-gi", title: "What can you buy?", paragraphs: ["Mostly food, clothes, shoes, electronics and household goods. There are also restaurants, hairdressers, travel services, doctors' surgeries and a bookshop.", "For food you can go to Tamda Foods or Jasmino, for example. Both say that you can shop without a company number or trade licence."] },
          { id: "duong-di", title: "Getting there", paragraphs: ["Take a bus to the stop **Sídliště Písnice**; according to Tamda Foods, lines 113 and 331 are among those that go there. By car you can use the marked spaces at the west or south gate, or park on the site."] },
        ],
        faq: [{ q: "When is Sapa open?", a: "Saparia's website gives Monday to Sunday, 9:00 to 17:30. Each store keeps its own hours; Tamda Foods, for example, opens at 8:00 on weekdays." }, { q: "Can anyone shop at Sapa?", a: "Tamda Foods and Jasmino say that they also sell to customers without a company number or trade licence. Ask the other traders when you are there." }, { q: "Is Sapa open on Sundays?", a: "Yes, from 9:00 to 17:30 according to Saparia's website." }],
      },
      vi: {
        sections: [
          { id: "gioi-thieu", title: "Chợ Sapa Praha là gì?", paragraphs: ["**Sapa** không phải một cửa hàng mà là một khu rất rộng ở phía nam Praha. Chủ và đơn vị điều hành là công ty Saparia. Theo công ty, ở đây có khoảng **780 gian hàng** trên chừng 30 hecta, với 1.000 đến 1.500 người làm việc.", "Khu này vốn là hai nhà máy thực phẩm cũ: nhà máy thịt Písnice và nhà máy gia cầm Xaverov. Saparia tiếp quản nhà máy gia cầm năm 2008."] },
          { id: "mua-gi", title: "Ở chợ có bán gì?", paragraphs: ["Chủ yếu là thực phẩm, quần áo, giày dép, đồ điện tử và đồ gia dụng. Ngoài ra có quán ăn, tiệm tóc, dịch vụ du lịch, vé máy bay, phòng khám và hiệu sách.", "Muốn mua thực phẩm, bạn có thể vào Tamda Foods hoặc Jasmino. Cả hai đều ghi rõ là không cần mã số công ty hay giấy phép kinh doanh vẫn mua được."] },
          { id: "duong-di", title: "Đường đến chợ", paragraphs: ["Đi xe buýt đến bến **Sídliště Písnice**; theo Tamda Foods, các tuyến 113 và 331 có dừng ở đây. Đi ô tô thì đậu ở chỗ có vạch gần cổng phía tây hoặc phía nam, hoặc đậu trong khu chợ."] },
        ],
        faq: [{ q: "Chợ Sapa Praha mở cửa mấy giờ?", a: "Trang web của Saparia ghi thứ Hai đến Chủ nhật, 9:00–17:30. Mỗi cửa hàng có giờ riêng, ví dụ Tamda Foods mở từ 8 giờ sáng các ngày trong tuần." }, { q: "Khách lẻ có mua được ở chợ Sapa không?", a: "Tamda Foods và Jasmino ghi rõ có bán cho khách không có mã số công ty hay giấy phép kinh doanh. Với các cửa hàng khác, bạn hỏi tại chỗ nhé." }, { q: "Chợ Sapa có mở Chủ nhật không?", a: "Có, theo trang web của Saparia là từ 9:00 đến 17:30." }],
      },
    },
    sources: ["https://saparia.cz/", "https://tamdagroup.eu/cs/asijske-potraviny-praha", "https://www.jasmino.cz/prodejna"],
    checked: "2026-12-25",
  },
];
