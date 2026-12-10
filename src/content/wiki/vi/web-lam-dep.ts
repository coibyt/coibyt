import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-lam-dep/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-tiem-mi-may-trang-diem",
  lesson: "web-lam-dep",
  category: "website",
  title: "Làm website cho tiệm nối mi, phun xăm chân mày môi, chăm sóc da, wax, trang điểm cô dâu và tiệm xăm: bảng giá, dặm lại, tư vấn trước và đặt cọc",
  metaTitle: "Làm website tiệm mi, phun xăm, trang điểm có đặt lịch",
  metaDescription:
    "Hướng dẫn làm website tiệm nối mi, phun xăm mày môi, chăm sóc da, wax, trang điểm cô dâu và tiệm xăm từ mẫu có sẵn: bảng giá, lịch dặm, tư vấn và tiền cọc.",
  keyword: "website tiệm mi",
  keywords: [
    "website phun xăm thẩm mỹ",
    "website trang điểm cô dâu",
    "đặt lịch nối mi online",
    "website tiệm xăm",
    "website wax triệt lông",
    "website chăm sóc da",
  ],
  excerpt: "Sáu mẫu cho ngành làm đẹp chuyên sâu: Flutter Lash Studio, Lumi Brow & Lip Studio, Glow Lab Beauty, Silk Wax & Laser, Rosé Bridal Makeup và Black Lotus Tattoo. Cách viết bảng giá có dịch vụ dặm lại, mở buổi tư vấn trước, thu tiền cọc cho dịch vụ dài và ghi hướng dẫn chăm sóc sau khi làm.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-mi-flutter-lash", 1200, 675),
    alt: "Trang chủ website Flutter Lash Studio trên máy tính với tiêu đề Thức dậy đã có hàng mi đẹp, ba ảnh nối mi và nút Đặt lịch nối mi",
  },
  takeaways: [
    "Có mẫu cho **tiệm nối mi**, **phun xăm chân mày và môi**, **chăm sóc da**, **wax và triệt lông laser**, **trang điểm cô dâu** và **tiệm xăm hình**.",
    "Đưa dịch vụ **dặm lại** vào bảng giá như một dịch vụ riêng, ghi rõ **sau bao lâu** nên quay lại, ví dụ “Dặm mi (2–3 tuần)”.",
    "Với phun xăm, xăm hình và laser, cho khách đặt **buổi tư vấn** giá thấp hoặc miễn phí trước buổi làm chính.",
    "Dịch vụ dài hoặc đắt như phun mày, ngày cưới, buổi xăm cả ngày nên có **tiền cọc**, cài riêng trong từng dịch vụ.",
    "Dùng phần **mô tả** để ghi cần chuẩn bị gì và chăm sóc sau khi làm, dùng **ảnh dịch vụ** để khách thấy kết quả.",
  ],
  intro: [
    "Khách tìm website tiệm mi, tiệm phun xăm hay chuyên viên trang điểm cô dâu thường đã biết mình muốn gì. Họ cần xem ba điều: kết quả trông thế nào, giá bao nhiêu, và còn lịch trống ngày nào. Một website tiệm mi có đủ ba điều đó, cộng thêm nút đặt lịch, sẽ nhận khách cả lúc nửa đêm khi bạn đang ngủ.",
    "Bài này dùng sáu mẫu trong thư viện [website mẫu](/website) của VaraaAi: Flutter Lash Studio và Lumi Brow & Lip Studio ở Hà Nội, Glow Lab Beauty và Rosé Bridal Makeup ở TP. Hồ Chí Minh, Silk Wax & Laser ở Đà Nẵng, Black Lotus Tattoo ở Hà Nội. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-lam-dep",
      title: "Chọn mẫu theo nghề của bạn",
      blocks: [
        { p: "Sáu mẫu dưới đây đều có trang chủ, bảng giá, trang đặt lịch, trang giới thiệu và liên hệ. Khác nhau ở màu, kiểu chữ và câu chữ trên trang chủ, mỗi mẫu viết theo cách khách của nghề đó hay nói." },
        {
          table: {
            head: ["Mẫu", "Hợp với", "Kiểu trang chủ"],
            rows: [
              ["Flutter Lash Studio", "Nối mi, uốn mi, ép mày", "Hồng phấn, chữ có nét nghiêng mềm"],
              ["Lumi Brow & Lip Studio", "Phun xăm, điêu khắc mày, phun môi", "Nâu và kem, chữ đậm, tối giản"],
              ["Glow Lab Beauty", "Soi da, chăm sóc da, bán mỹ phẩm", "Ảnh cửa hàng, nút mua sắm và đặt lịch"],
              ["Silk Wax & Laser", "Wax, wax đường, triệt lông laser", "Be nhạt, nhẹ nhàng, sạch sẽ"],
              ["Rosé Bridal Makeup", "Trang điểm cô dâu, sự kiện, lớp học", "Chữ lớn, nghiêng vàng, sang trọng"],
              ["Black Lotus Tattoo", "Xăm hình, xỏ khuyên", "Nền đen, vàng đồng, chữ in hoa"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-mi"), alt: "Trang chủ website Flutter Lash Studio trên điện thoại với tiêu đề Thức dậy đã có hàng mi đẹp và nút Đặt lịch nối mi", caption: "Mẫu Flutter Lash Studio cho tiệm nối mi." } },
        { img: { ...img("trang-chu-website-phun-xam-chan-may"), alt: "Trang chủ website Lumi Brow & Lip Studio với tiêu đề Thức dậy đã có đôi mày đẹp và nút Đặt lịch tư vấn", caption: "Mẫu Lumi Brow & Lip: nút chính là đặt lịch tư vấn." } },
        { p: "Hãy để ý nút chính trên trang chủ của mỗi mẫu. Tiệm mi ghi “Đặt lịch nối mi”, tiệm phun xăm và tiệm xăm ghi “Đặt lịch tư vấn”, mẫu cô dâu ghi “Đặt lịch thử”. Nút chính nên là bước đầu tiên khách của bạn thật sự làm. Đổi câu tiêu đề thành lời của tiệm bạn, có tên khu vực nếu được, ví dụ “Nối mi tự nhiên ở Cầu Giấy”." },
      ],
    },
    {
      id: "bang-gia-dam-lai",
      title: "Bảng giá có dịch vụ dặm lại và thời hạn",
      blocks: [
        { p: "Nghề mi và phun xăm sống nhờ khách quay lại. Đừng để dịch vụ dặm lại nằm trong tin nhắn, hãy đưa nó vào bảng giá như một dịch vụ riêng, có tên ghi rõ thời hạn. Mẫu Flutter Lash Studio làm như sau:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Nối mi classic", "350.000đ", "90 phút"],
              ["Nối mi hybrid", "450.000đ", "105 phút"],
              ["Nối mi volume", "550.000đ", "120 phút"],
              ["Dặm mi (2–3 tuần)", "250.000đ", "60 phút"],
              ["Uốn mi collagen & nhuộm", "380.000đ", "60 phút"],
              ["Ép mày (brow lamination)", "350.000đ", "50 phút"],
              ["Tháo mi an toàn", "80.000đ", "20 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-noi-mi-va-dam-mi"), alt: "Bảng giá nối mi trên điện thoại với Nối mi classic 350.000 đồng, hybrid 450.000 đồng, volume 550.000 đồng và Dặm mi 2 đến 3 tuần", caption: "Dặm mi nằm ngay trong nhóm Nối mi." } },
        { p: "Khách đọc tên “Dặm mi (2–3 tuần)” là biết khi nào quay lại, không cần hỏi. Mẫu Lumi Brow & Lip làm tương tự với nhóm **Tư vấn & Chỉnh sửa**: “Dặm lại hằng năm” 1.200.000đ với mô tả “Làm mới màu sau 12–18 tháng”, và mô tả của điêu khắc mày sợi ghi rõ đã gồm dặm lại sau 6 tuần." },
        { img: { ...img("bang-gia-phun-xam-chan-may-moi"), alt: "Bảng giá Lumi Brow & Lip với Điêu khắc chân mày sợi 3.500.000 đồng, Phun mày ombre 3.000.000 đồng và Mày phối sợi & phun", caption: "Mỗi dịch vụ phun xăm ghi thời gian thật, 150 đến 180 phút." } },
        {
          ul: [
            "Ghi **thời gian thật** của dịch vụ. Phun mày 150 phút mà ghi 60 phút thì lịch sau sẽ bị trễ.",
            "Nếu cần dọn giường, thay kim, khử trùng, điền **“Thời gian dọn dẹp sau (phút)”** trong dịch vụ.",
            "Các dịch vụ nhỏ đi kèm (tháo mi cũ, nhuộm mày) có thể làm thành **dịch vụ phụ** để khách chọn thêm khi đặt.",
            "Hệ thống gửi email nhắc lịch cho khách trước giờ hẹn, giúp giảm khách quên.",
          ],
        },
      ],
    },
    {
      id: "tu-van-truoc",
      title: "Tư vấn trước rồi mới làm",
      blocks: [
        { p: "Phun xăm, xăm hình và triệt lông laser là những việc khách lo lắng trước khi làm. Cách đơn giản nhất là cho họ đặt một buổi tư vấn ngắn trên website, giống một dịch vụ bình thường. Ba mẫu đã có sẵn:" },
        {
          table: {
            head: ["Mẫu", "Buổi tư vấn", "Giá", "Thời gian"],
            rows: [
              ["Lumi Brow & Lip", "Tư vấn & thử màu", "200.000đ (trừ vào liệu trình)", "30 phút"],
              ["Silk Wax & Laser", "Tư vấn & thử laser", "Miễn phí", "20 phút"],
              ["Black Lotus Tattoo", "Tư vấn hình xăm", "Miễn phí", "30 phút"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-xam"), alt: "Trang chủ website Black Lotus Tattoo nền đen với tiêu đề Tác phẩm theo bạn cả đời và nút Đặt lịch tư vấn", caption: "Black Lotus Tattoo mời khách đặt tư vấn miễn phí trước." } },
        { p: "Dịch vụ giá 0đ hiện chữ “Miễn phí”, khách vẫn đặt giờ và chọn người như thường. Bạn có lịch rõ ràng, khỏi phải trả lời tin nhắn hỏi giá từng người. Sau buổi tư vấn, bạn hẹn buổi làm chính ngay tại tiệm." },
        { img: { ...img("trang-chu-website-wax-triet-long"), alt: "Trang chủ website Silk Wax & Laser nền be với tiêu đề Da mịn màng, thật đơn giản và nút Đặt lịch", caption: "Silk Wax & Laser có buổi bắn thử laser miễn phí." } },
        { p: "Với tiệm xăm, chia dịch vụ theo kích thước và thời gian thay vì theo hình: “Hình xăm nhỏ (dưới 5 cm)” 800.000đ, “Hình xăm vừa – nửa ngày” 3.000.000đ, “Buổi xăm cả ngày” 6.000.000đ. Khách tự ước được giá, phần chi tiết bàn trong buổi tư vấn." },
      ],
    },
    {
      id: "dat-lich-va-tien-coc",
      title: "Đặt lịch với chuyên viên và thu tiền cọc",
      blocks: [
        { p: "Mọi dịch vụ trong các mẫu này đặt theo cách quen thuộc. Khách chọn dịch vụ, bấm **“Tiếp tục”**, ở phần **“Chọn nhân viên”** chọn người làm hoặc **“Bất kỳ ai còn trống”**, chọn ngày và giờ, nhập tên, số điện thoại rồi bấm **“Xác nhận đặt lịch”**." },
        { img: { ...img("chon-chuyen-vien-dat-lich-noi-mi"), alt: "Bước đặt Nối mi classic 350.000 đồng với phần Chọn nhân viên gồm Bất kỳ ai còn trống, Thùy Linh và Ngọc Mai, bên dưới là Chọn ngày", caption: "Khách chọn chuyên viên rồi chọn ngày." } },
        { p: "Khách mi và khách phun xăm hay theo đúng một người. Vào mục **Nhân viên**, thêm ảnh, tên và chức danh rõ ràng, như “Chuyên viên phun môi” hay “Kỹ thuật viên laser”. Trong từng dịch vụ, chọn ai được làm dịch vụ đó, để khách không đặt nhầm người chưa làm được." },
        { p: "Dịch vụ dài, giá cao hoặc chỉ có một suất trong ngày nên thu cọc: phun mày 3.500.000đ, trang điểm ngày cưới 3.500.000đ, buổi xăm cả ngày 6.000.000đ. Mở dịch vụ trong mục **Dịch vụ**, điền ô **“Tiền cọc”** (không bắt buộc). Khi khách trả online, họ chỉ trả phần cọc lúc đặt, phần còn lại trả tại tiệm. Nếu khách chọn trả tại tiệm hoặc chuyển khoản, họ thấy toàn bộ giá." },
        { note: "Các mẫu chưa cài sẵn tiền cọc. Bạn tự quyết số tiền cho từng dịch vụ, và nhớ ghi quy định hủy lịch trong bài [chính sách hủy lịch và thanh toán](lesson:thanh-toan-chinh-sach).", kind: "warn", title: "Tiền cọc cần cài tay" },
        { img: { ...img("trang-chu-website-trang-diem-co-dau"), alt: "Trang chủ website Rosé Bridal Makeup với tiêu đề lớn Ngày đẹp nhất của bạn và nút Đặt lịch thử", caption: "Rosé Bridal Makeup: đặt buổi thử trước ngày cưới." } },
        { p: "Mẫu Rosé Bridal Makeup chia nhóm **Cô dâu** (trang điểm thử 800.000đ, ngày cưới 3.500.000đ, phù dâu và mẹ cô dâu 700.000đ mỗi người) và nhóm **Sự kiện & lớp học**. Buổi thử là bước đầu, sau đó cô dâu đặt ngày cưới với cùng chuyên viên. Nếu bạn làm tại nhà cô dâu, xem bài [website dịch vụ tại nhà](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "anh-va-cham-soc-sau",
      title: "Ảnh kết quả, hướng dẫn chăm sóc và bán sản phẩm",
      blocks: [
        { p: "Khách làm mi, mày, môi muốn thấy kết quả trước khi đặt. Mở một dịch vụ, ở phần **Ảnh dịch vụ** thêm vài ảnh. Ảnh đầu tiên là ảnh chính, hiện trên bảng giá và trang đặt lịch, các ảnh sau khách vuốt ngang để xem. Hãy dùng ảnh thật của tiệm, chụp cùng ánh sáng, và hỏi khách đồng ý trước khi đăng ảnh có mặt họ." },
        { p: "Phần **Mô tả** hiện dưới tên dịch vụ khi khách chọn. Dùng nó để nói ngắn gọn điều khách cần biết:" },
        {
          ul: [
            "Trước khi làm: “Không uống cà phê trước khi phun môi”, “Không tắm nắng 2 tuần trước khi laser”.",
            "Sau khi làm: “Không để mi dính nước 24 giờ”, “Tránh nước và mỹ phẩm lên vùng phun 7 ngày”.",
            "Kết quả giữ bao lâu, như mô tả uốn mi của Flutter: “giữ 6–8 tuần”.",
            "Ai không nên làm, ví dụ mô tả khử thâm môi: “Dành cho môi thâm”.",
          ],
        },
        { img: { ...img("trang-chu-website-cham-soc-da"), alt: "Trang chủ website Glow Lab Beauty với ảnh cửa hàng mỹ phẩm, tiêu đề Mỹ phẩm hợp đúng làn da bạn, nút Mua sắm ngay và Đặt lịch soi da", caption: "Glow Lab Beauty: vừa đặt lịch soi da vừa bán mỹ phẩm." } },
        { p: "Mẫu Glow Lab Beauty có “Soi da bằng máy” 99.000đ và 12 sản phẩm trong cửa hàng. Khi tiệm có sản phẩm, menu website tự hiện mục cửa hàng. Tiệm mi bán dung dịch vệ sinh mi, tiệm phun xăm bán kem dưỡng sau phun, tiệm xăm bán kem chăm sóc hình xăm. Khách mua đúng thứ bạn vừa dặn họ dùng." },
        { p: "Để khách quay lại đúng hẹn dặm, dùng **thẻ tích điểm** (đủ số lần được tặng một lần dặm), **ưu đãi** có đếm ngược cho mùa cưới, và **thẻ quà tặng** cho dịp sinh nhật. Cách cài có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Tiệm làm cả nail hoặc spa có thể xem thêm bài [website tiệm nail](lesson:web-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Mở website đặt lịch cho tiệm mi, phun xăm hoặc trang điểm",
    lead: "Mất khoảng 30 đến 45 phút.",
    supplies: ["Bảng giá, thời gian từng dịch vụ và lịch dặm lại", "Tên, ảnh và chức danh của từng chuyên viên", "Vài ảnh kết quả thật cho mỗi dịch vụ"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn mẫu hợp với nghề: mi, phun xăm, da, wax, cô dâu hoặc xăm, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên, giá, thời gian thật. Thêm dịch vụ dặm lại có ghi thời hạn và một buổi tư vấn." },
      { name: "Viết mô tả và thêm ảnh", text: "Trong từng dịch vụ, ghi cần chuẩn bị gì, chăm sóc sau ra sao, rồi thêm ảnh kết quả." },
      { name: "Thêm chuyên viên", text: "Vào Nhân viên, thêm ảnh, tên, chức danh và chọn ai làm được dịch vụ nào." },
      { name: "Cài tiền cọc", text: "Với dịch vụ dài hoặc đắt, điền ô Tiền cọc trong dịch vụ và viết quy định hủy lịch." },
      { name: "Đặt thử", text: "Đặt một lịch từ điện thoại khác để xem khách thấy gì, rồi hủy lịch đó." },
    ],
  },
  faq: [
    { q: "Website tiệm mi có miễn phí không?", a: "Có. Website và đặt lịch online đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Làm sao nhắc khách quay lại dặm mi?", a: "Đưa dịch vụ dặm vào bảng giá với thời hạn trong tên, như Dặm mi (2–3 tuần). Hệ thống gửi email nhắc trước giờ hẹn, còn thẻ tích điểm giúp khách muốn quay lại." },
    { q: "Có bắt khách đặt cọc được không?", a: "Được. Điền ô Tiền cọc trong từng dịch vụ. Khi khách trả online, họ trả phần cọc lúc đặt và trả phần còn lại tại tiệm." },
    { q: "Buổi tư vấn miễn phí có đặt được không?", a: "Được. Tạo dịch vụ giá 0đ với thời gian 20 đến 30 phút. Khách đặt giờ và chọn chuyên viên như dịch vụ thường." },
    { q: "Đăng ảnh trước và sau ở đâu?", a: "Trong từng dịch vụ, ở phần Ảnh dịch vụ. Ảnh đầu là ảnh chính, các ảnh khác khách vuốt xem trên trang đặt lịch." },
    { q: "Tiệm xăm báo giá theo hình thì sao?", a: "Chia dịch vụ theo kích thước và số giờ, như hình nhỏ, nửa ngày, cả ngày, rồi bàn chi tiết trong buổi tư vấn." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nail", "web-spa"],
};

export default article;
