import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hai-tho-gian-nhau/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tho-nail-cai-nhau-chu-tiem-lam-gi",
  lesson: "hai-tho-gian-nhau",
  category: "salon",
  title: "Thợ nail cãi nhau trước mặt khách: ba bước cho chủ tiệm và luật mượn đồ",
  metaTitle: "Thợ nail cãi nhau trước mặt khách: 3 bước xử lý",
  metaDescription:
    "Thợ nail cãi nhau giữa tiệm, khách ngồi nghe hết? Tách hai người ra, nghe riêng mỗi người năm phút, chốt một luật mới. Có câu nói mẫu và luật mượn đồ.",
  keyword: "thợ nail cãi nhau",
  keywords: ["nhân viên tiệm nail mâu thuẫn", "hai thợ giận nhau", "luật mượn đồ trong tiệm nail", "nội quy tiệm nail", "xử lý nhân viên cãi nhau trước khách", "thợ nail mượn đồ không trả"],
  excerpt: "Một câu “ai lấy máy mài của chị?” làm cả tiệm im re. Chủ tiệm khoan phân xử. Ba bước nhỏ và một luật mượn đồ giúp chuyện không lặp lại.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-hai-tho-gian-nhau"),
    alt: "Tranh minh họa: bên trái là hai người thợ đang giận nhau, bên phải cũng hai người đó cười với nhau bên ly trà sữa",
  },
  takeaways: [
    "Trước mặt khách, **đừng hỏi ai đúng ai sai**. Tách hai người ra trước.",
    "Xin lỗi khách một câu ngắn, không kể lý do.",
    "Nghe riêng từng người, **mỗi người năm phút**, không ai chen vô.",
    "Ngồi lại ba người, chốt một luật mới, không nhắc chuyện cũ.",
    "Đồ của ai dán tên người đó. Mượn thì hỏi, xài xong trả liền.",
  ],
  intro: [
    "Chuyện thợ nail cãi nhau hiếm khi chờ lúc tiệm vắng. Nó nổ ra đúng lúc ghế nào cũng có khách, vì lúc đó ai cũng mệt, ai cũng cần cùng một món đồ, và chủ tiệm thì đang dở tay.",
    "Bài này đi cùng bài học video “Hai thợ giận nhau trước mặt khách: chủ tiệm làm gì?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và Vy là nhân vật minh họa, giá tiền là ví dụ. Câu nói mẫu và mẫu luật mượn đồ là phần viết thêm để bạn sửa lại cho tiệm mình.",
  ],
  sections: [
    {
      id: "truoc-mat-ba-khach",
      title: "Trước mặt khách: khoan hỏi ai đúng ai sai",
      blocks: [
        { p: "Đang đông khách, Linh nói lớn: “Ai lấy máy mài của chị?” Vy đáp lại: “Em xài có chút xíu mà!” Ba khách đang ngồi đó. Cả tiệm im re." },
        { p: "Lúc này chủ tiệm dễ làm một trong hai việc: phân xử tại chỗ, hoặc giả bộ không nghe. Phân xử thì một người mất mặt trước khách. Giả bộ thì cả tiệm ngồi trong không khí nặng trịch tới chiều. Chị Thu không hỏi ai đúng ai sai. Không phải ở đây, không phải lúc này." },
        {
          table: {
            head: ["Dễ buột miệng", "Nói thế này thì hơn", "Vì sao"],
            rows: [
              ["“Hai đứa thôi đi!”", "“Linh ơi, ra sau giúp chị một chút.”", "Không ai bị la trước khách"],
              ["“Vy, sao em lấy đồ của chị Linh?”", "“Chị nghe rồi, lát chị nói chuyện với từng em.”", "Chưa nghe đủ thì chưa kết luận"],
              ["“Chị thông cảm, hai đứa này hay vậy lắm.”", "“Xin lỗi chị, tiệm em hơi ồn. Em rót chị ly nước nha.”", "Khách không cần biết chuyện riêng"],
            ],
          },
        },
      ],
    },
    {
      id: "ba-buoc",
      title: "Ba bước khi hai thợ giận nhau",
      blocks: [
        { h3: "Bước một: tách hai người ra" },
        { p: "Chị Thu gọi Linh ra sau bằng một cái cớ nhẹ nhàng. Nếu Linh đang dở tay với khách thì chờ xong bước đó rồi gọi, hoặc chị ngồi vào làm tiếp vài phút. Rồi chị xin lỗi khách. Một câu là đủ." },
        { h3: "Bước hai: nghe từng người, mỗi người năm phút" },
        { p: "Nghe riêng, và nghe cho hết. Hai người là mười phút. Trong năm phút đó bạn chỉ cần hỏi ba câu: “Chuyện sao em?”, “Trước giờ có lần nào như vậy chưa?”, “Em muốn từ mai mình làm sao?”. Đừng nói “nhưng mà bạn kia bảo là…”, vì nói vậy là bắt đầu cãi thay cho người vắng mặt." },
        { img: { src: img("nghe-tung-nguoi"), w: 900, h: 980, alt: "Khung hình video bước hai: nghe từng người, mỗi người 5 phút", caption: "Năm phút cho Linh, năm phút cho Vy." } },
        { p: "Nghe xong mới hay, đâu phải tại cái máy mài. Vy mượn mà không trả, ba lần rồi. Linh không tiếc vài phút xài máy. Linh bực vì lần nào cũng phải đi tìm, mà nhắc thì sợ mang tiếng khó." },
        { img: { src: img("muon-khong-tra"), w: 900, h: 980, alt: "Khung hình video: không phải tại cái máy, mượn không trả, 3 lần", caption: "Chuyện thật nằm ở lần thứ nhất và lần thứ hai." } },
        { p: "Còn Vy thì sao? Vy có thể không biết Linh đã để bụng, vì chưa ai nói. Câu hỏi “trước giờ có lần nào như vậy chưa” hay ở chỗ đó. Nó đưa cả hai về đúng chuyện cần sửa." },
        { h3: "Bước ba: ngồi lại ba người, chốt luật mới" },
        { p: "Chọn lúc vắng khách, trong ngày hoặc sáng hôm sau. Nói về từ nay trở đi, không nhắc chuyện cũ: “Chị nghe hai em rồi. Chị không phân xử ai đúng. Từ mai tiệm mình mượn đồ theo ba điều này, hai em coi có chỗ nào chưa ổn không?” Để hai người góp một câu thì họ mới thấy luật này cũng là của mình." },
      ],
    },
    {
      id: "luat-muon-do",
      title: "Luật mượn đồ trong tiệm nail",
      blocks: [
        { p: "Luật của chị Thu có ba dòng, ngắn để ai cũng nhớ:" },
        { img: { src: img("luat-muon-do"), w: 900, h: 980, alt: "Khung hình video Luật mượn đồ: dán tên lên máy, của ai nấy giữ; mượn thì hỏi, hỏi một câu là đủ; xài xong trả liền, lau sạch rồi trả", caption: "Ba dòng, dán ngay cạnh tủ đồ." } },
        {
          table: {
            head: ["Luật", "Làm sao cho đúng", "Tiệm bạn ghi thêm"],
            rows: [
              ["Dán tên lên máy", "Máy của ai dán tên người đó, của ai nấy giữ", "Ai mất nhãn thì dán lại trong ngày"],
              ["Mượn thì hỏi", "Hỏi một câu là đủ", "Người kia đang có khách thì chờ, hoặc dùng máy chung"],
              ["Xài xong, trả liền", "Lau sạch rồi trả", "Trả tận tay hoặc đúng chỗ cũ"],
            ],
          },
        },
        { note: "Lau sạch là phép lịch sự với đồng nghiệp. Còn với khách thì đầu mài và dụng cụ chạm vào da phải được làm sạch, khử trùng hoặc thay mới theo quy trình giữa hai khách, dù máy của ai. Xem bài [vệ sinh và khử trùng dụng cụ](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Đồ dùng chung và vệ sinh" },
        { p: "Nhiều tiệm hay cãi nhau không phải vì đồ mà vì khách: ai được khách dễ, ai bị khách khó. Nếu nghe năm phút mà ra chuyện đó thì luật mượn đồ không giúp được, bạn cần [luật chia khách cho thợ](lesson:chia-khach-cho-tho)." },
      ],
    },
    {
      id: "may-dung-chung",
      title: "Mua một máy dùng chung: 900K có đáng không",
      blocks: [
        { p: "Chị Thu mua thêm một máy dùng chung, 900 nghìn trong ví dụ này. Máy chung cũng cần luật: có chỗ để cố định, và một người lo sạc, lo lau mỗi tối." },
        { img: { src: img("may-dung-chung"), w: 900, h: 980, alt: "Khung hình video: máy dùng chung, 900K, ghi chú ví dụ minh họa", caption: "Một món nhỏ gỡ được chỗ kẹt của cả tiệm." } },
        { p: "Thử so với một cái ghế trống. Nếu một thợ làm 5 khách một ngày, mỗi bộ 400K, thì một ngày ghế trống là 5 × 400K = 2 triệu doanh thu không có. Hơn gấp đôi tiền cái máy, mới có một ngày. Tìm người thay còn phải [đăng tin](lesson:dang-tin-tuyen-tho-nail), phỏng vấn, kèm tuần đầu. Con số là ví dụ, bạn thay bằng giá của tiệm mình." },
        { p: "Nhưng đừng mua đồ để khỏi phải nói chuyện. Có máy mới mà Vy vẫn mượn không trả thì cái kế tiếp bị giận sẽ là cái dũa, cái kềm, hay hộp đá." },
      ],
    },
    {
      id: "hom-sau",
      title: "Hôm sau và những tuần sau",
      blocks: [
        { p: "Hôm sau, Vy mua cho Linh một ly trà sữa. Vậy là huề. Chị Thu không ép ai xin lỗi trước mặt mọi người, và cũng không nhắc lại." },
        { p: "Không phải lần nào cũng có trà sữa. Sau một tuần, bạn hỏi riêng từng người một câu: “Tuần này sao em, chuyện đồ đạc ổn chưa?” Nếu luật bị phá thì nói riêng với người phá, trong ngày, đúng một chuyện đó." },
        { ul: [
          "Lần đầu: nhắc riêng, hỏi có gì làm họ khó theo luật không.",
          "Lần hai: ngồi lại, nói rõ tiệm cần gì và hẹn ngày xem lại.",
          "Vẫn tiếp: làm theo hợp đồng và quy định lao động nơi bạn mở tiệm, có ghi lại trên giấy.",
        ] },
        { note: "Ba bước này dành cho chuyện giận nhau thường ngày. Nếu có xúc phạm, bắt nạt kéo dài, quấy rối hoặc đụng tay đụng chân thì phải dừng ngay, ghi lại và tìm hiểu nghiêm túc. Trách nhiệm của chủ lao động mỗi nước quy định khác nhau, hãy hỏi cơ quan lao động.", kind: "warn", title: "Khi không còn là chuyện nhỏ" },
        { p: "Một thợ lâu năm hay im lặng chịu đựng rồi một ngày xin nghỉ. Nghe được chuyện cái máy mài hôm nay là may. Nếu bạn thấy ai đó ít nói hẳn đi, đọc thêm bài [thợ giỏi muốn nghỉ](lesson:tho-gioi-muon-nghi)." },
      ],
    },
  ],
  howTo: {
    title: "Từ lúc cãi nhau tới lúc có luật",
    id: "tu-luc-cai-nhau",
    after: "ba-buoc",
    lead: "Cả quá trình tốn chưa tới một tiếng, chia làm nhiều khúc.",
    steps: [
      { name: "Ngay lúc đó: tách ra", text: "Gọi một người ra sau bằng một việc cụ thể, giọng bình thường." },
      { name: "Một phút sau: xin lỗi khách", text: "“Xin lỗi chị, tiệm em hơi ồn.” Rót nước, rồi quay lại việc." },
      { name: "Khi rảnh tay: nghe riêng", text: "Mỗi người năm phút, ở chỗ khách không nghe được. Ghi lại một dòng cho mỗi người." },
      { name: "Cuối ngày hoặc sáng mai: chốt luật", text: "Ngồi ba người, mười lăm phút, một luật mới cho chuyện này thôi." },
      { name: "Hôm sau: báo cả tiệm", text: "Dán luật lên và nói đây là luật chung cho mọi người, không kể lại ai đã giận ai." },
    ],
  },
  faq: [
    { q: "Thợ cãi nhau trước mặt khách thì chủ tiệm làm gì trước?", a: "Tách hai người ra bằng một cái cớ nhẹ, rồi xin lỗi khách một câu. Chưa hỏi ai đúng ai sai cho tới khi ở chỗ riêng." },
    { q: "Có nên bắt hai người xin lỗi nhau không?", a: "Đừng ép. Lời xin lỗi bị ép thường làm người ta giận thêm. Chốt được cách làm từ mai là đủ, còn chuyện làm lành để họ tự lo." },
    { q: "Một người rõ ràng sai thì sao?", a: "Nói riêng với người đó, đúng vào việc đã làm: “Ba lần em mượn mà chưa trả.” Trong buổi ngồi ba người, bạn nói về luật từ nay trở đi." },
    { q: "Có nên cấm thợ mượn đồ của nhau luôn không?", a: "Được, nếu tiệm đủ đồ cho từng người. Còn thiếu thì cấm rồi họ vẫn mượn, chỉ là mượn lén. Ba dòng luật rõ ràng cộng một máy chung dễ theo hơn." },
    { q: "Khách hỏi lúc nãy có chuyện gì vậy thì trả lời sao?", a: "“Dạ chuyện đồ nghề thôi chị, em xử lý rồi.” Rồi chuyển qua bộ móng của khách. Không kể tên, không kể lỗi." },
  ],
  related: ["chia-khach-cho-tho", "tho-gioi-muon-nghi", "tuan-dau-cua-tho-moi", "nhan-vien"],
};

export default article;
