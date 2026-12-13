import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-dau-hieu-la/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mong-khach-co-dau-hieu-la",
  lesson: "mong-co-dau-hieu-la",
  category: "salon",
  title: "Móng khách có dấu hiệu lạ: khi nào thợ nail nên dừng và nói sao cho khéo",
  metaTitle: "Móng khách có dấu hiệu lạ: thợ nail nên dừng khi nào?",
  metaDescription:
    "Móng khách có dấu hiệu lạ như đỏ, sưng, có mủ, tách móng hay vệt sậm màu: khi nào thợ nail nên dừng, câu nói nhẹ nhàng và việc cần dọn sau khi khách về.",
  keyword: "móng khách có dấu hiệu lạ",
  keywords: ["ngón tay sưng đỏ có làm nail được không", "thợ nail từ chối khách", "vệt sậm màu dưới móng", "móng tách khỏi nền có sơn được không", "cách khuyên khách đi khám", "khử trùng dụng cụ nail"],
  excerpt: "Một ngón đỏ và sưng, khách nói cứ sơn che lại. Thợ không đoán bệnh, chỉ cần biết ba dấu hiệu để dừng, một câu nói riêng và việc dọn bàn sau đó.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-mong-co-dau-hieu-la"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô thợ nhìn kỹ một ngón tay của khách, bên phải là chủ tiệm đứng cạnh thợ",
  },
  takeaways: [
    "Thợ **không đoán bệnh, không chữa, không chỉ thuốc**. Việc của mình là thấy lạ thì dừng.",
    "Dừng khi: da quanh móng đỏ, sưng, đau hoặc có mủ; da rách hay chảy máu; móng tách ra hoặc đổi màu lạ.",
    "Có **vệt sậm màu** dưới móng mà khách không nhớ bị va đập: khuyên khách đi khám sớm.",
    "Đừng sơn che. Che rồi khách khó thấy nó nặng thêm, và dụng cụ có thể lây qua người khác.",
    "Nói nhỏ, nói riêng. Khách về rồi thì rửa tay, lau bàn, khử trùng dụng cụ.",
  ],
  intro: [
    "Móng khách có dấu hiệu lạ là lúc người thợ khó mở miệng nhất. Khách đưa tay ra, một ngón vừa đỏ vừa sưng, rồi nói: “Không sao đâu, em sơn che lại giúp chị.” Làm thì không yên tâm, từ chối thì sợ khách ngại.",
    "Bài viết này đi cùng bài học video “Móng khách có gì lạ: làm hay từ chối?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và người khách là nhân vật minh họa. **Bài này không phải lời khuyên y tế** và không thay được bác sĩ. Nó chỉ giúp thợ biết lúc nào nên dừng tay và nói sao cho khách dễ nghe.",
  ],
  sections: [
    {
      id: "tho-khong-doan-benh",
      title: "Mình là thợ, không phải bác sĩ",
      blocks: [
        { p: "Linh quay qua hỏi chị Thu: làm, hay từ chối? Chị Thu trả lời gọn: “Mình là thợ, không phải bác sĩ. Mình không đoán bệnh.” Nghe thì như né, thật ra đó là cách an toàn cho cả hai bên. Nhìn bằng mắt thì không ai trong tiệm biết chắc chuyện gì đang xảy ra với ngón tay đó." },
        { p: "Nói sai tên bệnh có thể làm khách sợ vô ích, hoặc tệ hơn, làm khách yên tâm nhầm rồi không đi khám. Còn **tả điều mình thấy** thì luôn đúng: “Em thấy ngón này đỏ và sưng.” Thợ chỉ cần trả lời một câu hỏi duy nhất: chỗ này có bình thường để làm không? Nếu không chắc thì coi như không." },
        { p: "Chủ tiệm nên nói trước với cả tiệm rằng ai thấy lạ đều được quyền dừng, không cần xin phép và không bị trách vì mất một bộ móng. Thợ mới nhất cũng vậy. Không có câu đó, thợ dễ ráng làm cho xong vì sợ chủ buồn." },
      ],
    },
    {
      id: "ba-dau-hieu-phai-dung",
      title: "Ba dấu hiệu thấy là dừng",
      blocks: [
        { p: "Tháo sơn cũ xong, trước khi dũa hay đẩy da, nhìn cả mười ngón dưới đèn sáng. Thấy một trong ba nhóm sau thì dừng lại:" },
        { img: { src: img("ba-dau-hieu-dung-lai"), w: 900, h: 980, alt: "Khung hình video “Đừng làm khi thấy”: da quanh móng đỏ, sưng, đau, có mủ; rách da, chảy máu kể cả vết nhỏ; móng tách, đổi màu lạ mà khách không biết vì sao; ghi chú không thay lời bác sĩ", caption: "Ba nhóm dấu hiệu để dừng tay. Không thay lời bác sĩ." } },
        {
          table: {
            head: ["Thợ thấy", "Thợ làm", "Thợ không làm"],
            rows: [
              ["Da quanh móng đỏ, sưng, đau hoặc có mủ", "Dừng, khuyên khách đi khám da liễu", "Không chích, không nặn, không ngâm cho bớt"],
              ["Da rách hay chảy máu, kể cả vết nhỏ", "Dừng, đợi lành rồi hẹn lại", "Không sơn hay thoa hóa chất lên chỗ rách"],
              ["Móng tách ra hoặc đổi màu mà khách không biết vì sao", "Để móng trống, khuyên khách đi khám", "Không dũa mỏng, không che bằng gel"],
              ["Vệt sậm màu dưới móng, khách không nhớ bị va đập", "Khuyên khách đi khám sớm", "Không đoán, không nói “chắc không sao”"],
            ],
          },
        },
        { p: "Dòng cuối cần nói thêm một chút. Nếu có vệt sậm màu dưới móng mà khách không nhớ bị va đập, hãy khuyên khách đi khám sớm. Bác sĩ muốn xem để loại trừ những nguyên nhân nghiêm trọng. Thợ chỉ cần chuyển lời như vậy, bình tĩnh, không đoán thêm. Khách nhớ là từng bị kẹp cửa mà vẫn lo, câu trả lời cũng là hỏi bác sĩ." },
        { note: "Nếu khách nói thấy sốt, chỗ đỏ lan nhanh hoặc đau nhiều, đừng hẹn “vài bữa coi sao”. Khuyên khách liên hệ cơ sở y tế ngay trong ngày.", kind: "warn", title: "Khi khách thấy không khỏe" },
      ],
    },
    {
      id: "vi-sao-khong-son-che",
      title: "Vì sao không sơn che lại?",
      blocks: [
        { p: "Khách xin che vì ngại, hoặc vì tối nay có tiệc. Có hai lý do để không làm. Một, sơn lên rồi khách khó thấy chỗ đó nặng thêm, có khi hai ba tuần sau tháo ra mới biết. Hai, dũa, kềm, cọ vừa chạm vào ngón đó có thể lây qua người khác." },
        { p: "Còn chín ngón kia thì sao? Video chỉ nói tới ngón có dấu hiệu lạ. Bài học [khi nào không làm cho khách](lesson:khi-nao-khong-lam) cho biết những móng lành vẫn có thể làm, miễn là dụng cụ được xử lý thật kỹ sau đó. Nếu thợ thấy phân vân, hoặc chỗ đỏ lan rộng, cách chắc hơn là hẹn lại cả bộ. Mất một buổi làm vẫn nhẹ hơn là làm rồi lo." },
      ],
    },
    {
      id: "noi-sao-cho-kheo",
      title: "Nói sao cho khéo, và ba điều đừng làm",
      blocks: [
        { p: "Linh nói nhẹ nhàng: “Móng này em chưa làm được. Chị ghé bác sĩ xem giúp em nhé.” Để ý chữ “chưa”. Nó cho khách biết cửa tiệm vẫn mở, chỉ là hôm nay thì không." },
        { img: { src: img("linh-noi-nhe-nhang"), w: 900, h: 980, alt: "Khung hình video Linh nói với khách: Móng này em chưa làm được, chị ghé bác sĩ xem nhé", caption: "Hai câu ngắn là đủ." } },
        { p: "Ba điều đừng làm:" },
        { img: { src: img("ba-dieu-dung-lam"), w: 900, h: 980, alt: "Khung hình video “3 điều đừng làm”: nói tên bệnh, để bác sĩ nói; chỉ thuốc, mình không kê thuốc; nói lớn, đó là chuyện riêng của khách", caption: "Không tên bệnh, không thuốc, không nói lớn." } },
        { ul: [
          "**Đừng nói tên bệnh.** Kể cả khi mình thấy giống hệt một người khách trước.",
          "**Đừng chỉ thuốc.** Kể cả thuốc bôi bán ngoài tiệm, kể cả mẹo ngâm nước muối hay tinh dầu.",
          "**Đừng nói lớn.** Nghiêng người lại, nói vừa đủ cho khách nghe, hoặc mời khách qua chỗ vắng.",
        ] },
        { p: "Khi khách nói thêm, thợ có thể đáp:" },
        {
          table: {
            head: ["Khách nói", "Thợ đáp"],
            rows: [
              ["“Em nghĩ chị bị gì vậy?”", "“Em không biết được chị ơi, em chỉ thấy nó đỏ với sưng. Bác sĩ xem là chắc nhất.”"],
              ["“Tối nay chị đi tiệc rồi.”", "“Em hiểu mà. Nhưng che lại thì em không yên tâm cho chị. Khi nào ổn chị ghé, em sắp giờ sớm cho chị.”"],
              ["“Tiệm khác vẫn làm cho chị.”", "“Dạ, còn em thì em xin phép không làm chỗ này, để chị đi khám trước đã.”"],
              ["“Vậy bôi gì cho hết em?”", "“Cái đó chị hỏi bác sĩ hoặc dược sĩ giúp em nha.”"],
            ],
          },
        },
        { p: "Khách đã đặt cọc thì sao? Tiệm nên có sẵn câu trả lời, ví dụ dời cọc qua lần sau hoặc trả lại, để khách không vì tiếc tiền mà đòi làm cho bằng được. Quy định về cọc mỗi nước một khác, bạn kiểm tra nơi mình mở tiệm." },
      ],
    },
    {
      id: "sau-khi-khach-ve",
      title: "Khách về rồi: rửa tay, lau bàn, khử trùng",
      blocks: [
        { p: "Dù chỉ mới cầm tay khách lên xem, thợ vẫn rửa tay, lau bàn, khử trùng dụng cụ đã chạm vào. Đồ dùng một lần như dũa giấy thì bỏ. Dung dịch khử khuẩn phải ngâm đủ thời gian ghi trên chai, và dụng cụ cần được chà sạch trước đó. Từng bước nằm trong bài [khử khuẩn dụng cụ sau mỗi khách](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("rua-tay-khu-trung"), w: 900, h: 980, alt: "Khung hình video nhắc việc sau khi khách về: rửa tay, lau bàn, khử trùng dụng cụ", caption: "Làm ngay, trước khi mời khách kế tiếp." } },
        { p: "Rồi ghi lại một dòng ngắn, chỉ tả điều đã thấy: “Ngày 5, ngón trỏ phải đỏ, sưng, chưa làm, đã khuyên đi khám.” Không ghi tên bệnh. Trên VaraaAi, ô ghi chú riêng trong [sổ khách hàng](lesson:khach-hang) chỉ tiệm thấy. Đây là thông tin về sức khỏe, nên chỉ ghi điều cần cho lần hẹn sau và chỉ cho người cần biết xem. Quy định về dữ liệu cá nhân mỗi nước một khác." },
        { p: "Trong câu chuyện, vài tuần sau khách quay lại: “Bác sĩ nói ổn rồi. May mà em nhắc chị.” Không phải lần nào cũng kết thúc đẹp như vậy, và có khách sẽ không quay lại. Nhưng khách quay lại thì thợ nhìn kỹ lần nữa, thấy da lành, móng bình thường rồi mới làm." },
        { note: "Hỏi một câu là đủ: “Bác sĩ có dặn gì về chuyện làm móng không chị?” Nếu bác sĩ dặn chờ thì chờ. Không cần hỏi khách bị gì.", kind: "tip", title: "Khi khách trở lại" },
      ],
    },
  ],
  howTo: {
    title: "Sáu bước khi thấy móng khách có gì lạ",
    id: "sau-buoc-khi-thay-la",
    after: "sau-khi-khach-ve",
    lead: "In ra, dán ở khu pha sơn hoặc phòng nghỉ, đừng dán chỗ khách ngồi.",
    steps: [
      { name: "Nhìn trước khi làm", text: "Xem đủ mười ngón dưới đèn sáng, lúc móng đã sạch sơn." },
      { name: "Thấy lạ thì dừng", text: "Đặt dụng cụ xuống. Không thử dũa thêm chút để xem sao." },
      { name: "Tả, đừng đoán", text: "“Em thấy chỗ này đỏ và sưng.” Không nói tên bệnh." },
      { name: "Khuyên đi khám, nói nhỏ", text: "“Móng này em chưa làm được. Chị ghé bác sĩ da liễu xem giúp em nhé.”" },
      { name: "Dọn kỹ", text: "Rửa tay, lau bàn, khử trùng dụng cụ, bỏ đồ dùng một lần." },
      { name: "Ghi một dòng", text: "Ngày, ngón nào, thấy gì, đã khuyên gì. Để riêng trong hồ sơ khách." },
    ],
  },
  faq: [
    { q: "Ngón tay sưng đỏ có làm nail được không?", a: "Không làm ngón đó. Da quanh móng đỏ, sưng, đau hoặc có mủ là dấu hiệu để dừng. Thợ khuyên khách đi khám da liễu và hẹn lại khi đã ổn." },
    { q: "Có nên sơn che móng bị đổi màu?", a: "Không, nếu khách không biết vì sao móng đổi màu. Che rồi thì khó thấy nó thay đổi. Để móng trống và khuyên khách đi khám." },
    { q: "Khách có vệt sậm màu dưới móng thì nói gì?", a: "Hỏi khách có nhớ bị va đập không. Nếu không nhớ, khuyên khách đi khám sớm và đừng đoán nguyên nhân. Nói riêng, giọng bình tĩnh." },
    { q: "Từ chối làm thì khách giận, phải làm sao?", a: "Nói bằng sự lo cho khách, đừng bằng quy định: “Che lại thì em không yên tâm cho chị.” Giữ cửa mở bằng cách hẹn lại khi đã ổn. Nếu khách vẫn giận, thợ cũng không cần làm cho vừa lòng." },
    { q: "Khách nói bác sĩ bảo ổn rồi thì làm được chưa?", a: "Nhìn lại móng và da một lần nữa. Nếu đã bình thường và bác sĩ không dặn kiêng thì làm. Nếu vẫn còn đỏ, sưng hay tách móng thì hẹn thêm." },
  ],
  related: ["khi-nao-khong-lam", "ve-sinh-dung-cu", "khach-hang", "khach-noi-lam-tu-nhien"],
};

export default article;
