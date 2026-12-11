import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/den-uv-da-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "den-ho-gel-va-da-tay",
  lesson: "den-uv-da-tay",
  category: "tips",
  title: "Đèn hơ gel và da tay: đèn LED có tia UV không, hơ bao lâu là đủ và cách che da tay",
  metaTitle: "Đèn hơ gel và da tay: đèn LED có tia UV không?",
  metaDescription:
    "Đèn hơ gel LED vẫn phát tia UVA. Bài viết giải thích hơ bao lâu là đủ, cách dùng kem chống nắng phổ rộng hoặc găng hở ngón và cách dưỡng da tay khi làm gel.",
  keyword: "đèn hơ gel và da tay",
  keywords: ["đèn LED hơ gel có tia UV không", "kem chống nắng trước khi làm móng gel", "găng tay hở ngón khi hơ gel", "hơ gel bao lâu", "hơ đèn lâu gel có bền hơn", "da tay khô khi làm gel"],
  excerpt: "Bốn câu đúng hay sai về đèn hơ gel và da tay: đèn LED có tia UV không, kem chống nắng có thừa không, hơ lâu có bền hơn không và dưỡng ẩm có giúp gì không.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("hai-ban-tay-son-gel-do-trong-den-led"),
    alt: "Hai bàn tay với móng gel màu đỏ hồng đặt trong chiếc đèn hơ gel LED màu trắng đang sáng trên bàn làm móng",
  },
  takeaways: [
    "Đèn LED hơ gel **vẫn phát tia UVA**, chỉ là thời gian hơ ngắn hơn đèn UV kiểu cũ.",
    "Muốn che da tay, **kem chống nắng phổ rộng** thoa lên mu bàn tay hoặc **găng tay hở ngón** là cách đơn giản.",
    "Hơ **đúng thời gian hãng gel hướng dẫn** là đủ; hơ thêm không làm gel bền hơn.",
    "Kem tay và dầu dưỡng viền móng mỗi ngày giúp da tay đỡ khô khi bạn làm móng thường xuyên.",
    "Thấy đốm lạ trên da tay, hãy hỏi **bác sĩ da liễu**; thợ nail không chẩn đoán được da.",
  ],
  intro: [
    "Đèn hơ gel và da tay là câu hỏi mà nhiều khách làm gel đều đặn hay thắc mắc: ánh sáng tím trong đèn là gì, có cần làm gì để che da tay không, và hơ lâu hơn một chút có giúp gel bền hơn không. Có khá nhiều lời đồn quanh chuyện này, nên bài viết đi qua từng câu một, theo kiểu đúng hay sai.",
    "Bài viết đi theo bài học “Đèn hơ gel và da tay: Đúng hay Sai?” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách của salon Moja Beauty ở Helsinki. Bài không đưa ra lời khuyên y khoa; với câu hỏi về da của riêng bạn, người trả lời đúng là bác sĩ da liễu.",
  ],
  sections: [
    {
      id: "den-led-co-tia-uv-khong",
      title: "Câu 1: “Đèn LED hơ gel không có tia UV”: Sai",
      blocks: [
        { p: "Nhiều người nghĩ chữ LED nghĩa là không có tia UV. Thực ra LED chỉ là loại bóng phát sáng. Đèn LED làm móng vẫn phát tia UVA, vì gel cần đúng loại ánh sáng đó mới đông cứng. Khác biệt là đèn LED tập trung ánh sáng vào dải sóng mà gel cần, nên mỗi lớp hơ nhanh hơn." },
        { img: { src: img("den-led-ho-gel-phat-anh-sang-tim-xanh"), alt: "Bàn tay với móng sơn gel hồng nhạt đặt trong chiếc đèn LED trắng đang phát ánh sáng tím xanh, trên bàn làm móng sạch", caption: "Ánh sáng trong đèn LED làm móng vẫn có tia UVA." } },
        {
          table: {
            head: ["", "Đèn LED", "Đèn UV kiểu cũ"],
            rows: [
              ["Có phát tia UVA không", "Có", "Có"],
              ["Thời gian hơ thường gặp", "Khoảng 30–60 giây mỗi lớp", "Khoảng 2 phút mỗi lớp"],
              ["Gel dùng được", "Gel hợp với đèn LED", "Gel hợp với đèn UV"],
            ],
          },
        },
        { note: "Thời gian trong bảng chỉ để hình dung. Con số đúng là con số hãng gel ghi cho đúng loại đèn của họ.", kind: "info" },
      ],
    },
    {
      id: "kem-chong-nang-va-gang-tay",
      title: "Câu 2: “Thoa kem chống nắng lên tay trước khi làm móng là thừa”: Sai",
      blocks: [
        { p: "Nếu bạn muốn che da tay trong lúc hơ đèn, có hai cách đơn giản, và bạn chọn cách nào cũng được." },
        { img: { src: img("thoa-kem-chong-nang-len-mu-ban-tay"), alt: "Một bàn tay thoa kem chống nắng màu trắng lên mu bàn tay kia, bên cạnh là tuýp kem trắng trên bàn", caption: "Kem chống nắng phổ rộng thoa lên mu bàn tay và các ngón." } },
        {
          ul: [
            "**Kem chống nắng phổ rộng:** loại ghi chống cả UVA và UVB. Thoa lên mu bàn tay và các ngón trước khi đến salon để kem kịp thấm.",
            "**Găng tay hở ngón:** găng chống UV, chỉ để lộ phần móng. Nếu bạn có, cứ mang theo; thợ vẫn làm móng bình thường.",
          ],
        },
        { note: "Kem dính trên mặt móng làm gel bám kém. Không sao cả: thợ sẽ lau sạch mặt móng trong bước chuẩn bị, nhưng bạn nên tránh thoa kem dày lên chính móng.", kind: "tip", title: "Tránh thoa kem lên móng" },
      ],
    },
    {
      id: "ho-den-bao-lau",
      title: "Câu 3: “Hơ đèn càng lâu, gel càng bền”: Sai",
      blocks: [
        { p: "Gel cứng lại khi nhận đủ ánh sáng trong thời gian hãng gel đã thử. Hơ đúng thời gian đó là đủ. Cho tay nằm thêm trong đèn không làm gel bám chắc hơn hay bóng lâu hơn." },
        { img: { src: img("bam-nut-hen-gio-tren-den-ho-gel"), alt: "Ngón tay bấm nút hẹn giờ trên đèn hơ gel màu trắng, bàn tay kia với móng gel màu nude đặt chờ bên cạnh", caption: "Thời gian hơ theo hướng dẫn của hãng gel." } },
        { p: "Điều làm gel bền là những thứ khác: chuẩn bị móng kỹ, các lớp mỏng, bịt mép đầu móng. Bài [các lớp sơn gel](lesson:giai-phau-mong-gel) giải thích từng bước." },
        { p: "Hơ thiếu thì ngược lại: gel chưa cứng hẳn dễ bong, và gel chưa đông cứng dính lên da có thể gây kích ứng. Dấu hiệu và cách phòng tránh có trong bài [dị ứng sơn gel](lesson:di-ung-hoa-chat)." },
        { note: "Một số gel tỏa nhiệt khi đông cứng, nên bạn có thể thấy nóng rát vài giây. Hãy nói với thợ: thợ có thể cho bạn rút tay ra một chút rồi hơ tiếp, hoặc dùng chế độ tăng sáng dần nếu đèn có.", kind: "tip", title: "Thấy nóng trong đèn" },
      ],
    },
    {
      id: "duong-am-da-tay",
      title: "Câu 4: “Dưỡng ẩm tay và viền móng giúp da tay đỡ khô”: Đúng",
      blocks: [
        { p: "Làm móng thường xuyên nghĩa là tay hay được rửa, lau cồn, và mỗi lần tháo gel lại tiếp xúc acetone. Da quanh móng vì thế dễ khô và xước măng rô. Kem tay và dầu dưỡng viền móng mỗi ngày giúp da mềm hơn." },
        { img: { src: img("xoa-dau-duong-vien-mong-va-kem-tay"), alt: "Hai bàn tay với móng gel nude bóng đang xoa dầu dưỡng vào các ngón, bên cạnh là lọ dầu thủy tinh nâu và ống nhỏ giọt trên khăn vải", caption: "Dầu dưỡng viền móng và kem tay mỗi ngày." } },
        {
          ul: [
            "Nhỏ một giọt dầu dưỡng lên viền da mỗi móng, xoa cho thấm, tốt nhất là buổi tối.",
            "Thoa kem tay sau khi rửa tay, nhất là mùa đông khi không khí khô.",
            "Đeo găng khi rửa bát hay lau dọn.",
          ],
        },
        { p: "Mùa đông ở Phần Lan làm da tay khô nhanh hơn. Bài [chăm sóc móng và mi mùa đông](lesson:mi-mong-mua-dong) có thêm vài thói quen nhỏ." },
      ],
    },
    {
      id: "khi-nao-hoi-bac-si",
      title: "Khi nào nên hỏi bác sĩ da liễu",
      blocks: [
        { p: "Thợ nail nhìn tay bạn mỗi lần làm móng, nhưng thợ không phải bác sĩ và không chẩn đoán được da. Nếu bạn thấy một đốm lạ trên da tay, một nốt thay đổi màu hay hình dạng, hoặc bất cứ điều gì khiến bạn lo, hãy hỏi bác sĩ da liễu." },
        { note: "Nếu da tay đang trầy, viêm hay đang điều trị, hãy báo thợ trước khi làm. Có khi nên đợi da lành rồi mới làm gel.", kind: "warn", title: "Da đang có vấn đề" },
        { p: "Còn lại, làm gel là chuyện thoải mái: chọn màu, chọn dáng và mang theo kem chống nắng hay găng hở ngón nếu bạn muốn. Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi và hỏi thợ thời gian hơ của loại gel salon đang dùng." },
      ],
    },
  ],
  faq: [
    {
      q: "Đèn LED hơ gel có tia UV không?",
      a: "Có. Đèn LED làm móng vẫn phát tia UVA, vì gel cần loại ánh sáng này để đông cứng. Đèn LED chỉ hơ nhanh hơn đèn UV kiểu cũ.",
    },
    {
      q: "Có nên thoa kem chống nắng trước khi làm móng gel?",
      a: "Nếu bạn muốn che da tay, kem chống nắng phổ rộng thoa lên mu bàn tay và ngón là cách đơn giản. Tránh thoa dày lên mặt móng; thợ sẽ lau sạch móng trước khi sơn.",
    },
    {
      q: "Găng tay hở ngón khi hơ gel là gì?",
      a: "Là găng chống UV che mu bàn tay và ngón, chỉ để lộ phần móng. Bạn có thể mang găng của mình đến salon, thợ vẫn sơn và hơ gel bình thường.",
    },
    {
      q: "Hơ gel bao lâu là đủ?",
      a: "Đủ là đúng thời gian hãng gel ghi cho loại đèn của họ, thường khoảng 30–60 giây với đèn LED. Hơ thêm không làm gel bền hơn, còn hơ thiếu thì gel dễ bong.",
    },
    {
      q: "Đèn hơ gel có hại da tay không?",
      a: "Đèn hơ gel, kể cả đèn LED, đều phát tia UVA. Nếu muốn che da tay, bạn có thể dùng kem chống nắng phổ rộng hoặc găng hở ngón. Với câu hỏi về da của riêng bạn, hoặc khi thấy đốm lạ, hãy hỏi bác sĩ da liễu.",
    },
    {
      q: "Làm gel thường xuyên bị khô da tay thì làm sao?",
      a: "Thoa kem tay sau khi rửa tay và nhỏ dầu dưỡng viền móng mỗi ngày. Đeo găng khi rửa bát hay lau dọn cũng giúp da đỡ khô.",
    },
  ],
  related: ["giai-phau-mong-gel", "son-gel", "di-ung-hoa-chat", "mi-mong-mua-dong", "mong-co-can-tho"],
};

export default article;
