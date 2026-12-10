import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-toc/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-salon-toc-barbershop",
  lesson: "web-toc",
  category: "website",
  title: "Làm website cho salon tóc và barbershop: bảng giá cắt nhuộm, combo, chọn thợ và đặt lịch online",
  metaTitle: "Làm website salon tóc, barbershop có đặt lịch online",
  metaDescription:
    "Hướng dẫn làm website salon tóc và barbershop từ mẫu có sẵn: bảng giá cắt, nhuộm, uốn, combo cắt và cạo râu, giới thiệu thợ, cho khách chọn thợ và đặt lịch.",
  keyword: "website salon tóc",
  keywords: [
    "làm website barbershop",
    "bảng giá cắt tóc online",
    "đặt lịch cắt tóc online",
    "mẫu website tiệm tóc",
    "website salon tóc có chọn thợ",
    "combo cắt tóc cạo râu",
  ],
  excerpt: "Hai mẫu cho ngành tóc: Velvet Hair Atelier cho salon tóc nữ và Iron & Oak Barbers cho tiệm tóc nam. Cách xếp bảng giá, ghi thời gian nhuộm, làm combo và giới thiệu thợ để khách đặt đúng người.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-salon-toc-velvet-hair-atelier", 1200, 675),
    alt: "Trang chủ website salon tóc Velvet Hair Atelier trên máy tính với nền tối, chữ vàng và ảnh thợ đang làm tóc",
  },
  takeaways: [
    "Ngành tóc có hai mẫu: **Velvet Hair Atelier** (salon tóc, nhuộm, duỗi, trang điểm) và **Iron & Oak Barbers** (cắt tóc nam, râu, cạo mặt).",
    "Dịch vụ tóc dài ngắn rất khác nhau, từ cắt mái 20 phút tới balayage 180 phút. **Ghi đúng thời gian** để lịch không bị chồng.",
    "Làm **combo** như cắt tóc cộng tỉa râu, hoặc bố và con, để khách đặt một lần cho cả gói.",
    "Khách tóc thường theo **một thợ quen**. Trang Giới thiệu và ảnh thợ giúp khách đặt đúng người.",
    "Giá nhuộm, duỗi tùy độ dài tóc: ghi **giá từ** và nói rõ trong mô tả để khách không bất ngờ.",
  ],
  intro: [
    "Khách tìm salon tóc trên mạng thường hỏi ba điều: tiệm làm kiểu mình muốn không, giá bao nhiêu, và có thợ giỏi rảnh lúc mình đi được không. Một website salon tóc tốt cho thấy tay nghề qua ảnh, ghi giá rõ ràng, và cho khách tự chọn thợ, chọn giờ. Chủ tiệm bớt được rất nhiều tin nhắn hỏi giá và hỏi lịch.",
    "Bài này dùng hai mẫu trong thư viện [website mẫu](/website) của VaraaAi: Velvet Hair Atelier ở Đà Nẵng cho salon tóc, và Iron & Oak Barbers ở Hà Nội cho barbershop. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-toc",
      title: "Chọn mẫu: salon tóc hay barbershop",
      blocks: [
        { p: "Hai mẫu khác nhau về cảm giác và về bảng dịch vụ. Chọn mẫu gần với khách của bạn nhất, bạn sẽ phải sửa ít hơn." },
        {
          table: {
            head: ["", "Velvet Hair Atelier", "Iron & Oak Barbers"],
            rows: [
              ["Hợp với", "Salon tóc nữ, salon tóc kiêm làm mày, mi, trang điểm", "Tiệm tóc nam, barbershop"],
              ["Màu sắc", "Nền tối, chữ vàng, sang trọng", "Nền tối, đỏ cam, mạnh mẽ"],
              ["Nhóm dịch vụ", "Cắt & tạo kiểu; Duỗi, nhuộm & trang điểm; Lông mày & lông mi", "Cắt tóc; Râu & cạo mặt; Combo"],
              ["Nút chính", "Đặt lịch ngay", "Đặt ghế ngay"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-salon-toc"), alt: "Trang chủ website salon tóc Velvet Hair Atelier trên điện thoại với tiêu đề Mái tóc đẹp là tuyên ngôn của bạn và nút Đặt lịch ngay màu vàng", caption: "Mẫu Velvet Hair Atelier cho salon tóc." } },
        { img: { ...img("trang-chu-website-barbershop"), alt: "Trang chủ website barbershop Iron và Oak Barbers với tiêu đề Cắt gọn, chất, không rườm rà và nút Đặt ghế ngay màu đỏ cam", caption: "Mẫu Iron & Oak Barbers cho tiệm tóc nam." } },
        { p: "Màu và kiểu chữ đổi được sau này trong phần **Thiết kế website**, nên đừng chọn mẫu chỉ vì màu. Hãy chọn theo nhóm dịch vụ." },
      ],
    },
    {
      id: "bang-gia-toc",
      title: "Bảng giá cắt, nhuộm, uốn: ghi giá và thời gian cho đúng",
      blocks: [
        { p: "Trong mẫu Velvet, cắt và tạo kiểu tóc nữ là 250.000đ trong 60 phút, cắt mái và tỉa nhanh 80.000đ trong 20 phút, nhuộm thời trang 750.000đ trong 120 phút, nhuộm balayage và highlight 1.600.000đ trong 180 phút. Đổi những con số này thành giá của tiệm bạn trong phần **Dịch vụ** của trang quản lý." },
        { img: { ...img("bang-gia-cat-nhuom-toc"), alt: "Bảng giá salon tóc trên website với cắt và tạo kiểu tóc nữ 250.000 đồng, cắt tóc nam 150.000 đồng, cắt mái 80.000 đồng, kèm thời gian và nút Đặt", caption: "Bảng giá nhóm Cắt & Tạo kiểu của mẫu Velvet." } },
        {
          ul: [
            "**Thời gian**: ghi đủ thời gian từ lúc khách ngồi tới lúc khách đứng dậy, kể cả gội, chờ thuốc và sấy. Website dùng con số này để giữ ghế cho thợ.",
            "**Giá thay đổi theo tóc**: ghi giá thấp nhất và viết trong mô tả “Giá cho tóc ngang vai, tóc dài hơn báo giá tại tiệm”.",
            "**Mô tả ngắn**: nói rõ đã gồm gội, sấy, hấp dưỡng hay chưa.",
            "**Ảnh trước và sau**: với nhuộm và duỗi, ảnh trước và sau thuyết phục hơn mọi lời giới thiệu.",
          ],
        },
        { note: "Dịch vụ dài như balayage hay duỗi phồng chiếm ghế cả buổi. Bạn có thể bật **đặt cọc** riêng cho những dịch vụ này để khách đặt rồi không đến không làm mất cả buổi của thợ.", kind: "tip", title: "Cọc cho dịch vụ dài" },
      ],
    },
    {
      id: "combo-barber",
      title: "Combo cho barbershop: cắt tóc, râu, bố và con",
      blocks: [
        { p: "Khách nam thích đặt một lần cho cả gói. Mẫu Iron & Oak có nhóm **Combo** riêng: cắt tóc cộng râu 260.000đ trong 75 phút, trọn gói quý ông 350.000đ trong 90 phút, và bố và con 240.000đ trong 60 phút." },
        { img: { ...img("combo-cat-toc-cao-rau"), alt: "Nhóm dịch vụ số 03 Combo trên website barbershop với Cắt tóc cộng Râu 260.000 đồng trong 75 phút và nút Đặt", caption: "Nhóm Combo giúp khách đặt cả gói một lần." } },
        { p: "Combo là một dịch vụ bình thường có thời gian bằng tổng các phần. Giá combo nên thấp hơn tổng giá lẻ một chút để khách thấy lợi. Ngoài combo, khách vẫn chọn được nhiều dịch vụ lẻ trong một lần đặt, như cách ở bài [website tiệm nail](lesson:web-nail)." },
        { p: "Barbershop thường có khách vãng lai. Website không thay được khách vãng lai, nhưng khách đã đặt trước sẽ không phải chờ, và bạn biết trước buổi nào đông để xếp thợ." },
      ],
    },
    {
      id: "gioi-thieu-tho",
      title: "Giới thiệu thợ để khách đặt đúng người",
      blocks: [
        { p: "Trong ngành tóc, khách theo thợ nhiều hơn theo tiệm. Trang **Giới thiệu** của mẫu có câu chuyện của tiệm, ảnh không gian và đội thợ. Mỗi thợ có ảnh, tên và chuyên môn, ví dụ “chuyên nhuộm balayage” hay “chuyên fade”." },
        { img: { ...img("doi-ngu-tho-toc-tren-website"), alt: "Trang Giới thiệu của salon tóc Velvet với ảnh không gian ghế cắt tóc và câu chuyện Một xưởng tóc, không phải dây chuyền", caption: "Trang Giới thiệu: câu chuyện, không gian và đội thợ." } },
        { p: "Khi đặt lịch, khách chọn ảnh thợ quen hoặc chọn **“Bất kỳ ai còn trống”**. Hãy gán đúng dịch vụ cho từng thợ: thợ chỉ cắt nam thì không hiện khi khách chọn nhuộm balayage. Cách thêm thợ, gán dịch vụ và nhập ca làm có trong bài [nhân viên](lesson:nhan-vien)." },
        { p: "Nếu thợ chính có giá cao hơn thợ mới, bạn tạo hai dịch vụ riêng, ví dụ “Cắt tạo kiểu, thợ chính” và “Cắt tạo kiểu”, rồi gán cho đúng người." },
      ],
    },
    {
      id: "giu-khach-toc",
      title: "Giữ khách quay lại",
      blocks: [
        { p: "Khách cắt tóc nam quay lại mỗi 3 đến 5 tuần, khách nhuộm mỗi 2 đến 3 tháng. Website và trang quản lý có sẵn những công cụ để khách nhớ tới tiệm:" },
        {
          ul: [
            "**Thẻ tích điểm**: ví dụ cắt 6 lần tặng 1 lần. Xem bài [thẻ tích điểm](lesson:the-tich-diem).",
            "**Đánh giá**: khách đã cắt được mời để lại đánh giá, hiện trên trang chủ. Xem bài [đánh giá Google](lesson:danh-gia-google).",
            "**Cửa hàng**: sáp vuốt tóc, dầu gội, dầu dưỡng râu. Khách đặt trước, lấy khi đến cắt.",
            "**Ưu đãi**: giảm giá giờ vắng, ví dụ sáng thứ Ba.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Làm website salon tóc từ mẫu có sẵn",
    lead: "Mất khoảng 30 phút trên điện thoại.",
    supplies: ["Bảng giá hiện tại", "Ảnh trước và sau của khách đã đồng ý", "Ảnh và chuyên môn từng thợ"],
    steps: [
      { name: "Chọn mẫu", text: "Salon tóc chọn Velvet Hair Atelier, tiệm tóc nam chọn Iron & Oak Barbers, rồi bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi giá và thời gian từng dịch vụ, xóa dịch vụ tiệm không làm, ghi giá từ cho nhuộm và duỗi." },
      { name: "Tạo combo", text: "Thêm combo phổ biến của tiệm với thời gian bằng tổng các phần." },
      { name: "Thêm thợ", text: "Thêm ảnh, tên, chuyên môn, gán dịch vụ và ca làm cho từng thợ." },
      { name: "Thay ảnh", text: "Thay ảnh dịch vụ nhuộm, duỗi bằng ảnh trước và sau của tiệm." },
      { name: "Đặt thử", text: "Đặt một lịch với thợ cụ thể từ điện thoại khác và xem lịch hiện trong trang quản lý." },
    ],
  },
  faq: [
    { q: "Website salon tóc có miễn phí không?", a: "Có. Website, đặt lịch và quản lý lịch hẹn đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Giá nhuộm tùy tóc dài ngắn thì ghi thế nào?", a: "Ghi giá thấp nhất và nói trong mô tả rằng tóc dài hơn báo giá tại tiệm." },
    { q: "Khách có chọn được thợ không?", a: "Có. Khách chọn thợ quen hoặc chọn “Bất kỳ ai còn trống”." },
    { q: "Barbershop có dùng mẫu salon tóc được không?", a: "Được, nhưng mẫu Iron & Oak Barbers đã có sẵn nhóm râu, cạo mặt và combo, nên bạn sửa ít hơn." },
    { q: "Tiệm vừa làm tóc vừa làm mi, mày thì sao?", a: "Mẫu Velvet đã có nhóm Lông mày & Lông mi. Giữ nhóm này và đổi giá theo tiệm." },
    { q: "Website có hiện giờ mở cửa không?", a: "Có. Giờ mở cửa hiện ở trang chủ và trang Liên hệ, ghi rõ đang mở hay đã đóng." },
  ],
  related: ["web-chon-mau", "web-nail", "nhan-vien"],
};

export default article;
