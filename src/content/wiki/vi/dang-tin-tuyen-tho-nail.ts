import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-tin-tuyen-tho-nail/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "dang-tin-tuyen-tho-nail",
  lesson: "dang-tin-tuyen-tho-nail",
  category: "salon",
  title: "Đăng tin tuyển thợ nail: bốn điều phải ghi để thợ chịu nhắn tin",
  metaTitle: "Đăng tin tuyển thợ nail: 4 điều phải ghi, kèm tin mẫu",
  metaDescription:
    "Đăng tin tuyển thợ nail mà không ai gọi? Ghi rõ tiền, giờ làm, công việc và tiệm ra sao. Có tin mẫu chép được, cách tính lương và câu trả lời thợ hỏi.",
  keyword: "đăng tin tuyển thợ nail",
  keywords: ["mẫu tin tuyển thợ nail", "tuyển thợ nail không ai gọi", "cần thợ nail", "lương thợ nail ghi sao trong tin", "tìm thợ làm móng ở đâu", "tuyển thợ nail mới học nghề"],
  excerpt: "Tin chỉ ghi “lương cao” thì một tuần không ai gọi. Viết lại với tiền, giờ làm, công việc và một tấm hình thật của tiệm, tuần đó ba người nhắn tin.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-dang-tin-tuyen-tho-nail"),
    alt: "Tranh minh họa: bên trái là chủ tiệm áo đỏ mận lo lắng nhìn điện thoại, bên phải là cô thợ trẻ đeo băng đô vàng ôm tập hồ sơ",
  },
  takeaways: [
    "Đừng ghi “lương cao”. Ghi **từ bao nhiêu tới bao nhiêu** và tính theo kiểu nào.",
    "Ghi giờ vô, giờ về và ngày nghỉ cố định.",
    "Kể rõ việc phải làm, và nói luôn người mới học nghề có được nhận không.",
    "Thêm **một tấm hình thật** của tiệm và tên người để gọi.",
    "Gửi tin cho thợ trong tiệm trước, vì thợ nào cũng có bạn cùng nghề.",
  ],
  intro: [
    "Nhiều chủ tiệm đăng tin tuyển thợ nail lúc đang rối nhất: lịch kín, điện thoại reo, nên gõ vội một dòng rồi bấm đăng. Vài hôm sau mở ra xem, có người thả tim, có người coi rồi thôi, còn người gọi thì không có ai.",
    "Bài này đi cùng bài học video “Đăng tin tuyển thợ nail: 4 điều thợ muốn biết” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và Hân là nhân vật minh họa, mức lương trong bài là ví dụ. Tin mẫu và các câu trả lời bên dưới được viết thêm để bạn chép về sửa.",
  ],
  sections: [
    {
      id: "vi-sao-khong-ai-goi",
      title: "Vì sao tin “lương cao” không ai gọi",
      blocks: [
        { p: "Tiệm chị Thu kín lịch mà thiếu người làm. Chị đăng: “Cần thợ nail, lương cao. Ai làm được thì gọi.” Một tuần trôi qua, không có cuộc gọi nào. Chị nghĩ chắc giờ thợ hiếm quá. Linh, thợ lâu năm của chị, đọc tin rồi hỏi đúng một câu: “Lương cao là bao nhiêu, chị?”" },
        { img: { src: img("tin-tuyen-cu"), w: 900, h: 980, alt: "Khung hình video tin tuyển thợ ban đầu: “Cần thợ nail, lương cao. Ai làm được thì gọi.”", caption: "Tin đầu tiên của chị Thu: ngắn, và thiếu gần hết." } },
        { p: "Câu hỏi của Linh cũng là câu hỏi của mọi người đọc tin. Thợ đang đi làm chỗ khác thường xem tin vào giờ nghỉ trưa hoặc tối muộn. Muốn biết lương, họ phải gọi cho một người lạ, trong lúc chủ hiện tại có thể đứng ngay đó. Phần lớn sẽ lướt qua, và bạn không bao giờ biết họ đã ghé." },
        { p: "Còn câu “ai làm được thì gọi” thì nghe như thử thách. Người mới học nghề tưởng mình chưa đủ giỏi. Người vững tay lại không biết tiệm cần làm gel hay đắp bột. Cả hai đều có lý do để chờ tin khác." },
      ],
    },
    {
      id: "bon-dieu-tho-muon-biet",
      title: "Bốn điều thợ muốn biết trước khi nhắn",
      blocks: [
        { h3: "1. Tiền: từ bao nhiêu tới bao nhiêu, tính kiểu nào" },
        { p: "Trong video, chị Thu ghi “8 đến 12 triệu, lương cứng cộng phần trăm”. Ghi một khoảng thì thợ biết mình nằm đâu đó trong ấy. Ghi cách tính thì thợ biết phải làm gì để lên mức cao." },
        { img: { src: img("muc-luong-trong-tin"), w: 900, h: 980, alt: "Khung hình video mục Tiền: 8 đến 12 triệu, lương cứng cộng phần trăm, ghi chú ví dụ minh họa", caption: "Một khoảng lương và cách tính, vừa đủ cho một dòng tin." } },
        { p: "Trước khi ghi, bạn tự bấm thử xem khoảng đó có thật không. Ví dụ lương cứng 6 triệu, cộng 20% doanh số của chính người thợ. Tháng làm được 10 triệu doanh số thì lãnh 6 + 2 = 8 triệu. Tháng làm được 30 triệu thì lãnh 6 + 6 = 12 triệu. Nếu thợ mới ở tiệm bạn khó đạt mức 30 triệu trong năm đầu, hãy nói thẳng điều đó lúc phỏng vấn. Còn đang phân vân chọn kiểu trả nào thì xem bài [lương cứng, ăn chia hay cho thuê ghế](lesson:luong-an-chia-thue-ghe)." },
        { h3: "2. Giờ làm: mấy giờ vô, mấy giờ về, nghỉ ngày nào" },
        { p: "Tin của chị Thu ghi 9h đến 18h, nghỉ Chủ Nhật và Thứ Hai. Thợ có con nhỏ đọc tới đây là biết mình đi làm được hay không. Nếu tiệm hay về trễ dịp lễ, cứ ghi “dịp Tết làm thêm, có báo trước”. Nói trước thì dễ nghe hơn để người ta vô rồi mới biết." },
        { h3: "3. Công việc: làm gì, và có nhận người mới không" },
        { p: "Làm gel, đắp bột hay làm chân? Kể ra hai ba việc chính. Câu “mới học nghề: có nhận” rất đáng ghi nếu tiệm bạn thật sự kèm được, vì nhiều người mới ra trường không dám nhắn khi tin im lặng chuyện này." },
        { img: { src: img("cong-viec-trong-tin"), w: 900, h: 980, alt: "Khung hình video mục Công việc: gel, đắp bột, làm chân; mới học nghề có nhận", caption: "Người mới đọc dòng cuối là biết mình có được nhắn không." } },
        { h3: "4. Tiệm ra sao: hình thật và tên người để gọi" },
        { p: "Một tấm hình chụp bằng điện thoại, bàn ghế sạch, đèn bật sáng là đủ. Đừng lấy hình trên mạng, vì thợ tới phỏng vấn sẽ thấy ngay. Ghi “gọi chị Thu” cũng ấm hơn một số điện thoại trơ trọi: người ta biết mình sắp nói chuyện với ai." },
      ],
    },
    {
      id: "tin-mau",
      title: "Tin tuyển thợ nail mẫu, chép về sửa số",
      blocks: [
        { p: "Đây là những gì nằm trong tin viết lại của chị Thu, đặt cạnh tin cũ để bạn thấy chỗ khác nhau:" },
        {
          table: {
            head: ["Thợ muốn biết", "Tin cũ", "Tin viết lại"],
            rows: [
              ["Tiền", "Lương cao", "8 đến 12 triệu, lương cứng cộng phần trăm"],
              ["Giờ làm", "Không ghi", "9h đến 18h, nghỉ Chủ Nhật và Thứ Hai"],
              ["Công việc", "Thợ nail", "Gel và làm chân, mới học nghề cũng nhận"],
              ["Tiệm ra sao", "Không ghi", "5 ghế, có hình, gọi chị Thu"],
            ],
          },
        },
        { img: { src: img("tin-tuyen-viet-lai"), w: 900, h: 980, alt: "Khung hình video tin viết lại: 8 đến 12 triệu, lương cứng cộng phần trăm, 9h đến 18h, nghỉ Chủ Nhật và Thứ Hai, gel và làm chân, mới học nghề cũng nhận, 5 ghế, gọi chị Thu", caption: "Tin mới trả lời đủ bốn câu hỏi." } },
        { note: "“Tiệm 5 ghế cần thêm một thợ làm gel và làm chân. Lương 8 đến 12 triệu một tháng, gồm lương cứng cộng phần trăm doanh số. Làm 9h đến 18h, nghỉ Chủ Nhật và Thứ Hai. Mới học nghề cũng nhận, có người kèm tuần đầu. Hình trong tin là tiệm thật. Nhắn tin hoặc gọi chị Thu, số …, buổi tối nhắn cũng được.”", kind: "tip", title: "Tin mẫu" },
        { p: "Câu “buổi tối nhắn cũng được” là phần viết thêm ngoài video. Nó dành cho thợ đang đi làm nơi khác, ban ngày không tiện nghe điện thoại. Bạn nào đăng ở nước ngoài thì ghi thêm ngôn ngữ dùng trong tiệm." },
        { note: "Hỏi tay nghề, giờ làm được, kinh nghiệm. Đừng ghi “chỉ nhận nữ”, “dưới 30 tuổi” hay quê quán. Ở nhiều nước, tin tuyển dụng phân biệt như vậy là trái luật, ví dụ Phần Lan cấm trong luật bình đẳng (yhdenvertaisuuslaki, điều 17). Lương tối thiểu và hợp đồng cũng mỗi nước một khác, bạn hỏi cơ quan lao động hoặc kế toán nơi mở tiệm.", kind: "warn", title: "Những điều không nên ghi trong tin" },
      ],
    },
    {
      id: "gui-tin-o-dau",
      title: "Gửi tin ở đâu: bắt đầu từ thợ trong tiệm",
      blocks: [
        { p: "Viết xong, chị Thu gửi tin cho thợ trong tiệm trước. Thợ nào cũng có bạn học chung, bạn làm chung hồi trước. Lời giới thiệu của người quen nói được điều mà tin không nói được: chủ tiệm có dễ chịu không, trả lương có đúng ngày không." },
        { p: "Bạn đừng bắt thợ phải đi mời. Chỉ cần gửi sẵn một đoạn để họ bấm chuyển tiếp:" },
        { ul: [
          "“Tiệm mình đang cần thêm một người, tin ở dưới. Em có bạn nào đang tìm chỗ thì gửi giùm chị nha.”",
          "“Bạn em nhắn cho chị thì cứ nói là bạn của em, chị trả lời liền.”",
          "Nếu có thưởng cho người giới thiệu, nói rõ bao nhiêu và khi nào trả, ví dụ sau khi người mới làm đủ một tháng.",
        ] },
        { p: "Sau đó mới tới nhóm nghề trên mạng, trường dạy nghề, trang của tiệm. Người tìm việc thường sẽ bấm vào xem tiệm bạn trước khi nhắn. Trang [hồ sơ salon](lesson:ho-so-salon) trên VaraaAi miễn phí, có hình và danh sách dịch vụ, nên bạn dán link đó vào cuối tin để họ tự xem." },
      ],
    },
    {
      id: "khi-tho-nhan-tin",
      title: "Khi có người nhắn: trả lời trong ngày",
      blocks: [
        { p: "Tuần đó, ba người nhắn cho chị Thu, một người tên là Hân. So với số không của tuần trước thì đủ để chị chọn. Đây là một câu chuyện ví dụ, tiệm bạn có thể được nhiều hoặc ít hơn. Nhưng người ta đã nhắn thì trả lời nhanh, vì họ thường nhắn vài tiệm cùng lúc." },
        { p: "Câu trả lời đầu nên có lời cảm ơn, một câu hỏi và một giờ hẹn: “Cảm ơn em nhắn chị. Em đang làm mảng nào quen tay nhất? Thứ Tư 10h hoặc Thứ Năm 17h em ghé tiệm nói chuyện chừng nửa tiếng được không?”" },
        { p: "Với hai người không được chọn, cũng nhắn một câu cho đàng hoàng: “Lần này chị chọn được người rồi, cảm ơn em đã ghé. Chị giữ số, khi cần chị nhắn em trước nha.” Nghề này nhỏ, bạn sẽ còn gặp lại. Bước kế tiếp là [phỏng vấn và cho làm thử một bộ](lesson:phong-van-tho-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Viết lại tin tuyển thợ trong 20 phút",
    id: "viet-lai-tin",
    after: "tin-mau",
    lead: "Mở tin cũ ra, để cạnh tờ giấy, rồi đi từng bước.",
    steps: [
      { name: "Gạch những chữ mơ hồ", text: "“Lương cao”, “môi trường tốt”, “ai làm được thì gọi”. Chữ nào thợ phải gọi mới hiểu thì gạch." },
      { name: "Điền bốn điều", text: "Tiền, giờ làm, công việc, tiệm ra sao. Mỗi điều một dòng, có con số thật." },
      { name: "Chụp một tấm hình tiệm", text: "Dọn bàn, bật đèn, chụp ngang tầm mắt. Nếu có khách hoặc thợ trong hình thì xin phép họ." },
      { name: "Nhờ một người thợ đọc", text: "Hỏi: “Đọc xong em còn muốn hỏi gì không?” Câu họ hỏi chính là dòng còn thiếu." },
      { name: "Gửi trong tiệm rồi mới đăng", text: "Gửi cho thợ để chuyển tiếp, sau đó đăng lên nhóm nghề. Ghi lại ai biết tin từ đâu để lần sau khỏi đoán." },
    ],
  },
  faq: [
    { q: "Đăng tin tuyển thợ nail cần ghi những gì?", a: "Bốn điều: khoảng lương và cách tính, giờ làm với ngày nghỉ, công việc cụ thể, và tiệm ra sao với một tấm hình thật cùng tên người để gọi. Thiếu một điều là thợ dễ lướt qua." },
    { q: "Có nên ghi lương trong tin không, lỡ thợ đang làm thấy thì sao?", a: "Nên ghi. Nếu bạn ngại thợ trong tiệm thấy mức lương mới, đó là dấu hiệu nên ngồi lại với họ trước. Nói chuyện trước khi đăng dễ hơn nhiều so với để họ tự đọc được." },
    { q: "Có nên nhận thợ mới học nghề không?", a: "Nhận được nếu tiệm có người kèm và có bộ đơn giản để giao. Khi đã nhận thì ghi hẳn vào tin, vì người mới thường không dám hỏi." },
    { q: "Đăng tin tuyển thợ nail ở đâu?", a: "Gửi cho thợ trong tiệm trước để họ chuyển cho bạn cùng nghề. Rồi tới nhóm nghề trên mạng, trường dạy nghề và trang của tiệm. Hỏi mỗi người nhắn tin: “Em biết tin từ đâu?”" },
    { q: "Đăng một tuần mà không ai gọi thì làm gì?", a: "Mở tin ra so với bốn điều trên. Nếu đã đủ, nhờ một người thợ đọc và nói thật: lương có thấp hơn quanh vùng không, giờ làm có khó không, hình có làm họ muốn tới không." },
  ],
  related: ["phong-van-tho-nail", "luong-an-chia-thue-ghe", "tho-gioi-muon-nghi", "ho-so-salon"],
};

export default article;
