import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-xin-bot-gia/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khach-xin-bot-gia-tiem-nail",
  lesson: "khach-xin-bot-gia",
  category: "salon",
  title: "Khách xin bớt giá ở tiệm nail: ba câu trả lời nhẹ nhàng mà không phải bớt",
  metaTitle: "Khách xin bớt giá ở tiệm nail: 3 câu trả lời khéo",
  metaDescription:
    "Khách xin bớt giá 50 nghìn, gật đầu hoài thì một tháng mất bao nhiêu? Xem cách tính, ba câu trả lời nhẹ nhàng cho thợ nail và lúc nào mới nên bớt tiền.",
  keyword: "khách xin bớt giá",
  keywords: ["khách trả giá làm nail", "cách từ chối giảm giá khéo", "khách mặc cả tiệm nail", "có nên bớt giá cho khách quen", "câu trả lời khi khách xin giảm giá", "tặng quà thay vì giảm giá"],
  excerpt: "Bớt 50 nghìn nghe nhỏ, nhưng ba khách một ngày là 3,9 triệu một tháng. Đây là ba câu để thợ trả lời cho nhẹ nhàng, và khi nào tiệm nên bớt thật.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-xin-bot-gia"),
    alt: "Tranh minh họa tiệm nail: bên trái là người khách cầm hóa đơn năn nỉ vui vẻ, bên phải là chủ tiệm cầm máy tính",
  },
  takeaways: [
    "Bớt 50 nghìn cho ba khách mỗi ngày, 26 ngày là **3,9 triệu một tháng** (số ví dụ).",
    "Khách không hỏi thì trả đủ. Khách quen mà biết, họ sẽ thấy mình thiệt.",
    "Ba câu để dùng: **nói thẳng và cảm ơn**, **đổi sang bộ nhẹ hơn**, **tặng thứ khác thay vì bớt**.",
    "Nói xong thì cười rồi thôi, đừng giải thích dài.",
    "Chỉ bớt khi tiệm làm sai. Đó là sửa lỗi.",
  ],
  intro: [
    "Khách xin bớt giá thường chẳng có ý gì xấu. Làm xong, khách cầm hóa đơn, cười: “Bớt chị 50 nghìn đi em.” Người ta hỏi theo thói quen, giống như đi chợ. Nhưng thợ thì bối rối, sợ khách buồn, nên buột miệng: “Dạ, thôi em bớt.”",
    "Bài viết này đi cùng bài học video “Khách xin bớt giá: ba câu trả lời không mất lòng” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần bảng câu trả lời và cách tính quà tặng là phần viết thêm.",
  ],
  sections: [
    {
      id: "bot-50-nghin-mat-bao-nhieu",
      title: "Bớt 50 nghìn, một tháng mất bao nhiêu?",
      blocks: [
        { p: "Nghe Linh bớt cho khách, chị Thu không la. Chị lấy máy tính ra bấm. Mỗi ngày bớt cho ba khách, mỗi khách 50 nghìn, là 150 nghìn. Một tháng làm 26 ngày, là 3,9 triệu." },
        { img: { src: img("mot-thang-mat-bao-nhieu"), w: 900, h: 980, alt: "Khung hình video: 150K nhân 26 ngày bằng âm 3,9 triệu mỗi tháng, ghi chú ví dụ minh họa", caption: "Từng lần thì nhỏ, cộng lại thì không." } },
        { p: "Cộng cả năm 12 tháng là 46,8 triệu. Thử nhìn theo kiểu khác: nếu một bộ ở tiệm bạn giá 400 nghìn (ví dụ), thì 3,9 triệu bằng gần 10 bộ. Nghĩa là mỗi tháng tiệm làm gần mười bộ chỉ để bù phần đã bớt. Mà tiền thuê nhà, sơn gel, tiền công của mười bộ đó vẫn phải trả." },
        {
          table: {
            head: ["Số khách được bớt mỗi ngày", "Mất một ngày", "Mất một tháng (26 ngày)"],
            rows: [
              ["1 khách × 50K", "50K", "1,3 triệu"],
              ["2 khách × 50K", "100K", "2,6 triệu"],
              ["3 khách × 50K", "150K", "3,9 triệu"],
              ["5 khách × 50K", "250K", "6,5 triệu"],
            ],
          },
        },
        { p: "Muốn biết số của tiệm mình, trong một tuần bạn nhờ thợ ghi lại mỗi lần bớt: bớt bao nhiêu, cho ai, vì sao. Nhiều chủ tiệm không biết khoản này tồn tại, vì nó không nằm trong sổ chi. Nó chỉ làm doanh thu thấp đi một cách khó hiểu." },
      ],
    },
    {
      id: "khach-khong-hoi-thi-sao",
      title: "Còn những khách không hỏi?",
      blocks: [
        { p: "Chuyện thứ hai khó thấy hơn tiền. Khách nào không hỏi thì trả đủ. Khách quen tới đều mỗi tháng, chưa bao giờ mặc cả, hôm nào tình cờ nghe người ghế bên được bớt 50 nghìn, họ nghĩ sao? Người dễ chịu nhất lại trả nhiều nhất." },
        { p: "Vì vậy câu hỏi của chủ tiệm là: giá ở tiệm mình có giống nhau cho mọi người không? Khi câu trả lời là có, thợ nói “giá chung” mà không ngượng. Muốn vậy, giá phải viết ra chỗ khách thấy được trước khi ngồi xuống. Nếu bảng giá còn mơ hồ kiểu “từ 300 nghìn”, khách hỏi bớt là phải. Bài [bảng giá tiệm](lesson:bang-gia) chỉ cách viết, còn bài [vì sao bộ móng giá khác nhau](lesson:vi-sao-bo-mong-gia-khac-nhau) giúp bạn giải thích lúc khách chê mắc." },
      ],
    },
    {
      id: "ba-cau-tra-loi",
      title: "Ba câu trả lời, nhẹ nhàng mà không bớt",
      blocks: [
        { h3: "Câu một: nói thẳng, rồi cảm ơn" },
        { p: "“Dạ giá này tiệm để chung cho mọi người. Em cảm ơn chị.” Câu này dùng được ở quầy, khi bộ móng đã xong. Nó ngắn, không chê khách, và cũng không hé cửa để kỳ kèo thêm." },
        { img: { src: img("cau-mot-gia-chung"), w: 900, h: 980, alt: "Khung hình video câu thứ nhất “Nói thẳng, cảm ơn”, Linh nói: Dạ giá này là giá chung ạ", caption: "Câu 1: một giá cho mọi người." } },
        { h3: "Câu hai: đổi bộ, giữ giá" },
        { p: "Câu này dùng **trước khi làm**: “Bộ không vẽ nhẹ hơn 80 nghìn, chị chọn bộ đó nhé?” Khách trả ít hơn vì tiệm làm ít việc hơn. Thợ không mất công không, khách vẫn hợp túi tiền. Đây là câu có ích nhất cho người thật sự đang phải tính toán chi tiêu." },
        { img: { src: img("cau-hai-doi-bo"), w: 900, h: 980, alt: "Khung hình video câu thứ hai “Đổi bộ, giữ giá”, Linh nói: Bộ không vẽ nhẹ hơn 80K", caption: "Câu 2: bớt việc thì bớt tiền." } },
        { p: "Muốn thợ nói được câu này, tiệm phải có sẵn vài bậc giá: sơn một màu, thêm vẽ, thêm đá. Mỗi bậc chênh bao nhiêu thì ghi rõ, thợ khỏi phải tự nghĩ ra con số trước mặt khách." },
        { h3: "Câu ba: tặng thay vì bớt" },
        { p: "“Chị làm đủ năm lần, lần thứ sáu, em tặng dưỡng da tay.” Khách vẫn được một điều vui, và điều vui đó gắn với việc quay lại. Ai cũng có cơ hội như nhau, không phải người nào khéo xin mới được." },
        { img: { src: img("cau-ba-tang-thay-vi-bot"), w: 900, h: 980, alt: "Khung hình video câu thứ ba “Tặng thay vì bớt”, Linh nói: Đủ 5 lần, em tặng dưỡng da tay", caption: "Câu 3: quà cho khách quay lại." } },
        { p: "Thử so hai cách cho cùng một khách tới sáu lần. Lần nào cũng bớt 50 nghìn thì tiệm mất 300 nghìn. Tặng một lần dưỡng da tay thì tiệm tốn kem và ít phút công. Giả sử tất cả hết 60 nghìn, tiệm vẫn nhẹ hơn 240 nghìn. Con số 60 nghìn chỉ là ví dụ, bạn tính lại bằng giá kem và thời gian của tiệm mình trước khi hứa." },
        { p: "VaraaAi có [thẻ khách quen](lesson:the-khach-quen) miễn phí: bạn chọn số dấu và tự ghi phần thưởng, ví dụ “Tặng dưỡng da tay”. Khách giữ thẻ trong điện thoại, thợ đóng dấu mỗi lần khách tới." },
      ],
    },
    {
      id: "noi-the-nao-cho-nhe",
      title: "Nói sao cho nhẹ: cười, rồi thôi",
      blocks: [
        { p: "Nói xong thì cười, rồi thôi. Đừng kể lể tiền thuê nhà tăng, gel nhập lên giá. Càng giải thích dài, khách càng tưởng giá đó còn thương lượng được, và thợ càng mất tự tin. Trong video, khách cũng cười, trả đủ, rồi hẹn lần sau." },
        { p: "Một vài câu khách hay nói, và cách đáp:" },
        {
          table: {
            head: ["Khách nói", "Thợ đáp"],
            rows: [
              ["“Chị khách quen mà.”", "“Dạ em nhớ chị chứ. Nên em mở thẻ cho chị đây, đủ năm lần là lần sau có quà.”"],
              ["“Tiệm kia rẻ hơn 50 nghìn.”", "“Dạ mỗi tiệm một cách làm. Ở đây giá chung như vậy, em cảm ơn chị đã tới với em.”"],
              ["“Chị đi hai người, bớt đi em.”", "“Dạ giá mỗi người vẫn vậy ạ. Hai chị ngồi cạnh nhau em xếp được liền nha.”"],
              ["“Chị không đủ tiền mặt.”", "“Dạ chị chuyển khoản cũng được ạ.”"],
              ["“Lần trước em kia bớt cho chị.”", "“Dạ bữa đó bạn em chưa rõ. Từ giờ tiệm để một giá cho mọi người ạ.”"],
            ],
          },
        },
        { note: "Cho cả tiệm tập trong năm phút trước giờ mở cửa: một người đóng vai khách xin bớt, một người trả lời, rồi đổi vai. Nói ra miệng ba lần thì lúc thật sẽ không buột miệng “thôi em bớt” nữa.", kind: "tip", title: "Tập trước cho quen miệng" },
      ],
    },
    {
      id: "khi-nao-nen-bot",
      title: "Khi nào thì nên bớt thật?",
      blocks: [
        { p: "Chị Thu chỉ bớt trong một trường hợp: tiệm làm sai. Sơn lem, làm nhầm màu, để khách chờ quá lâu. Đó là sửa lỗi, không phải giảm giá. Nói rõ lý do thì khách hiểu: “Hôm nay em làm chị chờ lâu, em xin lỗi, em bớt cho chị phần này.”" },
        { p: "Cũng nên có luật ai được quyết. Ví dụ thợ được tự sửa lại miễn phí, còn bớt tiền thì hỏi chủ tiệm. Thợ có chỗ dựa để nói “em xin phép hỏi chị Thu”, mà tiệm cũng biết tiền đi đâu." },
        { p: "Còn chương trình khuyến mãi thì khác: có ngày bắt đầu, ngày kết thúc, áp dụng cho mọi người và đã bấm máy tính trước. Nếu bạn đang nghĩ tới chuyện đó, đọc bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi) trước khi treo bảng." },
      ],
    },
  ],
  howTo: {
    title: "Bỏ thói quen bớt giá trong một tháng",
    id: "bo-thoi-quen-bot-gia",
    after: "khi-nao-nen-bot",
    lead: "Năm bước, làm cùng với thợ chứ đừng chỉ ra lệnh.",
    steps: [
      { name: "Ghi lại một tuần", text: "Mỗi lần bớt thì ghi số tiền và lý do. Cuối tuần nhân ra một tháng rồi cho cả tiệm xem." },
      { name: "Sửa bảng giá", text: "Ghi rõ từng bậc và chênh lệch giữa các bậc, để thợ có bộ nhẹ hơn mà mời." },
      { name: "Chọn món quà", text: "Tính tiền kem và phút công trước, rồi quyết bao nhiêu lần thì tặng. Áp dụng cho mọi khách." },
      { name: "Tập ba câu", text: "Mỗi thợ chọn cách nói hợp miệng mình, miễn là không hứa bớt và không giải thích dài." },
      { name: "Đếm lại", text: "Sau một tháng, so số lần bớt với tuần đầu. Hỏi thợ câu nào khó nói nhất để sửa." },
    ],
  },
  faq: [
    { q: "Khách xin bớt giá mà mình không bớt thì có mất khách không?", a: "Có thể có người không quay lại, không ai hứa trước được. Nhưng nói nhẹ nhàng, cảm ơn và cho khách một lựa chọn nhẹ tiền hơn thì phần đông cuộc nói chuyện vẫn vui. Bạn đếm lại sau một tháng sẽ biết ở tiệm mình ra sao." },
    { q: "Khách quen lâu năm thì có nên bớt riêng không?", a: "Nên cảm ơn khách quen bằng thứ ai cũng có thể đạt được, như quà sau năm lần làm. Bớt riêng từng người thì khó nhớ, khó công bằng, và lần sau khó dừng." },
    { q: "Nói “giá chung” có bị coi là khó chịu không?", a: "Giọng nói quan trọng hơn câu chữ. Cười, nói một câu, cảm ơn, rồi chuyển qua chuyện hẹn lần sau. Khó chịu thường đến từ việc giải thích quá nhiều." },
    { q: "Khách xin bớt trước khi làm thì trả lời sao?", a: "Mời bộ nhẹ hơn: “Bộ không vẽ nhẹ hơn 80 nghìn, chị chọn bộ đó nhé?” Khách trả ít hơn, tiệm cũng làm ít việc hơn." },
    { q: "Tiệm làm lỗi thì bớt bao nhiêu?", a: "Video không nêu con số. Trước hết hãy sửa lại cho khách. Nếu vẫn muốn bớt thì tiệm tự đặt mức, và nói rõ đó là vì lỗi của tiệm." },
  ],
  related: ["vi-sao-bo-mong-gia-khac-nhau", "giam-gia-50-co-loi", "the-khach-quen", "bang-gia"],
};

export default article;
