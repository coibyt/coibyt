import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 1200, h = 750) => ({ src: `/wiki/web-tinh-nang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "tinh-nang-website-mau-dat-lich-cua-hang",
  lesson: "web-tinh-nang",
  category: "website",
  title: "Website mẫu có những tính năng gì: đặt lịch online, bảng dịch vụ, cửa hàng, ưu đãi và chat với khách",
  metaTitle: "Tính năng website mẫu: đặt lịch, cửa hàng, ưu đãi",
  metaDescription:
    "Mỗi website mẫu VaraaAi có sẵn tính năng đặt lịch online, bảng dịch vụ kèm giá, cửa hàng sản phẩm, trang ưu đãi đếm ngược và chat. Xem từng trang và cách dùng.",
  keyword: "tính năng website mẫu",
  keywords: [
    "website có đặt lịch online",
    "website bán hàng cho tiệm nhỏ",
    "trang ưu đãi có đồng hồ đếm ngược",
    "bảng giá dịch vụ trên website",
    "website tiệm làm đẹp trên điện thoại",
  ],
  excerpt: "Bảy trang có sẵn trong mọi mẫu: trang chủ, dịch vụ, ưu đãi, cửa hàng, đặt lịch, giới thiệu, liên hệ. Bài này đi qua từng trang, khách thấy gì và bạn quản lý ở đâu.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("trang-chu-website-mau-flutter-lash", 1200, 750),
    alt: "Trang chủ website mẫu Flutter Lash Studio với tiêu đề lớn, ảnh nối mi và nút đặt lịch nối mi màu hồng",
  },
  takeaways: [
    "Mọi website mẫu có **7 trang**: Trang chủ, Dịch vụ, Ưu đãi, Cửa hàng, Đặt lịch, Giới thiệu, Liên hệ.",
    "Khách **đặt lịch 24/7**: chọn dịch vụ, chuyên viên, ngày và giờ còn trống. Lịch mới hiện ngay trong trang quản lý của bạn.",
    "**Cửa hàng** có giỏ hàng và đặt hàng, **trang ưu đãi** có giá giảm và đồng hồ đếm ngược.",
    "Website tự chỉnh cho đẹp trên điện thoại, nút **Đặt lịch** luôn ở cuối màn hình.",
    "Mọi chữ, ảnh, giá đều do bạn sửa. Không cần người làm web.",
  ],
  intro: [
    "Trước khi chọn mẫu, nhiều chủ tiệm muốn biết website làm được gì cho mình ngoài việc giới thiệu. Bài này giải thích từng tính năng website mẫu của VaraaAi có sẵn: khách thấy gì, khách bấm vào đâu, và đơn, lịch hẹn của khách đi về chỗ nào để bạn xử lý.",
    "Ảnh trong bài lấy từ mẫu Flutter Lash Studio, một tiệm nối mi ở Hà Nội. Mẫu khác ngành có màu, ảnh và dịch vụ khác, nhưng các trang và cách dùng giống hệt.",
  ],
  sections: [
    {
      id: "trang-chu",
      title: "Trang chủ: ấn tượng đầu tiên và đường vào mọi trang",
      blocks: [
        { p: "Trang chủ là nơi khách tới đầu tiên, từ Google, Facebook hoặc link bạn gửi. Phần đầu trang có dòng tiêu đề lớn, một câu giới thiệu, ảnh của tiệm và hai nút: **đặt lịch** và **xem tất cả dịch vụ**. Dưới đó là giờ mở cửa và các nút Instagram, TikTok, Facebook." },
        { p: "Kéo xuống, khách thấy các nhóm dịch vụ nổi bật, ảnh không gian, đội ngũ, đánh giá của khách cũ, ưu đãi đang chạy và bản đồ chỉ đường. Thanh trên cùng có đủ đường vào bảy trang, nên khách không bao giờ bị lạc." },
        { img: { ...img("website-mau-tren-dien-thoai", 540, 1169), alt: "Website mẫu Flutter Lash Studio trên điện thoại với tiêu đề, nút đặt lịch nối mi và nút Đặt lịch cố định ở cuối màn hình", caption: "Trên điện thoại, nút “Đặt lịch” luôn nằm ở cuối màn hình." } },
        { note: "Dòng tiêu đề nên nói rõ tiệm làm gì và ở đâu, ví dụ “Nối mi tự nhiên ở Cầu Giấy”. Câu đó giúp khách hiểu ngay và giúp Google xếp tiệm bạn đúng chỗ.", kind: "tip", title: "Viết tiêu đề cho cả khách và Google" },
      ],
    },
    {
      id: "trang-dich-vu",
      title: "Trang dịch vụ: bảng giá rõ ràng, mỗi dịch vụ một nút đặt",
      blocks: [
        { p: "Trang Dịch vụ xếp dịch vụ theo nhóm, ví dụ Nối mi, Uốn mi và chân mày. Mỗi dịch vụ có ảnh, tên, một dòng mô tả, **thời gian làm** và **giá**. Nút **“Đặt”** bên cạnh đưa khách thẳng tới bước chọn giờ, dịch vụ đã được chọn sẵn." },
        { img: { ...img("bang-dich-vu-kem-gia-website-mau"), alt: "Trang dịch vụ website mẫu với nhóm Nối mi, từng dịch vụ có ảnh, mô tả, thời gian 90 đến 120 phút, giá và nút Đặt", caption: "Mỗi dịch vụ có ảnh, mô tả, thời gian, giá và nút đặt riêng." } },
        { p: "Mỗi dịch vụ có thể có từ 2 đến 5 ảnh. Khách bấm vào dịch vụ để xem ảnh lớn và đọc mô tả dài hơn. Bạn đổi giá, thời gian, ảnh và thêm hoặc xóa dịch vụ trong trang quản lý, phần **Dịch vụ**. Thay đổi hiện trên website ngay sau khi lưu." },
      ],
    },
    {
      id: "dat-lich-online",
      title: "Đặt lịch online: khách tự chọn giờ, bạn không phải trả lời tin nhắn",
      blocks: [
        { p: "Đây là tính năng quan trọng nhất. Trên trang **Đặt lịch**, khách đi qua bốn bước:" },
        {
          ol: [
            "Chọn một hoặc nhiều dịch vụ, có thể thêm dịch vụ đi kèm trong cùng lịch hẹn.",
            "Chọn chuyên viên, hoặc để “Ai cũng được”.",
            "Chọn ngày và một giờ còn trống. Giờ đã có khách hoặc ngoài giờ mở cửa không hiện ra.",
            "Nhập tên, số điện thoại, ghi chú rồi xác nhận. Tùy cài đặt, khách trả tại tiệm, chuyển khoản hoặc đặt cọc online.",
          ],
        },
        { img: { ...img("dat-lich-online-tren-website-mau"), alt: "Trang đặt lịch website mẫu với danh sách dịch vụ nối mi, giá và nút Đặt lịch màu đen cho từng dịch vụ", caption: "Bước đầu của trang đặt lịch: chọn dịch vụ." } },
        { p: "Lịch mới hiện ngay trong trang quản lý và trong app VaraaAi của bạn. Khách nhận tin xác nhận và tin nhắc trước giờ hẹn, nên ít người quên lịch. Muốn đổi hay hủy, khách tự làm theo đường link trong tin xác nhận, trong giới hạn thời gian bạn cài." },
        { note: "Website chỉ hiện giờ trống theo giờ mở cửa và lịch làm việc của từng nhân viên. Hãy nhập đúng giờ làm trước khi gửi link cho khách, nếu không khách có thể đặt vào lúc tiệm đóng cửa.", kind: "warn", title: "Nhập giờ làm trước" },
        { p: "Chi tiết về cài giờ làm, thời gian nghỉ giữa hai khách và tiền cọc có trong bài [đặt lịch online cho salon](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "cua-hang",
      title: "Cửa hàng sản phẩm: bán thêm mà không cần mở web bán hàng riêng",
      blocks: [
        { p: "Trang **Cửa hàng** bày sản phẩm tiệm bán: serum, dầu dưỡng, bộ chăm sóc tại nhà. Có ô tìm kiếm, sắp xếp, lọc theo nhóm và nhãn **“Đang giảm giá”**. Khách bấm biểu tượng giỏ để thêm sản phẩm rồi đặt hàng, chọn nhận tại tiệm hoặc giao tận nơi." },
        { img: { ...img("cua-hang-san-pham-website-mau"), alt: "Trang cửa hàng website mẫu với ô tìm sản phẩm, bộ lọc và ba sản phẩm chăm sóc mi có giá và nút giỏ hàng", caption: "Cửa hàng có tìm kiếm, bộ lọc và giỏ hàng." } },
        { p: "Đơn hàng mới hiện trong trang quản lý, phần **Đơn hàng**, cùng tên, số điện thoại và cách nhận hàng của khách. Cách thêm sản phẩm và xử lý đơn có trong bài [sản phẩm và đơn hàng](lesson:san-pham-don-hang). Thẻ quà tặng cũng bán được ngay trên website." },
      ],
    },
    {
      id: "trang-uu-dai",
      title: "Trang ưu đãi: giá giảm có hạn và đồng hồ đếm ngược",
      blocks: [
        { p: "Mỗi ưu đãi là một thẻ có ảnh, phần trăm giảm, giá cũ gạch ngang, giá mới và **đồng hồ đếm ngược** tới lúc hết hạn. Khách bấm **“Xem ưu đãi”** để đọc điều kiện và đặt lịch với giá ưu đãi ngay." },
        { img: { ...img("trang-uu-dai-website-mau"), alt: "Trang ưu đãi website mẫu với hai thẻ uốn mi giảm 15 phần trăm và nối mi volume giảm 20 phần trăm, có giá cũ, giá mới và đồng hồ đếm ngược", caption: "Ưu đãi có giá cũ, giá mới và thời gian còn lại." } },
        { p: "Mỗi ưu đãi có đường link riêng, rất hợp để chạy quảng cáo Facebook hoặc gửi cho khách cũ. Khi hết hạn, ưu đãi tự ẩn khỏi website, bạn không phải nhớ tắt." },
      ],
    },
    {
      id: "gioi-thieu-lien-he",
      title: "Giới thiệu, liên hệ, đánh giá và chat",
      blocks: [
        {
          ul: [
            "**Giới thiệu**: câu chuyện của tiệm, đội ngũ có ảnh và chuyên môn từng người, ảnh không gian.",
            "**Liên hệ**: địa chỉ, bản đồ, giờ mở cửa, số điện thoại bấm là gọi, các mạng xã hội.",
            "**Đánh giá**: khách đã làm dịch vụ được mời để lại đánh giá, đánh giá hiện trên trang chủ.",
            "**Nút chat**: hình tròn ở góc phải dưới. Khách nhắn hỏi, tin nhắn về trang quản lý của bạn. Gói Pro có thêm chat AI tự trả lời giá, giờ trống và đặt lịch giúp khách cả khi bạn bận.",
            "**Ba ngôn ngữ**: khách nước ngoài bấm đổi sang tiếng Anh hoặc tiếng Phần Lan.",
          ],
        },
        { p: "Website cũng được làm sẵn cho Google: mỗi trang có tiêu đề và mô tả riêng, ảnh có chú thích, và thông tin tiệm được ghi theo cách Google đọc được. Bạn không cần cài thêm gì." },
      ],
    },
    {
      id: "quan-ly-o-dau",
      title: "Bạn quản lý tất cả ở đâu",
      blocks: [
        { p: "Khi bạn đăng nhập và mở website của mình, thanh dành cho chủ tiệm hiện ở trên cùng. Từ đó bạn đi tới:" },
        {
          table: {
            head: ["Muốn làm", "Vào đâu"],
            rows: [
              ["Sửa chữ, ảnh trên website", "Nút “Sửa website”, chạm vào chỗ có viền vàng"],
              ["Đổi bố cục, bộ màu trang chủ", "Trang quản lý, phần Thiết kế website"],
              ["Thêm dịch vụ, đổi giá", "Trang quản lý, phần Dịch vụ"],
              ["Xem và xếp lịch hẹn", "Trang quản lý, phần Lịch hẹn, hoặc app VaraaAi"],
              ["Thêm sản phẩm, xử lý đơn", "Trang quản lý, phần Sản phẩm và Đơn hàng"],
              ["Tạo ưu đãi", "Trang quản lý, phần Ưu đãi"],
            ],
          },
        },
        { p: "Nếu bạn chưa có website, bài [chọn website mẫu miễn phí](lesson:web-chon-mau) chỉ cách tạo trong 5 phút. Cách sửa bố cục và màu có trong bài [làm website cho salon](lesson:website-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Kiểm tra website trước khi gửi link cho khách",
    lead: "Làm một lần sau khi tạo website, mất khoảng 10 phút.",
    steps: [
      { name: "Mở trang chủ trên điện thoại", text: "Xem tên tiệm, tiêu đề, ảnh đầu trang và số điện thoại đã là của bạn chưa." },
      { name: "Kiểm tra trang Dịch vụ", text: "Đúng giá, đúng thời gian, xóa dịch vụ tiệm không làm." },
      { name: "Đặt thử một lịch", text: "Dùng điện thoại khác đặt một lịch, rồi xem lịch hiện trong trang quản lý chưa." },
      { name: "Xem Cửa hàng và Ưu đãi", text: "Ẩn sản phẩm và ưu đãi của mẫu mà tiệm không bán." },
      { name: "Gửi link cho khách", text: "Dán link vào Facebook, Zalo, Google Maps và in mã QR để ở quầy." },
    ],
  },
  faq: [
    { q: "Khách đặt lịch có phải tải app không?", a: "Không. Khách đặt ngay trên website bằng trình duyệt điện thoại, chỉ cần nhập tên và số điện thoại." },
    { q: "Tôi có tắt được trang Cửa hàng hoặc Ưu đãi không?", a: "Được. Nếu tiệm không bán sản phẩm, bạn ẩn hết sản phẩm, trang sẽ không hiện trên thanh menu." },
    { q: "Có nhận đặt cọc online không?", a: "Có, tùy cài đặt thanh toán của tiệm. Bạn chọn khách trả tại tiệm, chuyển khoản hoặc đặt cọc trước." },
    { q: "Khách nước ngoài có đọc được website không?", a: "Được. Website có tiếng Việt, tiếng Anh và tiếng Phần Lan, khách bấm nút ngôn ngữ ở trên cùng." },
    { q: "Tôi có biết khi có lịch mới không?", a: "Có. Lịch mới hiện ngay trong trang quản lý và app VaraaAi, kèm thông báo trên điện thoại nếu bạn bật." },
  ],
  related: ["web-chon-mau", "dat-lich-online", "san-pham-don-hang"],
};

export default article;
