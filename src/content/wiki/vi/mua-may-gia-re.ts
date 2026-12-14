import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mua-may-gia-re/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mua-may-mai-mong-gia-re-co-nen-khong",
  lesson: "mua-may-gia-re",
  category: "salon",
  title: "Mua máy mài móng giá rẻ trên mạng: bốn câu hỏi trước khi trả tiền",
  metaTitle: "Mua máy mài móng giá rẻ: lời hay lỗ? 4 câu cần hỏi",
  metaDescription:
    "Mua máy mài móng giá rẻ hai lần có khi bằng giá một máy tốt. Bốn câu hỏi về an toàn, bảo hành, đồ thay thế, người đang dùng, và cách chọn đèn hợp gel.",
  keyword: "mua máy mài móng",
  keywords: ["máy mài móng giá rẻ có tốt không", "máy mài móng bị nóng và rung", "chọn máy làm nail cho tiệm", "bảo hành máy làm nail", "đèn hơ gel hợp với loại gel", "mua máy làm nail trên mạng"],
  excerpt: "Cái máy giá chỉ một nửa chạy êm tuần đầu, tuần thứ ba nóng và rung. Mua cái thứ hai cũng hư, cộng lại bằng giá một cái tốt. Lần sau, hỏi bốn câu trước.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mua-may-gia-re"),
    alt: "Tranh minh họa: bên trái chị chủ tiệm nail mở thùng hàng có máy mài móng, bên phải chị ngồi suy nghĩ",
  },
  takeaways: [
    "Hai máy rẻ hư liên tiếp có thể **bằng giá một máy tốt** có bảo hành, chưa kể khách phải hẹn lại.",
    "Trước khi mua, hỏi bốn câu: **an toàn, ai sửa, đồ thay thế, ai đang dùng**.",
    "Máy nóng lên hay rung thì **tắt và rút điện**, đừng cố làm nốt bộ.",
    "Đèn hơ phải **hợp với loại gel đang dùng**. Không hợp thì gel không khô đủ.",
    "Giữ hóa đơn, hình đơn hàng và tin nhắn với người bán ngay từ ngày nhận hàng.",
  ],
  intro: [
    "Mua máy mài móng trên mạng, thấy một cái rẻ bằng nửa thì ai cũng muốn bấm đặt. Máy của Linh hư giữa tuần, khách đang kín lịch, chị Thu đặt liền. Tuần đầu máy chạy êm. Tuần thứ ba nó nóng và rung. Chị nhắn người bán: “Máy bị nóng, đổi giúp em với.” Không ai trả lời.",
    "Bài viết này đi cùng bài học video “Mua máy làm nail giá rẻ trên mạng: lời hay lỗ? 4 câu hỏi trước” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, giá tiền là ví dụ, và bài không nói về nhãn hiệu nào. Tin nhắn mẫu, bảng so sánh và danh sách kiểm tra khi nhận hàng được viết thêm.",
  ],
  sections: [
    {
      id: "tuan-dau-tuan-ba",
      title: "Tuần đầu chạy êm chưa nói lên điều gì",
      blocks: [
        { img: { src: img("tuan-mot-va-tuan-ba"), w: 900, h: 980, alt: "Khung hình video: tuần 1 máy chạy êm, tuần 3 máy nóng và rung", caption: "Chuyện hay lộ ra sau vài tuần dùng thật." } },
        { p: "Máy ở tiệm làm nhiều hơn máy ở nhà. Một người làm móng cho mình mỗi tháng vài lần, còn ở tiệm máy có thể chạy suốt ngày với nhiều thợ cầm. Lời khen “mới nhận hàng, chạy êm lắm” viết sau một ngày dùng không nói gì về tuần thứ ba." },
        { p: "Máy nóng và rung là chuyện phải dừng. Đầu mài rung thì tay thợ khó giữ, dễ phạm vào móng thật hay da khách. Thấy nóng bất thường, có mùi khét, rung hay kêu lạ thì tắt máy, rút điện, để riêng và dán giấy “hư, đừng dùng” để người khác khỏi lấy nhầm." },
        { note: "Lúc đó khách đang ngồi trước mặt thì nói thật: “Máy của em có vấn đề, em không dám dùng tiếp trên tay chị. Em dũa tay phần còn lại, hơi lâu hơn chút, hoặc mình hẹn lại mai nha.” Khách thường quý người cẩn thận.", kind: "tip", title: "Đang làm mà máy hư" },
      ],
    },
    {
      id: "gia-that-cua-may-re",
      title: "Giá thật của cái máy rẻ",
      blocks: [
        { p: "Chị Thu mua cái thứ hai, cũng hư. Cộng hai lần là 1,8 triệu, đúng bằng giá một cái tốt có bảo hành một năm." },
        { img: { src: img("gia-that-may-re"), w: 900, h: 980, alt: "Khung hình video “Tính lại tiền máy”: máy rẻ mua 2 lần, không bảo hành, 1,8 triệu; máy tốt mua 1 lần, bảo hành 1 năm, 1,8 triệu", caption: "Cùng 1,8 triệu, một bên có người sửa." } },
        { p: "Thử chia theo thời gian dùng được. Bảng dưới giả sử máy thứ hai cũng chỉ trụ được khoảng ba tuần như cái đầu:" },
        {
          table: {
            head: ["", "Máy rẻ, mua 2 lần", "Máy tốt, mua 1 lần"],
            rows: [
              ["Tổng tiền", "2 × 900 nghìn = 1,8 triệu", "1,8 triệu"],
              ["Thời gian dùng được", "Khoảng 6 tuần", "Ít nhất 52 tuần nếu được bảo hành đúng lời hứa"],
              ["Mỗi tuần", "300 nghìn", "Khoảng 35 nghìn"],
              ["Khi hư", "Mua lại", "Gọi nơi bảo hành"],
            ],
          },
        },
        { p: "Đó mới là tiền máy. Nếu mỗi lần hư tiệm phải dời một khách làm bộ 400 nghìn, hai lần là thêm 800 nghìn tiền thu bị lùi lại hoặc mất luôn. Rồi còn buổi tối ngồi nhắn người bán." },
        { p: "Nói vậy không có nghĩa máy rẻ nào cũng dở và máy đắt nào cũng bền. Giá cao mà không ai bảo hành thì cũng rủi ro y vậy. Vì thế chị Thu thôi so giá trước. Chị hỏi bốn câu, rồi mới so giá những cái trả lời được." },
      ],
    },
    {
      id: "bon-cau-hoi",
      title: "Bốn câu hỏi trước khi mua máy cho tiệm",
      blocks: [
        { h3: "1. Có giấy chứng nhận an toàn không?" },
        { p: "Xin người bán hình tem trên thân máy và giấy chứng nhận, có tên nhà sản xuất và đúng mã máy. Yêu cầu mỗi nước mỗi khác. Ở châu Âu, đồ điện bán ra phải có dấu CE. Nhưng riêng cái dấu chưa chứng minh máy tốt, nên bạn vẫn hỏi tiếp ba câu sau. Cũng xem phích cắm và điện áp có đúng với nơi bạn dùng không." },
        { h3: "2. Hư thì ai sửa, trong bao lâu?" },
        { img: { src: img("hu-thi-ai-sua"), w: 900, h: 980, alt: "Khung hình video câu hỏi hai “Hư thì ai sửa?”: bảo hành ở đâu", caption: "Bảo hành một năm phải đi kèm một địa chỉ." } },
        { p: "“Bảo hành 12 tháng” nghe yên tâm, nhưng gửi đi đâu, ai trả tiền gửi, chờ mấy ngày, có máy cho mượn không? Hỏi trước khi trả tiền, vì lúc đó người bán còn trả lời nhanh. Cách họ trả lời bây giờ là cách họ sẽ trả lời khi máy hư." },
        { h3: "3. Đầu mài và bóng đèn thay có dễ mua không?" },
        { p: "Xem cỡ trục đầu mài có phải loại phổ biến không, hay chỉ lắp được đồ của đúng hãng đó. Với đèn, hỏi bóng có thay được không hay hư là bỏ cả cái. Thử tìm đồ thay thế ở hai nơi bán khác nhau trước khi quyết." },
        { h3: "4. Có tiệm nào đang dùng để hỏi thử?" },
        { p: "Hỏi một tiệm dùng máy đó từ sáu tháng trở lên. Câu hay nhất: “Nếu mua lại chị có mua cái này không?” Không quen ai thì hỏi trong nhóm thợ, và hỏi luôn chuyện đã đem bảo hành lần nào chưa." },
        { note: "“Chào shop, em hỏi máy này cho tiệm nail, dùng mỗi ngày. Shop gửi em hình tem trên máy và giấy chứng nhận nhé. Bảo hành bao lâu, gửi về đâu, mấy ngày có lại? Đầu mài thay là cỡ nào? Có tiệm nào đang dùng cho em hỏi thử được không?”", kind: "tip", title: "Tin nhắn gửi người bán" },
      ],
    },
    {
      id: "den-ho-hop-gel",
      title: "Riêng đèn hơ: phải hợp với gel đang dùng",
      blocks: [
        { img: { src: img("den-phai-hop-gel"), w: 900, h: 980, alt: "Khung hình video “Đèn phải hợp gel”: hỏi hãng gel", caption: "Câu hỏi này dành cho hãng gel, không phải người bán đèn." } },
        { p: "Máy mài hư thì bạn thấy ngay. Đèn hơ không hợp thì khó thấy hơn: mặt gel có thể cứng mà bên dưới chưa khô đủ. Gel chưa khô đủ dễ bong, và khi dính vào da có thể gây [dị ứng](lesson:di-ung-hoa-chat), cho khách lẫn cho thợ." },
        { p: "Số watt lớn in trên hộp không trả lời được chuyện này. Nhắn cho hãng gel: “Tiệm em dùng base, màu, top của hãng. Đèn nào hợp, mỗi lớp hơ bao lâu?” Họ gửi tên đèn và thời gian thì bạn in ra dán ngay bàn. Đổi sang gel khác thì hỏi lại từ đầu." },
        { p: "Đang dùng đèn cũ cũng nên để ý. Bóng yếu dần theo thời gian, và đèn bám bụi gel thì chiếu kém đi. Xem sách hướng dẫn coi khi nào phải thay, lau đèn thế nào. Giảm giờ hơ để làm cho nhanh là việc không nên, dù đèn mới hay cũ." },
      ],
    },
    {
      id: "khi-nhan-hang",
      title: "Nhận hàng rồi: làm gì trong ngày đầu?",
      blocks: [
        { ul: [
          "Quay phim lúc mở thùng, chụp tem máy và số máy.",
          "Lưu hóa đơn, hình trang bán hàng có ghi bảo hành, và tin nhắn với người bán.",
          "Chạy thử không tải vài phút, rồi dùng trên móng mẫu trước khi dùng cho khách.",
          "Ghi ngày mua và ngày hết hạn đổi trả vào lịch, nhắc trước một tuần.",
          "Có vấn đề thì nhắn ngay, kèm phim quay và mã đơn hàng.",
        ] },
        { p: "Quyền đổi trả khi mua trên mạng mỗi nước một khác, và mua cho tiệm có thể không giống mua cho cá nhân. Không rõ thì hỏi cơ quan bảo vệ người tiêu dùng nơi bạn ở. Hóa đơn cũng để chung với [sổ sách của tiệm](lesson:thue-tiem-nail-chuan-bi)." },
        { p: "Để lần sau khỏi mua vội, mỗi tháng tiệm để riêng một ít cho máy móc. Ví dụ 150 nghìn một tháng thì sau 12 tháng có đúng 1,8 triệu cho một cái máy tốt. Cách chia tiền này nằm trong bài [tách tiền tiệm và tiền nhà](lesson:tach-tien-tiem-tien-nha). Và nên giữ một máy dự phòng còn chạy được, vì cái máy thường hư đúng ngày đông." },
      ],
    },
  ],
  howTo: {
    title: "Chọn máy mới cho tiệm theo năm bước",
    id: "chon-may-moi",
    after: "khi-nhan-hang",
    steps: [
      { name: "Ghi ra cần gì", text: "Mấy thợ dùng chung, dùng mấy tiếng một ngày, làm loại móng nào." },
      { name: "Chọn ba máy", text: "Lấy ba máy trong tầm tiền, đừng chỉ nhìn một cái đang giảm giá." },
      { name: "Gửi bốn câu hỏi", text: "Dùng cùng một tin nhắn cho cả ba người bán và ghi lại ai trả lời rõ." },
      { name: "Loại máy không trả lời được", text: "Thiếu giấy an toàn hoặc không biết ai sửa thì gạch, dù rẻ." },
      { name: "So giá phần còn lại", text: "Cộng cả phí gửi, đầu mài và bóng thay, rồi mới chọn." },
    ],
  },
  faq: [
    { q: "Máy mài móng giá rẻ có dùng được cho tiệm không?", a: "Có cái dùng được, có cái không, và giá không cho bạn biết. Hỏi bốn câu về an toàn, bảo hành, đồ thay thế và người đang dùng. Trả lời được cả bốn thì máy rẻ cũng đáng cân nhắc." },
    { q: "Máy mài bị nóng thì có nên dùng tiếp không?", a: "Không. Tắt, rút điện và để riêng. Xem sách hướng dẫn coi có phải do bụi bám hay chạy quá lâu không, rồi hỏi nơi bán hoặc thợ sửa điện. Đừng tự mở máy nếu không rành." },
    { q: "Có dấu CE là máy tốt rồi phải không?", a: "Chưa chắc. Đồ điện bán ở châu Âu phải có dấu CE, nhưng dấu đó không nói máy bền bao lâu hay ai bảo hành. Xem thêm tên nhà sản xuất, mã máy và giấy đi kèm." },
    { q: "Đèn hơ hãng này dùng cho gel hãng khác được không?", a: "Chỉ khi hãng gel xác nhận. Hỏi hãng gel tên đèn và thời gian hơ từng lớp. Không có câu trả lời thì dùng đèn mà hãng đó khuyên." },
  ],
  related: ["tu-son-80-mau", "tach-tien-tiem-tien-nha", "loi-nhuan-mot-bo-mong", "di-ung-hoa-chat"],
};

export default article;
