import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nghi-mot-tuan-tiem-van-chay/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chu-tiem-nail-nghi-mot-tuan-tiem-van-chay",
  lesson: "nghi-mot-tuan-tiem-van-chay",
  category: "salon",
  title: "Chủ tiệm nail nghỉ một tuần, tiệm vẫn chạy: năm việc cần làm trước",
  metaTitle: "Chủ tiệm nail nghỉ một tuần mà tiệm vẫn chạy: 5 việc",
  metaDescription:
    "Chủ tiệm nail muốn nghỉ một tuần mà tiệm vẫn chạy? Năm việc cần làm trước, danh sách chuẩn bị theo ngày, câu dặn thợ và cách xử lý khi có khách chê.",
  keyword: "chủ tiệm nail nghỉ một tuần",
  keywords: ["tiệm nail tự vận hành", "quản lý tiệm nail từ xa", "giao việc cho thợ nail", "chủ tiệm nail đi du lịch", "quy trình làm việc tiệm nail", "xử lý khách chê móng"],
  excerpt: "Chị Thu nghỉ hẳn một tuần, doanh thu vẫn bằng chín phần mười tuần bình thường. Năm việc chị làm trước đó, và cách bạn tự thử với tiệm mình.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-nghi-mot-tuan-tiem-van-chay"),
    alt: "Tranh minh họa: bên trái chủ tiệm nằm ghế bãi biển, bên phải bốn người thợ của tiệm đứng cùng nhau",
  },
  takeaways: [
    "Tiệm chạy được khi vắng chủ nhờ **năm việc**: khách tin cả tiệm, giá ghi rõ, lịch ở một nơi, việc có người lo, có tiền để dành.",
    "Chọn **một người quyết định** khi bạn vắng và ghi rõ người đó được quyết tới đâu.",
    "Khách chê thì đi theo ba bước: **xin lỗi, làm lại, ghi vào sổ**.",
    "Doanh thu tuần nghỉ còn 90% là ổn. Đừng đòi phải bằng tuần có bạn.",
    "Chỗ nào kẹt khi bạn vắng chính là chỗ nên sửa trước.",
  ],
  intro: [
    "Chủ tiệm nail nghỉ một tuần nghe như chuyện của tiệm lớn. Vậy mà chị Thu, người từng bị khách đòi “chỉ chị làm thôi” trong một tiệm năm ghế, đã nghỉ hẳn bảy ngày. Ngày đầu chị mở điện thoại hai chục lần. Linh nhắn: “Tiệm ổn chị ơi. Chị đi chơi đi!”",
    "Bài viết đi cùng video “Nghỉ một tuần, tiệm nail vẫn chạy: năm việc chủ tiệm cần làm trước”, tập cuối mùa một của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, con số là ví dụ. Nếu bạn mới xem tới đây, bài này cũng là bản đồ để quay lại đúng tập mình đang cần.",
  ],
  sections: [
    {
      id: "nam-viec-giup-tiem-chay",
      title: "Năm việc giúp tiệm chạy khi vắng chủ",
      blocks: [
        { p: "Không việc nào làm xong trong một đêm. Chị Thu đi từng việc qua các tập trước. Cột cuối là câu hỏi để bạn tự chấm tiệm mình." },
        {
          table: {
            head: ["Việc", "Xem lại tập", "Tự hỏi"],
            rows: [
              ["1. Khách tin cả tiệm", "1, 2, 3", "Khách quen có chịu làm với thợ khác không?"],
              ["2. Giá và tiền cọc ghi rõ", "4, 9, 16", "Thợ mới có trả lời được giá mà không hỏi bạn?"],
              ["3. Lịch hẹn ở một nơi", "8", "Lịch ngày mai có nằm trong điện thoại riêng của bạn không?"],
              ["4. Việc nào cũng có người lo", "11, 12", "Ai mở cửa, ai chốt tiền, ai đặt đồ?"],
              ["5. Có tiền để dành", "5, 18", "Một tuần thu ít hơn có làm bạn lo tiền nhà?"],
            ],
          },
        },
        { h3: "Khách tin cả tiệm" },
        { p: "Nếu khách chỉ đòi bạn, bạn nghỉ là khách cũng nghỉ. Hãy giới thiệu thợ trước vài tháng, theo cách trong bài [khách chỉ chọn chủ tiệm](lesson:khach-chi-chon-chu-tiem). Trước tuần nghỉ, gợi ý từng khách quen một người thợ cụ thể." },
        { h3: "Giá và tiền cọc ghi rõ" },
        { p: "Bảng giá có tên dịch vụ, thời gian, giá. Quy định cọc viết hai ba dòng, khách đọc trước khi đặt. Nhờ vậy thợ nào cũng trả lời giống nhau. Phần cọc có trong bài [đặt cọc giữ lịch](lesson:dat-coc-giu-lich)." },
        { h3: "Lịch hẹn ở một nơi" },
        { img: { src: img("lich-hen-o-mot-noi"), alt: "Khung chữ ghi Lịch hẹn ở một nơi, kèm chỉ dẫn xem lại Tập 8", w: 900, h: 980 } },
        { p: "Khách nhắn vào máy riêng của chủ là chỗ kẹt đầu tiên khi chủ đi vắng. Trên VaraaAi, khách tự chọn giờ 24/7 và cả tiệm nhìn chung một [trang lịch hẹn](lesson:lich-hen). Bạn chỉ cần đặt câu trả lời tự động trên điện thoại, kèm đường link đặt lịch." },
        { h3: "Việc nào cũng có người lo" },
        { img: { src: img("viec-nao-cung-co-nguoi-lo"), alt: "Khung chữ ghi Việc nào cũng có người lo, kèm chỉ dẫn xem lại Tập 11 và 12", w: 900, h: 980 } },
        { p: "Mỗi việc một cái tên và một tờ hướng dẫn ngắn. Viết “cả tiệm cùng lo” thường thành không ai lo. Cách chia việc có trong bài [chủ tiệm giao việc](lesson:chu-tiem-giao-viec)." },
        { h3: "Có tiền để dành" },
        { p: "Có quỹ thì một tuần thu ít hơn không làm bạn hoảng rồi gọi về liên tục. Nếu quỹ còn mỏng, đọc bài [tháng đông, tháng vắng](lesson:thang-dong-thang-vang) trước khi đặt vé." },
      ],
    },
    {
      id: "khi-co-khach-che",
      title: "Thứ Tư có một khách chê: Linh làm gì?",
      blocks: [
        { p: "Tuần nào cũng có thể có chuyện, kể cả tuần bạn nghỉ. Khách không vừa ý, Linh xin lỗi, làm lại, rồi ghi vào sổ. Linh không phải gọi chị Thu, vì đã biết mình được quyết." },
        { img: { src: img("khach-che-linh-lo"), alt: "Khung chữ Khách chê? Linh lo, với ba bước xin lỗi, làm lại, ghi sổ", w: 900, h: 980, caption: "Ba bước đủ dùng cho phần lớn chuyện nhỏ." } },
        { p: "Câu nói mẫu cho thợ: “Dạ em xin lỗi chị. Chị chỉ em xem móng nào chưa ổn, em sửa liền bây giờ. Nếu chị vội, em xếp chị giờ đầu sáng mai.” Sau đó ghi bốn dòng: tên khách, ngày, chỗ lỗi, đã xử lý ra sao." },
        {
          table: {
            head: ["Chuyện xảy ra", "Người ở tiệm tự quyết", "Gọi chủ"],
            rows: [
              ["Móng bong, màu không vừa ý", "Sửa hoặc làm lại miễn phí", "Không cần"],
              ["Khách đòi hoàn tiền", "Trong mức đã dặn, ví dụ tới giá một bộ", "Khi vượt mức"],
              ["Thợ báo bệnh", "Đổi ca, nhắn khách dời giờ", "Khi phải đóng cửa"],
              ["Máy hỏng, hết đồ", "Mua trong mức đã dặn", "Khi vượt mức"],
              ["Khách bị thương, cháy, mất trộm", "Gọi cấp cứu, cứu hỏa hoặc công an trước", "**Gọi ngay**"],
            ],
          },
        },
        { p: "Các mức tiền do bạn đặt. Cái chính là viết ra trước khi đi, để người ở lại không phải đoán." },
      ],
    },
    {
      id: "doanh-thu-con-90-phan-tram",
      title: "Doanh thu còn 90%: như vậy là được chưa?",
      blocks: [
        { p: "Cuối tuần chị Thu về, doanh thu bằng chín phần mười tuần bình thường. Chị cười: “Vậy là được rồi.”" },
        { img: { src: img("doanh-thu-tuan-nghi"), alt: "Doanh thu tuần đó bằng 90% tuần bình thường, có ghi ví dụ minh họa", w: 900, h: 980 } },
        { p: "Thử đặt số vào. Giả sử tuần bình thường thu 20 triệu thì tuần nghỉ thu 18 triệu, hụt 2 triệu. Muốn chuẩn bị trước khoản hụt đó, bỏ riêng 200 nghìn mỗi tuần trong mười tuần là đủ. Nhìn vậy thì một tuần nghỉ có giá rõ ràng, và bạn quyết được có đáng không." },
        { p: "Phần hụt thường đến từ ghế của chính chủ, vì bạn không ngồi làm. Nếu doanh thu của các thợ vẫn như cũ thì tiệm đang khỏe. Xem từng người ở phần [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) trước khi kết luận." },
        { note: "Tuần đầu đừng chọn đúng tháng đông nhất. Một tuần vừa phải sẽ cho bạn thấy chỗ kẹt mà không làm cả tiệm kiệt sức.", kind: "tip" },
      ],
    },
    {
      id: "dan-do-truoc-khi-di",
      title: "Câu dặn thợ và tin nhắn cho khách",
      blocks: [
        {
          ul: [
            "**Dặn người thay mình:** “Tuần này em quyết mọi việc trong tờ này. Chuyện ngoài tờ giấy thì nhắn chị, chị xem máy lúc sáu giờ chiều. Cháy nhà hay có người bị thương thì gọi liền.”",
            "**Dặn cả tiệm:** “Linh lo tiệm tới Chủ Nhật. Có gì hỏi Linh trước nha.”",
            "**Nhắn khách quen:** “Chị Mai ơi, tuần sau em nghỉ. Bộ của chị em đã dặn Linh, mẫu và màu có ghi sẵn. Chị muốn đổi giờ thì bấm link này giúp em.”",
            "**Trả lời tự động:** “Em đang nghỉ tới Chủ Nhật. Đặt lịch tại link này, cần gấp thì gọi tiệm.”",
          ],
        },
        { p: "Mỗi ngày chỉ xem điện thoại một lần vào giờ đã hẹn. Trả lời liên tục là bạn vẫn đang làm việc, và thợ sẽ quay lại thói quen hỏi bạn từng chuyện." },
        { p: "Nghỉ về, đừng sửa lưng ai ngay buổi đầu. Ngồi với Linh hai mươi phút, hỏi ba câu: kẹt ở đâu, em đã tự quyết gì, lần sau cần gì thêm. Người giữ tiệm làm tốt thì cảm ơn đàng hoàng, và bàn luôn khoản phụ trách nhiệm nếu hai bên đã thỏa thuận." },
      ],
    },
  ],
  howTo: {
    title: "Chuẩn bị tuần nghỉ đầu tiên",
    id: "chuan-bi-tuan-nghi",
    after: "dan-do-truoc-khi-di",
    lead: "Bắt đầu trước khoảng bốn tuần.",
    steps: [
      { name: "Ghi lại mọi việc bạn làm trong một tuần", text: "Kể cả việc nhỏ như đổ rác, mở đèn, trả lời tin nhắn. Đây là danh sách phải giao." },
      { name: "Gắn tên và viết hướng dẫn", text: "Mỗi việc một người, một tờ ngắn hoặc một video quay bằng điện thoại." },
      { name: "Nghỉ thử một ngày", text: "Không tới tiệm, không nhắn. Tối hỏi lại xem kẹt ở đâu rồi sửa." },
      { name: "Nghỉ thử ba ngày", text: "Lần này để người thay bạn tự chốt tiền và xử lý khách chê." },
      { name: "Chặn lịch của bạn và báo khách", text: "Khóa giờ của riêng bạn trên lịch, chuyển khách quen sang thợ đã giới thiệu, rồi đi." },
    ],
  },
  faq: [
    { q: "Chủ tiệm nail muốn nghỉ một tuần thì chuẩn bị bao lâu?", a: "Nếu lịch, giá và việc đã rõ, khoảng bốn tuần là hợp lý: ghi việc, giao người, nghỉ thử một ngày rồi ba ngày. Tiệm mọi thứ còn nằm trong đầu chủ thì cần lâu hơn." },
    { q: "Nên giao tiệm cho ai khi mình đi vắng?", a: "Chọn người các thợ khác chịu nghe và bình tĩnh khi khách chê, chưa chắc là người làm móng đẹp nhất. Nói rõ người đó được quyết gì, tới số tiền nào, và có được trả thêm không." },
    { q: "Doanh thu giảm khi chủ nghỉ có sao không?", a: "Trong video, tuần nghỉ đạt 90% tuần bình thường và chị Thu thấy được rồi. Hụt một phần là dễ hiểu vì ghế của chủ trống. Hãy xem doanh thu từng thợ để biết tiệm có thật sự yếu đi không." },
    { q: "Đi nghỉ mà lo quá thì nên xem điện thoại mấy lần?", a: "Hẹn trước với tiệm một giờ cố định mỗi ngày. Chuyện khẩn như có người bị thương hay cháy thì gọi bất cứ lúc nào. Ngoài hai trường hợp đó, để người ở tiệm tự quyết theo tờ dặn." },
    { q: "Tiệm chỉ có một mình chủ thì nghỉ kiểu gì?", a: "Khóa lịch tuần đó, báo khách sớm và mời họ đặt trước hoặc sau kỳ nghỉ. Để dành trước số tiền bằng chi phí của tuần không thu. Khi có người thứ hai, bạn mới tính tới chuyện tiệm chạy lúc mình vắng." },
  ],
  related: ["chu-tiem-giao-viec", "khach-chi-chon-chu-tiem", "mat-khach-vi-dat-lich-tin-nhan", "thang-dong-thang-vang"],
};

export default article;
