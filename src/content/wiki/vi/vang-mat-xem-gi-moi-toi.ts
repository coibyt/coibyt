import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vang-mat-xem-gi-moi-toi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "quan-ly-tiem-nail-tu-xa-moi-toi-10-phut",
  lesson: "vang-mat-xem-gi-moi-toi",
  category: "salon",
  title: "Quản lý tiệm nail từ xa: mỗi tối xem bốn điều trong mười phút, ban ngày khỏi gọi",
  metaTitle: "Quản lý tiệm nail từ xa: 4 điều xem mỗi tối, 10 phút",
  metaDescription:
    "Quản lý tiệm nail từ xa mà không gọi thợ cả ngày: mỗi tối mười phút xem lịch mai, tiền trong hộp, khách không tới và một tin nhắn. Có mẫu tin để chép dùng.",
  keyword: "quản lý tiệm nail từ xa",
  keywords: ["chủ tiệm vắng mặt xem gì", "đối chiếu tiền cuối ngày tiệm nail", "tiền trong hộp bị lệch", "quản lý hai tiệm nail", "báo cáo cuối ngày cho chủ tiệm"],
  excerpt: "Hai tiệm, một chị Thu, sáu cú điện thoại một ngày. Linh làm không kịp. Hai chị em đổi cách: ban ngày không gọi, mỗi tối mười phút với bốn điều.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-vang-mat-xem-gi-moi-toi"),
    alt: "Tranh minh họa: bên trái chủ tiệm ở nhà buổi tối với máy tính bảng và ly trà, bên phải chủ tiệm đứng cạnh một cô thợ đang buồn",
  },
  takeaways: [
    "Ban ngày **không gọi**, trừ chuyện khẩn. Mỗi tối xem mười phút.",
    "Xem bốn điều: **lịch ngày mai, tiền hôm nay, khách không tới, một tin nhắn của quản lý**.",
    "Tiền lệch thì **hỏi, đừng trách**. Tìm chỗ sai trước khi nghĩ tới người.",
    "Khách không tới thì nhắn **hỏi thăm**.",
    "Mỗi tuần ghé mỗi tiệm một buổi, tới để **nghe**.",
  ],
  intro: [
    "Quản lý tiệm nail từ xa, nhiều chủ tiệm chỉ có một cách là gọi điện. Chị Thu có hai tiệm mà chỉ ở được một nơi, nên chị gọi Linh sáu lần một ngày. Linh thở dài: “Chị gọi hoài, em làm không kịp luôn.”",
    "Bài viết này đi cùng bài học video “Vắng mặt ở tiệm: mỗi tối xem bốn điều” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ. Phép tính tiền trong hộp, danh sách chuyện khẩn, mẫu tin nhắn và cách đọc hai tuần là phần viết thêm.",
  ],
  sections: [
    {
      id: "sau-cu-goi",
      title: "Sáu cú gọi một ngày tốn bao nhiêu?",
      blocks: [
        { p: "Giả sử mỗi cú gọi năm phút, sáu cú là nửa tiếng. Mỗi lần nghe máy, Linh lại phải bỏ dở việc đang làm, khách ngồi nhìn. Còn chị Thu thì gác máy xong vẫn lo, vì câu “dạ ổn chị” không cho chị biết gì thêm." },
        { img: { src: img("ban-ngay-khong-goi"), w: 900, h: 980, alt: "Khung hình video: “Ban ngày: không gọi. Mỗi tối: 10 phút”", caption: "Lời hẹn mới của hai chị em." } },
        { p: "Hai người hẹn lại: ban ngày không gọi nữa, mỗi tối chị xem mười phút. Để lời hẹn này đứng được, phải nói rõ chuyện gì thì gọi liền. Danh sách này là gợi ý:" },
        {
          table: {
            head: ["Gọi liền, bất cứ lúc nào", "Để tới tối"],
            rows: [
              ["Có người bị thương, cháy, mất điện, ngập nước", "Hết một màu sơn, máy sấy kêu to"],
              ["Khách bị sưng, đau hoặc khó chịu sau khi làm", "Khách chê màu, đã làm lại xong"],
              ["Khách hoặc người lạ làm thợ thấy không an toàn", "Hai thợ muốn đổi ca tuần sau"],
              ["Tiệm không mở cửa được", "Ý kiến về giá, combo, trang trí"],
            ],
          },
        },
        { p: "Có người bị thương nặng hoặc cháy thì gọi số cấp cứu, cứu hỏa trước, gọi chủ sau. Việc nào Linh được tự quyết thì viết ra, theo bảng trong bài [lần đầu làm quản lý](lesson:lan-dau-lam-quan-ly)." },
      ],
    },
    {
      id: "bon-dieu-moi-toi",
      title: "Bốn điều xem mỗi tối",
      blocks: [
        { h3: "1. Lịch ngày mai" },
        { img: { src: img("lich-ngay-mai"), w: 900, h: 980, alt: "Khung hình video “Lịch ngày mai”: giờ nào còn trống?", caption: "Xem ngày mai trước, vì ngày mai còn sửa được." } },
        { p: "Giờ nào còn trống, thợ nào chưa có khách? Mở [lịch hẹn](lesson:lich-hen) trên điện thoại, nhìn cột của từng người. Trên VaraaAi, mỗi [chi nhánh](lesson:chi-nhanh) có lịch riêng, bạn xem xong tiệm này thì chuyển qua tiệm kia. Trống nhiều thì nhắn Linh gửi tin cho vài khách quen, những người đã đồng ý nhận tin của tiệm." },
        { h3: "2. Tiền hôm nay" },
        { p: "Tiền trong hộp có khớp với sổ không? Người đóng tiệm đếm, bạn chỉ xem kết quả. Phép tính luôn giống nhau:" },
        {
          table: {
            head: ["Khoản", "Ví dụ"],
            rows: [
              ["Tiền lẻ đầu ngày", "500 nghìn"],
              ["Cộng tiền mặt khách trả, theo sổ", "+ 2 triệu 350 nghìn"],
              ["Trừ tiền mặt đã chi, có hóa đơn", "− 150 nghìn"],
              ["Trong hộp phải có", "2 triệu 700 nghìn"],
              ["Đếm được", "2 triệu 650 nghìn"],
              ["Lệch", "Thiếu 50 nghìn"],
            ],
          },
        },
        { p: "Tiền thẻ và chuyển khoản thì so riêng với máy cà thẻ và tài khoản, đừng trộn vào hộp tiền mặt." },
        { h3: "3. Ai hẹn mà không tới?" },
        { p: "Nhắn hỏi thăm, đừng trách. Khách có thể bị bệnh, kẹt xe, hoặc quên thật. “Chào chị Hoa, hôm nay tiệm chờ mà không thấy chị, chị có khỏe không? Khi nào tiện chị nhắn em xếp giờ khác nha.” Khách nào vắng nhiều lần thì xem bài [đặt cọc giữ lịch](lesson:dat-coc-giu-lich)." },
        { h3: "4. Một tin nhắn của Linh" },
        { img: { src: img("mot-tin-cua-linh"), w: 900, h: 980, alt: "Khung hình video “Một tin của Linh”: “Hôm nay ổn. Mai cần chị ký đơn hàng.”", caption: "Một tin mỗi tối thay cho sáu cuộc gọi." } },
        { p: "Câu hỏi mỗi tối chỉ có một: “Hôm nay có chuyện gì cần chị không?” Linh trả lời bằng một tin. Không có gì thì cũng nhắn “hôm nay ổn”, để chị Thu khỏi phải đoán." },
      ],
    },
    {
      id: "toi-thu-ba",
      title: "Tối thứ Ba của chị Thu, từng phút một",
      blocks: [
        { img: { src: img("bang-toi-thu-ba"), w: 900, h: 980, alt: "Khung hình video bảng “Tối thứ Ba”: lịch ngày mai trống 3 giờ, gửi tin cho khách quen; tiền trong hộp lệch 50K, so với sổ; không tới 1 khách, nhắn hỏi thăm; ghi chú ví dụ minh họa", caption: "Cả buổi tối nằm trong ba dòng." } },
        { p: "Ngày mai trống ba giờ. Tiền lệch năm mươi nghìn. Một khách không tới. Chị Thu làm như vầy, số phút là gợi ý:" },
        {
          table: {
            head: ["Phút", "Thấy gì", "Làm gì", "Không làm gì"],
            rows: [
              ["1 đến 4", "Mai trống 3 giờ", "Nhắn Linh gửi tin cho khách quen", "Không giảm giá vội"],
              ["5 đến 7", "Lệch 50 nghìn", "Hỏi Linh và Ngọc xem lại tiền thối", "Không trách, không đoán ai lấy"],
              ["8", "Một khách không tới", "Nhờ tiệm nhắn hỏi thăm", "Không nhắn lúc khuya"],
              ["9 đến 10", "Tin của Linh: mai có đơn hàng cần ký", "Trả lời “chị ký trước 10 giờ sáng”", "Không hỏi thêm mười chuyện khác"],
            ],
          },
        },
        { p: "Hết mười phút thì cất máy. Chuyện nào cần bàn dài thì để dành cho buổi ghé tiệm trong tuần." },
      ],
    },
    {
      id: "tien-lech",
      title: "Tiền lệch: hỏi, đừng trách",
      blocks: [
        { p: "Chị Thu hỏi về năm mươi nghìn, chị không trách ai. Hóa ra Ngọc trả dư tiền cho khách. Nếu câu đầu tiên là “ai lấy?” thì lần sau Ngọc sẽ sợ, và chỗ lệch kế tiếp sẽ không ai báo." },
        { p: "Tìm theo thứ tự này trước khi nghĩ tới người: đếm lại tiền, xem tiền lẻ đầu ngày có ghi đúng không, tìm khoản chi quên ghi, tìm khách trả thẻ mà bấm nhầm tiền mặt, rồi mới tới tiền thối." },
        { note: "“Hôm nay hộp thiếu 50 nghìn em. Em nhớ giúp chị có khoản nào ghi sót hay thối nhầm không? Không sao, mình tìm cho ra để mai khỏi bị nữa.”", kind: "tip", title: "Câu hỏi của chị Thu" },
        { p: "Đừng tự lấy khoản thiếu trừ vào lương thợ. Chủ được làm gì trong chuyện này tùy luật lao động từng nước, bạn hỏi trước cho chắc. Lệch nhỏ một lần thì ghi lại rồi thôi. Lệch nhiều lần thì sửa cách làm: đếm tiền lẻ hai người, mỗi ca một lần chốt, nói to số tiền khi thối." },
        { p: "Nếu mỗi thợ tự báo số tiền sau từng khách, bạn sẽ tìm chỗ lệch nhanh hơn nhiều. Trên VaraaAi, phần [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) để số thợ báo cạnh số phải thu của từng lịch hẹn." },
      ],
    },
    {
      id: "moi-tuan-ghe-mot-buoi",
      title: "Mỗi tuần ghé một buổi, tới để nghe",
      blocks: [
        { p: "Màn hình cho bạn thấy số, không cho thấy mặt người. Mỗi tuần chị Thu ghé mỗi tiệm một buổi. Chị không cầm giấy đi soi từng góc. Chị ngồi xuống và hỏi ba câu: tuần này chuyện gì làm em mệt nhất, khách hay than chuyện gì, em cần chị giúp gì?" },
        { p: "Sau hai tuần, trải mười bốn tối ra xem một lượt. Một tối thì chưa nói lên gì, nhiều tối giống nhau mới đáng để ý:" },
        {
          table: {
            head: ["Thấy lặp lại", "Có thể là", "Thử làm"],
            rows: [
              ["Sáng thứ Tư nào cũng trống", "Giờ đó khách không quen tới", "Đổi ca, hoặc bán [combo giờ vắng](lesson:combo-van-co-loi)"],
              ["Tiền lệch vào cùng một ca", "Bước chốt tiền chưa rõ", "Viết [quy trình một trang](lesson:quy-trinh-mot-trang) cho việc đóng tiệm"],
              ["Khách không tới tăng dần", "Khách quên giờ", "Xem lại nhắc lịch và cọc"],
              ["Tối nào Linh cũng cần chị quyết", "Linh chưa được giao đủ quyền", "Thêm một việc Linh tự quyết"],
            ],
          },
        },
        { p: "Còn mấy con số theo tuần như khách quay lại hay tiền trên mỗi giờ thì để sáng thứ Hai, xem bài [năm con số mỗi tuần](lesson:nam-con-so-moi-tuan). Muốn đi xa hẳn vài ngày thì đọc [nghỉ một tuần, tiệm vẫn chạy](lesson:nghi-mot-tuan-tiem-van-chay)." },
      ],
    },
  ],
  howTo: {
    title: "Đổi từ gọi điện sang mười phút mỗi tối",
    id: "bat-dau-tuan-nay",
    after: "moi-tuan-ghe-mot-buoi",
    steps: [
      { name: "Hẹn với người quản lý", text: "Chọn một giờ cố định sau khi đóng tiệm. Viết ra chuyện gì thì gọi liền." },
      { name: "Thống nhất mẫu tin", text: "Bốn dòng: tiền khớp hay lệch, ai không tới, chuyện đã tự giải quyết, chuyện cần chị." },
      { name: "Mở quyền xem", text: "Bảo đảm bạn xem được lịch và doanh thu của cả hai tiệm trên điện thoại." },
      { name: "Giữ lời một tuần", text: "Ban ngày muốn gọi thì ghi câu hỏi ra giấy. Tối coi lại, nhiều câu đã tự có câu trả lời." },
      { name: "Hỏi lại người quản lý", text: "Cuối tuần hỏi: cách này đỡ hơn chưa, còn thiếu gì. Sửa rồi làm tiếp." },
    ],
  },
  faq: [
    { q: "Chủ tiệm không có mặt thì mỗi tối nên xem gì?", a: "Bốn điều: lịch ngày mai còn trống giờ nào, tiền hôm nay có khớp sổ không, ai hẹn mà không tới, và một tin của người quản lý. Khoảng mười phút là xong." },
    { q: "Tiền trong hộp bị lệch thì xử lý sao?", a: "Đếm lại, xem tiền lẻ đầu ngày, khoản chi quên ghi, khách trả thẻ mà ghi tiền mặt, rồi tiền thối. Hỏi người đứng quầy bằng giọng bình thường. Đừng tự trừ lương." },
    { q: "Không gọi ban ngày, lỡ có chuyện lớn thì sao?", a: "Viết trước danh sách chuyện khẩn thì gọi liền, như có người bị thương, cháy, mất điện, khách bị sưng đau. Chuyện khác để tới tối." },
    { q: "Có hai tiệm thì ghé mỗi tiệm bao lâu một lần?", a: "Trong video, chị Thu ghé mỗi tiệm một buổi mỗi tuần. Tiệm mới mở có thể cần nhiều hơn. Báo trước ngày ghé để mọi người có thời gian nói chuyện." },
    { q: "Người quản lý quên gửi tin buổi tối thì làm gì?", a: "Nhắc một lần, nhẹ nhàng, và hỏi giờ đó có tiện không. Nhiều khi chỉ cần dời sớm hơn mười lăm phút, trước lúc dọn tiệm, là xong." },
  ],
  related: ["lan-dau-lam-quan-ly", "nam-con-so-moi-tuan", "nghi-mot-tuan-tiem-van-chay", "doanh-thu-nhan-vien"],
};

export default article;
