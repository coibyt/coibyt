import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-gym-yoga/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-phong-gym-yoga-lop-hoc",
  lesson: "web-gym-yoga",
  category: "website",
  title: "Làm website cho phòng gym, yoga, boxing, lớp nhảy và học bơi: đặt buổi tập, lớp nhóm có giới hạn chỗ, gói nhiều buổi",
  metaTitle: "Làm website phòng gym, yoga, lớp học có đặt chỗ online",
  metaDescription:
    "Hướng dẫn làm website phòng gym, yoga, boxing, lớp nhảy, học bơi từ mẫu có sẵn: học viên đặt buổi tập, lớp nhóm giới hạn chỗ, danh sách chờ và gói nhiều buổi.",
  keyword: "website phòng gym",
  keywords: [
    "website yoga",
    "đặt lịch lớp học online",
    "phần mềm quản lý lớp yoga",
    "website personal trainer",
    "website lớp nhảy",
    "đặt chỗ lớp nhóm",
  ],
  excerpt: "Năm mẫu cho ngành thể thao: Still Flow Yoga, Iron Fist Boxing, Pulse Dance Studio, Blue Lane Học bơi, Forge Personal Training. Cách chia lớp nhóm và buổi kèm riêng, bật Lớp nhóm để giới hạn chỗ, bán gói 10 buổi.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-yoga-still-flow", 1200, 675),
    alt: "Trang chủ website yoga Still Flow Yoga trên máy tính với chữ lớn, ảnh người tập yoga và nút đặt lớp",
  },
  takeaways: [
    "Có mẫu cho **yoga & pilates**, **boxing**, **lớp nhảy**, **học bơi** và **personal trainer**. Mỗi mẫu có màu và giọng văn riêng của ngành.",
    "Chia dịch vụ thành **lớp nhóm** và **buổi kèm riêng**. Ghi rõ giá mỗi buổi và thời gian.",
    "Mặc định học viên **chọn huấn luyện viên rồi chọn giờ**, giống đặt lịch salon.",
    "Lớp có lịch cố định thì bật **Lớp nhóm**: mỗi buổi có **số chỗ**, học viên thấy **còn bao nhiêu chỗ** và vào **danh sách chờ** khi hết chỗ.",
    "Gói 10 buổi bán bằng **thẻ quà tặng dùng nhiều lần**, có mã QR để quét mỗi lần đến tập.",
  ],
  intro: [
    "Người mới thường xem website phòng gym hay lớp yoga vào buổi tối, lúc quyết định ngày mai đi tập. Nếu họ thấy ngay lịch lớp, giá một buổi và nút đặt chỗ, họ đặt luôn. Nếu phải nhắn tin hỏi rồi chờ, nhiều người bỏ qua.",
    "Bài này dùng các mẫu Still Flow Yoga ở Hà Nội, Iron Fist Boxing, Pulse Dance Studio và Forge Personal Training ở TP. Hồ Chí Minh, Blue Lane Học bơi ở Đà Nẵng trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-the-thao",
      title: "Chọn mẫu theo môn tập",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Kiểu trang chủ"],
            rows: [
              ["Still Flow Yoga", "Yoga, pilates, thiền", "Nhẹ nhàng, chữ lớn, tông xanh rêu"],
              ["Iron Fist Boxing", "Boxing, kickboxing, võ", "Mạnh, vàng đen, chữ đậm"],
              ["Pulse Dance Studio", "Lớp nhảy, zumba, aerobic", "Nền tối, hồng neon"],
              ["Blue Lane Học bơi", "Học bơi, aqua fitness", "Xanh nước, sáng"],
              ["Forge Personal Training", "PT 1 kèm 1, gym nhỏ", "Tối, xanh chanh, ảnh tập"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-yoga"), alt: "Trang chủ website Still Flow Yoga trên điện thoại với chữ lớn Still Flow Yoga, câu Chậm lại, hít thở, chuyển động và nút Đặt lớp", caption: "Mẫu Still Flow Yoga." } },
        { img: { ...img("trang-chu-website-phong-boxing"), alt: "Trang chủ website Iron Fist Boxing với nền vàng đen, tiêu đề Đấm mạnh hơn, đứng vững hơn và nút Đặt lớp", caption: "Mẫu Iron Fist Boxing." } },
        { p: "Đổi câu tiêu đề trên trang chủ thành lời mời đúng với học viên của bạn, ví dụ “Lớp yoga buổi sáng cho dân văn phòng” hay “Học bơi trong 10 buổi cho người lớn”. Nút chính nên ghi **“Đặt lớp”** hoặc **“Đặt buổi tập”**." },
      ],
    },
    {
      id: "lop-nhom-kem-rieng",
      title: "Bảng giá: lớp nhóm và buổi kèm riêng",
      blocks: [
        { p: "Mỗi mẫu chia dịch vụ thành hai nhóm. Lớp nhóm giá thấp, kèm riêng giá cao. Ví dụ ở mẫu yoga:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Vinyasa flow", "200.000đ", "60 phút"],
              ["Yin & tắm âm thanh", "250.000đ", "75 phút"],
              ["Yoga cho người mới", "180.000đ", "60 phút"],
              ["Thiền có hướng dẫn", "100.000đ", "30 phút"],
              ["Pilates máy reformer", "350.000đ", "50 phút"],
              ["Buổi kèm riêng", "700.000đ", "60 phút"],
            ],
          },
        },
        { img: { ...img("lich-lop-yoga-pilates"), alt: "Bảng giá lớp yoga trên điện thoại với Vinyasa flow 200.000 đồng, Yin và tắm âm thanh 250.000 đồng, yoga cho người mới 180.000 đồng", caption: "Hai nhóm Yoga & thiền và Pilates." } },
        { p: "Mẫu boxing có nhóm **Lớp nhóm** (boxing cơ bản, kickboxing, boxing thể lực, buổi đấu tập) và **Huấn luyện riêng** (đỡ đích 1 kèm 1, đánh giá trước thi đấu)." },
        { img: { ...img("lop-nhom-va-huan-luyen-rieng"), alt: "Trang dịch vụ Iron Fist Boxing với các lớp nhóm boxing cơ bản 150.000 đồng, kickboxing, boxing thể lực và buổi đấu tập", caption: "Lớp nhóm và huấn luyện riêng." } },
        {
          ul: [
            "Mô tả mỗi lớp nên ghi **trình độ** (người mới, mọi trình độ, đã có nền) và **cần mang gì** (thảm, găng, đồ bơi).",
            "Lớp trẻ em ghi **độ tuổi**, ví dụ “Lớp bơi trẻ em (5–8 tuổi)”.",
            "Một **buổi đánh giá** giá thấp là cách tốt để người mới bắt đầu, như mẫu Forge có “Buổi đánh giá thể lực” 150.000đ.",
          ],
        },
      ],
    },
    {
      id: "dat-buoi-tap",
      title: "Học viên đặt buổi tập với huấn luyện viên",
      blocks: [
        { p: "Mặc định mỗi dịch vụ đặt giống đặt lịch salon. Học viên chọn dịch vụ, bấm **“Tiếp tục”**, chọn huấn luyện viên hoặc **“Bất kỳ ai còn trống”**, chọn ngày rồi giờ. Cách này hợp với buổi kèm riêng và PT 1 kèm 1." },
        { img: { ...img("chon-huan-luyen-vien-dat-buoi-tap"), alt: "Bước đặt buổi Vinyasa flow với phần Chọn nhân viên gồm Bất kỳ ai còn trống và huấn luyện viên Phương Linh, cùng lịch tháng 12", caption: "Chọn huấn luyện viên rồi chọn ngày." } },
        { p: "Thêm huấn luyện viên trong mục **Nhân viên** với ảnh, tên, môn dạy và ca làm. Học viên hay theo đúng một huấn luyện viên, nên ảnh và lời giới thiệu ngắn giúp họ chọn." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Lớp có lịch cố định: bật Lớp nhóm để giới hạn chỗ",
      blocks: [
        { p: "Lớp yoga 7 giờ sáng thứ hai, tư, sáu cho 12 người không nên đặt như lịch hẹn. Hãy bật **Lớp nhóm**:" },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Lớp nhóm**.",
            "Mở mục **Lớp nhóm** trong menu quản lý. Bật **Lớp nhóm** cho dịch vụ dạy theo lớp, ví dụ Vinyasa flow.",
            "Nhập **Số chỗ mỗi buổi**, ví dụ 12.",
            "Ở **Lịch hằng tuần**, bấm **“Thêm giờ học”** cho từng buổi: thứ, giờ, người dạy. Bấm **“Lưu”**.",
          ],
        },
        { p: "Học viên mở lớp sẽ thấy **“Chọn buổi học”** với các buổi trong 2 tuần tới, mỗi buổi ghi **“Còn N chỗ”**. Họ chọn số chỗ (đi một mình hay rủ bạn), nhập thông tin rồi bấm **“Giữ chỗ”**. Lớp có thể ghi **“Thanh toán tại lớp”**." },
        { p: "Buổi đã đủ người hiện **“Hết chỗ · Chờ”**. Học viên bấm **“Vào danh sách chờ”**. Có người hủy, hệ thống email cho người đang chờ ngay, ai đặt trước được chỗ." },
        { img: { ...img("trang-chu-website-lop-nhay"), alt: "Trang chủ website Pulse Dance Studio với nền tối, chữ hồng neon Tắt đèn đi và nhảy thôi và nút Đặt lớp", caption: "Lớp nhảy hợp với Lớp nhóm có lịch cố định." } },
        { p: "Trong mục **Lớp nhóm**, phần **7 ngày tới** cho bạn xem từng buổi có bao nhiêu người đặt và ai đang trong danh sách chờ. Các dịch vụ không bật Lớp nhóm vẫn đặt theo huấn luyện viên như bình thường." },
        { note: "Không cần bật Lớp nhóm cho mọi thứ. Lớp nhóm cho lớp có giờ cố định và nhiều người. Kèm riêng, PT 1 kèm 1, học bơi kèm riêng vẫn để đặt theo huấn luyện viên.", kind: "tip", title: "Khi nào bật Lớp nhóm" },
      ],
    },
    {
      id: "goi-nhieu-buoi",
      title: "Gói 10 buổi, học thử và giữ học viên quay lại",
      blocks: [
        { p: "Mẫu Forge có **Gói 10 buổi PT** 4.500.000đ, rẻ hơn mua lẻ 10 buổi 500.000đ. Cách bán gói trên web là tạo **thẻ quà tặng dùng nhiều lần**: gắn với dịch vụ, giảm theo phần trăm, số lần dùng 10, hạn dùng 90 ngày. Học viên mua trên web, nhận thẻ có mã QR, mỗi lần đến bạn quét một lần." },
        { img: { ...img("trang-chu-website-personal-trainer"), alt: "Trang chủ website Forge Personal Training với nền tối, ảnh người tập, tiêu đề Tập thật, kết quả thật và nút Đặt buổi tập", caption: "Mẫu Forge Personal Training." } },
        {
          ul: [
            "**Thẻ tích điểm**: học viên đến đủ số buổi được thưởng một buổi miễn phí.",
            "**Ưu đãi** cho người mới, ví dụ buổi đầu giảm 50% trong tháng này, có đồng hồ đếm ngược.",
            "**Mã giảm giá** cho nhóm bạn đăng ký cùng nhau.",
          ],
        },
        { img: { ...img("trang-chu-website-hoc-boi"), alt: "Trang chủ website Blue Lane Học bơi với nền xanh nước, tiêu đề Ai cũng có thể học bơi và nút Đặt buổi học", caption: "Mẫu Blue Lane Học bơi." } },
        { p: "Chi tiết cách cài thẻ quà tặng, thẻ tích điểm và ưu đãi có trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lớp online cho phòng tập",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Danh sách lớp và giá mỗi buổi", "Lịch lớp hằng tuần", "Tên và ảnh huấn luyện viên"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn mẫu hợp với môn tập: yoga, boxing, nhảy, bơi hoặc PT, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên lớp, giá, thời gian, ghi trình độ và cần mang gì." },
      { name: "Thêm huấn luyện viên", text: "Vào Nhân viên, thêm ảnh, tên, môn dạy và ca làm." },
      { name: "Bật Lớp nhóm", text: "Vào Cài đặt, Đặt lịch & chính sách, Chức năng thêm, bật Lớp nhóm. Nhập số chỗ mỗi buổi và lịch hằng tuần." },
      { name: "Tạo gói nhiều buổi", text: "Tạo thẻ quà tặng dùng 10 lần cho dịch vụ, có hạn dùng." },
      { name: "Đặt thử", text: "Giữ một chỗ từ điện thoại khác, rồi xem trong mục Lớp nhóm." },
    ],
  },
  faq: [
    { q: "Website phòng gym có miễn phí không?", a: "Có. Website, đặt buổi tập và lớp nhóm đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Lớp đầy thì sao?", a: "Buổi đó hiện Hết chỗ và học viên vào danh sách chờ. Có người hủy, người chờ được email báo ngay." },
    { q: "Một người đặt chỗ cho cả bạn được không?", a: "Được. Ở bước giữ chỗ, học viên chọn số chỗ, miễn là buổi đó còn đủ." },
    { q: "Bán gói 10 buổi thế nào?", a: "Tạo thẻ quà tặng dùng 10 lần cho dịch vụ, có giảm giá và hạn dùng. Mỗi lần học viên đến, bạn quét mã QR trên thẻ." },
    { q: "Có cần bật Lớp nhóm cho buổi kèm riêng không?", a: "Không. Kèm riêng để đặt theo huấn luyện viên như bình thường. Lớp nhóm dành cho lớp có giờ cố định và nhiều người." },
    { q: "Học viên hủy chỗ được không?", a: "Được. Học viên có tài khoản VaraaAi tạo cùng lúc khi giữ chỗ, vào xem và hủy chỗ của mình." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-spa"],
};

export default article;
