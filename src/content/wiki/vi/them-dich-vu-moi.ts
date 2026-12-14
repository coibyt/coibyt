import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/them-dich-vu-moi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "them-dich-vu-cho-tiem-nail",
  lesson: "them-dich-vu-moi",
  category: "salon",
  title: "Thêm dịch vụ cho tiệm nail: bốn câu hỏi trước khi bỏ tiền mua đồ",
  metaTitle: "Thêm dịch vụ cho tiệm nail: chọn món nào cho đúng?",
  metaDescription:
    "Thêm dịch vụ cho tiệm nail như nối mi, chân mày hay gội đầu: đếm khách hỏi trong hai tuần, tính bao lâu lấy lại vốn và thử nhỏ trước khi đưa vào bảng giá.",
  keyword: "thêm dịch vụ cho tiệm nail",
  keywords: ["tiệm nail nên làm thêm dịch vụ gì", "mở thêm nối mi trong tiệm nail", "tính hoàn vốn dịch vụ mới", "tiệm nail làm thêm gội đầu", "thử dịch vụ mới ở salon"],
  excerpt: "Ba người thợ, ba ý khác nhau: mi, chân mày, gội đầu. Chị Thu cho mỗi món trả lời bốn câu, đếm khách hỏi trong hai tuần rồi mới chọn. Kèm cách tính lấy lại vốn.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-them-dich-vu-moi"),
    alt: "Tranh minh họa tiệm nail: bên trái hai cô thợ cười nói với nhau, bên phải cô thợ mới đang làm móng cho khách",
  },
  takeaways: [
    "Món nào nghe cũng hay. Hãy cho mỗi món trả lời **cùng bốn câu**: khách hỏi chưa, ai làm được, vốn bao nhiêu, có chỗ không.",
    "**Đếm hai tuần** số khách thật sự hỏi, bằng gạch trên giấy ở quầy.",
    "Lấy tổng vốn chia cho phần còn lại của mỗi khách là ra số khách cần để **lấy lại vốn**.",
    "Học trước, mua đồ sau. Kiểm tra món đó có cần chứng chỉ hay giấy phép không.",
    "Tháng đầu chỉ nhận hai khách một ngày, là khách quen.",
  ],
  intro: [
    "Thêm dịch vụ cho tiệm nail là chuyện thợ nào cũng có ý. Vy muốn làm mi, Hân muốn làm chân mày, Linh muốn thêm gội đầu. Chị Thu nghe thấy món nào cũng hay, mà tiền thì có hạn. Chọn theo người nói to nhất, hoặc theo món đang nổi trên mạng, thì dễ có một cái giường nằm không trong góc tiệm.",
    "Bài viết này đi cùng bài học video “Thêm dịch vụ mới cho tiệm: chọn món nào?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Các nhân vật là minh họa, các con số là ví dụ. Phần tính lấy lại vốn, phiếu đếm và câu nói với khách được viết thêm để bạn làm theo.",
  ],
  sections: [
    {
      id: "moi-nguoi-mot-y",
      title: "Mỗi người một ý thì hỏi cùng bốn câu",
      blocks: [
        { img: { src: img("moi-nguoi-mot-y"), w: 900, h: 980, alt: "Khung hình video “Mỗi người một ý”: Vy muốn nối mi, Hân muốn làm chân mày, Linh muốn gội đầu", caption: "Ba ý tưởng, một túi tiền." } },
        { p: "Chị Thu không nói ai đúng ai sai. Chị lấy một tờ giấy, kẻ ba cột cho ba món, rồi hỏi từng món bốn câu giống nhau. Làm vậy thợ thấy công bằng, và người có ý không được chọn cũng hiểu vì sao." },
        {
          table: {
            head: ["Câu hỏi", "Tìm câu trả lời ở đâu"],
            rows: [
              ["Khách mình có hỏi chưa?", "Đếm trong hai tuần, đừng đoán"],
              ["Ai làm được? Cần học, cần chứng chỉ không?", "Hỏi thợ, hỏi nơi dạy, hỏi cơ quan quản lý nơi bạn mở tiệm"],
              ["Mua đồ hết bao nhiêu? Bao nhiêu khách thì lấy lại vốn?", "Báo giá thật, cộng cả tiền học"],
              ["Có chỗ để làm không?", "Nhìn lịch: ghế nào trống, giờ nào trống"],
            ],
          },
        },
        { p: "Món nào trả lời không nổi một câu thì để dành. Câu trả lời “chưa” hôm nay có thể thành “được” sau nửa năm, nên giữ tờ giấy lại." },
      ],
    },
    {
      id: "dem-hai-tuan",
      title: "Khách có hỏi chưa? Đếm thử hai tuần",
      blocks: [
        { p: "Để một tờ giấy ở quầy. Mỗi lần có khách hỏi món tiệm chưa có, ai nghe thì người đó gạch một gạch. Chỉ tính khách tự hỏi. Nếu mình hỏi “chị có thích làm mi không?”, nhiều người sẽ gật cho vui, rồi không đặt." },
        { img: { src: img("khach-hoi-gi-hai-tuan"), w: 900, h: 980, alt: "Khung hình video “Khách hỏi gì?” trong 2 tuần: nối mi 14 khách, chân mày 6 khách, gội đầu 3 khách, ghi chú ví dụ minh họa", caption: "Hai tuần gạch giấy, kết quả rõ ràng." } },
        { p: "Ở tiệm chị Thu, mười bốn khách hỏi làm mi, sáu khách hỏi chân mày, ba khách hỏi gội đầu. Hỏi chưa phải là đặt. Muốn con số chắc hơn, khi khách hỏi thì hỏi lại một câu:" },
        { note: "“Dạ tiệm em đang tính làm thêm mi. Nếu có, chị hay làm vào ngày nào, và chị muốn em báo khi bắt đầu không?”", kind: "tip", title: "Câu hỏi lại khách" },
        { p: "Người cho số và đồng ý để tiệm nhắn là người thật sự quan tâm. Danh sách đó cũng là những khách đầu tiên của tháng thử. Trên VaraaAi bạn ghi luôn vào phần ghi chú của từng người trong [sổ khách hàng](lesson:khach-hang)." },
      ],
    },
    {
      id: "tinh-lay-lai-von",
      title: "Vốn bao nhiêu, bao lâu lấy lại?",
      blocks: [
        { img: { src: img("von-bao-nhieu"), w: 900, h: 980, alt: "Khung hình video câu hỏi thứ ba: “Vốn bao nhiêu? Bao lâu lấy lại?”", caption: "Câu thứ ba là câu phải bấm máy tính." } },
        { p: "Video không đưa số tiền cụ thể, nên phần dưới là ví dụ tự đặt để bạn thấy cách tính. Giá học, giá đồ và giá dịch vụ ở chỗ bạn sẽ khác." },
        {
          table: {
            head: ["Khoản (ví dụ món nối mi)", "Số tiền"],
            rows: [
              ["Học phí cho một thợ", "6 triệu"],
              ["Giường, đèn, mi, keo, nhíp", "4 triệu"],
              ["Tổng vốn", "10 triệu"],
              ["Giá một bộ mi", "350 nghìn"],
              ["Trừ vật liệu 40 nghìn, công thợ 140 nghìn", "Còn 170 nghìn mỗi khách"],
              ["Số khách để lấy lại vốn: 10 triệu chia 170 nghìn", "59 khách"],
            ],
          },
        },
        { p: "59 khách là bao lâu? Giả sử một nửa trong mười bốn người hỏi sẽ đặt, tức bảy khách mỗi hai tuần. 59 chia 7 là hơn tám lần hai tuần, khoảng mười bảy tuần. Nếu ngày nào cũng kín hai khách thì chỉ mất ba mươi ngày làm việc. Hai kết quả cách nhau xa, nên bạn lấy con số chậm để quyết định. Nếu chờ bốn tháng mà tiệm vẫn thở được thì làm." },
        { p: "Thử lại với gội đầu theo cùng cách: chỉ ba người hỏi trong hai tuần, mà phải lắp bồn, kéo đường nước. Khách ít, vốn nhiều, nên thời gian lấy lại vốn kéo rất dài. Không cần ai cãi nhau, con số tự xếp hàng. Đồ rẻ bất thường cũng phải coi chừng, xem thêm bài [mua máy giá rẻ](lesson:mua-may-gia-re)." },
      ],
    },
    {
      id: "nguoi-va-cho",
      title: "Ai làm, và làm ở đâu?",
      blocks: [
        { p: "Mi, chân mày và chăm sóc da không giống sơn móng. Keo mi ở gần mắt, thuốc nhuộm và hóa chất đụng vào da. Có nơi đòi chứng chỉ hoặc giấy phép, có nơi đòi phòng riêng hay bồn rửa riêng. Quy định mỗi nước, có khi mỗi thành phố, một khác, nên hỏi cơ quan quản lý trước khi đóng học phí. Hỏi luôn bên bảo hiểm của tiệm xem món mới có được bảo hiểm không." },
        { note: "Thử phản ứng da theo đúng hướng dẫn của hãng keo hay hãng thuốc. Khách từng bị dị ứng, hoặc mắt đang đỏ, đang đau thì không làm, và mời khách hỏi bác sĩ. Đọc thêm bài [trước khi nối mi](lesson:truoc-khi-noi-mi).", kind: "warn", title: "Món gần mắt, gần da thì làm chậm lại" },
        { p: "Về chỗ làm, chị Thu dặn một câu: đừng lấy mất ghế đang đông khách. Ví dụ một bộ móng còn 170 nghìn trong 90 phút, một bộ mi cũng còn 170 nghìn mà mất 2 tiếng. Tính theo giờ thì bộ móng được khoảng 113 nghìn, bộ mi 85 nghìn. Đổi giờ móng đang kín lấy giờ mi là lỗ. Đặt mi vào giờ đang trống thì mỗi bộ đều là phần thêm. Mở lịch hai tuần vừa qua ra là thấy giờ nào hay trống." },
      ],
    },
    {
      id: "thu-nho-truoc",
      title: "Chọn một món, học trước rồi thử nhỏ",
      blocks: [
        { p: "Chị Thu chọn mi. Vy đi học trước, rồi mới mua đồ. Nếu học xong Vy thấy không hợp, tiệm chỉ mất học phí, không ôm thêm cái giường. Trước khi đóng tiền, hai chị em nên nói rõ: ai trả học phí, giờ đi học có tính lương không, và học xong làm ở tiệm ra sao. Ghi ra giấy, và kiểm tra quy định lao động nơi bạn ở trước khi ràng buộc điều gì." },
        { img: { src: img("thu-hai-khach-moi-ngay"), w: 900, h: 980, alt: "Khung hình video: “Thử 2 khách mỗi ngày, chậm mà chắc”", caption: "Tháng đầu ít khách, để làm kỹ." } },
        { p: "Tháng đầu chỉ nhận hai khách một ngày, toàn khách quen. Khách quen hiểu Vy mới làm món này và chịu nói thật chỗ nào chưa ưng. Nhớ nói trước với họ: “Món này Vy mới học xong, em nhận ít khách để làm kỹ. Chị thử giúp tụi em nha.”" },
        { p: "Trên VaraaAi, bạn thêm món mới trong phần [dịch vụ](lesson:dich-vu) với thời gian rộng hơn bình thường, và trong phần [nhân viên](lesson:nhan-vien) chỉ gắn món đó cho người đã học. Khách đặt mi sẽ chỉ thấy lịch của Vy. Hết tháng, nhìn lại ba điều: bao nhiêu khách đã làm, bao nhiêu người hẹn lại, và món này có lấn giờ làm móng không. Tốt thì mở thêm chỗ. Chưa tốt thì sửa, hoặc dừng khi vốn còn nhỏ." },
        { p: "Đừng quên hai người còn lại. Hân có sáu khách hỏi chân mày, đứng thứ hai. Nói với em: “Mi chạy ổn thì mình tính tới chân mày, em giữ giúp chị tờ đếm nha.” Khi làm xong món mới, cách mời khách cũ nằm trong bài [mời thêm dịch vụ](lesson:moi-them-dich-vu)." },
      ],
    },
  ],
  howTo: {
    title: "Từ ý tưởng tới khách đầu tiên",
    id: "tu-y-tuong-toi-khach",
    after: "thu-nho-truoc",
    lead: "Mỗi bước xong mới qua bước sau, vậy tiền ra từ từ.",
    steps: [
      { name: "Viết các ý ra giấy", text: "Mỗi thợ nói một món. Chưa chê, chưa chọn." },
      { name: "Đếm hai tuần", text: "Gạch một gạch mỗi khi khách tự hỏi. Ghi tên người muốn được báo." },
      { name: "Kiểm tra giấy tờ", text: "Hỏi về chứng chỉ, giấy phép, bảo hiểm và yêu cầu chỗ làm của món đứng đầu." },
      { name: "Tính số khách lấy lại vốn", text: "Cộng học phí và đồ, chia cho phần còn lại mỗi khách. Lấy kịch bản chậm mà xét." },
      { name: "Học rồi mới mua", text: "Thợ học xong, làm mẫu vài bộ, rồi tiệm mua đủ đồ cho tháng thử." },
      { name: "Nhận hai khách một ngày", text: "Mời người trong danh sách trước. Cuối tháng ngồi lại, quyết mở rộng, sửa hay dừng." },
    ],
  },
  faq: [
    { q: "Tiệm nail nên thêm dịch vụ gì?", a: "Món mà khách của chính bạn đang hỏi. Trong video, nối mi đứng đầu với mười bốn khách hỏi trong hai tuần. Tiệm bạn có thể ra món khác, nên đếm trước đã." },
    { q: "Đếm khách hỏi bao lâu thì đủ?", a: "Chị Thu đếm hai tuần. Nếu hai tuần đó có lễ hoặc tiệm vắng bất thường, bạn đếm thêm hai tuần nữa rồi lấy trung bình." },
    { q: "Nên mua đồ trước hay cho thợ đi học trước?", a: "Học trước. Thợ học xong mới biết cần đồ gì, và nếu không hợp nghề đó thì tiệm không phải bán lại máy móc." },
    { q: "Làm nối mi trong tiệm nail có cần giấy phép không?", a: "Tùy nước và có khi tùy thành phố. Hãy hỏi cơ quan quản lý nơi bạn mở tiệm về chứng chỉ, vệ sinh và chỗ làm trước khi đầu tư." },
    { q: "Dịch vụ mới nên để giá thấp lúc đầu không?", a: "Bạn có thể để giá làm quen cho tháng thử, nhưng nói rõ ngày hết và giá thật là bao nhiêu. Giá vẫn phải trả đủ vật liệu và công thợ." },
  ],
  related: ["moi-them-dich-vu", "mua-may-gia-re", "dich-vu", "nhan-vien"],
};

export default article;
