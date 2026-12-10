import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nail/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-tiem-nail-co-dat-lich",
  lesson: "web-nail",
  category: "website",
  title: "Làm website cho tiệm nail có đặt lịch online: bảng giá, ảnh mẫu móng, chọn thợ và dịch vụ kèm theo",
  metaTitle: "Làm website tiệm nail có đặt lịch online, miễn phí",
  metaDescription:
    "Hướng dẫn làm website tiệm nail từ mẫu Pearl Nail Studio: bảng giá sơn gel, nối móng, ảnh mẫu móng, khách chọn thợ, thêm vẽ móng và đặt lịch online.",
  keyword: "website tiệm nail",
  keywords: [
    "làm website cho tiệm nail",
    "bảng giá nail online",
    "đặt lịch làm móng online",
    "mẫu website nail đẹp",
    "website nail có chọn thợ",
    "quản lý lịch hẹn tiệm nail",
  ],
  excerpt: "Từ mẫu Pearl Nail Studio: xếp bảng giá theo nhóm, thêm ảnh mẫu móng thật, cài thời gian từng dịch vụ để lịch không chồng nhau, cho khách chọn thợ và thêm vẽ móng khi đặt.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-nail-pearl-nail-studio", 1200, 675),
    alt: "Trang chủ website tiệm nail Pearl Nail Studio trên máy tính với tông hồng, ảnh làm móng và nút đặt lịch",
  },
  takeaways: [
    "Mẫu **Pearl Nail Studio** có sẵn 12 dịch vụ chia 3 nhóm: **Làm móng tay**, **Nối móng & Vẽ móng**, **Làm chân & Spa**. Bạn chỉ cần đổi giá và ảnh.",
    "Ghi **đúng thời gian** từng dịch vụ (sơn gel 60 phút, nối móng 120 phút) để website chỉ mở giờ trống thật.",
    "Khách đặt **dịch vụ chính kèm dịch vụ thêm** như vẽ móng trong một lịch hẹn, thấy tổng tiền ngay.",
    "Khách **chọn thợ quen** hoặc chọn **“Bất kỳ ai còn trống”** để có nhiều giờ hơn.",
    "Ảnh móng thật do tiệm làm là thứ giúp khách quyết định nhanh nhất. Thay ảnh mẫu càng sớm càng tốt.",
  ],
  intro: [
    "Khách đi làm móng thường xem ảnh trước rồi mới chọn tiệm. Họ muốn biết giá sơn gel, giá nối móng, tiệm có thợ nào và còn giờ trống không, tất cả trên điện thoại. Một website tiệm nail tốt trả lời đủ những câu đó, rồi để khách tự đặt lịch mà không cần nhắn tin hỏi qua lại.",
    "Bài này dùng mẫu [Pearl Nail Studio](/website) trong thư viện website mẫu của VaraaAi, một tiệm nail ở Sài Gòn, để chỉ từng việc cần làm cho tiệm của bạn. Nếu bạn chưa tạo website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "trang-chu-tiem-nail",
      title: "Trang chủ: nói rõ tiệm làm gì trong một câu",
      blocks: [
        { p: "Đầu trang chủ mẫu có một dòng nhỏ liệt kê dịch vụ chính (Sơn gel · Nối móng · Vẽ móng · Làm chân), dòng tiêu đề lớn, một câu giới thiệu và hai nút **“Đặt lịch ngay”** và **“Xem tất cả dịch vụ”**. Bên dưới là giờ mở cửa và các mạng xã hội." },
        { img: { ...img("trang-chu-website-tiem-nail"), alt: "Trang chủ website tiệm nail Pearl Nail Studio trên điện thoại với tiêu đề Bộ móng khiến bạn ngắm mãi, nút Đặt lịch ngay và giờ mở cửa", caption: "Trang chủ mẫu trên điện thoại." } },
        { p: "Hãy sửa câu giới thiệu để có **tên khu vực** và **thế mạnh** của tiệm, ví dụ “Tiệm nail ở Phú Nhuận, chuyên nối móng và vẽ móng cô dâu”. Khách đọc là biết có hợp không, và Google cũng hiểu tiệm bạn ở đâu, làm gì." },
        { p: "Kéo xuống, trang chủ có dải nhóm dịch vụ chạy ngang và **Bảng giá dịch vụ** rút gọn. Mỗi dòng có ảnh nhỏ, tên, thời gian và giá. Khách bấm **“Xem tất cả dịch vụ”** để mở đủ bảng giá." },
        { img: { ...img("anh-mau-mong-tren-trang-chu"), alt: "Phần Bảng giá dịch vụ trên trang chủ tiệm nail với nhóm Làm móng tay, sơn gel tay 250.000 đồng và manicure kiểu Nga 320.000 đồng", caption: "Bảng giá rút gọn trên trang chủ." } },
      ],
    },
    {
      id: "bang-gia-nail",
      title: "Bảng giá nail: chia nhóm, ghi giá và thời gian",
      blocks: [
        { p: "Mẫu chia dịch vụ thành ba nhóm. Đây là cách khách nail quen tìm, bạn nên giữ cách chia này và chỉ đổi tên, giá:" },
        {
          table: {
            head: ["Nhóm", "Dịch vụ trong mẫu", "Thời gian"],
            rows: [
              ["Làm móng tay", "Sơn gel tay, manicure kiểu Nga, sơn French, móng tráng gương", "60–75 phút"],
              ["Nối móng & Vẽ móng", "Nối móng gel, nối móng ombre, vẽ móng tối giản, móng cô dâu 3D", "30–150 phút"],
              ["Làm chân & Spa", "Chăm sóc chân spa, sơn gel chân, chăm sóc chân chuyên sâu, ủ paraffin tay", "20–75 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nail"), alt: "Trang Dịch vụ của tiệm nail với manicure kiểu Nga 320.000 đồng, sơn French 280.000 đồng, móng tráng gương 350.000 đồng, mỗi dịch vụ có ảnh và nút Đặt", caption: "Trang Dịch vụ: ảnh, mô tả, thời gian, giá và nút Đặt." } },
        { p: "Trong trang quản lý, phần **Dịch vụ**, bấm vào từng dịch vụ để sửa tên, mô tả, giá, **thời gian làm** và ảnh. Mô tả nên trả lời câu khách hay hỏi: có làm da không, có dũa form không, giữ được bao lâu. Ví dụ mẫu ghi “Dũa form, làm da và sơn gel màu tùy chọn. Bền 3 tuần.”" },
        { note: "Thời gian làm quyết định giờ trống trên website. Nếu nối móng thật ra mất 2 tiếng mà bạn ghi 60 phút, website sẽ nhận khách tiếp theo khi thợ còn đang làm. Ghi theo thời gian của thợ chậm nhất trong tiệm.", kind: "warn", title: "Ghi thời gian thật" },
        { p: "Muốn giữ vài phút dọn bàn giữa hai khách, hãy cài **thời gian nghỉ sau dịch vụ** trong dịch vụ đó. Cách cài có trong bài [quản lý dịch vụ](lesson:dich-vu)." },
      ],
    },
    {
      id: "anh-mau-mong",
      title: "Ảnh mẫu móng: thay ảnh mẫu bằng ảnh tiệm làm",
      blocks: [
        { p: "Mỗi dịch vụ có từ 2 đến 5 ảnh. Khách bấm vào dịch vụ là thấy ảnh lớn lướt ngang. Ảnh trong mẫu đẹp nhưng không phải tay nghề của tiệm bạn. Khách quay lại tiệm mà làm không giống ảnh thì dễ thất vọng." },
        { img: { ...img("nhom-dich-vu-noi-mong-ve-mong"), alt: "Nhóm dịch vụ số 02 Nối móng và Vẽ móng trên website với nối móng gel 550.000 đồng thời gian 120 phút", caption: "Nhóm Nối móng & Vẽ móng: nơi ảnh thật có tác dụng nhất." } },
        {
          ul: [
            "Chụp ngay sau khi làm xong, dưới ánh sáng ban ngày hoặc đèn trắng, nền trơn.",
            "Chụp cận bộ móng, thấy rõ form và đường viền da.",
            "Mỗi dịch vụ một ảnh đại diện rõ nhất làm ảnh đầu tiên.",
            "Hỏi khách trước khi đăng ảnh tay của họ.",
          ],
        },
        { p: "Ảnh nhóm **Nối móng & Vẽ móng** nên thay trước, vì đây là dịch vụ khách chọn theo mẫu nhiều nhất và có giá cao nhất." },
      ],
    },
    {
      id: "dat-lich-nail",
      title: "Khách đặt lịch nail trên website như thế nào",
      blocks: [
        { p: "Trên trang **Đặt lịch**, khách tìm hoặc lướt dịch vụ theo nhóm, bấm vào dịch vụ để chọn. Chọn được nhiều dịch vụ một lúc: thanh tím ở cuối màn hình ghi **“Đã chọn 2 dịch vụ”** kèm tổng tiền, rồi nút **“Tiếp tục”**." },
        { img: { ...img("chon-dich-vu-dat-lich-nail"), alt: "Trang đặt lịch tiệm nail với sơn gel tay đã được đánh dấu chọn và thanh Đã chọn 2 dịch vụ 350.000 đồng cùng nút Tiếp tục", caption: "Bước 1: chọn một hoặc nhiều dịch vụ." } },
        { p: "Ở bước sau, dịch vụ chính hiện ở trên cùng, dịch vụ thêm nằm trong mục **“Dịch vụ đã chọn thêm”**. Ví dụ sơn gel tay 250.000đ cộng vẽ móng tối giản 100.000đ, tổng 350.000đ. Thời gian của cả hai được cộng lại để giữ đủ giờ cho thợ." },
        { img: { ...img("dich-vu-kem-them-khi-dat-lich"), alt: "Bước Dịch vụ của bạn với sơn gel tay 250.000 đồng 60 phút và dịch vụ chọn thêm vẽ móng tối giản 30 phút 100.000 đồng", caption: "Dịch vụ chính và dịch vụ thêm trong cùng một lịch hẹn." } },
        { p: "Tiếp theo khách **chọn thợ**: bấm ảnh thợ quen, hoặc **“Bất kỳ ai còn trống”** để thấy nhiều giờ hơn. Rồi chọn ngày trên lịch tháng và một giờ còn trống, nhập tên và số điện thoại, bấm **“Xác nhận đặt lịch”**." },
        { img: { ...img("chon-ngay-gio-dat-lich-nail"), alt: "Bước Chọn nhân viên với ba lựa chọn Bất kỳ ai còn trống, Linh, Mai và bước Chọn ngày với lịch tháng 12 năm 2026", caption: "Chọn thợ rồi chọn ngày, giờ trống hiện ngay bên dưới." } },
        { p: "Nếu ngày khách muốn đã kín, khách bấm **“Vào danh sách chờ”**. Khi có người hủy, tiệm biết ngay ai đang chờ. Khách cũng nhập được mã giảm giá ở ô **“Áp dụng”** nếu tiệm đang chạy ưu đãi." },
      ],
    },
    {
      id: "tho-va-gio-lam",
      title: "Thợ nail và giờ làm",
      blocks: [
        { p: "Mỗi thợ có ảnh, tên và danh sách dịch vụ họ làm. Thợ chỉ làm sơn gel thì không hiện khi khách chọn nối móng. Giờ làm của từng thợ quyết định giờ trống trên website, nên hãy nhập đủ ngày nghỉ và ca làm trước khi gửi link cho khách." },
        { p: "Cách thêm thợ, gán dịch vụ và cài ca làm có trong bài [nhân viên](lesson:nhan-vien) và bài [giờ mở cửa](lesson:gio-mo-cua). Khách quen thường đặt lại đúng thợ cũ, nên ảnh thợ rõ mặt, cười tươi giúp khách nhận ra ngay." },
        { note: "Với dịch vụ dài như móng cô dâu 3D (150 phút), bạn có thể yêu cầu **đặt cọc** để tránh khách đặt rồi không đến. Tiền cọc cài riêng trong từng dịch vụ.", kind: "tip", title: "Cọc cho dịch vụ dài" },
      ],
    },
    {
      id: "ban-them-cho-tiem-nail",
      title: "Bán thêm: sản phẩm, thẻ quà tặng và ưu đãi",
      blocks: [
        {
          ul: [
            "**Cửa hàng**: dầu dưỡng móng, kem tay, bộ dũa mang về. Khách đặt trên web, nhận khi đến làm móng. Xem bài [sản phẩm và đơn hàng](lesson:san-pham-don-hang).",
            "**Thẻ quà tặng**: khách mua tặng bạn bè dịp sinh nhật, 8/3, 20/10. Xem bài [thẻ quà tặng cho salon](lesson:the-qua-tang-salon).",
            "**Ưu đãi**: ví dụ giảm 15% sơn gel chân ngày thường. Ưu đãi có đồng hồ đếm ngược và tự ẩn khi hết hạn.",
            "**Thẻ tích điểm**: khách làm 5 lần tặng 1 lần sơn gel. Xem bài [thẻ tích điểm](lesson:the-tich-diem).",
          ],
        },
        { p: "Những thứ này đã có sẵn trong mẫu. Tiệm không bán sản phẩm thì ẩn hết sản phẩm, trang Cửa hàng sẽ tự biến khỏi menu." },
      ],
    },
  ],
  howTo: {
    title: "Biến mẫu Pearl Nail Studio thành website tiệm bạn",
    lead: "Làm trên điện thoại, mất khoảng 30 phút.",
    supplies: ["Bảng giá hiện tại của tiệm", "5 đến 10 ảnh móng thật", "Ảnh từng thợ", "Giờ làm của từng thợ"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Trong thư viện website, chọn Pearl Nail Studio, bấm Dùng mẫu này và nhập tên tiệm." },
      { name: "Sửa trang chủ", text: "Bấm Sửa website, đổi câu giới thiệu có tên khu vực, đổi số điện thoại và địa chỉ." },
      { name: "Sửa bảng giá", text: "Trong phần Dịch vụ, đổi giá và thời gian từng dịch vụ, xóa dịch vụ tiệm không làm." },
      { name: "Thay ảnh", text: "Thay ảnh nhóm Nối móng & Vẽ móng trước, rồi đến các nhóm khác." },
      { name: "Thêm thợ và giờ làm", text: "Thêm từng thợ, gán dịch vụ họ làm, nhập ca làm và ngày nghỉ." },
      { name: "Đặt thử", text: "Đặt một lịch sơn gel kèm vẽ móng từ điện thoại khác, xem lịch hiện trong trang quản lý." },
    ],
  },
  faq: [
    { q: "Website tiệm nail có tốn phí không?", a: "Website, đặt lịch, cửa hàng và thẻ quà tặng đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Khách có chọn được thợ không?", a: "Có. Khách bấm ảnh thợ, hoặc chọn “Bất kỳ ai còn trống” để có nhiều giờ hơn." },
    { q: "Một khách làm cả tay và chân thì đặt thế nào?", a: "Khách chọn nhiều dịch vụ trong một lần đặt. Website cộng giá và thời gian, giữ đủ giờ cho thợ." },
    { q: "Tôi có phải dùng ảnh trong mẫu không?", a: "Không. Ảnh mẫu chỉ để website đẹp ngay từ đầu. Nên thay bằng ảnh móng tiệm làm càng sớm càng tốt." },
    { q: "Giá trên website khác giá tại tiệm thì sao?", a: "Khách sẽ thắc mắc khi thanh toán. Mỗi lần đổi giá ở tiệm, hãy sửa luôn trong phần Dịch vụ, website cập nhật ngay." },
    { q: "Website có tiếng Anh cho khách nước ngoài không?", a: "Có. Khách bấm nút ngôn ngữ ở trên cùng để đọc tiếng Anh hoặc tiếng Phần Lan." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "dat-lich-online"],
};

export default article;
