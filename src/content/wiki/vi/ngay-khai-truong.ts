import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ngay-khai-truong/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khai-truong-tiem-nail",
  lesson: "ngay-khai-truong",
  category: "salon",
  title: "Khai trương tiệm nail: mời 120 người mà không rối, kèm lời mời và bảng chia việc",
  metaTitle: "Khai trương tiệm nail: đông khách mà không rối",
  metaDescription:
    "Khai trương tiệm nail mời 120 người mà chỉ làm được 30 khách một ngày? Cách chia ngày chơi và ngày hẹn, bảng phân việc, lời mời mẫu và buổi tập thử trước.",
  keyword: "khai trương tiệm nail",
  keywords: ["ngày khai trương tiệm nail cần chuẩn bị gì", "lời mời khai trương tiệm nail", "kịch bản khai trương tiệm", "khai trương chi nhánh salon", "quà khai trương tiệm nail"],
  excerpt: "Chị Thu mời 120 người, mà năm ghế chỉ làm được 30 khách một ngày. Chị sắp lại bốn việc: ngày đầu tới chơi, dịch vụ đặt giờ, mỗi người một việc, và tập thử.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-ngay-khai-truong"),
    alt: "Tranh minh họa: bên trái chủ tiệm cắt dải băng vàng trước tiệm mới, bên phải khách khoe móng với bạn",
  },
  takeaways: [
    "Nhân **số ghế với số khách một ghế** trước khi gửi lời mời. 5 × 6 là 30 khách một ngày.",
    "Ngày đầu chỉ mời **tới chơi**: ăn bánh, xem tiệm, gặp thợ.",
    "Ai muốn làm thì **đặt giờ ngay tại chỗ**, trải ra trong hai tuần.",
    "Mỗi người **một việc**: đón khách, rót nước, giữ lịch hẹn.",
    "Tập thử trước một ngày với mười người quen, sai đâu sửa đó.",
  ],
  intro: [
    "Khai trương tiệm nail ai cũng mong đông. Chị Thu mời một trăm hai mươi người cho ngày mở tiệm thứ hai. Tối hôm trước chị mới làm một phép nhân: năm ghế, mỗi ghế sáu khách, cả ngày chỉ làm được ba mươi khách. Linh tròn mắt: “Vậy chín mươi người kia đứng đâu chị?”",
    "Bài viết này đi cùng bài học video “Ngày khai trương: đông khách mà không rối” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ. Lời mời mẫu, cách chia khung giờ, danh sách tập thử và việc của ngày hôm sau là phần viết thêm.",
  ],
  sections: [
    {
      id: "phep-nhan",
      title: "Phép nhân nên làm trước khi mời",
      blocks: [
        { img: { src: img("nam-ghe-ba-muoi-khach"), w: 900, h: 980, alt: "Khung hình video: “5 ghế × 6 khách = 30 khách”, ghi chú ví dụ minh họa", caption: "Mời 120, làm được 30, còn 90 người phải có chỗ khác." } },
        { p: "Số khách mời thì không sai. Sai là ở chỗ nếu cả 120 người cùng nghĩ hôm đó được làm móng. Chín mươi người sẽ đứng chờ, và ấn tượng đầu tiên về tiệm mới là một hàng dài. Thợ thì làm vội ngay bộ móng đầu tiên mà khách mới được xem." },
        { p: "Phép nhân này cũng cho thấy hai tuần chứa được bao nhiêu. Nếu tiệm mở sáu ngày một tuần:" },
        {
          table: {
            head: ["Khoảng thời gian", "Cách tính", "Số khách làm được"],
            rows: [
              ["Một ngày", "5 ghế × 6 khách", "30"],
              ["Một tuần", "30 × 6 ngày", "180"],
              ["Hai tuần", "30 × 12 ngày", "360"],
            ],
          },
        },
        { p: "Một ngày thì 120 người là quá đông. Trải ra hai tuần thì còn dư chỗ. Bạn thay số ghế và số khách của tiệm mình vào, nhớ trừ những ghế chưa có thợ ngồi." },
      ],
    },
    {
      id: "ngay-dau-toi-choi",
      title: "Việc 1: ngày đầu chỉ mời tới chơi",
      blocks: [
        { p: "Chị Thu đổi lời mời: ngày đầu ghé ăn bánh, xem tiệm, gặp thợ, chưa làm dịch vụ. Khách nhẹ nhàng hơn vì không phải canh giờ. Thợ thì có thời gian nói chuyện, điều mà ngày thường họ ít khi có." },
        { p: "Tới chơi cũng nên chia khung giờ, để mọi người không dồn vào lúc hai giờ chiều. Ba khung, mỗi khung bốn mươi người là đủ 120:" },
        { note: "“Chị ơi, thứ Bảy này tiệm mới của em mở cửa, mời chị ghé chơi khoảng 14 giờ tới 16 giờ nha. Có bánh, có trà, chị xem tiệm với gặp mấy đứa thợ. Hôm đó em chưa làm dịch vụ. Chị thích làm gì thì tụi em giữ giờ đẹp cho chị trong hai tuần tới, có tặng dưỡng tay.”", kind: "tip", title: "Lời mời gửi qua tin nhắn" },
        { p: "Người đi làm về trễ, người có con nhỏ, người bạn mời từ [khách quen giới thiệu](lesson:khach-gioi-thieu-ban) thì cho vào khung giờ hợp với họ. Nhắn riêng từng người tốn thời gian hơn đăng một bài, nhưng bạn biết ai sẽ tới." },
      ],
    },
    {
      id: "dat-gio-hai-tuan",
      title: "Việc 2: muốn làm thì đặt giờ, trải ra hai tuần",
      blocks: [
        { img: { src: img("dat-gio-hai-tuan"), w: 900, h: 980, alt: "Khung hình video việc thứ hai: “Muốn làm thì đặt giờ. Trải ra 2 tuần”", caption: "Khách đứng ngay đó là lúc dễ đặt giờ nhất." } },
        { p: "Khách đang cầm miếng bánh, đang khen cái gương, đó là lúc hỏi họ muốn làm ngày nào. Đừng để họ về rồi mới nhắn, vì ai cũng bận. Linh đứng cạnh quầy với lịch mở sẵn, cộng thêm một mã QR dẫn tới trang đặt lịch cho người thích tự chọn." },
        { p: "Muốn vậy thì trang đặt lịch của tiệm mới phải xong từ trước: dịch vụ, giá, thợ và [giờ mở cửa](lesson:gio-mo-cua). Trên VaraaAi, tiệm thứ hai là một [chi nhánh](lesson:chi-nhanh) có lịch riêng, và bạn lấy link hoặc mã QR ở phần [chia sẻ link](lesson:chia-se-link). Tự đặt thử một lịch rồi hủy, để chắc là khách đặt được." },
        { p: "Hai tuần đầu đừng nhận kín cả 30 khách một ngày. Thợ chưa quen chỗ, máy chưa quen tay. Để trống mỗi ghế một khung giờ thì còn năm khách một ghế, tức 25 khách một ngày, vẫn thừa cho số người đặt hôm khai trương." },
      ],
    },
    {
      id: "moi-nguoi-mot-viec",
      title: "Việc 3: mỗi người một việc, viết ra giấy",
      blocks: [
        { img: { src: img("moi-nguoi-mot-viec"), w: 900, h: 980, alt: "Khung hình video “Mỗi người một việc”: Vy đón khách ở cửa; Hân rót nước, dẫn xem tiệm; Linh giữ lịch hẹn", caption: "Hỏi ai làm gì, ai cũng trả lời được ngay." } },
        { p: "Ngày đông mà ai cũng làm mọi việc thì cuối cùng không ai đón khách ở cửa. Chị Thu giao mỗi người một việc, và thêm một câu để nói với khách:" },
        {
          table: {
            head: ["Ai", "Việc", "Câu nói sẵn"],
            rows: [
              ["Vy", "Đón khách ở cửa", "“Dạ em chào chị, chị vô chơi, chút Hân dẫn chị đi xem tiệm nha.”"],
              ["Hân", "Rót nước, dẫn xem tiệm", "“Bên này làm móng, trong góc yên là chỗ nối mi.”"],
              ["Linh", "Giữ lịch hẹn", "“Chị thích ngày nào trong hai tuần tới để em giữ chỗ?”"],
              ["Chị Thu", "Nói chuyện với khách, không ôm việc", "“Cảm ơn chị tới chơi với em.”"],
            ],
          },
        },
        { p: "Dòng của chị Thu là chúng tôi thêm vào, và là dòng khó giữ nhất. Chủ tiệm hay chạy đi rửa ly rồi lỡ mất người mình muốn gặp. Nếu thiếu người, nhờ một người nhà lo bánh và ly tách. Nhớ chia giờ nghỉ, đứng cười cả ngày cũng mệt, và giờ làm hôm đó vẫn là giờ làm có lương." },
      ],
    },
    {
      id: "tap-thu",
      title: "Việc 4: tập thử với mười người quen",
      blocks: [
        { p: "Trước ngày khai trương một hôm, chị Thu mời mười người quen tới đóng vai khách. Nói trước là tới để tìm lỗi giùm. Người quen hay khen cho vui, nên hãy hỏi cụ thể: lúc nào em thấy lúng túng, chỗ nào em không biết đi đâu?" },
        { ul: [
          "Tìm địa chỉ bằng điện thoại, từ chỗ đậu xe tới cửa có lạc không?",
          "Mười người vào cùng lúc thì áo khoác, túi xách để đâu?",
          "Có đủ ly, khăn giấy, giấy vệ sinh, thùng rác không?",
          "Quét mã QR, đặt thử một lịch, có ra đúng tiệm mới không?",
          "Máy thanh toán, mạng, nhạc, đèn có chạy không?",
          "Bánh có ghi thành phần cho người bị dị ứng không?",
        ] },
        { p: "Gọi là tập thử, nhưng nếu được thì làm sớm hơn một ngày nữa. Lỗi nhỏ thì sửa trong buổi tối, còn lỗi như thiếu ổ điện thì cần thời gian hơn." },
        { note: "Muốn quay video hay chụp hình khách thì hỏi từng người trước, và ghi lại ai đồng ý. Dán một tờ giấy ở cửa không thay được câu hỏi trực tiếp. Có trẻ em thì hỏi cha mẹ.", kind: "warn", title: "Hỏi trước khi quay" },
      ],
    },
    {
      id: "het-ngay",
      title: "Hết ngày: 85 người ghé, 42 người đặt lịch",
      blocks: [
        { img: { src: img("het-ngay-khai-truong"), w: 900, h: 980, alt: "Khung hình video “Hết ngày khai trương”: người ghé tiệm 85, đã mời 120 người; đã đặt lịch 42, trong 2 tuần tới; ghi chú ví dụ minh họa", caption: "Con số của câu chuyện, mỗi tiệm mỗi khác." } },
        { p: "Mời 120, có 85 người tới. Trong đó 42 người đặt lịch, gần một nửa. Đây là ví dụ, đừng lấy làm mốc để buồn hay vui. Điều đáng làm là đọc tiếp những con số còn lại:" },
        { ul: [
          "42 lịch trải ra 12 ngày là khoảng 3 đến 4 khách một ngày. Tiệm làm được 30, vậy ngày nào cũng còn nhiều chỗ trống để lấp.",
          "85 trừ 42 là 43 người đã ghé mà chưa đặt. Họ biết đường, biết mặt thợ rồi.",
          "120 trừ 85 là 35 người không tới được. Nhắn họ một câu, không trách.",
        ] },
        { p: "Ngày khai trương đông chưa có nghĩa là tiệm đã kín khách, và chị Thu biết điều đó. Tiền dự phòng vẫn để yên. Mỗi sáng thứ Hai chị xem lại [năm con số mỗi tuần](lesson:nam-con-so-moi-tuan) cho riêng tiệm hai." },
        { note: "“Chị ơi, hôm qua chị ghé tiệm mới em vui lắm. Món quà dưỡng tay em giữ cho chị tới hết hai tuần này. Chị thích ngày nào thì nhắn em, hoặc chọn giờ ở đây nha.”", kind: "tip", title: "Tin nhắn cho người ghé mà chưa đặt" },
        { p: "Chỉ nhắn những người đã đồng ý nhận tin. Nhắn một lần là đủ." },
      ],
    },
  ],
  howTo: {
    title: "Từ hai tuần trước tới ngày hôm sau",
    id: "lich-chuan-bi",
    after: "het-ngay",
    lead: "Sửa mốc thời gian cho hợp với tiệm bạn.",
    steps: [
      { name: "Hai tuần trước: làm phép nhân", text: "Số ghế có thợ nhân số khách một ghế. Viết số đó lên đầu danh sách mời." },
      { name: "Mười ngày trước: gửi lời mời", text: "Chia ba khung giờ, ghi rõ ngày đó chỉ tới chơi, chưa làm dịch vụ." },
      { name: "Một tuần trước: mở trang đặt lịch", text: "Nhập dịch vụ, giá, thợ, giờ mở cửa. Tự đặt thử một lần." },
      { name: "Một ngày trước: tập thử", text: "Mười người quen, danh sách lỗi, mỗi lỗi một người sửa." },
      { name: "Ngày hôm sau: cảm ơn", text: "Nhắn người đã ghé, người chưa tới được, và cảm ơn cả nhóm trước tiên." },
    ],
  },
  faq: [
    { q: "Khai trương tiệm nail cần chuẩn bị gì?", a: "Trang đặt lịch chạy được, lời mời chia khung giờ, đồ ăn nhẹ, bảng phân việc cho từng người và một buổi tập thử. Giấy tờ để mở cửa phải xong trước, mỗi nơi quy định khác nhau, hãy hỏi cơ quan nơi bạn ở." },
    { q: "Nên mời bao nhiêu người tới khai trương?", a: "Nếu chỉ mời tới chơi thì xem tiệm chứa được bao nhiêu người một lúc rồi chia khung giờ. Nếu làm dịch vụ ngay hôm đó thì đừng mời quá số khách các ghế làm được." },
    { q: "Ngày khai trương có nên làm móng cho khách không?", a: "Chị Thu chọn không, để thợ có thời gian nói chuyện và không ai phải chờ. Tiệm nhỏ, mời ít người thì vẫn có thể vừa mở cửa vừa làm theo lịch hẹn." },
    { q: "Khai trương nên tặng gì cho khách?", a: "Một món nhỏ dùng được khi khách quay lại, như dưỡng tay miễn phí trong hai tuần. Cách tính quà và giảm giá có ở bài [giá ở tiệm mới](lesson:gia-tiem-moi)." },
    { q: "Khai trương mà ít người tới thì sao?", a: "Chụp lại tiệm, nhắn cảm ơn từng người đã tới, rồi mời tiếp người chưa tới được vào một khung giờ khác. Khách đến dần trong những tuần sau vẫn quan trọng hơn một ngày." },
  ],
  related: ["gia-tiem-moi", "dat-ten-tiem", "khach-moi-khong-quay-lai", "chia-se-link"],
};

export default article;
