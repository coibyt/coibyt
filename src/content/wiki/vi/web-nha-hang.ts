import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nha-hang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-nha-hang-quan-cafe-dat-ban",
  lesson: "web-nha-hang",
  category: "website",
  title: "Làm website cho nhà hàng, quán cà phê và karaoke: đặt bàn online theo số người, thực đơn, phòng và gói tiệc",
  metaTitle: "Làm website nhà hàng, quán cà phê có đặt bàn online",
  metaDescription:
    "Hướng dẫn làm website nhà hàng, quán cà phê, karaoke từ mẫu có sẵn: khách đặt bàn theo số người, chọn ngày giờ, nhóm đông gửi yêu cầu, đặt phòng và gói tiệc.",
  keyword: "website nhà hàng",
  keywords: [
    "đặt bàn online nhà hàng",
    "làm website quán cà phê",
    "website karaoke đặt phòng",
    "phần mềm đặt bàn miễn phí",
    "mẫu website nhà hàng đẹp",
    "nhận đặt bàn qua website",
  ],
  excerpt: "Mẫu Olive & Ember Bistro cho nhà hàng, quán cà phê và mẫu Echo Lounge cho karaoke. Cách cài loại bàn, số khách tối đa cùng lúc, nhóm đông cần xác nhận, thực đơn nếm thử, phòng karaoke và gói sinh nhật.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-hang-olive-ember-bistro", 1200, 675),
    alt: "Trang chủ website nhà hàng Olive và Ember Bistro trên máy tính với tông nâu ấm, ảnh món ăn và nút đặt bàn",
  },
  takeaways: [
    "Mẫu **Olive & Ember Bistro** dành cho nhà hàng, bistro, quán cà phê. Mẫu **Echo Lounge Karaoke** dành cho karaoke, lounge, quầy bar.",
    "Khách **đặt bàn theo số người**: chọn loại bàn, số người, ngày, rồi một giờ trống. Giờ đặt cách nhau 30 phút trong giờ mở cửa.",
    "Mỗi loại bàn có **số khách tối đa cùng lúc** và **nhóm lớn nhất đặt thẳng online**. Nhóm đông hơn gửi yêu cầu, bạn xác nhận.",
    "Đặt bàn nên để **giá 0đ**. Thực đơn nếm thử hay gói tiệc thì ghi giá, khách thấy tổng tiền trước khi đặt.",
    "Karaoke có bảng giá **phòng theo giờ** và **gói tiệc sinh nhật**, khách đặt phòng giống đặt lịch.",
  ],
  intro: [
    "Khách đi ăn tối hay họp nhóm bạn thường muốn chắc có bàn trước khi đi. Nếu phải gọi điện giờ cao điểm mà không ai nghe, họ chọn quán khác. Một website nhà hàng có đặt bàn online nhận khách cả lúc bạn đang bận nhất, và cho bạn biết trước tối nay có bao nhiêu khách để chuẩn bị.",
    "Bài này dùng mẫu Olive & Ember Bistro ở Hà Nội và mẫu Echo Lounge Karaoke ở TP. Hồ Chí Minh trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-nha-hang",
      title: "Chọn mẫu: nhà hàng, quán cà phê hay karaoke",
      blocks: [
        { p: "Mẫu **Olive & Ember Bistro** có trang chủ ấm áp, tiêu đề lớn, nút **“Đặt bàn”** và giờ mở cửa ngay đầu trang. Quán cà phê, quán ăn gia đình, quán lẩu nướng đều dùng mẫu này được, chỉ cần đổi ảnh, chữ và các loại bàn." },
        { img: { ...img("trang-chu-website-nha-hang"), alt: "Trang chủ website nhà hàng Olive và Ember Bistro trên điện thoại với tiêu đề Món ngon theo mùa, buổi tối ấm áp và nút Đặt bàn", caption: "Mẫu Olive & Ember Bistro cho nhà hàng và quán cà phê." } },
        { p: "Mẫu **Echo Lounge Karaoke** có nền tối, màu hồng neon, nút **“Đặt phòng”**. Hợp với karaoke, lounge, quầy cocktail, quán có nhạc sống." },
        { img: { ...img("trang-chu-website-karaoke"), alt: "Trang chủ website karaoke Echo Lounge với nền tối, chữ lớn Đêm nay bạn là ca sĩ và nút Đặt phòng màu hồng", caption: "Mẫu Echo Lounge Karaoke." } },
      ],
    },
    {
      id: "loai-ban",
      title: "Các loại bàn: mỗi loại là một dịch vụ đặt bàn",
      blocks: [
        { p: "Trong mẫu nhà hàng, nhóm **Đặt bàn** có ba loại bàn. Mỗi loại là một dịch vụ có chế độ **Đặt bàn**, với ba con số quan trọng:" },
        {
          table: {
            head: ["Loại bàn", "Khách tối đa cùng lúc", "Nhóm lớn nhất đặt online", "Giữ bàn"],
            rows: [
              ["Bàn 2–4 người", "40", "4", "120 phút"],
              ["Bàn lớn (5–10 người)", "20", "10", "150 phút"],
              ["Bàn sân thượng", "16", "6", "120 phút"],
            ],
          },
        },
        { img: { ...img("chon-loai-ban-dat-ban-online"), alt: "Trang đặt lịch nhà hàng với nhóm Đặt bàn gồm bàn 2 đến 4 người, bàn lớn 5 đến 10 người, bàn sân thượng, giá 0 đồng và nút Đặt lịch", caption: "Khách chọn loại bàn trước." } },
        {
          ul: [
            "**Số khách tối đa cùng lúc**: tổng số khách loại bàn này nhận trong cùng một giờ. Khu sân thượng có 16 ghế thì ghi 16.",
            "**Nhóm lớn nhất đặt thẳng online**: nhóm đông hơn số này không đặt thẳng được mà gửi yêu cầu.",
            "**Giữ bàn**: bao lâu thì bàn trống lại cho khách sau. Đây là thời lượng của dịch vụ.",
          ],
        },
        { p: "Các con số này cài trong trang quản lý, mục **Đặt bàn**. Nếu chưa thấy mục này trong menu, vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Đặt bàn**." },
        { note: "Để giá đặt bàn là 0đ nếu bạn không thu tiền trước. Khách thấy đặt bàn miễn phí thì đặt dễ hơn.", kind: "tip", title: "Đặt bàn miễn phí" },
      ],
    },
    {
      id: "khach-dat-ban",
      title: "Khách đặt bàn như thế nào",
      blocks: [
        { p: "Khách chọn loại bàn rồi bấm **“Tiếp tục”**. Màn hình tiếp theo có ba phần:" },
        {
          ol: [
            "**Số người**: bấm 1, 2, 3, 4… tới nhóm lớn nhất được đặt online. Nút **“Nhóm đông hơn”** dành cho nhóm vượt quá số đó.",
            "**Ngày**: Hôm nay, Ngày mai, hoặc các ngày sau.",
            "**Giờ**: các giờ còn chỗ cho nhóm này, mỗi 30 phút trong giờ mở cửa. Giờ đã đủ khách không hiện ra.",
          ],
        },
        { img: { ...img("chon-so-nguoi-ngay-gio-dat-ban"), alt: "Bước đặt bàn 2 đến 4 người với chọn số người 2, ngày thứ 7 12 tháng 12 và các giờ trống từ 10 giờ 30 đến 18 giờ", caption: "Chọn số người, ngày rồi giờ." } },
        { p: "Cuối cùng khách nhập họ tên, email, số điện thoại và ghi chú như **dịp đặc biệt, ghế trẻ em, dị ứng**. Một tài khoản VaraaAi được tạo cùng lúc để khách xem lại và hủy đặt bàn. Khách nhận email xác nhận ngay." },
        { p: "Nhóm đông hơn được gửi đi dưới dạng **yêu cầu**. Khách thấy thông báo nhà hàng sẽ xác nhận sớm. Bạn vào mục **Đặt bàn**, xem yêu cầu ở trạng thái **Chờ xác nhận**, rồi bấm **“Xác nhận”** hoặc **“Từ chối”**. Khách nhận email khi bàn được xác nhận." },
        { note: "Hai khách có thể bấm cùng một giờ cuối cùng. Nếu giờ đó vừa hết chỗ, khách thứ hai được báo chọn giờ khác. Bạn không bao giờ bị nhận quá số khách đã cài.", kind: "info", title: "Không bị nhận quá chỗ" },
      ],
    },
    {
      id: "thuc-don-su-kien",
      title: "Thực đơn nếm thử, sự kiện và quản lý khách đến",
      blocks: [
        { p: "Nhóm **Thực đơn & sự kiện** của mẫu có **thực đơn nếm thử của bếp trưởng** 1.290.000đ mỗi người, bảy món, 180 phút, tối đa 12 khách cùng lúc. Khách đặt giống đặt bàn và thấy tổng tiền theo số người trước khi xác nhận." },
        { img: { ...img("thuc-don-nem-thu-va-dat-ban"), alt: "Trang dịch vụ nhà hàng với các loại bàn giá 0 đồng và tiêu đề nhóm 02 Thực đơn và sự kiện", caption: "Bàn miễn phí và thực đơn có giá trong cùng một trang." } },
        { p: "Bạn tạo thêm sự kiện theo cách này: đêm nhạc sống, tiệc buffet cuối tuần, thực đơn Tết. Mỗi sự kiện là một dịch vụ đặt bàn có giá riêng." },
        { p: "Trong mục **Đặt bàn** của trang quản lý, bạn xem danh sách **Khách đặt bàn** theo ngày, tổng số khách, và đánh dấu **Đã đến**, **Không đến** hoặc **Đã hủy**. Thực đơn để khách xem trước có thể đưa vào trang **Cửa hàng** nếu bạn nhận đặt món mang về, hoặc đăng ảnh thực đơn trong **Tin tức** và **Fanpage**." },
      ],
    },
    {
      id: "karaoke",
      title: "Karaoke và lounge: phòng theo giờ và gói tiệc",
      blocks: [
        { p: "Mẫu Echo Lounge có hai nhóm. **Phòng karaoke**: phòng thường 2 giờ 400.000đ cho tối đa 6 người, phòng VIP 2 giờ 900.000đ cho tối đa 15 người, gói tiệc sinh nhật 2.500.000đ trong 180 phút gồm phòng VIP, bánh kem và trang trí. **Lounge & quầy bar**: đặt bàn lounge, thử cocktail, bàn đêm acoustic." },
        { img: { ...img("bang-gia-phong-karaoke"), alt: "Bảng giá phòng karaoke với phòng thường 2 giờ 400.000 đồng, phòng VIP 2 giờ 900.000 đồng và gói tiệc sinh nhật 2.500.000 đồng", caption: "Bảng giá phòng karaoke và gói tiệc." } },
        { p: "Khách chọn phòng, ngày và giờ giống như đặt lịch ở các ngành khác. Ghi rõ trong mô tả mỗi phòng chứa bao nhiêu người và giá đã gồm gì. Gói sinh nhật nên ghi những gì có sẵn và những gì khách được mang vào." },
        { p: "Hãy tạo **ưu đãi** cho giờ vắng như chiều ngày thường. Ưu đãi có đồng hồ đếm ngược và đường link riêng để gửi khách cũ, xem bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt bàn online cho nhà hàng",
    lead: "Mất khoảng 20 phút.",
    supplies: ["Số ghế của từng khu", "Giờ mở cửa", "Ảnh món ăn và không gian"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Olive & Ember Bistro (hoặc Echo Lounge cho karaoke), bấm Dùng mẫu này." },
      { name: "Bật Đặt bàn", text: "Vào Cài đặt, phần Đặt lịch & chính sách, mục Chức năng thêm, bật Đặt bàn nếu chưa bật." },
      { name: "Cài loại bàn", text: "Mỗi khu là một loại bàn. Nhập số khách tối đa cùng lúc, nhóm lớn nhất đặt online và thời gian giữ bàn." },
      { name: "Nhập giờ mở cửa", text: "Giờ đặt bàn chỉ hiện trong giờ mở cửa, mỗi 30 phút." },
      { name: "Thay ảnh và chữ", text: "Đổi ảnh món ăn, không gian và câu giới thiệu có tên khu vực." },
      { name: "Đặt thử", text: "Đặt một bàn 2 người từ điện thoại khác, rồi xem trong mục Đặt bàn." },
    ],
  },
  faq: [
    { q: "Website nhà hàng có miễn phí không?", a: "Có. Website và đặt bàn online đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Khách đặt nhóm 15 người thì sao?", a: "Nếu nhóm lớn hơn số bạn cho đặt online, khách bấm “Nhóm đông hơn” và gửi yêu cầu. Bạn xác nhận hoặc từ chối trong mục Đặt bàn." },
    { q: "Có bị nhận quá số bàn không?", a: "Không. Mỗi giờ chỉ nhận đến số khách tối đa bạn cài cho loại bàn đó." },
    { q: "Quán cà phê có dùng được không?", a: "Được. Dùng mẫu Olive & Ember, đổi tên các loại bàn và ảnh cho hợp quán." },
    { q: "Khách có phải trả tiền khi đặt bàn không?", a: "Không, nếu bạn để giá 0đ. Thực đơn hay gói tiệc có giá thì khách thấy tổng tiền trước khi đặt." },
    { q: "Khách hủy bàn được không?", a: "Được. Khách có tài khoản VaraaAi tạo cùng lúc khi đặt, vào xem và hủy đặt bàn của mình." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
