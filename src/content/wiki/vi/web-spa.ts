import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-spa/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-spa-massage-co-dat-lich",
  lesson: "web-spa",
  category: "website",
  title: "Làm website cho spa, massage và gội đầu dưỡng sinh: bảng giá liệu trình, mỹ phẩm, ưu đãi và đặt lịch online",
  metaTitle: "Làm website spa, massage có đặt lịch online miễn phí",
  metaDescription:
    "Hướng dẫn làm website spa và massage từ mẫu Lumière Spa, Kumo Head Spa: bảng giá liệu trình, chăm sóc da, bán mỹ phẩm, thẻ quà tặng, ưu đãi và đặt lịch online.",
  keyword: "website spa",
  keywords: [
    "làm website spa massage",
    "website gội đầu dưỡng sinh",
    "bảng giá spa online",
    "đặt lịch spa online",
    "bán mỹ phẩm trên website spa",
    "thẻ quà tặng spa",
  ],
  excerpt: "Ba mẫu cho spa: Lumière Spa (massage, chăm sóc da, trang điểm), Kumo Head Spa (gội đầu dưỡng sinh) và Sen Vàng (massage Thái, Việt). Cách viết bảng giá liệu trình, bán mỹ phẩm, thẻ quà tặng và ưu đãi giờ vắng.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-lumiere-ha-noi", 1200, 675),
    alt: "Trang chủ website spa Lumière Spa và Skin Hà Nội trên máy tính với tông hồng nhạt, ảnh khách thư giãn và nút đặt lịch",
  },
  takeaways: [
    "Ngành spa có ba mẫu: **Lumière Spa & Skin** (massage, chăm sóc da, trang điểm), **Kumo Head Spa** (gội đầu dưỡng sinh) và **Sen Vàng** (massage Thái và Việt).",
    "Khách spa mua **cảm giác thư giãn**. Ảnh không gian, mô tả từng bước của liệu trình và thời gian rõ ràng quan trọng hơn chữ quảng cáo.",
    "Ghi **thời gian thật** của liệu trình, cộng thời gian dọn phòng, để phòng và chuyên viên không bị đặt chồng.",
    "**Cửa hàng mỹ phẩm** và **thẻ quà tặng** có sẵn trong mẫu, rất hợp với spa.",
    "**Ưu đãi có đồng hồ đếm ngược** giúp lấp giờ vắng ban ngày.",
  ],
  intro: [
    "Người tìm spa thường đã mệt và muốn được chăm sóc. Họ chọn nơi có không gian dễ chịu, liệu trình rõ ràng và đặt được giờ ngay, không phải nhắn tin chờ trả lời. Một website spa tốt cho khách cảm giác đó từ trang đầu, rồi để khách tự chọn liệu trình, chuyên viên và giờ hẹn.",
    "Bài này dùng các mẫu spa trong thư viện [website mẫu](/website) của VaraaAi, chủ yếu là Lumière Spa & Skin ở Hà Nội và Kumo Head Spa ở Đà Nẵng. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-spa",
      title: "Chọn mẫu spa phù hợp",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ"],
            rows: [
              ["Lumière Spa & Skin", "Spa, chăm sóc da, spa có trang điểm", "Spa & Massage; Chăm sóc da mặt; Trang điểm"],
              ["Kumo Head Spa", "Gội đầu dưỡng sinh, chăm sóc da đầu", "Gội đầu dưỡng sinh; Chăm sóc da đầu; Thư giãn cơ thể"],
              ["Sen Vàng Massage", "Tiệm massage Thái, massage Việt, bấm huyệt", "Massage Thái; Massage Việt; Chân & massage đôi"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa"), alt: "Trang chủ website spa Lumière trên điện thoại với tiêu đề Một giờ cho riêng bạn, nhẹ nhàng và rạng rỡ cùng nút Đặt lịch ngay", caption: "Mẫu Lumière Spa & Skin: nhẹ nhàng, nhiều khoảng trắng." } },
        { img: { ...img("trang-chu-website-goi-dau-duong-sinh"), alt: "Trang chủ website gội đầu dưỡng sinh Kumo Head Spa với ảnh lớn khách nằm gội đầu dưới dòng nước, tông xanh lá", caption: "Mẫu Kumo Head Spa cho tiệm gội đầu dưỡng sinh." } },
        { p: "Tiệm vừa gội đầu dưỡng sinh vừa massage có thể dùng Kumo rồi thêm nhóm massage, hoặc dùng Lumière rồi thêm nhóm gội đầu. Chọn mẫu có nhóm dịch vụ chính của bạn, phần còn lại thêm sau." },
      ],
    },
    {
      id: "bang-gia-lieu-trinh",
      title: "Bảng giá liệu trình: tên, thời gian, giá và mô tả từng bước",
      blocks: [
        { p: "Mẫu Lumière có massage thư giãn toàn thân 450.000đ trong 60 phút, massage tinh dầu 500.000đ, massage đá nóng 750.000đ trong 75 phút, chăm sóc da cấp ẩm 550.000đ trong 60 phút. Mẫu Kumo có gội dưỡng sinh đặc trưng 199.000đ trong 60 phút và gội dưỡng sinh nước chảy 259.000đ trong 75 phút. Đổi các con số này thành giá của tiệm bạn trong phần **Dịch vụ**." },
        { img: { ...img("bang-gia-massage-cham-soc-da"), alt: "Bảng giá spa trên website với massage thư giãn toàn thân 450.000 đồng, massage tinh dầu 500.000 đồng, massage đá nóng 750.000 đồng và nút Đặt", caption: "Nhóm Spa & Massage của mẫu Lumière." } },
        { p: "Mô tả liệu trình là chỗ khác biệt giữa spa này với spa khác. Hãy viết ngắn, theo thứ tự khách sẽ trải qua:" },
        {
          ol: [
            "Ngâm chân thảo dược và trà chào.",
            "Massage lưng, vai gáy với tinh dầu sả chanh.",
            "Massage chân và tay.",
            "Đắp khăn nóng, nghỉ 10 phút với trà gừng.",
          ],
        },
        { p: "Khách đọc là hình dung được buổi spa, và biết thời gian dài như vậy là vì sao." },
        { note: "Phòng cần dọn và thay khăn giữa hai khách. Hãy cài **thời gian nghỉ sau dịch vụ** khoảng 10 đến 15 phút, website sẽ tự để trống khoảng đó. Cách cài có trong bài [quản lý dịch vụ](lesson:dich-vu).", kind: "warn", title: "Đừng quên giờ dọn phòng" },
        { p: "Liệu trình cho hai người, như massage cặp đôi, nên ghi rõ trong mô tả là giá cho hai khách và cần hai chuyên viên cùng lúc. Với liệu trình dài hoặc đắt, bật **đặt cọc** để giữ chỗ chắc hơn." },
      ],
    },
    {
      id: "my-pham-spa",
      title: "Bán mỹ phẩm và sản phẩm chăm sóc tại nhà",
      blocks: [
        { p: "Khách vừa được chăm sóc da thường muốn mua sản phẩm tiệm dùng. Trang **Cửa hàng** của mẫu Lumière có sẵn dầu massage, serum vitamin C, son, hộp quà, chia nhóm, có tìm kiếm, nhãn **Đang giảm giá** và giỏ hàng." },
        { img: { ...img("cua-hang-my-pham-spa"), alt: "Trang cửa hàng của spa Lumière với mục Lựa chọn của chuyên viên gồm dầu massage 420.000 đồng và serum Vitamin C 650.000 đồng", caption: "Cửa hàng mỹ phẩm: khách đặt online, nhận tại tiệm hoặc giao tận nơi." } },
        { p: "Đưa lên những sản phẩm tiệm thật sự bán, có ảnh thật và giá đúng. Mô tả nên nói hợp với loại da nào và dùng thế nào. Đơn hàng mới hiện trong trang quản lý, cách xử lý có trong bài [sản phẩm và đơn hàng](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "qua-tang-uu-dai",
      title: "Thẻ quà tặng và ưu đãi giờ vắng",
      blocks: [
        { p: "Spa là món quà được tặng nhiều nhất trong các dịp sinh nhật, 8/3, 20/10 và Tết. **Thẻ quà tặng** gắn với một liệu trình, có mức giảm theo phần trăm, số ngày hiệu lực và số lần dùng. Thẻ là một tấm ảnh có mã QR gửi qua email, tiệm kiểm tra mã khi khách đến. Cách bật và bán thẻ có trong bài [thẻ quà tặng cho salon](lesson:the-qua-tang-salon)." },
        { p: "Spa thường vắng vào buổi sáng ngày thường và đông vào cuối tuần. Trang **Ưu đãi** giúp lấp giờ vắng: mỗi ưu đãi có ảnh, phần trăm giảm, giá cũ gạch ngang, giá mới và đồng hồ đếm ngược." },
        { img: { ...img("uu-dai-spa-co-dong-ho-dem-nguoc"), alt: "Thẻ ưu đãi massage tinh dầu giảm 20 phần trăm với giá 400.000 đồng thay vì 500.000 đồng và đồng hồ đếm ngược thời gian còn lại", caption: "Ưu đãi có giá mới, giá cũ và thời gian còn lại." } },
        { p: "Mỗi ưu đãi có đường link riêng để gửi qua Zalo, Facebook hoặc chạy quảng cáo. Hết hạn, ưu đãi tự ẩn khỏi website." },
      ],
    },
    {
      id: "chuyen-vien-va-dat-lich",
      title: "Chuyên viên, giờ làm và cách khách đặt lịch",
      blocks: [
        { p: "Khách đặt lịch spa giống như ở các ngành khác: chọn một hoặc nhiều liệu trình, chọn chuyên viên hoặc **“Bất kỳ ai còn trống”**, chọn ngày và giờ, nhập tên, số điện thoại rồi xác nhận. Các bước có ảnh chụp trong bài [website tiệm nail](lesson:web-nail)." },
        {
          ul: [
            "Gán đúng liệu trình cho từng chuyên viên. Người chỉ làm massage thì không hiện khi khách chọn chăm sóc da.",
            "Nhập ca làm và ngày nghỉ của từng người, website chỉ mở giờ khi có người làm. Xem bài [nhân viên](lesson:nhan-vien).",
            "Ghi chú của khách, như bị đau vai hay đang mang thai, hiện trong lịch hẹn để chuyên viên chuẩn bị trước.",
            "Khách nhận tin xác nhận và tin nhắc trước giờ hẹn.",
          ],
        },
        { note: "Liệu trình massage bầu, bấm huyệt chuyên sâu hay chăm sóc da có lấy mụn nên ghi trong mô tả những trường hợp cần hỏi ý kiến bác sĩ trước. Khách thấy tiệm cẩn thận thì tin hơn.", kind: "info", title: "Ghi lưu ý sức khỏe" },
      ],
    },
  ],
  howTo: {
    title: "Làm website spa từ mẫu có sẵn",
    lead: "Mất khoảng 30 đến 45 phút.",
    supplies: ["Danh sách liệu trình, giá, thời gian", "Ảnh không gian spa", "Danh sách mỹ phẩm đang bán"],
    steps: [
      { name: "Chọn mẫu", text: "Chọn Lumière Spa & Skin, Kumo Head Spa hoặc Sen Vàng Massage theo dịch vụ chính của tiệm, bấm Dùng mẫu này." },
      { name: "Sửa liệu trình", text: "Đổi tên, giá, thời gian và viết mô tả từng bước cho mỗi liệu trình." },
      { name: "Cài giờ dọn phòng", text: "Thêm thời gian nghỉ sau dịch vụ 10 đến 15 phút cho các liệu trình." },
      { name: "Thay ảnh", text: "Thay ảnh đầu trang và ảnh liệu trình bằng ảnh phòng spa thật." },
      { name: "Thêm sản phẩm và thẻ quà tặng", text: "Đưa mỹ phẩm tiệm bán lên Cửa hàng và bật thẻ quà tặng." },
      { name: "Tạo một ưu đãi", text: "Tạo ưu đãi giờ vắng, gửi link cho khách cũ." },
    ],
  },
  faq: [
    { q: "Website spa có miễn phí không?", a: "Có. Website, đặt lịch, cửa hàng và thẻ quà tặng đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Tiệm gội đầu dưỡng sinh nên dùng mẫu nào?", a: "Mẫu Kumo Head Spa, đã có nhóm gội đầu dưỡng sinh, chăm sóc da đầu và thư giãn cơ thể." },
    { q: "Làm sao để hai khách không bị đặt cùng một phòng?", a: "Ghi đúng thời gian liệu trình, cài thời gian dọn phòng, và gán liệu trình cho đúng chuyên viên theo ca làm." },
    { q: "Spa có bán thẻ liệu trình nhiều buổi được không?", a: "Được. Tạo thẻ quà tặng cho liệu trình đó với số lần dùng, ví dụ 5 lần trong 90 ngày. Mỗi lần khách đến, tiệm kiểm tra mã trên thẻ." },
    { q: "Khách nước ngoài có đặt được không?", a: "Được. Website có tiếng Anh và tiếng Phần Lan, khách bấm nút ngôn ngữ ở trên cùng." },
    { q: "Ưu đãi hết hạn có phải tự tắt không?", a: "Không. Ưu đãi tự ẩn khỏi website khi hết thời gian." },
  ],
  related: ["web-chon-mau", "web-nail", "the-qua-tang-salon"],
};

export default article;
