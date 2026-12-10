import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-dao-tao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-trung-tam-dao-tao-day-hoc",
  lesson: "web-dao-tao",
  category: "website",
  title: "Làm website cho học viện làm đẹp, trung tâm dạy nghề và trung tâm ngoại ngữ: học thử, kiểm tra trình độ, lớp nhóm và gói khóa học",
  metaTitle: "Làm website trung tâm đào tạo, học viện, trung tâm ngoại ngữ",
  metaDescription:
    "Hướng dẫn làm website trung tâm đào tạo và trung tâm ngoại ngữ từ mẫu có sẵn: học viên đặt học thử, kiểm tra trình độ, giữ chỗ lớp nhóm, học 1 kèm 1, mua gói.",
  keyword: "website trung tâm đào tạo",
  keywords: [
    "website trung tâm ngoại ngữ",
    "website học viện làm đẹp",
    "đăng ký khóa học online",
    "website dạy nghề nail",
    "đặt lịch học thử",
    "phần mềm quản lý lớp học",
  ],
  excerpt: "Hai mẫu cho ngành đào tạo: Bella Beauty Academy (học nail, nối mi, chăm sóc da) ở TP. Hồ Chí Minh và Lingo Bridge Language Center ở Hà Nội. Cách làm bảng giá khóa học, buổi học thử, kiểm tra trình độ miễn phí, bật Lớp nhóm có giới hạn chỗ và bán gói nhiều buổi.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-hoc-vien-lam-dep-bella", 1200, 675),
    alt: "Trang chủ website Bella Beauty Academy trên máy tính với tiêu đề Học nghề làm đẹp, sống được bằng nghề và nút Đăng ký khóa học",
  },
  takeaways: [
    "Có mẫu cho **học viện làm đẹp, dạy nghề** (Bella Beauty Academy) và **trung tâm ngoại ngữ, gia sư** (Lingo Bridge).",
    "Đưa một bước nhỏ lên đầu: **buổi học thử** giá thấp hoặc **kiểm tra trình độ miễn phí**. Người mới dễ bấm đặt hơn là đăng ký cả khóa.",
    "Hai mẫu đặt theo kiểu thường: học viên **chọn khóa, chọn giảng viên rồi chọn ngày giờ**. Hợp với học 1 kèm 1 và lịch linh hoạt.",
    "Lớp khai giảng theo lịch cố định thì bật **Lớp nhóm**: mỗi buổi có **số chỗ**, hết chỗ thì học viên vào **danh sách chờ**.",
    "Gói nhiều buổi bán bằng **thẻ quà tặng dùng nhiều lần**, có mã QR để quét mỗi buổi học.",
  ],
  intro: [
    "Người muốn học nghề nail hay học tiếng Anh thường so sánh vài nơi trước khi đóng tiền. Một website trung tâm đào tạo tốt trả lời ngay ba câu họ hay hỏi: học gì, học bao lâu, bao nhiêu tiền. Sau đó cho họ một bước nhỏ để bắt đầu, như buổi học thử hay bài kiểm tra trình độ, đặt được ngay trên điện thoại.",
    "Bài này dùng hai mẫu trong thư viện [website mẫu](/website) của VaraaAi: Bella Beauty Academy ở TP. Hồ Chí Minh và Lingo Bridge Language Center ở Hà Nội. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-dao-tao",
      title: "Chọn mẫu theo kiểu trung tâm",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Kiểu trang chủ"],
            rows: [
              ["Bella Beauty Academy", "Học viện làm đẹp, dạy nghề nail, nối mi, spa, workshop ngắn", "Nền mận đậm, chữ lớn, nút vàng Đăng ký khóa học"],
              ["Lingo Bridge Language Center", "Trung tâm ngoại ngữ, gia sư, lớp trẻ em, câu lạc bộ nói", "Sáng, nút cam, mời kiểm tra trình độ miễn phí"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-hoc-vien-lam-dep"), alt: "Trang chủ website Bella Beauty Academy trên điện thoại với tiêu đề Học nghề làm đẹp, sống được bằng nghề và nút Đăng ký khóa học", caption: "Mẫu Bella Beauty Academy." } },
        { p: "Trang chủ Bella nói rõ học viên được gì: lớp nhỏ, thực hành trên mẫu thật, có chứng chỉ, và mời bắt đầu bằng một buổi học thử. Nút chính ghi **“Đăng ký khóa học”**, nút phụ **“Xem tất cả dịch vụ”**." },
        { img: { ...img("trang-chu-website-trung-tam-ngoai-ngu"), alt: "Trang chủ website Lingo Bridge trên điện thoại với tiêu đề Tự tin nói ngoại ngữ và nút Đặt lịch kiểm tra miễn phí", caption: "Mẫu Lingo Bridge Language Center." } },
        { p: "Mẫu Lingo Bridge đặt nút **“Đặt lịch kiểm tra miễn phí”** ngay dưới tiêu đề. Với trung tâm ngoại ngữ, đây là cách tốt nhất để có số điện thoại của người đang tìm lớp. Bạn đổi câu tiêu đề cho đúng học viên của mình, ví dụ “Luyện IELTS 6.5 trong 3 tháng” hay “Học nghề nail, ra nghề sau 5 buổi”." },
      ],
    },
    {
      id: "bang-gia-khoa-hoc",
      title: "Bảng giá khóa học: ghi rõ số buổi, thời lượng và học gì",
      blocks: [
        { p: "Mẫu Bella chia khóa học thành ba nhóm: **Khóa học nail**, **Khóa học nối mi** và **Chăm sóc da & kinh doanh**." },
        {
          table: {
            head: ["Khóa học", "Học phí", "Thời gian"],
            rows: [
              ["Nail cơ bản (5 buổi)", "6.500.000đ", "360 phút"],
              ["Lớp vẽ móng nâng cao", "3.500.000đ", "300 phút"],
              ["Khóa đắp gel", "5.000.000đ", "360 phút"],
              ["Nối mi classic", "5.500.000đ", "360 phút"],
              ["Nâng cao mi volume", "4.500.000đ", "300 phút"],
              ["Khóa chăm sóc da mặt", "5.000.000đ", "360 phút"],
              ["Mở tiệm của riêng bạn", "2.000.000đ", "180 phút"],
              ["Học thử", "100.000đ", "120 phút"],
            ],
          },
        },
        { img: { ...img("khoa-hoc-nail-noi-mi-va-gia"), alt: "Bảng giá khóa học nail của Bella Beauty Academy với Nail cơ bản 5 buổi 6.500.000 đồng, Lớp vẽ móng nâng cao và Khóa đắp gel", caption: "Nhóm Khóa học nail." } },
        {
          ul: [
            "Ghi **số buổi** ngay trong tên, như “Nail cơ bản (5 buổi)”. Thời gian của dịch vụ là thời lượng một buổi học trên lịch.",
            "Mô tả ngắn nói **học viên làm được gì** sau khóa, ví dụ “Làm móng, sơn gel và vệ sinh dụng cụ từ con số 0”.",
            "Khóa nâng cao ghi rõ **ai nên học**, như “cho người đã biết nối mi”.",
            "Một khóa ngắn về kinh doanh, như “Mở tiệm của riêng bạn”, giúp học viên thấy đường ra nghề.",
          ],
        },
        { img: { ...img("buoi-hoc-thu-va-khoa-kinh-doanh"), alt: "Danh sách khóa học Bella với Mở tiệm của riêng bạn 2.000.000 đồng, Học thử 100.000 đồng và chính sách đổi khóa khi báo trước 3 ngày", caption: "Buổi học thử 100.000đ và chính sách hủy lịch." } },
        { p: "Dưới bảng giá có ô **Chính sách hủy lịch**. Mẫu Bella ghi: đổi sang khóa khác miễn phí nếu báo trước 3 ngày. Bạn sửa câu này theo quy định của trung tâm mình, vì học viên hay hỏi điều này trước khi đóng tiền." },
      ],
    },
    {
      id: "hoc-thu-kiem-tra-trinh-do",
      title: "Học thử và kiểm tra trình độ: bước đầu tiên của học viên",
      blocks: [
        { p: "Ít ai đóng 6 triệu cho một khóa nghề khi chưa gặp giảng viên. Vì vậy cả hai mẫu đều có một dịch vụ nhỏ để bắt đầu:" },
        {
          ul: [
            "Bella có **Học thử** 100.000đ, hai tiếng thực hành để xem nghề có hợp không.",
            "Lingo Bridge có nhóm **Tư vấn & kiểm tra** với **Kiểm tra trình độ** (bài viết và nói) và **Tư vấn lộ trình**, cả hai 0đ, mỗi buổi 30 phút.",
          ],
        },
        { img: { ...img("kiem-tra-trinh-do-mien-phi"), alt: "Nhóm Tư vấn và kiểm tra của Lingo Bridge với Kiểm tra trình độ 0 đồng và Tư vấn lộ trình 0 đồng, mỗi buổi 30 phút", caption: "Kiểm tra trình độ và tư vấn miễn phí." } },
        { p: "Học viên đặt buổi này như đặt lịch salon: chọn dịch vụ, bấm **“Tiếp tục”**, chọn người phụ trách hoặc **“Bất kỳ ai còn trống”**, chọn ngày rồi giờ và bấm **“Xác nhận đặt lịch”**. Bạn nhận lịch hẹn kèm số điện thoại và email. Sau buổi kiểm tra, bạn đã biết trình độ của họ và có thể mời vào đúng lớp." },
        { note: "Dịch vụ 0đ vẫn nên có giới hạn thời gian và người phụ trách rõ ràng, như Thu Hà, tư vấn học tập của Lingo Bridge. Học viên biết sẽ gặp ai thì ít bỏ hẹn hơn. Email nhắc lịch trước 24 giờ và 2 giờ cũng giúp họ nhớ.", kind: "tip", title: "Buổi miễn phí vẫn cần nghiêm túc" },
      ],
    },
    {
      id: "lop-nhom-va-1-kem-1",
      title: "Lớp nhóm nhỏ và học 1 kèm 1",
      blocks: [
        { p: "Mẫu Lingo Bridge có nhóm **Khóa học & buổi học** với giá theo từng buổi:" },
        {
          table: {
            head: ["Buổi học", "Giá", "Thời gian"],
            rows: [
              ["Lớp nhóm nhỏ (tối đa 8 học viên)", "250.000đ", "90 phút"],
              ["Học 1 kèm 1", "450.000đ", "60 phút"],
              ["Tiếng Anh trẻ em (5–10 tuổi)", "200.000đ", "60 phút"],
              ["Học online", "350.000đ", "60 phút"],
              ["Câu lạc bộ nói", "100.000đ", "60 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-lop-nhom-va-hoc-1-kem-1"), alt: "Bảng giá Lingo Bridge với Lớp nhóm nhỏ 250.000 đồng 90 phút, Học 1 kèm 1 450.000 đồng và Tiếng Anh trẻ em", caption: "Lớp nhóm nhỏ và học 1 kèm 1." } },
        { p: "Học 1 kèm 1 và học online nên để đặt theo giáo viên. Học viên chọn **Cô Mai Anh** (IELTS 8.5) hay **Thầy James** (bản ngữ) rồi chọn giờ còn trống của người đó. Thêm giáo viên trong mục **Nhân viên** với ảnh, tên, chức danh và ca dạy." },
        { img: { ...img("chon-giang-vien-dat-khoa-hoc"), alt: "Bước đặt khóa Nail cơ bản 6.500.000 đồng với phần Chọn nhân viên gồm Bất kỳ ai còn trống và giảng viên Lê Hà Na", caption: "Chọn giảng viên rồi chọn ngày." } },
        { p: "Ở mẫu Bella, mỗi khóa gắn với giảng viên dạy khóa đó. Khóa nail chỉ hiện chị Lê Hà Na, giảng viên nail chính. Khóa nối mi hiện giảng viên nối mi. Học viên không chọn nhầm người." },
        { p: "Lưu ý: trong hai mẫu, “Lớp nhóm nhỏ” vẫn đặt theo kiểu thường. Câu “tối đa 8 học viên” chỉ là mô tả, hệ thống chưa đếm chỗ. Nếu bạn muốn giới hạn chỗ thật, hãy bật Lớp nhóm như phần dưới." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Lớp khai giảng theo lịch: bật Lớp nhóm để giới hạn chỗ",
      blocks: [
        { p: "Lớp giao tiếp tối thứ ba và thứ năm cho 8 người, hay lớp nail khai giảng sáng thứ bảy cho 6 học viên, nên dùng **Lớp nhóm**:" },
        {
          ol: [
            "Vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Lớp nhóm**.",
            "Mở mục **Lớp nhóm** trong menu quản lý. Bật **Lớp nhóm** cho dịch vụ dạy theo lớp, ví dụ Lớp nhóm nhỏ.",
            "Nhập **Số chỗ mỗi buổi**, ví dụ 8.",
            "Ở **Lịch hằng tuần**, bấm **“Thêm giờ học”** cho từng buổi: thứ, giờ, giáo viên. Bấm **“Lưu”**.",
          ],
        },
        { p: "Học viên mở lớp sẽ thấy **“Chọn buổi học”** với các buổi trong 2 tuần tới, mỗi buổi ghi **“Còn N chỗ”**. Họ chọn **Số chỗ** (đăng ký một mình hay cùng bạn), nhập thông tin rồi bấm **“Giữ chỗ”**. Lớp có thể ghi **“Thanh toán tại lớp”**." },
        { p: "Buổi đã đủ người hiện **“Hết chỗ · Chờ”**. Học viên bấm **“Vào danh sách chờ”**. Có người hủy, hệ thống email cho người đang chờ ngay, ai đặt trước được chỗ. Trong mục Lớp nhóm, bạn xem được từng buổi có bao nhiêu người và ai đang chờ." },
        { note: "Kiểm tra trình độ, tư vấn, học 1 kèm 1 vẫn để đặt theo giáo viên. Lớp nhóm chỉ dành cho lớp có giờ cố định và nhiều học viên cùng học. Hai cách chạy song song trên cùng một website.", kind: "tip", title: "Không cần bật Lớp nhóm cho mọi thứ" },
        { p: "Cách đặt theo lớp giống hệt phòng tập yoga. Xem thêm ví dụ trong bài [website phòng gym, yoga, lớp học](lesson:web-gym-yoga)." },
      ],
    },
    {
      id: "goi-khoa-hoc-cua-hang",
      title: "Gói nhiều buổi, ưu đãi và bán tài liệu học",
      blocks: [
        { p: "Trung tâm ngoại ngữ hay bán gói, ví dụ 10 buổi 1 kèm 1. Trên website, bạn tạo **thẻ quà tặng dùng nhiều lần**: gắn với dịch vụ Học 1 kèm 1, giảm theo phần trăm, số lần dùng 10, hạn dùng 90 ngày. Học viên mua trên web, nhận thẻ có mã QR. Mỗi buổi đến học, bạn quét mã một lần. Phụ huynh cũng có thể mua thẻ tặng con." },
        {
          ul: [
            "**Ưu đãi** có đồng hồ đếm ngược cho đợt khai giảng, ví dụ giảm 10% khi đăng ký trước ngày 15.",
            "**Mã giảm giá** cho học viên cũ giới thiệu bạn bè, hay cho nhóm đăng ký cùng nhau.",
            "**Thẻ tích điểm** cho câu lạc bộ nói: đến đủ số buổi được một buổi miễn phí.",
          ],
        },
        { p: "Cả hai mẫu đều có cửa hàng nhỏ. Lingo Bridge bán **Tài liệu học** như sách và flashcard. Học viện làm đẹp có thể bán bộ dụng cụ cho học viên mới. Menu Cửa hàng chỉ hiện khi bạn có sản phẩm." },
        { img: { ...img("cua-hang-sach-hoc-tieng-anh"), alt: "Cửa hàng trên website Lingo Bridge với danh mục Tài liệu học, sách và flashcard trong mục Lựa chọn của chuyên viên", caption: "Bán sách và tài liệu học trên cùng website." } },
        { p: "Cách cài thẻ quà tặng, ưu đãi, mã giảm giá và cửa hàng có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Nếu bạn dạy workshop ngắn hay chụp ảnh, xem thêm bài [website studio ảnh, workshop, tư vấn](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đăng ký học online cho trung tâm",
    lead: "Mất khoảng 30 đến 45 phút.",
    supplies: ["Danh sách khóa học, số buổi và học phí", "Tên, ảnh và chuyên môn của giảng viên", "Lịch khai giảng hoặc lịch lớp hằng tuần"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Bella Beauty Academy cho dạy nghề hoặc Lingo Bridge cho ngoại ngữ, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên khóa, ghi số buổi, học phí, thời lượng mỗi buổi và học viên làm được gì sau khóa." },
      { name: "Thêm buổi đầu tiên", text: "Tạo một buổi học thử giá thấp hoặc kiểm tra trình độ miễn phí, đặt nút chính trỏ tới đó." },
      { name: "Thêm giảng viên", text: "Vào Nhân viên, thêm ảnh, tên, chức danh, ca dạy và gắn với khóa họ dạy." },
      { name: "Bật Lớp nhóm cho lớp cố định", text: "Vào Cài đặt, Đặt lịch & chính sách, Chức năng thêm, bật Lớp nhóm. Nhập số chỗ và lịch hằng tuần." },
      { name: "Tạo gói nhiều buổi", text: "Tạo thẻ quà tặng dùng nhiều lần cho dịch vụ, có giảm giá và hạn dùng." },
    ],
  },
  faq: [
    { q: "Website trung tâm đào tạo có miễn phí không?", a: "Có. Website, đặt lịch và lớp nhóm đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Khóa học nhiều buổi thì đặt thế nào?", a: "Hai mẫu để học viên đặt buổi đầu tiên trên lịch, thời lượng là một buổi học. Các buổi sau bạn sắp với học viên, hoặc dùng Lớp nhóm có lịch hằng tuần để học viên tự giữ chỗ từng buổi." },
    { q: "Lớp đầy thì sao?", a: "Nếu bật Lớp nhóm, buổi đó hiện Hết chỗ và học viên vào danh sách chờ. Có người hủy, người chờ được email báo ngay." },
    { q: "Làm sao bán gói 10 buổi?", a: "Tạo thẻ quà tặng dùng 10 lần cho dịch vụ, có phần trăm giảm và hạn dùng. Mỗi buổi học viên đến, bạn quét mã QR trên thẻ." },
    { q: "Buổi kiểm tra trình độ để giá 0đ được không?", a: "Được. Mẫu Lingo Bridge có Kiểm tra trình độ và Tư vấn lộ trình đều 0đ. Học viên vẫn chọn giờ và để lại số điện thoại, email." },
    { q: "Có bán sách, dụng cụ học trên website được không?", a: "Được. Thêm sản phẩm trong kho hàng, menu Cửa hàng sẽ hiện trên website." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-gym-yoga", "web-studio"],
};

export default article;
