import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tri-lieu/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-cham-cuu-tam-ly-dinh-duong",
  lesson: "web-tri-lieu",
  category: "website",
  title: "Làm website cho phòng châm cứu, tham vấn tâm lý, tư vấn dinh dưỡng, xét nghiệm tại nhà và mẹ & bé: đặt lịch online, giữ riêng tư cho khách",
  metaTitle: "Làm website châm cứu, tham vấn tâm lý, dinh dưỡng",
  metaDescription:
    "Hướng dẫn làm website châm cứu, tham vấn tâm lý, tư vấn dinh dưỡng, xét nghiệm tại nhà và mẹ & bé từ mẫu có sẵn: bảng giá rõ, đặt lịch online, giữ riêng tư.",
  keyword: "website châm cứu",
  keywords: [
    "website tham vấn tâm lý",
    "đặt lịch châm cứu online",
    "website tư vấn dinh dưỡng",
    "đặt lịch xét nghiệm tại nhà",
    "website mẹ và bé",
    "website y học cổ truyền",
  ],
  excerpt: "Năm mẫu cho ngành chăm sóc sức khỏe: Harmony Châm cứu & Nắn xương, Calm Mind Tham vấn tâm lý, Green Plate Dinh dưỡng, VitaCheck Xét nghiệm tại nhà và Little Bloom Mom & Baby. Cách ghi giá, nhận lịch đến nhà khách và vì sao không hỏi chuyện sức khỏe qua ô ghi chú.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-cham-cuu-harmony", 1200, 675),
    alt: "Trang chủ website Harmony Châm cứu & Nắn xương trên máy tính, tông xanh rêu với tủ thuốc bắc bằng gỗ và nút đặt lịch",
  },
  takeaways: [
    "Có mẫu cho **châm cứu & y học cổ truyền**, **tham vấn tâm lý**, **tư vấn dinh dưỡng**, **xét nghiệm tại nhà** và **mẹ & bé**.",
    "Buổi đầu tiên nên là một dịch vụ riêng, dài hơn và ghi giá rõ, ví dụ **Khám lần đầu & bắt mạch** 60 phút.",
    "Lấy mẫu hoặc chăm sóc tại nhà khách thì bật **Tại nhà** cho dịch vụ: khách nhập **Địa chỉ của bạn**, chọn ngày và **Giờ đến**.",
    "Website chỉ nhận lịch hẹn. Đừng hỏi triệu chứng, bệnh sử hay kết quả xét nghiệm qua ô ghi chú khi đặt lịch.",
    "Hồ sơ bệnh, phiếu tham vấn, kết quả xét nghiệm để trong hệ thống riêng của phòng khám, không để trên website.",
  ],
  intro: [
    "Người tìm phòng châm cứu, chuyên gia tâm lý hay chuyên gia dinh dưỡng thường đã đắn đo khá lâu. Họ muốn biết giá trước, biết ai sẽ gặp mình và đặt được giờ mà không phải gọi điện kể chuyện riêng với người lạ. Một website châm cứu, tham vấn hay dinh dưỡng có bảng giá rõ, ảnh thật của người làm và nút đặt lịch online giúp họ bước bước đầu tiên dễ hơn.",
    "Bài này dùng các mẫu Harmony Châm cứu & Nắn xương và Calm Mind Tham vấn tâm lý ở Hà Nội, Green Plate Dinh dưỡng và VitaCheck Xét nghiệm tại nhà ở TP. Hồ Chí Minh, Little Bloom Mom & Baby ở Hải Phòng, trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-tri-lieu",
      title: "Chọn mẫu theo cách bạn làm việc",
      blocks: [
        { p: "Cả năm mẫu đều có trang chủ, trang dịch vụ, đội ngũ và nút **Đặt lịch** cố định ở cuối màn hình điện thoại. Khác nhau ở nhóm dịch vụ có sẵn và nơi gặp khách:" },
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ có sẵn", "Gặp khách ở đâu"],
            rows: [
              ["Harmony Châm cứu & Nắn xương", "Châm cứu, y học cổ truyền, nắn chỉnh xương khớp", "Châm cứu & y học cổ truyền, Nắn chỉnh xương khớp", "Tại phòng"],
              ["Calm Mind Tham vấn tâm lý", "Chuyên gia tâm lý, coach", "Tham vấn cá nhân, Cặp đôi & online", "Tại phòng hoặc qua video"],
              ["Green Plate Dinh dưỡng", "Chuyên gia dinh dưỡng", "Tư vấn, Thực đơn & theo dõi", "Tại phòng hoặc online"],
              ["VitaCheck Xét nghiệm tại nhà", "Lấy mẫu, điều dưỡng tại nhà", "Xét nghiệm tại nhà, Kiểm tra sức khỏe tại nhà", "Tại nhà khách"],
              ["Little Bloom Mom & Baby", "Chăm sóc mẹ bầu, sau sinh, em bé", "Cho mẹ, Cho bé, kèm cửa hàng", "Tại tiệm"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-cham-cuu"), alt: "Trang chủ website Harmony Châm cứu & Nắn xương trên điện thoại với ảnh tủ thuốc bắc và tiêu đề Vận động nhẹ nhàng trở lại", caption: "Mẫu Harmony cho phòng châm cứu, y học cổ truyền." } },
        { p: "Mẫu nào cũng sửa được chữ, màu, ảnh và dịch vụ. Bạn có thể lấy Harmony cho phòng vật lý trị liệu, hoặc Calm Mind cho một coach cuộc sống. Chọn theo cảm giác bạn muốn khách có khi mở trang: Harmony ấm và mộc, Calm Mind nhẹ nhàng tông tím, Green Plate tươi sáng, VitaCheck gọn gàng kiểu phòng xét nghiệm." },
      ],
    },
    {
      id: "bang-gia-cham-cuu-tam-ly",
      title: "Bảng giá châm cứu và tham vấn: tách buổi đầu ra riêng",
      blocks: [
        { p: "Buổi đầu luôn lâu hơn: bạn hỏi chuyện, bắt mạch, xem tư thế, giải thích liệu trình. Nếu để chung một giá, lịch sẽ trễ dây chuyền cả buổi. Mẫu Harmony tách như sau:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Khám lần đầu & bắt mạch", "400.000đ", "60 phút"],
              ["Châm cứu", "300.000đ", "45 phút"],
              ["Giác hơi", "200.000đ", "30 phút"],
              ["Bấm huyệt & xoa bóp", "350.000đ", "60 phút"],
              ["Khám nắn chỉnh lần đầu", "700.000đ", "60 phút"],
              ["Nắn chỉnh cột sống", "500.000đ", "30 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-cham-cuu-nan-chinh-xuong-khop"), alt: "Bảng giá châm cứu trên điện thoại với Khám lần đầu & bắt mạch 400.000 đồng, Châm cứu 300.000 đồng và Giác hơi 200.000 đồng", caption: "Mỗi dịch vụ có giá, thời gian và nút Đặt riêng." } },
        { img: { ...img("trang-chu-website-tham-van-tam-ly"), alt: "Trang chủ website Calm Mind Tham vấn tâm lý tông tím nhạt với tiêu đề Một nơi bình yên để chia sẻ và nút Đặt buổi miễn phí", caption: "Mẫu Calm Mind cho chuyên gia tâm lý." } },
        { p: "Mẫu **Calm Mind** cho chuyên gia tâm lý có **Buổi trò chuyện đầu tiên** 30 phút, giá 0đ, để khách làm quen trước khi trả tiền. Sau đó là **Tham vấn trực tiếp** 700.000đ, **Coaching căng thẳng & kiệt sức** 600.000đ, **Tham vấn online (video)** 600.000đ, cùng 45 phút, và **Trị liệu cặp đôi** 1.000.000đ trong 60 phút." },
        { img: { ...img("bang-gia-tham-van-tam-ly-online"), alt: "Bảng giá tham vấn tâm lý với Buổi trò chuyện đầu tiên 0 đồng, Tham vấn trực tiếp 700.000 đồng và Coaching căng thẳng 600.000 đồng", caption: "Buổi làm quen miễn phí giúp khách dám đặt lần đầu." } },
        {
          ul: [
            "Ghi **thời gian** gồm cả lúc dọn kim, thay khăn hoặc nghỉ giữa hai khách, để lịch không dồn.",
            "Mỗi người làm có ảnh và ca làm riêng trong mục nhân viên. Khách chọn đúng thầy thuốc hay chuyên gia mình quen, hoặc chọn **Bất kỳ ai còn trống**.",
            "Buổi online vẫn đặt như buổi trực tiếp. Gửi đường link gọi video cho khách qua email hoặc tin nhắn của bạn trước giờ hẹn.",
            "Viết mô tả dịch vụ ngắn, dễ hiểu: buổi này làm gì, kéo dài bao lâu, khách cần mặc gì hoặc mang gì.",
          ],
        },
        { p: "Bác sĩ, nha sĩ, vật lý trị liệu có nhiều chuyên khoa hơn thì xem thêm bài [website phòng khám](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "tu-van-dinh-duong",
      title: "Tư vấn dinh dưỡng: buổi tư vấn, thực đơn và buổi theo dõi",
      blocks: [
        { p: "Chuyên gia dinh dưỡng thường làm việc theo chặng: gặp lần đầu, giao thực đơn, rồi theo dõi vài tuần một lần. Mẫu **Green Plate** chia thành hai nhóm:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Tư vấn dinh dưỡng", "600.000đ", "60 phút"],
              ["Tư vấn online", "450.000đ", "45 phút"],
              ["Dinh dưỡng thể thao", "650.000đ", "60 phút"],
              ["Thực đơn cá nhân 4 tuần", "1.200.000đ", "30 phút"],
              ["Buổi theo dõi", "300.000đ", "30 phút"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tu-van-dinh-duong"), alt: "Trang chủ website Green Plate Dinh dưỡng với tiêu đề Ăn ngon, sống khỏe và nút Đặt lịch tư vấn màu xanh", caption: "Mẫu Green Plate cho chuyên gia dinh dưỡng." } },
        { p: "**Thực đơn cá nhân 4 tuần** chỉ ghi 30 phút, vì đó là buổi bạn giao và giải thích thực đơn. Phần soạn thực đơn bạn làm ngoài giờ hẹn. Để khách quay lại đều:" },
        {
          ul: [
            "**Thẻ tích điểm**: đủ số buổi theo dõi thì được tặng một buổi.",
            "**Thẻ quà tặng** cho một dịch vụ, có giảm giá theo %, hạn dùng và số lần dùng. Thẻ có mã QR, bạn kiểm tra tại chỗ.",
            "Email nhắc lịch gửi trước giờ hẹn 24 giờ và 2 giờ, giúp khách nhớ buổi theo dõi.",
          ],
        },
        { p: "Cách cài thẻ tích điểm, thẻ quà tặng, ưu đãi có đếm ngược và mã giảm giá có trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
    {
      id: "xet-nghiem-tai-nha",
      title: "Xét nghiệm và điều dưỡng tại nhà: khách nhập địa chỉ khi đặt",
      blocks: [
        { p: "Mẫu **VitaCheck** khác bốn mẫu kia: mọi dịch vụ đều làm tại nhà khách. Nhóm **Xét nghiệm tại nhà** có xét nghiệm máu cơ bản 450.000đ, gói vitamin & sắt 650.000đ, xét nghiệm tuyến giáp 350.000đ (cùng 20 phút) và gói sức khỏe tổng quát 1.890.000đ trong 30 phút. Nhóm **Kiểm tra sức khỏe tại nhà** có đo huyết áp & điện tim tại nhà 400.000đ và điều dưỡng tại nhà 300.000đ." },
        { img: { ...img("trang-chu-website-xet-nghiem-tai-nha"), alt: "Trang chủ website VitaCheck Xét nghiệm tại nhà với tiêu đề Xét nghiệm không cần xếp hàng và nút Đặt lịch lấy mẫu", caption: "Mẫu VitaCheck: điều dưỡng đến tận nhà lấy mẫu." } },
        { p: "Khi khách mở một dịch vụ tại nhà, bước đặt lịch hỏi **Địa chỉ của bạn**, rồi **Ngày** và **Giờ đến**. Khách không chọn nhân viên, giờ trống lấy theo lịch của đội bạn như bình thường. Cuối cùng có ô **Ghi chú (không bắt buộc)** và tổng tiền ghi **Tổng · thanh toán khi xong việc**. Khách bấm **Đặt lịch tại nhà** là xong." },
        { img: { ...img("nhap-dia-chi-xet-nghiem-tai-nha"), alt: "Bước đặt xét nghiệm máu cơ bản 450.000 đồng tại nhà với ô Địa chỉ của bạn, chọn Ngày và Giờ đến", caption: "Khách nhập địa chỉ, chọn ngày và giờ đến." } },
        { p: "Cách bật cho dịch vụ của bạn:" },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Dịch vụ tại nhà**.",
            "Mở mục **Dịch vụ tại nhà** trong menu quản lý, bật **Tại nhà** cho từng dịch vụ làm ở nhà khách.",
            "Phần **Lịch đến nhà khách (14 ngày tới)** liệt kê các lịch sắp tới kèm địa chỉ và nút **Chỉ đường**.",
          ],
        },
        { note: "Ghi thời gian đủ cho việc lấy mẫu và dặn dò, chưa tính đường đi. Nếu nhân viên phải chạy xa giữa hai nhà, hãy để thời gian dịch vụ dài hơn một chút hoặc giới hạn khu vực phục vụ trong mô tả.", kind: "tip", title: "Thời gian đi lại" },
        { p: "Dọn nhà, sửa chữa, làm đẹp tại nhà cũng dùng cùng chức năng này, xem bài [website dịch vụ tại nhà](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "me-va-be",
      title: "Mẹ & bé: dịch vụ tại tiệm kèm cửa hàng",
      blocks: [
        { p: "Mẫu **Little Bloom Mom & Baby** ở Hải Phòng làm tại tiệm, không phải tại nhà. Nhóm **Cho mẹ** có massage bầu 450.000đ (60 phút) và chăm sóc sau sinh 650.000đ (90 phút). Nhóm **Cho bé** có tắm bé sơ sinh 200.000đ (45 phút), lớp massage cho bé 250.000đ (60 phút) và tư vấn chọn đồ cho bé 100.000đ (30 phút)." },
        { img: { ...img("trang-chu-website-me-va-be"), alt: "Trang chủ website Little Bloom Mom & Baby với ảnh mẹ bế bé, nút Mua sắm ngay và nút Đặt lịch cho mẹ và bé", caption: "Little Bloom vừa nhận lịch vừa bán đồ cho bé." } },
        {
          ul: [
            "Mẫu có sẵn 12 sản phẩm, nên trang chủ có nút **Mua sắm ngay** và mục cửa hàng. Mục cửa hàng chỉ hiện khi bạn có sản phẩm.",
            "Nếu bạn đến nhà tắm bé hay chăm sóc sau sinh, bật **Tại nhà** cho đúng các dịch vụ đó như phần trên. Dịch vụ còn lại vẫn đặt tại tiệm.",
            "Ghi rõ trong mô tả: massage bầu từ tháng thứ mấy, mẹ cần mang gì cho bé.",
          ],
        },
      ],
    },
    {
      id: "rieng-tu-suc-khoe",
      title: "Riêng tư: website nhận lịch, không giữ hồ sơ sức khỏe",
      blocks: [
        { p: "Đây là phần quan trọng nhất của bài. Website VaraaAi là nơi khách chọn dịch vụ, chọn giờ và để lại tên, email, số điện thoại. Nó không phải hồ sơ bệnh án, không phải phiếu tham vấn và không phải nơi trả kết quả xét nghiệm." },
        { note: "Đừng ghi trong mô tả dịch vụ những câu như “ghi triệu chứng của bạn vào ô ghi chú”. Đừng hỏi bệnh sử, thuốc đang dùng, chẩn đoán, chuyện gia đình hay kết quả xét nghiệm qua ô ghi chú khi đặt lịch. Những thông tin đó hỏi trực tiếp trong buổi gặp và lưu trong hệ thống riêng của phòng khám, nơi chỉ người có trách nhiệm được xem.", kind: "warn", title: "Không hỏi chuyện sức khỏe qua ô ghi chú" },
        {
          ul: [
            "Ô ghi chú chỉ nên dùng cho chuyện hậu cần: tầng mấy, mã cổng, muốn gặp tiếng Anh, cần chỗ đỗ xe.",
            "Nếu khách tự ghi chuyện sức khỏe vào ô ghi chú, đừng chép tiếp đi đâu. Hỏi lại trong buổi gặp và ghi vào hồ sơ của bạn.",
            "Kết quả xét nghiệm gửi theo cách phòng xét nghiệm của bạn vẫn làm, không gửi qua trang đặt lịch.",
            "Với tham vấn tâm lý, đặt tên dịch vụ trung tính như Tham vấn cá nhân, vì tên dịch vụ hiện trong email xác nhận và email nhắc lịch.",
          ],
        },
        { p: "Làm vậy, khách yên tâm đặt lịch và bạn giữ đúng trách nhiệm bảo mật của nghề." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch online cho phòng trị liệu",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Bảng giá và thời gian từng buổi", "Ảnh thật của người làm", "Danh sách dịch vụ làm tại nhà khách, nếu có"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn mẫu gần nhất với nghề của bạn: châm cứu, tâm lý, dinh dưỡng, xét nghiệm tại nhà hoặc mẹ & bé, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Tách buổi đầu ra thành dịch vụ riêng, ghi đúng giá và thời gian." },
      { name: "Thêm người làm", text: "Thêm thầy thuốc, chuyên gia hoặc điều dưỡng với ảnh và ca làm." },
      { name: "Bật Tại nhà nếu cần", text: "Cài đặt, Đặt lịch & chính sách, Chức năng thêm, bật Dịch vụ tại nhà. Sau đó bật Tại nhà cho từng dịch vụ." },
      { name: "Kiểm tra mô tả", text: "Xóa mọi câu mời khách ghi triệu chứng hay bệnh sử khi đặt lịch." },
      { name: "Đặt thử", text: "Đặt thử một buổi tại phòng và một lịch tại nhà từ điện thoại khác." },
    ],
  },
  faq: [
    { q: "Website châm cứu, tham vấn tâm lý có miễn phí không?", a: "Có. Website và đặt lịch online đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Có nhận buổi tư vấn online qua video được không?", a: "Được. Tạo dịch vụ riêng như Tham vấn online (video), khách đặt giờ như bình thường. Bạn gửi link gọi video cho khách trước giờ hẹn." },
    { q: "Buổi làm quen miễn phí có đặt được không?", a: "Được. Mẫu Calm Mind có Buổi trò chuyện đầu tiên 30 phút với giá 0đ." },
    { q: "Xét nghiệm tại nhà thì nhân viên biết đến đâu?", a: "Khách nhập địa chỉ khi đặt. Bạn xem lịch kèm địa chỉ và nút Chỉ đường trong mục Dịch vụ tại nhà." },
    { q: "Khách có ghi bệnh sử khi đặt lịch được không?", a: "Không nên. Website chỉ nhận lịch hẹn. Hỏi chuyện sức khỏe trong buổi gặp và lưu trong hệ thống riêng của phòng khám." },
    { q: "Little Bloom có làm tại nhà không?", a: "Mẫu Little Bloom làm tại tiệm. Nếu bạn đến nhà tắm bé hay chăm sóc sau sinh, bật Tại nhà cho đúng các dịch vụ đó." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham", "web-tai-nha"],
};

export default article;
