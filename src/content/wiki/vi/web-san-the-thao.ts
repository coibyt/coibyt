import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-san-the-thao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-cho-thue-san-the-thao",
  lesson: "web-san-the-thao",
  category: "website",
  title: "Làm website cho thuê sân cầu lông, pickleball, padel và golf 3D: khách chọn giờ, chọn sân, đặt nhiều giờ liền",
  metaTitle: "Làm website cho thuê sân cầu lông, pickleball có đặt sân",
  metaDescription:
    "Hướng dẫn làm website cho thuê sân cầu lông, pickleball, padel từ mẫu có sẵn: thêm từng sân, khách chọn thời lượng, ngày, giờ và sân trống, không bị đặt trùng.",
  keyword: "website cho thuê sân",
  keywords: [
    "đặt sân cầu lông online",
    "đặt sân pickleball",
    "phần mềm quản lý sân cầu lông",
    "website sân padel",
    "đặt phòng golf 3D",
    "lịch sân trống",
  ],
  excerpt: "Mẫu Smash Point Courts cho sân cầu lông, pickleball, padel và Fairway Golf & Padel cho golf 3D. Cách thêm từng sân, bật Đặt theo sân/phòng, để khách đặt 1 đến 4 giờ liền và chọn đúng sân.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-san-the-thao-smash-point", 1200, 675),
    alt: "Trang chủ website Smash Point Courts trên máy tính với nền tối, ảnh sân trong nhà và nút đặt sân màu xanh chanh",
  },
  takeaways: [
    "Mẫu **Smash Point Courts** cho sân cầu lông, pickleball, padel. Mẫu **Fairway Golf & Padel** cho phòng golf 3D và lớp golf.",
    "Mỗi sân là một chỗ riêng trong mục **Sân & phòng**, ví dụ Cầu lông 1, Cầu lông 2. Mỗi sân chỉ nhận **một lượt đặt cùng lúc**.",
    "Khách chọn **thời lượng** (1 đến 4 lượt liền), **ngày**, **giờ bắt đầu**, rồi **sân**. Mỗi giờ hiện còn bao nhiêu sân trống.",
    "Giá trên web là **giá một lượt**. Khách thấy ngay tổng tiền khi chọn 2, 3 hay 4 giờ.",
    "Phòng tiệc, phòng họp hay phòng golf 3D cũng cho thuê theo giờ giống sân.",
  ],
  intro: [
    "Người chơi cầu lông hay pickleball thường hẹn nhau trong nhóm chat rồi mới đi tìm sân. Nếu phải gọi điện hỏi “tối thứ bảy còn sân không”, họ dễ chọn chỗ khác có website cho thuê sân đặt được ngay. Website có lịch sân trống cho họ tự chọn giờ, tự chọn sân, và bạn không còn ghi sổ hay bị đặt trùng.",
    "Bài này dùng mẫu Smash Point Courts ở TP. Hồ Chí Minh và Fairway Golf & Padel ở Hà Nội trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-san",
      title: "Chọn mẫu cho sân thể thao",
      blocks: [
        { p: "Mẫu **Smash Point Courts** có nền tối, màu xanh chanh, tiêu đề lớn “Sân của bạn đã sẵn sàng” và nút **“Đặt sân”**. Hợp với sân cầu lông, pickleball, padel, tennis, bóng bàn, sân bóng mini." },
        { img: { ...img("trang-chu-website-san-cau-long-pickleball"), alt: "Trang chủ website Smash Point Courts trên điện thoại với nhãn Cầu lông, Pickleball, Padel, tiêu đề Sân của bạn đã sẵn sàng và nút Đặt sân", caption: "Mẫu Smash Point Courts." } },
        { p: "Mẫu **Fairway Golf & Padel** sáng hơn, hợp với phòng golf 3D, học golf, câu lạc bộ padel có huấn luyện viên." },
        { img: { ...img("trang-chu-website-golf-padel"), alt: "Trang chủ website Fairway Golf và Padel với tiêu đề Chơi hết mình, bất kể thời tiết và ảnh phòng golf 3D", caption: "Mẫu Fairway Golf & Padel." } },
      ],
    },
    {
      id: "them-san",
      title: "Thêm từng sân và bật Đặt theo sân/phòng",
      blocks: [
        { p: "Mẫu Smash Point có 6 sân và 1 phòng tiệc. Bảng giá chia hai nhóm:" },
        {
          table: {
            head: ["Dịch vụ", "Giá một lượt", "Một lượt", "Đặt được trên"],
            rows: [
              ["Sân cầu lông · 1 giờ", "120.000đ", "60 phút", "Cầu lông 1, 2, 3"],
              ["Sân pickleball · 1 giờ", "180.000đ", "60 phút", "Pickleball 1, 2"],
              ["Sân padel · 90 phút", "400.000đ", "90 phút", "Padel 1"],
              ["Phòng tiệc · 2 giờ", "500.000đ", "120 phút", "Phòng tiệc"],
            ],
          },
        },
        { img: { ...img("chon-loai-san-dat-online"), alt: "Trang đặt lịch Smash Point Courts với nhóm Sân gồm sân cầu lông 120.000 đồng, sân pickleball 180.000 đồng, sân padel 400.000 đồng", caption: "Khách chọn loại sân trước." } },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Sân & phòng**.",
            "Mở mục **Sân & phòng** trong menu quản lý. Ở **Sân / phòng của bạn**, nhập tên từng sân, ví dụ “Sân 1”, chọn loại **Sân** hoặc **Phòng**, bấm **“Thêm”**.",
            "Ở phần **Dịch vụ**, bật **Đặt theo sân/phòng** cho dịch vụ thuê sân.",
            "Nhập **Một lượt** (ví dụ 60 phút) và tích các sân ở **Đặt được trên**. Bấm **“Lưu”**.",
          ],
        },
        { note: "Sân đang sửa hay tạm đóng thì bấm **“Ẩn”**. Khách sẽ không đặt được sân đó cho tới khi bạn bấm **“Hiện”**.", kind: "tip", title: "Tạm đóng một sân" },
      ],
    },
    {
      id: "khach-dat-san",
      title: "Khách đặt sân như thế nào",
      blocks: [
        {
          ol: [
            "**Thời lượng**: 1 h, 2 h, 3 h hoặc 4 h. Mỗi nút ghi luôn tổng tiền, ví dụ 2 h là 360.000đ cho pickleball.",
            "**Ngày**: Hôm nay, Ngày mai hoặc các ngày sau.",
            "**Giờ bắt đầu**: các giờ cách nhau 30 phút. Mỗi giờ ghi còn bao nhiêu sân trống, ví dụ “2 trống”.",
            "**Chọn sân / phòng**: một sân cụ thể, hoặc **“Bất kỳ còn trống”**.",
            "Nhập họ tên, email, số điện thoại, bấm **“Đặt ngay”**. Tổng tiền ghi **thanh toán tại chỗ**.",
          ],
        },
        { img: { ...img("chon-thoi-luong-gio-va-san"), alt: "Bước đặt sân pickleball với chọn thời lượng 1 giờ 180.000 đồng, ngày thứ 7 12 tháng 12 và các giờ bắt đầu từ 5 giờ 30 mỗi giờ còn 2 sân trống", caption: "Chọn thời lượng, ngày rồi giờ bắt đầu." } },
        { p: "Hệ thống chỉ cho đặt khi sân trống trong **toàn bộ** thời gian khách chọn. Hai người cùng bấm một sân một giờ thì người sau được báo chọn giờ hoặc sân khác, nên không bao giờ bị đặt trùng." },
        { p: "Khách đặt xong nhận email xác nhận, và có tài khoản VaraaAi tạo cùng lúc để xem lại hoặc hủy lịch đặt. Nhóm chơi hay đổi giờ vào phút chót, nên hãy đặt **thời hạn hủy** và **chính sách hủy lịch** trong **Cài đặt**, phần **Đặt lịch & chính sách**, ví dụ “hủy trước 6 giờ, quá hạn vui lòng báo sân”. Chính sách này hiện trên trang Dịch vụ của website." },
        { p: "Mô tả mỗi loại sân nên ghi những gì khách hay hỏi: sàn gỗ hay sàn thảm, có cho thuê vợt và bóng không, có phòng thay đồ, chỗ để xe. Ảnh thật của sân lúc có đèn buổi tối giúp khách tin hơn ảnh mẫu." },
        { p: "Trong mục **Sân & phòng**, phần **Lịch theo sân** cho bạn xem từng sân trong ngày: giờ nào có người đặt, ai đặt, sân nào **Trống cả ngày**." },
      ],
    },
    {
      id: "golf-lop-hoc",
      title: "Golf 3D, lớp học và giữ khách chơi đều",
      blocks: [
        { p: "Mẫu Fairway có **Phòng golf 3D** 600.000đ một giờ cho tối đa 4 người, **Học golf với HLV PGA** 900.000đ và **Khóa golf cho người mới** 1.200.000đ. Phòng golf thuê theo giờ như sân. Buổi học với huấn luyện viên thì đặt theo người dạy như đặt lịch bình thường." },
        { img: { ...img("bang-gia-golf-3d-padel"), alt: "Bảng giá Fairway Golf với phòng golf 3D 600.000 đồng, học golf với huấn luyện viên PGA 900.000 đồng và khóa golf cho người mới 1.200.000 đồng", caption: "Thuê phòng và học với huấn luyện viên trong cùng một web." } },
        {
          ul: [
            "Lớp padel hay cầu lông nhóm có lịch cố định thì bật **Lớp nhóm** để giới hạn số chỗ, xem bài [website phòng gym, yoga](lesson:web-gym-yoga).",
            "Bán **gói 10 giờ sân** bằng thẻ quà tặng dùng nhiều lần cho nhóm chơi cố định.",
            "Tạo **ưu đãi giờ vắng**, ví dụ giảm 30% sân buổi trưa ngày thường, có đồng hồ đếm ngược.",
          ],
        },
        { p: "Chi tiết cách cài thẻ quà tặng và ưu đãi có trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt sân online",
    lead: "Mất khoảng 20 phút.",
    supplies: ["Tên và số sân", "Giá thuê mỗi giờ", "Giờ mở cửa"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Smash Point Courts hoặc Fairway Golf & Padel, bấm Dùng mẫu này." },
      { name: "Bật Sân & phòng", text: "Vào Cài đặt, Đặt lịch & chính sách, Chức năng thêm, bật Sân & phòng." },
      { name: "Thêm từng sân", text: "Trong mục Sân & phòng, thêm Sân 1, Sân 2… và phòng nếu có." },
      { name: "Gắn dịch vụ với sân", text: "Bật Đặt theo sân/phòng cho dịch vụ thuê sân, nhập một lượt và chọn các sân." },
      { name: "Nhập giờ mở cửa", text: "Giờ bắt đầu chỉ hiện trong giờ mở cửa." },
      { name: "Đặt thử", text: "Đặt một sân 2 giờ từ điện thoại khác, rồi xem trong Lịch theo sân." },
    ],
  },
  faq: [
    { q: "Website cho thuê sân có miễn phí không?", a: "Có. Website và đặt sân online đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Có bị hai người đặt trùng một sân không?", a: "Không. Mỗi sân chỉ nhận một lượt đặt cùng lúc. Người đặt sau được báo chọn giờ hoặc sân khác." },
    { q: "Khách đặt 2 giờ liền được không?", a: "Được. Khách chọn 1 đến 4 lượt liền nhau và thấy tổng tiền ngay." },
    { q: "Khách có phải trả tiền trước không?", a: "Không. Tổng tiền ghi thanh toán tại chỗ." },
    { q: "Một sân đang sửa thì làm sao?", a: "Bấm Ẩn sân đó trong mục Sân & phòng. Khách không đặt được cho tới khi bạn bấm Hiện." },
    { q: "Cho thuê phòng họp hay phòng tiệc được không?", a: "Được. Thêm phòng với loại Phòng và gắn với dịch vụ thuê phòng, giống sân." },
  ],
  related: ["web-chon-mau", "web-gym-yoga", "web-tinh-nang"],
};

export default article;
