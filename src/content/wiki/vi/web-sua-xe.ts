import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-sua-xe/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-garage-rua-xe-sua-chua",
  lesson: "web-sua-xe",
  category: "website",
  title: "Làm website cho tiệm rửa xe, chăm sóc xe, garage ô tô và tiệm sửa điện thoại: bảng giá rõ, đặt lịch theo khung giờ",
  metaTitle: "Làm website garage, rửa xe, sửa điện thoại có đặt lịch",
  metaDescription:
    "Hướng dẫn làm website garage ô tô, tiệm rửa xe, chăm sóc xe và sửa điện thoại từ mẫu có sẵn: bảng giá theo hạng mục, kiểm tra trước khi báo giá, bán phụ tùng.",
  keyword: "website garage ô tô",
  keywords: [
    "website tiệm rửa xe",
    "đặt lịch rửa xe online",
    "website chăm sóc xe detailing",
    "đặt lịch bảo dưỡng ô tô",
    "website tiệm sửa điện thoại",
    "phần mềm quản lý garage",
  ],
  excerpt: "Ba mẫu cho ngành xe và sửa chữa: Gloss Garage Auto Detailing, Torque Auto Service ở Đà Nẵng và FixPoint Phone & Laptop ở TP. Hồ Chí Minh. Cách ghi giá theo hạng mục và cỡ xe, mở lịch kiểm tra trước khi báo giá, chia lịch theo số thợ và bán phụ tùng ngay trên web.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-rua-xe-gloss-garage", 1200, 675),
    alt: "Trang chủ website Gloss Garage Auto Detailing trên máy tính, nền tối với ảnh xe thể thao và nút Đặt lịch chăm xe màu cam",
  },
  takeaways: [
    "Có mẫu cho **rửa xe & chăm sóc xe** (Gloss Garage), **garage bảo dưỡng ô tô** (Torque Auto Service) và **sửa điện thoại, laptop** (FixPoint).",
    "Ghi giá theo **hạng mục** và **thời gian thật**. Xe to tốn công hơn thì tách dịch vụ theo cỡ xe, dùng nút **Nhân bản** cho nhanh.",
    "Việc chưa biết giá thì mở một dịch vụ **kiểm tra, chẩn đoán** giá thấp hoặc 0đ. Khách đặt giờ, bạn xem máy rồi báo giá.",
    "Mỗi thợ là một khung giờ: thêm đủ thợ trong **Nhân viên**, gán đúng dịch vụ, khách chọn **Bất kỳ ai còn trống** là lịch không bị chồng.",
    "Có sản phẩm thì menu **Cửa hàng** hiện ra: dầu máy, gạt mưa, kính cường lực, sạc, phụ kiện chăm xe.",
  ],
  intro: [
    "Người mang xe hay điện thoại đi sửa thường lo hai điều: bao nhiêu tiền và phải chờ bao lâu. Một website garage ô tô, tiệm rửa xe hay tiệm sửa điện thoại có bảng giá rõ, thời gian làm và nút đặt giờ trả lời đúng hai câu đó. Khách đến đúng giờ, bạn biết trước hôm nay cần mấy cầu nâng, mấy thợ, và bớt được những cuộc gọi hỏi giá.",
    "Bài này dùng ba mẫu trong thư viện [website mẫu](/website) của VaraaAi: Gloss Garage Auto Detailing và Torque Auto Service ở Đà Nẵng, FixPoint Phone & Laptop ở TP. Hồ Chí Minh. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-sua-xe",
      title: "Chọn mẫu theo loại tiệm",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ có sẵn"],
            rows: [
              ["Gloss Garage Auto Detailing", "Rửa xe, chăm sóc xe, dán phim", "Rửa xe & nội thất, Sơn & bảo vệ, Kính & đèn"],
              ["Torque Auto Service", "Garage bảo dưỡng, lốp, phanh", "Bảo dưỡng & thay dầu, Lốp & bánh xe"],
              ["FixPoint Phone & Laptop", "Sửa điện thoại, máy tính bảng, laptop", "Điện thoại & máy tính bảng, Laptop"],
            ],
          },
        },
        { p: "Cả ba mẫu đều có ba thợ mẫu, sáu sản phẩm trong cửa hàng và cách đặt lịch thông thường: khách chọn dịch vụ, chọn thợ, chọn ngày giờ. Bạn chỉ cần thay tên, ảnh, giá và giờ mở cửa của tiệm mình." },
        { img: { ...img("trang-chu-website-rua-xe-detailing"), alt: "Trang chủ website Gloss Garage trên điện thoại với tiêu đề Bóng như xe mới, mỗi lần và nút Đặt lịch chăm xe", caption: "Mẫu Gloss Garage cho tiệm rửa xe và chăm sóc xe." } },
        { img: { ...img("trang-chu-website-garage-sua-xe"), alt: "Trang chủ website Torque Auto Service với tiêu đề Sửa đúng bệnh, giá rõ ràng và nút Đặt lịch sửa xe màu vàng", caption: "Mẫu Torque Auto Service cho garage ô tô." } },
        { img: { ...img("trang-chu-website-sua-dien-thoai"), alt: "Trang chủ website FixPoint Phone & Laptop với tiêu đề Vỡ màn hình? Sửa xong trong ngày và ảnh thợ sửa điện thoại", caption: "Mẫu FixPoint cho tiệm sửa điện thoại, laptop." } },
        { p: "Câu tiêu đề trên trang chủ nên nói đúng điều khách sợ nhất. Garage thì nói giá rõ ràng, tiệm sửa điện thoại thì nói sửa lấy ngay, tiệm rửa xe thì nói xe sạch bóng và giao xe đúng giờ." },
      ],
    },
    {
      id: "bang-gia-rua-xe",
      title: "Bảng giá rửa xe, chăm sóc xe: theo hạng mục và cỡ xe",
      blocks: [
        { p: "Mẫu Gloss Garage chia dịch vụ thành ba nhóm, mỗi dịch vụ có giá và thời gian riêng:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Rửa xe tay cao cấp", "250.000đ", "60 phút"],
              ["Vệ sinh khoang máy", "400.000đ", "45 phút"],
              ["Vệ sinh nội thất chuyên sâu", "1.200.000đ", "150 phút"],
              ["Phục hồi đèn pha", "600.000đ", "60 phút"],
              ["Đánh bóng một bước", "2.500.000đ", "240 phút"],
              ["Dán phim cách nhiệt", "4.500.000đ", "180 phút"],
              ["Phủ ceramic", "8.000.000đ", "480 phút"],
              ["Dán PPF đầu xe", "12.000.000đ", "480 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-rua-xe-phu-ceramic"), alt: "Bảng giá Gloss Garage trên điện thoại với rửa xe tay cao cấp 250.000 đồng, vệ sinh nội thất 1.200.000 đồng và vệ sinh khoang máy", caption: "Mỗi dịch vụ có ảnh, mô tả ngắn, giá và thời gian." } },
        {
          ul: [
            "Mẫu ghi một giá cho mỗi dịch vụ. Nếu xe 7 chỗ, bán tải tốn công hơn sedan, hãy bấm **Nhân bản** để tạo bản sao rồi sửa tên, giá và thời gian, ví dụ “Rửa xe tay, xe 4 chỗ” và “Rửa xe tay, xe 7 chỗ”.",
            "Ghi **thời gian** đúng với lúc làm thật, kể cả lúc chờ ceramic khô. Lịch dài 480 phút thì cả ngày thợ đó không nhận thêm xe khác.",
            "Có thể thêm thời gian dọn sau mỗi lịch để lau khoang, dọn dụng cụ trước xe sau.",
            "Việc nhỏ như dưỡng lốp, khử mùi để trong **Dịch vụ thêm**, khách chọn kèm khi đặt rửa xe.",
            "Dịch vụ lớn như phủ ceramic, dán PPF có thể đặt tiền cọc để giữ chỗ chắc hơn.",
          ],
        },
        { note: "Ảnh trước và sau là thứ bán hàng tốt nhất của tiệm rửa xe. Chụp cùng một góc, cùng ánh sáng, rồi thay vào ảnh mẫu của từng dịch vụ.", kind: "tip", title: "Ảnh thật" },
      ],
    },
    {
      id: "garage-bao-duong",
      title: "Garage ô tô: chia lịch theo số thợ và cầu nâng",
      blocks: [
        { p: "Mẫu Torque Auto Service có hai nhóm. **Bảo dưỡng & thay dầu**: thay dầu và lọc dầu 650.000đ (45 phút), bảo dưỡng định kỳ 1.800.000đ (120 phút), chẩn đoán lỗi bằng máy 300.000đ (30 phút), thay má phanh 900.000đ (60 phút). **Lốp & bánh xe**: thay hoặc đảo lốp 250.000đ, cân chỉnh độ chụm 400.000đ, kiểm tra ắc quy 100.000đ." },
        { img: { ...img("bang-gia-bao-duong-thay-dau"), alt: "Bảng giá Torque Auto Service với thay dầu và lọc dầu 650.000 đồng, bảo dưỡng định kỳ 1.800.000 đồng và chẩn đoán lỗi bằng máy 300.000 đồng", caption: "Bảng giá bảo dưỡng của mẫu Torque." } },
        { p: "Garage không cho thuê cầu nâng theo giờ, nên cả ba mẫu đều dùng cách đặt lịch theo thợ, không dùng chức năng sân và phòng. Cách làm đơn giản nhất:" },
        {
          ol: [
            "Mỗi thợ chính, mỗi cầu nâng tính là một người trong mục **Nhân viên**. Garage có ba cầu nâng thì nên có ba người nhận lịch cùng lúc.",
            "Gán cho từng người đúng dịch vụ họ làm. Thợ lốp chỉ nhận đảo lốp, cân chỉnh độ chụm. Cố vấn dịch vụ không cần nhận lịch sửa.",
            "Nhập ca làm của từng thợ. Hết giờ trống thì khách không đặt được nữa, xưởng không bị dồn xe.",
          ],
        },
        { p: "Khách có thể chọn nhiều dịch vụ trong một lần đặt, ví dụ thay dầu cộng đảo lốp, rồi bấm **Tiếp tục**. Ở bước **Chọn nhân viên**, khách chọn thợ quen hoặc **Bất kỳ ai còn trống**, chọn ngày giờ rồi bấm **Xác nhận đặt lịch**. Ô **Ghi chú cho salon (không bắt buộc)** là chỗ để khách ghi hãng xe, đời xe, biển số và tiếng kêu lạ." },
        { note: "Một xe có thể phát sinh thêm việc khi mở ra kiểm tra. Hãy ghi rõ trong mô tả dịch vụ rằng giá là giá công cơ bản, phụ tùng thay thêm sẽ báo trước khi làm.", kind: "warn", title: "Báo trước phần phát sinh" },
      ],
    },
    {
      id: "sua-dien-thoai",
      title: "Sửa điện thoại, laptop: kiểm tra miễn phí rồi mới báo giá",
      blocks: [
        { p: "Cùng là “máy không lên nguồn” nhưng có máy chỉ cần vệ sinh chân sạc, có máy phải thay main. Khi giá chưa chắc, đừng bắt khách đặt ngay dịch vụ đắt. Mẫu FixPoint có sẵn dịch vụ **Kiểm tra miễn phí**: 0đ, 15 phút, mô tả “Kiểm tra lỗi, báo giá trước khi sửa”." },
        { img: { ...img("dat-lich-kiem-tra-mien-phi-chon-ky-thuat-vien"), alt: "Bước đặt lịch Kiểm tra miễn phí 0 đồng 15 phút với mục Chọn nhân viên, ô Bất kỳ ai còn trống và kỹ thuật viên Đức Anh", caption: "Khách đặt giờ kiểm tra, chọn kỹ thuật viên hoặc ai còn trống." } },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Kiểm tra miễn phí", "0đ", "15 phút"],
              ["Thay pin", "600.000đ", "30 phút"],
              ["Sửa chân sạc", "400.000đ", "40 phút"],
              ["Thay màn hình", "1.200.000đ", "45 phút"],
              ["Sửa màn hình máy tính bảng", "1.800.000đ", "90 phút"],
              ["Vệ sinh & tra keo tản nhiệt", "350.000đ", "60 phút"],
              ["Nâng cấp SSD", "500.000đ", "60 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-sua-dien-thoai-laptop"), alt: "Bảng giá FixPoint với thay màn hình 1.200.000 đồng, thay pin 600.000 đồng và sửa chân sạc 400.000 đồng", caption: "Bảng giá sửa điện thoại của mẫu FixPoint." } },
        {
          ul: [
            "Việc có giá cố định như thay pin, thay kính cường lực thì cho khách đặt thẳng.",
            "Giá màn hình khác nhau theo đời máy. Ghi giá thấp nhất và viết trong mô tả “tùy đời máy”, hoặc tách dịch vụ theo dòng máy phổ biến.",
            "Thời gian của dịch vụ là lúc khách ngồi chờ. Việc phải để máy lại qua đêm thì ghi rõ trong mô tả.",
            "Khách có thể ghi đời máy và lỗi vào ô ghi chú khi đặt, bạn chuẩn bị linh kiện trước.",
          ],
        },
      ],
    },
    {
      id: "ban-phu-tung-giu-khach",
      title: "Bán phụ tùng, phụ kiện và giữ khách quay lại",
      blocks: [
        { p: "Khi bạn thêm sản phẩm, menu **Cửa hàng** tự hiện trên website. Mẫu Torque bán dầu máy tổng hợp 5L 850.000đ, cặp gạt mưa 280.000đ, nước làm mát, bộ cứu hộ khẩn cấp. Gloss Garage bán xịt phủ ceramic nhanh, khăn microfiber, nước rửa xe pH trung tính. FixPoint bán kính cường lực 120.000đ, củ sạc nhanh, cáp, sạc dự phòng, tai nghe." },
        { img: { ...img("cua-hang-phu-tung-garage"), alt: "Cửa hàng trên website Torque Auto Service với dầu máy tổng hợp 5L 850.000 đồng, cặp gạt mưa 280.000 đồng và bộ cứu hộ giảm 14%", caption: "Cửa hàng phụ tùng có tìm kiếm, lọc và hàng đang giảm giá." } },
        {
          ul: [
            "Email nhắc lịch trước giờ hẹn 24 giờ và 2 giờ giúp khách nhớ mang xe đến.",
            "**Thẻ tích điểm**: rửa xe đủ số lần thì được tặng một lần. Rất hợp với khách rửa xe hằng tuần.",
            "**Thẻ quà tặng** cho một dịch vụ, ví dụ gói vệ sinh nội thất, có hạn dùng và mã QR kiểm tra tại tiệm.",
            "**Ưu đãi** có đồng hồ đếm ngược và mã giảm giá cho mùa mưa, mùa đi chơi Tết.",
            "**Danh sách chờ**: ngày kín lịch, khách đăng ký chờ để được báo khi có chỗ.",
          ],
        },
        { p: "Cách cài từng chức năng có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Nếu bạn sửa chữa tận nhà khách, ví dụ sửa máy lạnh hay rửa xe tại nhà, đọc thêm bài [website dịch vụ tại nhà](lesson:web-tai-nha). Chức năng này bật trong **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch online cho garage hoặc tiệm sửa chữa",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Bảng giá theo hạng mục và cỡ xe", "Danh sách thợ và ca làm", "Ảnh thật của xưởng và xe đã làm"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Gloss Garage, Torque Auto Service hoặc FixPoint, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Ghi giá và thời gian thật. Dùng Nhân bản để tách dịch vụ theo cỡ xe hoặc dòng máy." },
      { name: "Thêm dịch vụ kiểm tra", text: "Mở một dịch vụ kiểm tra, chẩn đoán giá thấp hoặc 0đ cho việc chưa biết giá." },
      { name: "Thêm thợ", text: "Mỗi thợ hoặc cầu nâng là một người trong Nhân viên, gán đúng dịch vụ và ca làm." },
      { name: "Thêm sản phẩm", text: "Thêm phụ tùng, phụ kiện để menu Cửa hàng hiện ra." },
      { name: "Đặt thử", text: "Đặt thử một lịch thay dầu kèm đảo lốp từ điện thoại khác, xem lịch có đúng thời gian không." },
    ],
  },
  faq: [
    { q: "Website garage ô tô có miễn phí không?", a: "Có. Website, đặt lịch và cửa hàng đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Giá rửa xe khác nhau theo cỡ xe thì ghi thế nào?", a: "Tách thành nhiều dịch vụ, ví dụ xe 4 chỗ và xe 7 chỗ. Dùng nút Nhân bản rồi sửa tên, giá và thời gian." },
    { q: "Việc sửa chưa biết giá thì khách đặt gì?", a: "Khách đặt dịch vụ kiểm tra hoặc chẩn đoán. Bạn xem xe, xem máy rồi báo giá trước khi sửa, như dịch vụ Kiểm tra miễn phí của mẫu FixPoint." },
    { q: "Có bị nhận quá số xe trong xưởng không?", a: "Mỗi thợ chỉ nhận một lịch một lúc. Số người nhận lịch bằng số cầu nâng thì xưởng không bị nhận quá." },
    { q: "Khách đặt nhiều dịch vụ một lần được không?", a: "Được. Khách chọn nhiều dịch vụ, ví dụ thay dầu và đảo lốp, rồi bấm Tiếp tục để chọn thợ và giờ." },
    { q: "Có bán phụ tùng, phụ kiện trên website được không?", a: "Được. Thêm sản phẩm là menu Cửa hàng hiện ra, khách xem giá, lọc theo nhóm và xem hàng đang giảm giá." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-tai-nha"],
};

export default article;
