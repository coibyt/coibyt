import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-studio/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-studio-anh-workshop-tu-van",
  lesson: "web-studio",
  category: "website",
  title: "Làm website cho studio ảnh, workshop làm gốm, làm nến và văn phòng tư vấn du học: gói chụp có cọc, lớp nhóm giới hạn chỗ, buổi tư vấn đầu tiên",
  metaTitle: "Làm website studio ảnh, workshop và tư vấn du học",
  metaDescription:
    "Hướng dẫn làm website studio ảnh, workshop gốm, nến và văn phòng tư vấn du học từ mẫu có sẵn: gói chụp có tiền cọc, lớp nhóm giới hạn chỗ, buổi tư vấn đầu.",
  keyword: "website studio ảnh",
  keywords: [
    "website workshop làm gốm",
    "đặt lịch chụp ảnh online",
    "website trung tâm tư vấn du học",
    "đặt chỗ workshop làm nến",
    "website cho thuê studio chụp ảnh",
    "đặt lịch tư vấn online",
  ],
  excerpt: "Ba mẫu cho studio, xưởng thủ công và văn phòng tư vấn: Lumen Photo Studio, Clay & Wick Workshop và Nordic Pathway Study & Visa. Cách chia gói chụp, thu tiền cọc, mở lớp workshop có số chỗ và nhận lịch tư vấn đầu tiên.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-studio-anh-lumen", 1200, 675),
    alt: "Trang chủ website Lumen Photo Studio trên máy tính với nền tối, chữ lớn Những bức ảnh bạn muốn đóng khung, ảnh nhiếp ảnh gia đang chụp và nút Đặt lịch chụp",
  },
  takeaways: [
    "Có mẫu cho **studio ảnh**, **workshop thủ công** (gốm, nến, hoa, vẽ, làm bánh) và **văn phòng tư vấn** (du học, visa, giấy phép cư trú).",
    "Studio ảnh bán **gói chụp** có giá, thời gian và số ảnh chỉnh sửa rõ ràng. Gói lớn nên có **Tiền cọc** để khách giữ lịch nghiêm túc.",
    "Workshop có giờ cố định thì bật **Lớp nhóm**: mỗi buổi có số chỗ, khách thấy **“Còn N chỗ”** và vào **danh sách chờ** khi hết chỗ.",
    "Văn phòng tư vấn nên mở **buổi tư vấn đầu tiên** giá thấp. Đó là cửa vào cho các gói hồ sơ giá cao.",
    "Ảnh in, album, nến, cốc gốm, sách cẩm nang bán ở trang **Cửa hàng**. Trang này chỉ hiện khi bạn có sản phẩm.",
  ],
  intro: [
    "Người tìm website studio ảnh, lớp làm gốm hay văn phòng tư vấn du học thường đang so sánh vài nơi cùng lúc. Họ muốn biết ngay ba điều: giá bao nhiêu, gồm những gì, và còn ngày nào trống. Trang nào trả lời được ba điều đó và có nút đặt lịch, trang đó nhận khách. Trang nào bắt nhắn tin hỏi giá thì khách thường lướt qua.",
    "Bài này dùng ba mẫu trong thư viện [website mẫu](/website) của VaraaAi: Lumen Photo Studio và Nordic Pathway Study & Visa ở Hà Nội, Clay & Wick Workshop ở Hội An. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước, rồi quay lại đây.",
  ],
  sections: [
    {
      id: "chon-mau",
      title: "Chọn mẫu theo kiểu kinh doanh",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Kiểu trang chủ"],
            rows: [
              ["Lumen Photo Studio", "Studio ảnh, ảnh cưới, ảnh thẻ, chụp sản phẩm", "Nền đen, chữ lớn, vàng ánh kim"],
              ["Clay & Wick Workshop", "Làm gốm, làm nến, cắm hoa, vẽ, làm bánh", "Tông đất nung, ảnh bàn tay làm gốm"],
              ["Nordic Pathway Study & Visa", "Tư vấn du học, visa, giấy phép cư trú, tư vấn doanh nghiệp", "Xanh navy, gọn, nghiêm túc"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-studio-anh"), alt: "Trang chủ website Lumen Photo Studio trên điện thoại với chữ lớn Những bức ảnh bạn muốn đóng khung và nút Đặt lịch chụp", caption: "Mẫu Lumen Photo Studio." } },
        { img: { ...img("trang-chu-website-workshop-gom-nen"), alt: "Trang chủ website Clay & Wick Workshop trên điện thoại với ảnh lớn đôi bàn tay đang nặn gốm trên bàn xoay", caption: "Mẫu Clay & Wick Workshop." } },
        { img: { ...img("trang-chu-website-tu-van-du-hoc"), alt: "Trang chủ website Nordic Pathway trên điện thoại với nền xanh navy, tiêu đề Con đường du học châu Âu của bạn và nút Đặt lịch tư vấn", caption: "Mẫu Nordic Pathway Study & Visa." } },
        { p: "Đổi câu tiêu đề thành lời hứa đúng với khách của bạn, ví dụ “Ảnh gia đình tự nhiên, nhận file sau 5 ngày” hay “Hai tiếng làm gốm, mang về hai chiếc cốc của riêng bạn”. Nút chính trên trang chủ nên nói rõ việc khách sẽ làm: **“Đặt lịch chụp”**, **“Đặt lịch tư vấn”**." },
      ],
    },
    {
      id: "studio-anh",
      title: "Studio ảnh: gói chụp, tiền cọc và thuê phòng",
      blocks: [
        { p: "Mẫu Lumen chia dịch vụ thành ba nhóm: **Chân dung**, **Doanh nghiệp & ảnh thẻ**, **Sản phẩm & thuê studio**. Mỗi gói ghi giá, thời gian và khách nhận được gì." },
        {
          table: {
            head: ["Gói", "Giá", "Thời gian", "Gồm"],
            rows: [
              ["Chụp chân dung", "1.500.000đ", "60 phút", "Hai bộ đồ, 10 ảnh chỉnh sửa"],
              ["Chụp ảnh gia đình", "2.500.000đ", "90 phút", "Tối đa 6 người, 15 ảnh chỉnh sửa"],
              ["Chụp ảnh cặp đôi", "2.000.000đ", "60 phút", "Ảnh đôi tự nhiên"],
              ["Ảnh thẻ & hộ chiếu", "100.000đ", "15 phút", "Đúng kích thước, bản in và file"],
              ["Chụp ảnh công ty", "8.000.000đ", "240 phút", "Ảnh từng người và ảnh tập thể"],
              ["Thuê studio 1 tiếng", "500.000đ", "60 phút", "Phông vô cực, đèn, phông nền"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-chup-anh"), alt: "Bảng giá Lumen Photo Studio trên điện thoại với Chụp chân dung 1.500.000 đồng, Chụp ảnh gia đình 2.500.000 đồng và Chụp ảnh cặp đôi", caption: "Mỗi gói ghi rõ số ảnh chỉnh sửa." } },
        { p: "Khách chọn gói, bấm **“Tiếp tục”**, chọn nhiếp ảnh gia hoặc **“Bất kỳ ai còn trống”**, rồi chọn ngày và giờ. Thời gian của gói nên tính cả thay đồ và trang điểm, để lịch không bị chồng." },
        { h3: "Thu tiền cọc cho gói lớn" },
        { p: "Buổi chụp gia đình hay chụp công ty chiếm cả buổi của bạn. Khách hủy sát giờ là mất trắng. Khi thêm hoặc sửa dịch vụ, nhập số tiền vào ô **Tiền cọc**, ví dụ 500.000đ cho gói gia đình. Khi khách thanh toán online, họ trả tiền cọc trước, phần còn lại trả tại studio. Thông tin tài khoản ngân hàng nằm trong **Cài đặt**, mục **Thanh toán & hóa đơn**." },
        { note: "Ảnh thẻ 100.000đ không cần cọc. Hãy giữ cọc cho các gói từ 1–2 triệu trở lên và ghi chính sách hủy ngắn gọn trong mô tả gói.", kind: "tip", title: "Gói nào nên có cọc" },
        { h3: "Cho thuê phòng studio theo giờ" },
        { p: "Mẫu Lumen để “Thuê studio 1 tiếng” như một dịch vụ bình thường, gắn với nhân viên. Nếu bạn có hai, ba phòng chụp và muốn khách tự chọn phòng trống, bật **Sân & phòng**: vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**. Sau đó thêm từng phòng, ví dụ “Phòng phông trắng”, “Phòng ánh sáng tự nhiên”. Khách chọn thời lượng, ngày, giờ và phòng, mỗi phòng chỉ nhận một lượt đặt mỗi lúc. Cách cài từng phòng giống hệt sân thể thao, xem bài [website cho thuê sân](lesson:web-san-the-thao)." },
        { h3: "Bán ảnh in và album" },
        { p: "Khi bạn có sản phẩm, menu website hiện trang **Cửa hàng**. Mẫu Lumen bán ảnh in đóng khung 890.000đ, album bìa vải lanh 1.590.000đ, tranh canvas, bộ ảnh in mini và hộp gỗ lưu niệm. Khách xem ảnh xong thường muốn in, nên gửi link cửa hàng kèm file ảnh." },
        { img: { ...img("cua-hang-anh-in-album-studio"), alt: "Trang Cửa hàng của Lumen Photo Studio với ô tìm sản phẩm, bộ lọc Ảnh in và album, ảnh in đóng khung và album bìa vải", caption: "Ảnh in và album trong trang Cửa hàng." } },
      ],
    },
    {
      id: "workshop-lop-nhom",
      title: "Workshop gốm, nến, hoa: lớp nhóm có số chỗ",
      blocks: [
        { p: "Mẫu Clay & Wick có ba nhóm: **Làm gốm**, **Nến & hoa**, **Vẽ & làm bánh**. Có hai cách đặt khác nhau trong cùng một website, và bạn nên chọn đúng cách cho từng dịch vụ." },
        { img: { ...img("bang-gia-workshop-lam-gom-nen"), alt: "Bảng giá Clay & Wick Workshop với Trải nghiệm bàn xoay 450.000 đồng, Hẹn hò làm gốm cho cặp đôi 800.000 đồng và Vẽ gốm 300.000 đồng", caption: "Nhóm Làm gốm của mẫu Clay & Wick." } },
        {
          ul: [
            "**Đặt theo giờ với người dạy**: Trải nghiệm bàn xoay 450.000đ, Hẹn hò làm gốm cho cặp đôi 800.000đ, Trang trí bánh kem 450.000đ. Khách chọn giờ trống như đặt lịch salon. Hợp với bàn xoay vì mỗi bàn chỉ một người hoặc một cặp.",
            "**Lớp nhóm**: Workshop làm nến thơm 400.000đ và Vẽ màu nước cho người mới 350.000đ, mỗi buổi 8 chỗ. Lớp nến học tối thứ tư và chiều thứ bảy, lớp vẽ tối thứ ba, thứ năm và sáng thứ bảy.",
          ],
        },
        { p: "Để mở lớp nhóm cho workshop của bạn:" },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Lớp nhóm**.",
            "Mở mục **Lớp nhóm** trong menu quản lý, bật cho dịch vụ dạy theo lớp, ví dụ Workshop làm nến thơm.",
            "Nhập **Số chỗ mỗi buổi**. Đếm theo số bàn hay bộ dụng cụ bạn có, không theo diện tích phòng.",
            "Ở **Lịch hằng tuần**, bấm **“Thêm giờ học”** cho từng buổi: thứ, giờ, người dạy. Bấm **“Lưu”**.",
          ],
        },
        { p: "Khách mở lớp sẽ thấy **“Chọn buổi học”** với các buổi sắp tới, mỗi buổi ghi giờ, người dạy và **“Còn N chỗ”**. Họ chọn số chỗ, nhập tên, email, số điện thoại rồi bấm **“Giữ chỗ”**. Một người có thể giữ chỗ cho cả nhóm bạn, miễn buổi đó còn đủ." },
        { img: { ...img("chon-buoi-workshop-lam-nen-con-cho"), alt: "Bước Chọn buổi học của Workshop làm nến thơm 400.000 đồng với buổi thứ bảy 14:00 đến 15:30 và thứ tư 18:00 đến 19:30, mỗi buổi Còn 8 chỗ", caption: "Khách thấy ngay buổi nào còn chỗ." } },
        { p: "Buổi đủ người hiện **“Hết chỗ · Chờ”**. Khách bấm **“Vào danh sách chờ”**, và khi có người hủy, hệ thống email cho người đang chờ ngay. Khách du lịch ở Hội An hay đặt sát ngày, nên danh sách chờ giúp bạn lấp chỗ trống." },
        { note: "Tiệc sinh nhật hay team building cho cả nhóm, như “Tiệc workshop riêng cho nhóm” 3.500.000đ tối đa 12 người, nên để đặt theo giờ với người dạy, không bật Lớp nhóm. Cả nhóm thuê trọn buổi, không chia chỗ với người lạ.", kind: "tip", title: "Tiệc riêng cho nhóm" },
        { p: "Mô tả mỗi workshop nên ghi: mang về gì (hai hũ nến, một bó hoa), bao lâu thì nhận sản phẩm (gốm cần tráng men, nung, thường nhận sau một tuần), có cần kinh nghiệm không, và có giao hàng cho khách du lịch không." },
      ],
    },
    {
      id: "van-phong-tu-van",
      title: "Văn phòng tư vấn du học, visa, doanh nghiệp",
      blocks: [
        { p: "Mẫu Nordic Pathway có ba nhóm: **Tư vấn du học**, **Visa & giấy phép cư trú**, **Ngoại ngữ & hỗ trợ sang nơi**. Giá trải từ 300.000đ đến 25.000.000đ, nên cách sắp xếp rất quan trọng." },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Vai trò"],
            rows: [
              ["Buổi tư vấn đầu tiên", "300.000đ", "Cửa vào: mục tiêu, ngân sách, danh sách trường"],
              ["Lộ trình luyện IELTS", "500.000đ", "Buổi nhỏ, giá thấp"],
              ["Luyện phỏng vấn visa", "1.000.000đ", "Buổi lẻ có kết quả rõ"],
              ["Hồ sơ giấy phép cư trú du học", "8.000.000đ", "Gói hồ sơ"],
              ["Gói làm hồ sơ đại học", "25.000.000đ", "Gói lớn trọn quy trình"],
            ],
          },
        },
        { img: { ...img("bang-gia-tu-van-du-hoc-visa"), alt: "Bảng giá Nordic Pathway với Buổi tư vấn đầu tiên 300.000 đồng, Gói làm hồ sơ đại học 25.000.000 đồng và Luyện hồ sơ học bổng 5.000.000 đồng", caption: "Buổi tư vấn đầu tiên đứng đầu danh sách." } },
        {
          ul: [
            "Đặt **buổi tư vấn đầu tiên** lên đầu nhóm và để giá thấp, hoặc miễn phí. Khách chưa tin bạn sẽ không đặt ngay gói 25 triệu.",
            "Với gói lớn, thời gian đặt lịch là **buổi gặp đầu** của gói, không phải toàn bộ công việc. Ghi trong mô tả gói gồm những bước gì.",
            "Thêm từng tư vấn viên trong **Nhân viên**, ghi chuyên môn: du học, visa thăm thân, tiếng Anh. Khách chọn người họ tin.",
            "Văn phòng tư vấn doanh nghiệp, kế toán, luật dùng cùng mẫu này: đổi tên nhóm thành “Thành lập công ty”, “Giấy phép kinh doanh”, “Thuế”.",
          ],
        },
        { note: "Website không tự tạo link họp video. Nếu bạn tư vấn qua Zoom hoặc Google Meet, ghi “Tư vấn trực tiếp hoặc online” trong mô tả dịch vụ và gửi link cho khách sau khi họ đặt, ví dụ trong email xác nhận hay tin nhắn.", kind: "info", title: "Tư vấn online" },
        { p: "Cửa hàng của mẫu Nordic Pathway bán cẩm nang du học, bộ sách luyện IELTS, ví đựng hộ chiếu, ổ cắm du lịch và ba lô. Đây là sản phẩm nhỏ khách mua thêm khi đã tin bạn." },
      ],
    },
    {
      id: "giu-khach",
      title: "Thẻ quà tặng, ưu đãi và nhắc lịch",
      blocks: [
        {
          ul: [
            "**Thẻ quà tặng** cho một buổi chụp hay một workshop là món quà sinh nhật, ngày cưới rất được ưa chuộng. Thẻ gắn với dịch vụ, có hạn dùng và mã QR bạn quét khi khách đến.",
            "**Ưu đãi** có đồng hồ đếm ngược, ví dụ chụp ảnh gia đình giảm 15% trước Tết, hay giảm giá lớp nến mùa Giáng sinh.",
            "**Mã giảm giá** cho trường học, công ty đối tác hay nhóm khách du lịch.",
            "**Email nhắc lịch** 24 giờ và 2 giờ trước buổi hẹn giúp giảm khách quên, rất quan trọng với buổi chụp dài.",
            "**Thẻ tích điểm** hợp với workshop: khách đến đủ số buổi được tặng một buổi.",
          ],
        },
        { p: "Cách bật từng tính năng có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Nếu bạn dạy khóa học nhiều buổi, như lớp ngoại ngữ hay khóa nghề, xem thêm bài [website trung tâm đào tạo](lesson:web-dao-tao)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch online cho studio, workshop hoặc văn phòng tư vấn",
    lead: "Mất khoảng 30 đến 45 phút.",
    supplies: ["Danh sách gói, giá, thời gian", "Lịch workshop hằng tuần và số chỗ", "Tên, ảnh nhân viên", "Ảnh đẹp nhất của bạn"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Lumen cho studio ảnh, Clay & Wick cho workshop, Nordic Pathway cho văn phòng tư vấn, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên gói, giá, thời gian, ghi rõ khách nhận được gì." },
      { name: "Thêm tiền cọc", text: "Nhập Tiền cọc cho các gói lớn và kiểm tra tài khoản ngân hàng trong Thanh toán & hóa đơn." },
      { name: "Bật Lớp nhóm cho workshop", text: "Vào Cài đặt, Đặt lịch & chính sách, Chức năng thêm, bật Lớp nhóm. Nhập số chỗ và lịch hằng tuần." },
      { name: "Thêm sản phẩm", text: "Thêm ảnh in, nến, cốc gốm hay sách để trang Cửa hàng hiện lên. Ẩn sản phẩm mẫu bạn không bán." },
      { name: "Đặt thử", text: "Đặt một buổi từ điện thoại khác và kiểm tra email xác nhận." },
    ],
  },
  faq: [
    { q: "Website studio ảnh có miễn phí không?", a: "Có. Website, đặt lịch, lớp nhóm và cửa hàng đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Thu tiền cọc thế nào?", a: "Nhập số tiền vào ô Tiền cọc khi thêm hoặc sửa dịch vụ. Khách thanh toán online trả cọc trước, phần còn lại trả tại chỗ." },
    { q: "Workshop hết chỗ thì sao?", a: "Buổi đó hiện Hết chỗ và khách vào danh sách chờ. Có người hủy, người chờ được email báo ngay." },
    { q: "Có làm buổi tư vấn miễn phí được không?", a: "Được. Để giá dịch vụ bằng 0 hoặc giá thấp. Khách vẫn chọn tư vấn viên, ngày và giờ như bình thường." },
    { q: "Website có tạo link Zoom hay Google Meet không?", a: "Không. Ghi trong mô tả rằng buổi tư vấn có thể làm online và gửi link cho khách sau khi họ đặt." },
    { q: "Tôi không bán sản phẩm, trang Cửa hàng có hiện không?", a: "Không. Trang Cửa hàng chỉ hiện khi bạn có sản phẩm. Ẩn hết sản phẩm mẫu là trang biến mất khỏi menu." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-dao-tao", "web-thoi-trang"],
};

export default article;
