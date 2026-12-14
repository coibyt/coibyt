import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thue-tiem-nail-chuan-bi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "thue-tiem-nail-chuan-bi-so-sach-hoa-don",
  lesson: "thue-tiem-nail-chuan-bi",
  category: "salon",
  title: "Thuế tiệm nail: bốn thói quen giữ sổ và hóa đơn để tới hạn khỏi cuống",
  metaTitle: "Thuế tiệm nail: giữ sổ, hóa đơn sao cho khỏi cuống?",
  metaDescription:
    "Thuế tiệm nail đỡ lo hơn khi có sổ: ghi tiền vô ra mỗi ngày, chụp hóa đơn, để riêng tiền thuế, nhắc hạn trước hai tuần. Có mẫu sổ và câu hỏi cho kế toán.",
  keyword: "thuế tiệm nail",
  keywords: ["sổ sách tiệm nail", "cách giữ hóa đơn cho tiệm", "khai thuế tiệm nail cần gì", "để riêng tiền thuế", "câu hỏi cho kế toán tiệm nail", "ghi thu chi tiệm nail"],
  excerpt: "Tới hạn khai thuế, chị Thu lục cả tối không ra hóa đơn. Bốn thói quen nhỏ giúp chị khỏi lặp lại buổi tối đó, kèm mẫu sổ thu chi và danh sách câu hỏi cho kế toán.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-thue-tiem-nail-chuan-bi"),
    alt: "Tranh minh họa: bên trái chị chủ tiệm nail ngồi bên bàn đầy hóa đơn, bên phải chị cùng người kế toán xem máy tính",
  },
  takeaways: [
    "Khó nhất trong chuyện thuế là **không có sổ**, vì lúc đó phải đoán lại cả năm.",
    "Ghi tiền vô, tiền ra **mỗi ngày**, vài dòng là đủ.",
    "**Chụp hóa đơn ngay** lúc cầm trên tay, để vào một thư mục chia theo tháng.",
    "Để riêng tiền thuế mỗi tuần một ít, và nhắc hạn khai trước hai tuần.",
    "Luật thuế mỗi nơi mỗi khác và hay thay đổi: hỏi cơ quan thuế hoặc kế toán, đừng nghe đồn.",
  ],
  intro: [
    "Thuế tiệm nail thường chỉ được nhớ tới khi đã sát hạn. Chị Thu cũng vậy: tối đó chị lục hết ngăn kéo, túi xách, cả cốp xe mà không ra hóa đơn. Linh đứng nhìn rồi hỏi một câu rất thật: “Sao chị không để sẵn một chỗ?”",
    "Bài viết này đi cùng bài học video “Thuế tiệm nail: 4 thói quen để tới hạn khỏi cuống” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, con số là ví dụ. Đây là thông tin chung về cách giữ sổ, không phải tư vấn thuế. Bài không nêu mức thuế hay hạn nộp, vì mỗi nước và mỗi loại hình kinh doanh mỗi khác.",
  ],
  sections: [
    {
      id: "kho-nhat-la-khong-co-so",
      title: "Thuế không khó nhất, khó nhất là không có sổ",
      blocks: [
        { p: "Phần tính thuế đã có mẫu khai, có người hướng dẫn. Nhưng không ai nhớ giùm bạn hồi tháng ba mua đèn hết bao nhiêu, hay ba triệu chuyển đi hôm đó là tiền sơn hay tiền học của con." },
        { p: "Thiếu sổ thì tốn hai lần. Một lần là thời gian: mấy buổi tối lục giấy, mở lại từng dòng trong ngân hàng. Một lần là tiền: khoản chi của tiệm mà không có chứng từ thì có thể không được tính là chi phí. Trường hợp nào được, trường hợp nào không thì phải hỏi nơi bạn khai thuế." },
        { p: "Vì vậy chị Thu không học luật thuế trước. Chị sửa cách giữ giấy tờ trước, bằng bốn thói quen, mỗi cái vài phút." },
      ],
    },
    {
      id: "ghi-moi-ngay",
      title: "Thói quen 1: ghi tiền vô, tiền ra mỗi ngày",
      blocks: [
        { img: { src: img("ghi-tien-vo-tien-ra"), w: 900, h: 980, alt: "Khung hình video thói quen một “Ghi mỗi ngày”: tiền vô, tiền ra", caption: "Cuối ngày ghi vài dòng, lúc còn nhớ." } },
        { p: "Sổ giấy, bảng tính hay phần mềm đều được, miễn là bạn chịu mở ra mỗi ngày. Đây là mẫu cho một ngày, số là ví dụ:" },
        {
          table: {
            head: ["Nội dung", "Tiền vô", "Tiền ra", "Chứng từ"],
            rows: [
              ["Khách trả tiền mặt", "1,2 triệu", "", "Đếm hộp tiền cuối ngày"],
              ["Khách chuyển khoản", "2,3 triệu", "", "Sao kê ngân hàng"],
              ["Mua gel và bông", "", "450 nghìn", "Hóa đơn đã chụp"],
              ["Cộng", "3,5 triệu", "450 nghìn", "Chênh lệch 3,05 triệu"],
            ],
          },
        },
        { p: "Cột chứng từ quan trọng nhất. Mỗi dòng phải chỉ được tới một tờ giấy, một tấm hình hay một dòng sao kê. Sáu tháng sau có người hỏi, bạn mở ra là thấy." },
        { p: "Nếu tiệm dùng VaraaAi, tiền thu của từng lịch hẹn đã nằm trong [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien), và bạn [tải ra Excel](lesson:xuat-excel) được cho kế toán. Phần tiền ra như mặt bằng, vật tư, điện nước thì bạn vẫn phải tự ghi." },
        { p: "Việc này nhẹ hẳn khi tiền tiệm không trộn với tiền chợ. Nếu hai thứ còn chung một ví, làm bài [tách tiền tiệm và tiền nhà](lesson:tach-tien-tiem-tien-nha) trước." },
      ],
    },
    {
      id: "chup-hoa-don",
      title: "Thói quen 2: chụp hóa đơn ngay, để vào một thư mục",
      blocks: [
        { img: { src: img("chup-hoa-don-ngay"), w: 900, h: 980, alt: "Khung hình video thói quen hai “Chụp hóa đơn ngay”: một thư mục, theo tháng", caption: "Chụp trước khi cất vô túi." } },
        { p: "“Ngay” nghĩa là lúc còn đứng ở quầy tính tiền. Hóa đơn in nhiệt để vài tháng là mờ, còn để trong túi áo thì có khi qua luôn máy giặt. Chụp sao cho thấy đủ tên nơi bán, ngày, món hàng và tổng tiền." },
        { p: "Thư mục cũng nên đơn giản. Một thư mục tên “Hóa đơn 2027”, bên trong mười hai thư mục theo tháng. Đặt tên hình theo một kiểu duy nhất:" },
        { ul: [
          "**Ngày, nơi mua, số tiền**: “03-14 shop sơn 450K”.",
          "Hóa đơn gửi qua email thì lưu cùng chỗ, đừng để nằm trong hộp thư.",
          "Tiền nhà, điện, nước, bảo hiểm, phần mềm cũng là hóa đơn, đừng chỉ nhớ tiền sơn.",
          "Mua chung đồ nhà và đồ tiệm thì tách thành hai hóa đơn ngay ở quầy.",
        ] },
        { note: "Có hình rồi vẫn khoan vứt giấy. Nơi nào phải giữ bản gốc, giữ mấy năm, hình chụp có được chấp nhận không là theo quy định từng nước. Hỏi kế toán một lần rồi ghi câu trả lời vào trang đầu của sổ.", kind: "warn", title: "Đừng vội vứt hóa đơn giấy" },
      ],
    },
    {
      id: "de-rieng-tien-thue",
      title: "Thói quen 3: để riêng tiền thuế, mỗi tuần một ít",
      blocks: [
        { img: { src: img("de-rieng-tien-thue"), w: 900, h: 980, alt: "Khung hình video thói quen ba “Để riêng tiền thuế”: mỗi tuần một ít", caption: "Mỗi tuần một ít thì tới hạn không hụt." } },
        { p: "Tiền thuế đáng sợ vì nó tới một cục. Chia nhỏ ra thì dễ thở hơn nhiều. Nếu tiệm đã qua một năm, lấy tổng số thuế năm ngoái chia cho 52 tuần. Ví dụ năm ngoái đóng tổng cộng 26 triệu, vậy mỗi tuần để riêng 500 nghìn." },
        { p: "Năm nay khách đông hơn thì số thuế có thể cao hơn, nên để dư một chút và xem lại mỗi quý. Tiệm mới mở chưa có số cũ thì hỏi kế toán ước lượng giùm, đừng lấy tỷ lệ của tiệm khác. Loại hình khác nhau, số thuế khác nhau." },
        { p: "Tiền này cất ở một tài khoản phụ, đặt tên “Tiền thuế”, và không mượn để mua máy. Nó khác với quỹ dành cho [tháng vắng](lesson:thang-dong-thang-vang): quỹ kia là của bạn, còn số này trước sau gì cũng phải trả." },
      ],
    },
    {
      id: "ghi-han-len-lich",
      title: "Thói quen 4: ghi hạn khai lên lịch, nhắc trước hai tuần",
      blocks: [
        { img: { src: img("nhac-truoc-hai-tuan"), w: 900, h: 980, alt: "Khung hình video thói quen bốn “Ghi hạn lên lịch”: nhắc trước 2 tuần", caption: "Hai tuần đủ để tìm tờ giấy còn thiếu." } },
        { p: "Tiệm có thể có nhiều hạn trong năm, không chỉ một. Bạn hỏi cơ quan thuế hoặc kế toán danh sách hạn của riêng tiệm mình, rồi ghi hết vào lịch điện thoại trong một lần ngồi. Mỗi hạn đặt hai lời nhắc: trước hai tuần để gom giấy, trước ba ngày để nộp." },
        { p: "Trong hai tuần đó, việc còn lại chỉ là dò xem tháng nào thiếu hóa đơn. Thiếu thì xin nơi bán gửi lại. Mẫu tin nhắn: “Chào shop, ngày 14/3 tiệm em có mua gel 450 nghìn. Shop gửi lại giúp em hóa đơn để em làm sổ nhé. Em cảm ơn.”" },
      ],
    },
    {
      id: "hoi-dung-nguoi",
      title: "Hỏi đúng người, đừng nghe đồn",
      blocks: [
        { p: "Trong hội nhóm chủ tiệm, câu nào cũng nghe chắc nịch: “Khỏi khai cái đó”, “Ai cũng làm vậy mà”. Người nói có thể ở nước khác, mở loại hình khác, hoặc nhớ luật của mấy năm trước. Phạt thì bạn chịu, người đó không chịu." },
        { p: "Chị Thu hẹn kế toán một buổi. Để buổi đó đáng tiền, bạn mang theo sổ ba tháng gần nhất và hỏi những câu này:" },
        { ol: [
          "Tiệm em phải khai những loại thuế nào, mỗi loại hạn khi nào?",
          "Khoản nào của tiệm được tính là chi phí, cần giấy tờ gì?",
          "Hóa đơn phải giữ mấy năm, hình chụp có được không?",
          "Tiền em tự trả cho mình thì ghi và khai ra sao?",
          "Tiền tip, phiếu quà tặng, tiền cọc của khách thì ghi thế nào?",
          "Mỗi tuần em nên để riêng khoảng bao nhiêu?",
        ] },
        { p: "Ghi câu trả lời kèm ngày hỏi. Năm sau hỏi lại một lần, vì luật hay thay đổi. Một buổi hỏi như vậy đỡ lo cả năm." },
      ],
    },
  ],
  howTo: {
    title: "Bắt đầu tối nay: gom hóa đơn về một chỗ",
    id: "bat-dau-toi-nay",
    after: "hoi-dung-nguoi",
    lead: "Không cần đợi đầu năm hay đầu tháng.",
    steps: [
      { name: "Gom hết giấy", text: "Ngăn kéo, túi xách, cốp xe, hộp thư. Bỏ chung vào một cái hộp trước đã." },
      { name: "Chụp và chia tháng", text: "Làm tháng này trước, rồi lùi dần mỗi tối một tháng." },
      { name: "Mở sổ thu chi", text: "Bốn cột như mẫu ở trên. Ghi từ hôm nay, đừng đợi bù xong chuyện cũ." },
      { name: "Đặt lệnh để tiền thuế", text: "Chuyển một số nhỏ qua tài khoản phụ, mỗi tuần vào cùng một ngày." },
      { name: "Hẹn người biết rõ", text: "Gọi cơ quan thuế hoặc kế toán, hỏi sáu câu trên, rồi ghi các hạn vào lịch." },
    ],
  },
  faq: [
    { q: "Tiệm nail phải đóng những loại thuế nào?", a: "Tùy nước, loại hình kinh doanh và doanh thu, nên không có danh sách chung. Bạn hỏi cơ quan thuế nơi mở tiệm hoặc một người kế toán, và nói rõ tiệm đăng ký dưới hình thức nào." },
    { q: "Mất hóa đơn thì làm sao?", a: "Xin nơi bán gửi lại, và lưu sao kê ngân hàng của lần mua đó. Sao kê có thay được hóa đơn không thì hỏi kế toán, vì quy định mỗi nơi mỗi khác." },
    { q: "Tự làm sổ hay thuê kế toán?", a: "Tiệm nhỏ có thể tự ghi hằng ngày rồi nhờ kế toán xem theo kỳ. Dù thuê trọn gói, bạn vẫn phải chụp hóa đơn và ghi tiền vô ra, vì kế toán chỉ làm được với giấy tờ bạn đưa." },
    { q: "Mỗi ngày ghi sổ mất bao lâu?", a: "Nếu chỉ ghi tiền mặt, tiền chuyển khoản và các khoản chi trong ngày thì thường là vài phút lúc đóng cửa. Để dồn cả tuần mới ghi thì lâu hơn vì phải nhớ lại." },
  ],
  related: ["tach-tien-tiem-tien-nha", "thang-dong-thang-vang", "doanh-thu-nhan-vien", "loi-nhuan-mot-bo-mong"],
};

export default article;
