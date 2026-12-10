import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thu-cung/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-spa-thu-cung-thu-y-khach-san",
  lesson: "web-thu-cung",
  category: "website",
  title: "Làm website cho spa thú cưng, phòng khám thú y, khách sạn thú cưng và huấn luyện chó: đặt lịch tắm cắt tỉa, gửi bé qua đêm",
  metaTitle: "Làm website spa thú cưng, thú y, khách sạn thú cưng",
  metaDescription:
    "Hướng dẫn làm website spa thú cưng, phòng khám thú y, khách sạn thú cưng từ mẫu có sẵn: bảng giá theo cân nặng, đặt lịch tắm cắt tỉa, gửi bé qua đêm theo số chỗ.",
  keyword: "website spa thú cưng",
  keywords: [
    "website khách sạn thú cưng",
    "đặt lịch grooming online",
    "website phòng khám thú y",
    "gửi chó mèo qua đêm",
    "website huấn luyện chó",
    "phần mềm quản lý pet shop",
  ],
  excerpt: "Năm mẫu cho ngành thú cưng: Happy Paws Pet Spa, Kind Paws Thú y, Cozy Tails Pet Hotel, Good Boy Huấn luyện chó và Paw Market. Cách chia giá theo cân nặng, bật Khách sạn thú cưng để nhận gửi qua đêm theo số chỗ.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-thu-cung-happy-paws", 1200, 675),
    alt: "Trang chủ website Happy Paws Pet Spa trên máy tính với tông kem cam, ảnh chó mèo và nút đặt lịch spa",
  },
  takeaways: [
    "Có mẫu cho **spa & cắt tỉa**, **phòng khám thú y**, **khách sạn thú cưng**, **huấn luyện chó** và **cửa hàng thú cưng**.",
    "Bảng giá tắm, cắt tỉa nên chia theo **cân nặng** và **giống**, vì chó lớn mất nhiều thời gian hơn.",
    "Gửi bé qua đêm thì bật **Khách sạn thú cưng**: khách chọn **số bé**, **ngày gửi**, **ngày đón**. Giá tính theo **bé một đêm**.",
    "Mỗi đêm có **số bé nhận tối đa**. Đêm nào đủ chỗ thì khách không chọn được, bạn không bao giờ nhận quá.",
    "Ô **“Về bé”** để chủ ghi tên, giống, tuổi, ăn uống, thuốc. Bạn đọc trước khi bé đến.",
  ],
  intro: [
    "Chủ chó mèo coi bé như người nhà. Trước khi giao bé cho ai, họ xem kỹ ảnh, giá và cách chăm sóc. Một website spa thú cưng có bảng giá rõ theo cân nặng, ảnh thật và đặt lịch online giúp họ yên tâm, và giúp bạn biết trước hôm nay có bao nhiêu bé, bé to hay nhỏ.",
    "Bài này dùng các mẫu Happy Paws Pet Spa và Kind Paws Thú y ở TP. Hồ Chí Minh, Cozy Tails Pet Hotel, Good Boy Huấn luyện chó và Paw Market ở Hà Nội trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-thu-cung",
      title: "Chọn mẫu theo dịch vụ",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ có sẵn"],
            rows: [
              ["Happy Paws Pet Spa", "Spa, tắm, cắt tỉa", "Tắm & chải lông, Cắt tỉa lông, Dịch vụ lẻ"],
              ["Kind Paws Thú y", "Phòng khám thú y", "Khám & tiêm phòng, Chăm sóc & điều trị"],
              ["Cozy Tails Pet Hotel", "Khách sạn, giữ chó ban ngày", "Lưu trú, Chăm sóc & tắm sấy"],
              ["Good Boy Huấn luyện chó", "Trường huấn luyện", "Lớp nhóm, Huấn luyện riêng"],
              ["Paw Market", "Cửa hàng thú cưng có spa", "Spa & cắt tỉa, kèm cửa hàng"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa-thu-cung"), alt: "Trang chủ website Happy Paws Pet Spa trên điện thoại với tiêu đề Thơm tho, bông xù và thật vui và nút Đặt lịch spa", caption: "Mẫu Happy Paws Pet Spa." } },
        { img: { ...img("trang-chu-website-phong-kham-thu-y"), alt: "Trang chủ website Kind Paws Thú y với ảnh bác sĩ thú y ôm chú chó lông vàng", caption: "Mẫu Kind Paws cho phòng khám thú y." } },
      ],
    },
    {
      id: "bang-gia-thu-cung",
      title: "Bảng giá spa: chia theo cân nặng và giống",
      blocks: [
        { p: "Chó 5kg và chó 25kg tốn công rất khác nhau. Mẫu Happy Paws tách rõ:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Tắm chó nhỏ (dưới 10kg)", "250.000đ", "60 phút"],
              ["Tắm chó lớn (trên 10kg)", "400.000đ", "90 phút"],
              ["Tắm & chải lông mèo", "300.000đ", "60 phút"],
              ["Cắt tỉa trọn gói chó nhỏ", "450.000đ", "120 phút"],
              ["Cắt theo giống", "600.000đ", "150 phút"],
              ["Cắt móng", "60.000đ", "15 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-tam-cat-tia-long"), alt: "Bảng giá spa thú cưng với tắm chó nhỏ dưới 10kg 250.000 đồng, tắm chó lớn 400.000 đồng và gỡ rối chải lông rụng 300.000 đồng", caption: "Giá tắm chia theo cân nặng." } },
        {
          ul: [
            "Ghi **thời gian** đúng với bé to nhất trong nhóm, để lịch không bị dồn.",
            "Dịch vụ nhỏ như cắt móng, vệ sinh răng để trong nhóm **Dịch vụ lẻ**. Khách thêm vào khi đặt tắm.",
            "Có **Làm quen spa cho cún con** 150.000đ, 30 phút: bé con quen tiếng máy sấy trước khi tắm thật.",
            "Thêm thợ cắt tỉa trong mục **Nhân viên** để khách chọn đúng người quen tay với bé.",
          ],
        },
        { p: "Phòng khám thú y thì chia **Khám & tiêm phòng** (khám tổng quát 200.000đ, gói chó mèo con, tiêm phòng hằng năm) và **Chăm sóc & điều trị** (cạo vôi răng, khám da và tai, khám cho thú già). Cách ghi giá và chọn bác sĩ giống bài [website phòng khám](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "khach-san-thu-cung",
      title: "Gửi bé qua đêm: bật Khách sạn thú cưng",
      blocks: [
        { p: "Gửi qua đêm khác với đặt giờ: khách chọn khoảng ngày, và mỗi đêm bạn chỉ có số chuồng, số phòng nhất định. Cách cài:" },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Khách sạn thú cưng**.",
            "Mở mục **Khách sạn thú cưng** trong menu quản lý. Bật **Lưu trú** cho dịch vụ gửi qua đêm.",
            "Nhập **Số bé nhận mỗi đêm**, ví dụ 8. Giá của dịch vụ là giá **một bé một đêm**. Bấm **“Lưu”**.",
          ],
        },
        { p: "Khách mở dịch vụ, chọn **Số bé gửi**, rồi **Ngày gửi** và **Ngày đón**. Mỗi ngày ghi còn bao nhiêu chỗ, ngày đủ chỗ hiện **Hết chỗ**. Tổng tiền tự tính theo số bé nhân số đêm, ghi **thanh toán tại chỗ**. Giờ gửi và đón mặc định khoảng 12:00, hoặc giờ khách hẹn với tiệm." },
        { img: { ...img("chon-ngay-gui-don-thu-cung"), alt: "Bước gửi thú cưng qua đêm với chọn số bé gửi 1, 2, 3 và lịch Ngày gửi, mỗi ngày còn 8 chỗ", caption: "Chọn số bé rồi chọn ngày gửi." } },
        { p: "Khách điền ô **Về bé (tên, giống, tuổi, ăn uống, thuốc…)** rồi bấm **“Đặt chỗ”**. Trong mục **Khách sạn thú cưng**, phần **Trong ngày** cho bạn thấy bé nào **Đến gửi**, bé nào **Đang ở**, bé nào **Về nhà** hôm nay." },
        { img: { ...img("trang-chu-website-khach-san-thu-cung"), alt: "Trang chủ website Cozy Tails Pet Hotel với tiêu đề Bạn đi xa, bé cũng được nghỉ dưỡng và nút Đặt phòng cho bé", caption: "Mẫu Cozy Tails Pet Hotel." } },
        { note: "Dịp Tết và nghỉ lễ khách đặt gửi rất sớm. Hãy nhắc trên trang chủ hoặc Fanpage để khách đặt trước, và cân nhắc tăng số bé nhận mỗi đêm nếu bạn có thêm người trông.", kind: "tip", title: "Mùa cao điểm" },
      ],
    },
    {
      id: "huan-luyen-cho",
      title: "Huấn luyện chó và giữ khách quay lại",
      blocks: [
        { p: "Mẫu **Good Boy** có **Lớp nhóm** (mẫu giáo cho chó con, vâng lời hằng ngày, vượt chướng ngại vật) và **Huấn luyện riêng** (huấn luyện riêng 600.000đ, tư vấn hành vi 900.000đ). Lớp nhóm có lịch cố định thì bật **Lớp nhóm** để giới hạn số chỗ, xem bài [website phòng gym, yoga](lesson:web-gym-yoga)." },
        { img: { ...img("trang-chu-website-huan-luyen-cho"), alt: "Trang chủ website Good Boy Huấn luyện chó với tiêu đề Chó vui, chủ vui và nút Đặt lớp màu cam", caption: "Mẫu Good Boy cho trường huấn luyện chó." } },
        {
          ul: [
            "**Thẻ tích điểm**: tắm đủ 10 lần được tặng một lần.",
            "**Cửa hàng**: bán thức ăn, sữa tắm, đồ chơi ngay trên web. Mục cửa hàng chỉ hiện khi bạn có sản phẩm.",
            "**Thẻ quà tặng** gói 5 lần tắm cho khách quen.",
            "Email nhắc lịch trước giờ hẹn giúp giảm khách quên đến.",
          ],
        },
        { p: "Chi tiết cách cài thẻ tích điểm, cửa hàng và thẻ quà tặng có trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch online cho tiệm thú cưng",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Bảng giá theo cân nặng", "Số chỗ nhận gửi mỗi đêm", "Ảnh thật các bé đã chăm"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn mẫu hợp với tiệm: spa, thú y, khách sạn hoặc huấn luyện, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Chia giá theo cân nặng và giống, ghi đúng thời gian." },
      { name: "Thêm nhân viên", text: "Thêm thợ cắt tỉa hoặc bác sĩ với ảnh và ca làm." },
      { name: "Bật Khách sạn thú cưng", text: "Nếu nhận gửi qua đêm: Cài đặt, Đặt lịch & chính sách, Chức năng thêm. Bật Lưu trú và nhập số bé mỗi đêm." },
      { name: "Thay ảnh", text: "Dùng ảnh thật các bé sau khi tắm, cắt tỉa." },
      { name: "Đặt thử", text: "Đặt thử một lịch tắm và một lần gửi 2 đêm từ điện thoại khác." },
    ],
  },
  faq: [
    { q: "Website spa thú cưng có miễn phí không?", a: "Có. Website, đặt lịch và nhận gửi qua đêm đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Gửi qua đêm tính tiền thế nào?", a: "Giá dịch vụ là giá một bé một đêm. Tổng tự tính theo số bé nhân số đêm, thanh toán tại chỗ." },
    { q: "Có bị nhận quá số chuồng không?", a: "Không. Đêm nào đủ số bé bạn cài thì hiện Hết chỗ, khách không chọn được." },
    { q: "Khách gửi 2 bé cùng lúc được không?", a: "Được. Khách chọn số bé gửi, miễn là các đêm đó còn đủ chỗ." },
    { q: "Làm sao biết bé ăn gì, dị ứng gì?", a: "Khách ghi trong ô Về bé khi đặt: tên, giống, tuổi, ăn uống, thuốc. Bạn xem trước khi bé đến." },
    { q: "Phòng khám thú y dùng mẫu nào?", a: "Mẫu Kind Paws Thú y, với nhóm khám, tiêm phòng và điều trị. Khách chọn bác sĩ khi đặt lịch." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
