import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-phong-kham/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-phong-kham-nha-khoa-dat-lich",
  lesson: "web-phong-kham",
  category: "website",
  title: "Làm website cho phòng khám, nha khoa, da liễu và vật lý trị liệu: bảng giá rõ ràng, chọn bác sĩ, đặt lịch khám online",
  metaTitle: "Làm website phòng khám, nha khoa có đặt lịch khám online",
  metaDescription:
    "Hướng dẫn làm website phòng khám, nha khoa, da liễu, vật lý trị liệu từ mẫu có sẵn: bảng giá theo chuyên khoa, giới thiệu bác sĩ, bệnh nhân tự đặt lịch khám.",
  keyword: "website phòng khám",
  keywords: [
    "website nha khoa",
    "đặt lịch khám online",
    "mẫu website phòng khám đẹp",
    "phần mềm đặt lịch phòng khám",
    "website da liễu",
    "website vật lý trị liệu",
  ],
  excerpt: "Bốn mẫu cho ngành y: Bright Smile Dental (nha khoa), Phòng khám Nordlys (đa khoa), Clarity Skin Clinic (da liễu) và Motion Physio (vật lý trị liệu). Cách chia chuyên khoa, ghi giá khám, giới thiệu bác sĩ và nhận lịch khám online.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-khoa-bright-smile-dental", 1200, 675),
    alt: "Trang chủ website nha khoa Bright Smile Dental trên máy tính với tông xanh ngọc, ảnh phòng khám và nút đặt lịch khám",
  },
  takeaways: [
    "Có bốn mẫu: **Bright Smile Dental** (nha khoa), **Phòng khám Nordlys** (đa khoa), **Clarity Skin Clinic** (da liễu) và **Motion Physio** (vật lý trị liệu).",
    "Chia dịch vụ theo **chuyên khoa** hoặc **nhóm điều trị**, ghi giá khám và thời gian mỗi lượt để lịch không bị chồng.",
    "Bệnh nhân **chọn bác sĩ** hoặc “Bất kỳ ai còn trống”, rồi chọn ngày giờ. Mỗi bác sĩ chỉ hiện giờ trống của chính mình.",
    "Ca điều trị dài như implant hay veneer nên bắt đầu bằng **lượt tư vấn giá thấp**, rồi hẹn điều trị sau.",
    "Website giới thiệu và nhận lịch hẹn. **Không** lưu hồ sơ bệnh án, nên đừng hỏi thông tin bệnh trong ghi chú đặt lịch.",
  ],
  intro: [
    "Bệnh nhân thường tìm phòng khám trên Google rồi muốn biết ngay ba điều: khám ở đâu, giá bao nhiêu, hôm nay còn giờ không. Một website phòng khám có bảng giá rõ ràng và đặt lịch online trả lời cả ba, và bớt cho lễ tân những cuộc gọi chỉ để hỏi giờ.",
    "Bài này dùng các mẫu nha khoa Bright Smile Dental ở Hà Nội, Phòng khám Nordlys ở Đà Nẵng, Clarity Skin Clinic và Motion Physio ở TP. Hồ Chí Minh trong thư viện [website mẫu](/website) của VaraaAi. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-phong-kham",
      title: "Chọn mẫu phù hợp với phòng khám",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ có sẵn"],
            rows: [
              ["Bright Smile Dental", "Nha khoa, chỉnh nha", "Khám & vệ sinh răng, Nha khoa thẩm mỹ, Điều trị & implant"],
              ["Phòng khám Nordlys", "Đa khoa, phòng khám gia đình", "Khám tổng quát, Chuyên khoa"],
              ["Clarity Skin Clinic", "Da liễu, thẩm mỹ y khoa", "Khám & tư vấn, Laser & trẻ hóa, Chăm sóc da y khoa"],
              ["Motion Physio", "Vật lý trị liệu, phục hồi chức năng", "Vật lý trị liệu, Phục hồi chức năng"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-nha-khoa"), alt: "Trang chủ website nha khoa Bright Smile Dental trên điện thoại với tiêu đề Răng khỏe, tự tin cười và nút Đặt lịch khám", caption: "Mẫu Bright Smile Dental cho nha khoa." } },
        { p: "Màu và bố cục của bốn mẫu đều sáng, gọn, tạo cảm giác sạch sẽ, tin cậy. Nút chính ghi **“Đặt lịch khám”** hoặc **“Đặt lịch trị liệu”** thay vì “Đặt lịch” chung chung." },
        { img: { ...img("trang-chu-website-phong-kham"), alt: "Trang chủ website Phòng khám Nordlys với nhãn Đa khoa, Chuyên khoa, tiêu đề Có bác sĩ khi bạn cần và nút Đặt lịch khám", caption: "Mẫu Phòng khám Nordlys cho đa khoa." } },
      ],
    },
    {
      id: "bang-gia",
      title: "Bảng giá: chia theo chuyên khoa, ghi rõ giá và thời gian",
      blocks: [
        { p: "Bệnh nhân rất ngại hỏi giá. Ghi giá khám ngay trên web giúp họ yên tâm đặt lịch. Mẫu nha khoa có sẵn ví dụ:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Khám răng tổng quát", "200.000đ", "30 phút"],
              ["Cạo vôi & đánh bóng", "350.000đ", "45 phút"],
              ["Khám răng trẻ em", "150.000đ", "30 phút"],
              ["Tẩy trắng răng tại phòng khám", "2.500.000đ", "75 phút"],
              ["Tư vấn cấy implant", "100.000đ", "45 phút"],
              ["Tái khám niềng răng", "300.000đ", "30 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nha-khoa"), alt: "Bảng giá dịch vụ nha khoa trên điện thoại với khám răng tổng quát 200.000 đồng, cạo vôi 350.000 đồng và khám răng trẻ em 150.000 đồng", caption: "Mỗi dịch vụ có ảnh, mô tả, giá và thời gian." } },
        {
          ul: [
            "**Thời gian** là thời gian giữ ghế hoặc phòng khám. Ghi đúng để lịch không chồng nhau.",
            "Điều trị có giá thay đổi theo từng ca (implant, niềng răng, veneer) thì đặt một **lượt tư vấn** giá thấp. Báo giá chi tiết sau khi bác sĩ khám.",
            "Ghi trong mô tả những gì đã gồm trong giá, ví dụ “đã gồm chụp X-quang” hay “chưa gồm thuốc”.",
          ],
        },
        { p: "Phòng khám đa khoa chia theo **chuyên khoa**: Tai Mũi Họng, Sản phụ khoa, Nhi khoa, Khám mắt. Mỗi chuyên khoa là một dịch vụ, gắn với đúng bác sĩ phụ trách." },
        { img: { ...img("chuyen-khoa-phong-kham-tren-website"), alt: "Trang dịch vụ Phòng khám Nordlys với khám nội tổng quát 200.000 đồng, gói khám sức khỏe 1.200.000 đồng và nhóm Chuyên khoa", caption: "Khám tổng quát và các chuyên khoa." } },
      ],
    },
    {
      id: "bac-si",
      title: "Giới thiệu bác sĩ và cho bệnh nhân chọn bác sĩ",
      blocks: [
        { p: "Bệnh nhân hay quay lại đúng bác sĩ đã khám cho mình. Trong trang quản lý, mục **Nhân viên**, thêm từng bác sĩ với ảnh, chức danh (ví dụ “BS. Trần Mai”), các dịch vụ bác sĩ đó làm và lịch làm việc." },
        { img: { ...img("chon-bac-si-dat-lich-kham"), alt: "Bước đặt lịch khám răng tổng quát với phần Chọn nhân viên gồm Bất kỳ ai còn trống, BS. Trần Mai, BS. Minh Khôi và lịch tháng 12", caption: "Bệnh nhân chọn bác sĩ rồi chọn ngày." } },
        {
          ol: [
            "Bệnh nhân chọn dịch vụ, bấm **“Tiếp tục”**.",
            "Ở **“Chọn nhân viên”**, chọn một bác sĩ hoặc **“Bất kỳ ai còn trống”**.",
            "Chọn ngày trên lịch. Chỉ những giờ bác sĩ đó còn trống mới hiện ra.",
            "Nhập họ tên, số điện thoại, email, rồi bấm **“Xác nhận đặt lịch”**. Bệnh nhân nhận email xác nhận và lời nhắc trước giờ khám.",
          ],
        },
        { note: "Ô ghi chú khi đặt lịch chỉ nên dùng cho những việc như “cần chỗ đỗ xe lăn” hay “đi cùng con nhỏ”. Đừng yêu cầu bệnh nhân kể bệnh sử hay tình trạng bệnh qua website. Những thông tin đó hỏi trực tiếp khi khám.", kind: "warn", title: "Không hỏi thông tin bệnh qua web" },
      ],
    },
    {
      id: "da-lieu-vat-ly-tri-lieu",
      title: "Da liễu và vật lý trị liệu: liệu trình nhiều buổi",
      blocks: [
        { p: "Mẫu **Clarity Skin Clinic** chia ba nhóm: **Khám & tư vấn** (khám da với bác sĩ 300.000đ, điều trị mụn, điều trị nám), **Laser & trẻ hóa** (laser toning, lăn kim) và **Chăm sóc da y khoa** (cấp ẩm, chăm sóc sau điều trị). Đặt **khám da với bác sĩ** lên đầu để bệnh nhân mới bắt đầu từ đó." },
        { p: "Mẫu **Motion Physio** tách **lần đầu** (60 phút, 500.000đ) và **tái khám** (45 phút, 400.000đ). Lần đầu dài hơn vì cần đánh giá. Thêm các dịch vụ như chấn thương thể thao, phục hồi sau phẫu thuật, tập thăng bằng cho người lớn tuổi." },
        { img: { ...img("trang-chu-website-vat-ly-tri-lieu"), alt: "Trang chủ website vật lý trị liệu Motion Physio với nền xanh đậm, tiêu đề Trở lại với những gì bạn yêu thích và nút Đặt lịch trị liệu", caption: "Mẫu Motion Physio cho vật lý trị liệu." } },
        { p: "Liệu trình nhiều buổi có thể bán bằng **thẻ quà tặng** dùng nhiều lần: ví dụ gói 5 buổi trị liệu giảm 10%. Bệnh nhân mua trên web, nhận thẻ có mã QR, mỗi lần đến phòng khám quét một lần. Xem cách cài trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
        { p: "Bật **danh sách chờ** để khi có người hủy lịch, bệnh nhân đang chờ được báo ngay. Với phòng khám đông, việc này lấp được nhiều giờ trống." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch khám online cho phòng khám",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Danh sách dịch vụ và giá khám", "Tên, ảnh và lịch làm việc của bác sĩ", "Giờ mở cửa"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn mẫu hợp với chuyên ngành: nha khoa, đa khoa, da liễu hoặc vật lý trị liệu, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên, giá và thời gian từng dịch vụ. Điều trị có giá thay đổi thì đặt một lượt tư vấn." },
      { name: "Thêm bác sĩ", text: "Vào Nhân viên, thêm từng bác sĩ với ảnh, chức danh, dịch vụ phụ trách và ca làm." },
      { name: "Nhập giờ mở cửa", text: "Giờ khám online chỉ hiện trong giờ mở cửa và ca của bác sĩ." },
      { name: "Thay ảnh và chữ", text: "Đổi ảnh phòng khám, đội ngũ và câu giới thiệu có tên thành phố." },
      { name: "Đặt thử", text: "Đặt một lịch khám từ điện thoại khác, xem lịch hiện trong trang quản lý và email xác nhận." },
    ],
  },
  faq: [
    { q: "Website phòng khám có miễn phí không?", a: "Có. Website và đặt lịch khám online đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Có lưu hồ sơ bệnh án trên website được không?", a: "Không. Website dùng để giới thiệu phòng khám và nhận lịch hẹn. Hồ sơ bệnh án nên lưu ở phần mềm chuyên dụng của phòng khám." },
    { q: "Bệnh nhân có chọn được bác sĩ không?", a: "Được. Bệnh nhân chọn một bác sĩ hoặc “Bất kỳ ai còn trống”. Chỉ giờ trống của bác sĩ đó mới hiện ra." },
    { q: "Ca implant hay niềng răng giá khác nhau thì ghi giá thế nào?", a: "Ghi một lượt tư vấn giá thấp. Bác sĩ báo giá chi tiết sau khi khám." },
    { q: "Bệnh nhân hủy lịch thì sao?", a: "Bệnh nhân hủy được qua email xác nhận. Nếu bật danh sách chờ, người đang chờ được báo có giờ trống." },
    { q: "Có nhắc bệnh nhân trước giờ khám không?", a: "Có. Bệnh nhân nhận email xác nhận khi đặt và email nhắc trước giờ khám." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nha-hang"],
};

export default article;
