import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an-quan-ly/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "tao-du-an-nhap-lo-moi-sales-bat-dong-san",
  lesson: "web-du-an-quan-ly",
  category: "website",
  title: "Tạo dự án bất động sản trên VaraaAi Estate: nhập bảng hàng từ Excel, vẽ sơ đồ phân lô, cài chính sách giá và mời sales",
  metaTitle: "Tạo dự án bất động sản: nhập bảng hàng, vẽ sơ đồ, mời sales",
  metaDescription:
    "Hướng dẫn chủ đầu tư tạo dự án trên VaraaAi Estate: nhập bảng hàng từ Excel, vẽ sơ đồ phân lô trên ảnh mặt bằng, cài tiền cọc, chiết khấu và mời sales, kế toán.",
  keyword: "tạo dự án bất động sản",
  keywords: [
    "nhập bảng hàng dự án",
    "vẽ sơ đồ phân lô",
    "quản lý sales dự án bất động sản",
    "chính sách bán hàng dự án",
    "khóa lô ngoại giao",
  ],
  excerpt: "Từng bước dựng một dự án thật: tạo dự án, điền thông tin và chính sách bán hàng, dán bảng hàng từ Excel, vẽ các dãy lô lên ảnh mặt bằng, gửi link mời cho sales và kế toán, mở bán theo phân khu.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("varaaai-estate-tao-du-an-mo-ban", 1200, 675),
    alt: "Trang giới thiệu VaraaAi Estate trên máy tính với tiêu đề Một hệ thống cho cả ngày mở bán và nút Dùng thử miễn phí 14 ngày",
  },
  takeaways: [
    "Chỉ cần tên dự án là tạo được. Mỗi dự án mới có **14 ngày Pro** miễn phí, hết hạn vẫn dùng gói Miễn phí, dữ liệu không mất.",
    "Trang quản lý có 5 thẻ: **Thông tin**, **Bảng hàng**, **Sơ đồ**, **Thành viên**, **Gói**.",
    "Bảng hàng dán thẳng từ Excel theo 8 cột: mã lô, phân khu, diện tích, mặt tiền, chiều sâu, hướng, giá, lô góc.",
    "Sơ đồ vẽ trên ảnh mặt bằng của bạn: kéo chuột qua cả một dãy, hệ thống tự chia đều thành từng lô theo mã.",
    "Sales, kế toán vào dự án bằng **link mời**. Lô ngoại giao, mở khóa phân khu và điều chỉnh giá làm ngay trên giỏ hàng với vai trò Chủ đầu tư.",
  ],
  intro: [
    "Bài này dành cho chủ đầu tư hoặc đơn vị phân phối muốn tạo dự án bất động sản của mình trên VaraaAi Estate, để khách, sales và kế toán cùng dùng một giỏ hàng trực tuyến. Mọi bước làm được trên máy tính, phần lớn làm được cả trên điện thoại.",
    "Nếu chưa xem giỏ hàng chạy thế nào, hãy đọc trước bài [phần mềm giỏ hàng dự án bất động sản](lesson:web-du-an) và thử dự án mẫu Marlowe Riverside. Công ty môi giới bán hàng nhiều chủ thì xem bài [website công ty môi giới](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "tao-du-an",
      title: "Đăng nhập và tạo dự án",
      blocks: [
        { p: "Mở trang [VaraaAi Estate](/estate), bấm **Dùng thử miễn phí 14 ngày**. Bạn đến trang **Dự án của tôi**. Chưa đăng nhập thì trang chỉ có hai nút **Đăng nhập** và **Tạo tài khoản**. Dùng chung tài khoản VaraaAi, không cần tài khoản riêng." },
        { img: { ...img("trang-gioi-thieu-varaaai-estate"), alt: "Trang VaraaAi Estate trên điện thoại với tiêu đề Một hệ thống cho cả ngày mở bán, nút Dùng thử miễn phí 14 ngày và Xem dự án mẫu Marlowe Riverside", caption: "Trang giới thiệu VaraaAi Estate." } },
        { img: { ...img("dang-nhap-du-an-cua-toi"), alt: "Trang Dự án của tôi khi chưa đăng nhập với dòng nhắc đăng nhập tài khoản VaraaAi, nút Đăng nhập và Tạo tài khoản", caption: "Đăng nhập bằng tài khoản VaraaAi." } },
        { p: "Sau khi đăng nhập, khung **Tạo dự án mới** chỉ hỏi **Tên dự án**, ví dụ “Khu dân cư Phú An”. Bấm **Tạo dự án**, bạn vào thẳng trang quản lý. Dự án mới có một phân khu “Phân khu A”, thời gian giữ chỗ 30 phút và gói **Dùng thử Pro** 14 ngày." },
        { p: "Danh sách **Dự án của tôi** hiện từng dự án với gói, số ngày dùng thử còn lại, vai trò của bạn và số lô. Bạn là chủ đầu tư thì có thêm nút **Quản lý**. Một tài khoản chạy được tối đa 3 dự án chưa thanh toán cùng lúc." },
      ],
    },
    {
      id: "thong-tin-chinh-sach",
      title: "Thẻ Thông tin: giới thiệu, phân khu và chính sách bán hàng",
      blocks: [
        { p: "Thẻ **Thông tin** là một form dài, bấm **Lưu** ở cuối. Phần đầu là những gì khách thấy trên trang dự án: **Tên dự án**, **Câu giới thiệu ngắn**, **Giới thiệu dự án**, **Vị trí**, **Chủ đầu tư**, quy mô, bàn giao, pháp lý. Bạn gõ một lần, trang dự án hiện cùng nội dung ở cả ba ngôn ngữ." },
        { p: "Ô **Hiện dự án cho khách xem** quyết định ai mở được trang. Tắt đi thì chỉ thành viên dự án vào được. Nên tắt trong lúc nhập bảng hàng và vẽ sơ đồ, bật lên khi sẵn sàng." },
        { h3: "Phân khu" },
        { p: "Mỗi phân khu có tên, loại (**Biệt thự**, **Nhà phố / đất nền**, **Shophouse**) và ô **Đang mở bán**. Bấm **Thêm phân khu** để thêm, tối đa 12. Phân khu bỏ dấu **Đang mở bán** hiện xám trên sơ đồ, không ai giữ chỗ được." },
        { h3: "Bán hàng" },
        {
          table: {
            head: ["Ô", "Ý nghĩa", "Mặc định"],
            rows: [
              ["Thời gian giữ chỗ (phút)", "Sales giữ lô bao lâu trước khi phải tải biên lai, từ 5 đến 240 phút", "30"],
              ["Chiết khấu thanh toán nhanh (%)", "Giảm khi khách trả 95% một lần, từ 0 đến 30%", "0"],
              ["Chiết khấu mua nhiều nền (%)", "Giảm khi khách mua từ 2 nền, từ 0 đến 30%", "0"],
              ["Tiền cọc giữ chỗ (đồng)", "Nhập riêng cho nhà phố, biệt thự, shophouse", "100, 200, 150 triệu"],
            ],
          },
        },
        { p: "**Tài khoản nhận cọc (VietQR)**: **Chọn ngân hàng** trong danh sách 20 ngân hàng lớn (Vietcombank, VietinBank, BIDV, Techcombank, MB Bank, ACB...), nhập **Số tài khoản** và **Tên chủ tài khoản**. Mã QR trên giỏ hàng sẽ chuyển tiền thẳng vào tài khoản này với số tiền cọc và nội dung mã lô cộng số điện thoại khách." },
        { p: "**Liên hệ cho khách**: nhập **Số điện thoại hotline** và **Link Zalo (không bắt buộc)**. Khi khách bấm một lô còn trống, họ thấy nút gọi hotline và nút Zalo." },
        { note: "Lịch thanh toán của dự án mới là 30% sau 15 ngày ký, 30% sau 90 ngày, 35% sau 180 ngày, 5% khi nhận sổ, tiền cọc trừ vào đợt 1. Khách chọn thanh toán nhanh thì còn 95% và 5%. Trang quản lý hiện chưa có ô sửa lịch này.", kind: "info", title: "Lịch thanh toán" },
      ],
    },
    {
      id: "nhap-bang-hang",
      title: "Thẻ Bảng hàng: nhập lô từ Excel",
      blocks: [
        { p: "Ở thẻ **Bảng hàng**, phần **Nhập bảng hàng từ Excel** ghi rõ thứ tự cột:" },
        {
          table: {
            head: ["Cột", "Ví dụ", "Ghi chú"],
            rows: [
              ["Mã lô", "A01", "Bắt buộc, tự viết hoa"],
              ["Phân khu", "Phân khu A", "Theo tên hoặc mã phân khu; không khớp thì vào phân khu đầu tiên"],
              ["Diện tích (m²)", "100", "Bắt buộc"],
              ["Mặt tiền (m)", "5", "Để trống thì hệ thống tự tính"],
              ["Chiều sâu (m)", "20", "Để trống thì tự tính từ diện tích và mặt tiền"],
              ["Hướng", "Đông Nam", "Quy về 4 hướng Bắc, Nam, Đông, Tây"],
              ["Giá", "3,2 tỷ", "Bắt buộc"],
              ["Lô góc (có/không)", "không", "Ghi có, x hoặc 1 nếu là lô góc"],
            ],
          },
        },
        { p: "Trong Excel, bôi đen các cột theo đúng thứ tự (có dòng tiêu đề cũng được, hệ thống tự bỏ), bấm Sao chép rồi dán vào ô bên dưới. Hoặc bấm **Chọn file CSV**. Bấm **Tải file mẫu** để lấy file CSV có sẵn hai dòng ví dụ." },
        {
          ul: [
            "Giá viết kiểu nào cũng được: “3,2 tỷ”, “3200 triệu”, “3.200.000.000”. Số nhỏ hơn 1000 được hiểu là tỷ.",
            "Hướng ghép như “Đông Nam” được quy về Nam, vì sơ đồ chỉ dùng 4 hướng.",
            "Phần **Xem trước** hiện bảng các lô và dòng “N lô sẽ được nhập”. Kiểm tra xong bấm **Nhập vào dự án**.",
            "Dòng thiếu diện tích hoặc giá bị bỏ qua, hệ thống báo mã các dòng đó.",
            "Nhập lại cùng mã lô thì lô cũ được cập nhật, không tạo lô trùng. Cách này dùng để sửa giá hàng loạt trước ngày mở bán.",
          ],
        },
        { p: "Bên dưới là bảng **Các lô trong dự án** với mã, phân khu, diện tích, giá, trạng thái và cột **Trên sơ đồ**. Đánh dấu rồi bấm **Xóa lô đã chọn** để xóa; chỉ xóa được lô còn trống hoặc đang khóa. Gói Miễn phí nhập tối đa 60 lô." },
      ],
    },
    {
      id: "ve-so-do",
      title: "Thẻ Sơ đồ: vẽ các dãy lô lên ảnh mặt bằng",
      blocks: [
        { p: "Phải nhập bảng hàng trước rồi mới vẽ sơ đồ. Ở thẻ **Sơ đồ**, bấm **Tải ảnh mặt bằng** và chọn ảnh JPG, PNG hoặc WebP: ảnh chụp bản vẽ, hoặc ảnh xuất từ file PDF hay CAD. Ảnh lớn được thu nhỏ trước khi tải lên." },
        {
          ol: [
            "Ở cột bên phải, chọn **Lô bắt đầu** của dãy, ví dụ A01.",
            "Nhập **Số lô trong dãy**, ví dụ 12.",
            "Chọn **Chiều dãy**: **Ngang** hoặc **Dọc**. Dãy nằm chéo thì nhập **Độ nghiêng (°)**.",
            "Kéo chuột trên ảnh từ góc này sang góc kia của cả dãy. Hệ thống chia đều dãy thành 12 lô theo thứ tự mã. Kéo từ phải sang trái thì mã chạy từ phải sang trái.",
            "Vẽ sai thì bấm **Hoàn tác dãy vừa vẽ**. Muốn gỡ một lô, bấm vào lô đó rồi bấm **Gỡ khỏi sơ đồ**.",
          ],
        },
        { p: "Danh sách **Lô chưa có trên sơ đồ** cho biết còn bao nhiêu lô cần vẽ. Lô chưa vẽ vẫn bán được: trên giỏ hàng chúng hiện thành các nút mã lô ngay dưới sơ đồ. Cuối thẻ có phần **Ảnh phối cảnh (ảnh bìa)** để tải ảnh bìa của trang dự án." },
        { note: "VaraaAi có dịch vụ **Dựng hộ dự án** (từ 2.000.000đ): vẽ sơ đồ và nhập bảng hàng giúp bạn, nếu dự án nhiều lô và bạn không có thời gian.", kind: "tip" },
      ],
    },
    {
      id: "moi-thanh-vien",
      title: "Thẻ Thành viên: mời sales và kế toán",
      blocks: [
        { p: "Thẻ **Thành viên** có ba **Link mời**: **Sales**, **Kế toán** và **Chủ đầu tư**. Bấm **Tạo link**, rồi **Sao chép** và gửi qua Zalo hoặc email." },
        { p: "Người nhận mở link, thấy **Lời mời tham gia dự án** kèm vai trò. Họ đăng nhập VaraaAi (hoặc tạo tài khoản) rồi bấm **Tham gia dự án**. Từ đó, mở trang dự án và bấm **Nhân viên đăng nhập**, họ thấy giỏ hàng với đúng quyền của mình." },
        {
          ul: [
            "Link bị lộ ra ngoài nhóm? Bấm **Tạo link mới (link cũ hết hiệu lực)**. Ai mở link cũ sẽ thấy báo link không đúng.",
            "Sales nghỉ việc: bấm biểu tượng thùng rác cạnh tên trong **Thành viên dự án** để xóa khỏi dự án.",
            "Gói Miễn phí cho tối đa 3 sales. Gói Pro không giới hạn.",
          ],
        },
      ],
    },
    {
      id: "ngoai-giao-gia",
      title: "Lô ngoại giao, mở bán theo phân khu và điều chỉnh giá",
      blocks: [
        { p: "Ba việc này làm ngay trên giỏ hàng, khi bạn xem với vai trò **Chủ đầu tư**. Bạn có thể thử trên dự án mẫu Marlowe Riverside trước." },
        { p: "**Khóa lô ngoại giao**: bấm một lô còn trống, kéo xuống cuối bảng, bấm **Khóa lô (ngoại giao)**. Lô chuyển xám **Chưa mở bán**, sales không giữ được. Khi muốn bán, bấm lại lô đó và chọn **Mở bán lô này**." },
        { img: { ...img("khoa-lo-ngoai-giao-chu-dau-tu"), alt: "Bảng chi tiết lô với vai trò Chủ đầu tư, lịch thanh toán, khung giữ chỗ và nút Khóa lô (ngoại giao) ở cuối", caption: "Nút khóa lô ngoại giao ở cuối bảng lô." } },
        { p: "**Mở bán theo phân khu**: phần này nằm cạnh sơ đồ. Mỗi phân khu có nút **Mở giỏ hàng** hoặc **Khóa giỏ hàng**. Khóa giỏ hàng thì cả phân khu xám, lô đã bán vẫn giữ màu đỏ." },
        { p: "**Điều chỉnh giá các lô chưa bán**: nhập phần trăm, từ giảm 20% đến tăng 30%, bấm **Áp dụng**. Giá mới áp cho các lô còn trống và lô đang khóa trong phân khu, làm tròn đến 10 triệu. Lô đang giữ, chờ duyệt hoặc đã bán giữ nguyên giá. Mỗi lần đổi giá được ghi vào **Hoạt động mới nhất**." },
        { img: { ...img("mo-khoa-phan-khu-dieu-chinh-gia"), alt: "Phần Mở bán theo phân khu với The Oakwood, Willow Park, Harbor Lane, nút Khóa giỏ hàng, Mở giỏ hàng và ô điều chỉnh giá phần trăm", caption: "Mở, khóa phân khu và điều chỉnh giá." } },
      ],
    },
    {
      id: "goi",
      title: "Thẻ Gói: Miễn phí và Pro",
      blocks: [
        {
          table: {
            head: ["", "Miễn phí", "Pro"],
            rows: [
              ["Giá", "0đ", "1.990.000đ/tháng/dự án, hoặc 19.104.000đ/năm"],
              ["Số lô", "Tối đa 60", "Không giới hạn"],
              ["Sales", "Tối đa 3", "Không giới hạn"],
              ["Sơ đồ, giữ chỗ, duyệt cọc", "Có", "Có"],
              ["VietQR, phiếu đặt chỗ PDF, màn hình LED", "Không", "Có"],
              ["Chữ VaraaAi", "Có", "Không"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-mien-phi-va-pro"), alt: "Bảng giá VaraaAi Estate trên điện thoại với gói Miễn phí 0 đồng gồm 1 dự án tối đa 60 lô, tối đa 3 sales", caption: "Bảng giá trên trang VaraaAi Estate." } },
        { p: "Nâng cấp: ở thẻ **Gói**, chọn **Trả 1 tháng** hoặc **Trả 1 năm** rồi quét mã QR. Nội dung chuyển khoản đã có mã dự án, VaraaAi kích hoạt Pro trong giờ làm việc. Có thêm **Gói ngày mở bán** (4.990.000đ): hỗ trợ trực tiếp trong ngày mở bán, cài màn hình LED, kiểm tra giỏ hàng trước giờ G." },
      ],
    },
  ],
  howTo: {
    title: "Dựng một dự án từ đầu",
    lead: "Khoảng 1 đến 2 giờ cho dự án vài trăm lô.",
    supplies: ["Tài khoản VaraaAi", "Bảng hàng Excel", "Ảnh mặt bằng phân lô", "Ảnh phối cảnh", "Số tài khoản nhận cọc"],
    steps: [
      { name: "Tạo dự án", text: "Vào Dự án của tôi, nhập tên dự án, bấm Tạo dự án." },
      { name: "Điền thông tin", text: "Ở thẻ Thông tin, điền giới thiệu, phân khu, thời gian giữ chỗ, tiền cọc, chiết khấu, tài khoản nhận cọc, hotline. Tạm tắt Hiện dự án cho khách xem. Bấm Lưu." },
      { name: "Nhập bảng hàng", text: "Ở thẻ Bảng hàng, dán 8 cột từ Excel, xem trước, bấm Nhập vào dự án." },
      { name: "Vẽ sơ đồ", text: "Ở thẻ Sơ đồ, tải ảnh mặt bằng, vẽ từng dãy lô, tải ảnh phối cảnh." },
      { name: "Mời đội", text: "Ở thẻ Thành viên, tạo link mời Sales và Kế toán, gửi qua Zalo." },
      { name: "Khóa lô ngoại giao", text: "Mở trang dự án, khóa các lô giữ lại cho khách ngoại giao." },
      { name: "Mở cho khách", text: "Bật Hiện dự án cho khách xem và gửi link trang dự án." },
    ],
  },
  faq: [
    { q: "Tạo dự án có mất phí không?", a: "Không. Dự án mới có 14 ngày Pro miễn phí. Hết hạn, dự án chạy tiếp với gói Miễn phí, dữ liệu không mất." },
    { q: "Bảng hàng của tôi có thêm cột khác thì sao?", a: "Chỉ chọn đúng 8 cột theo thứ tự rồi sao chép, hoặc sắp lại cột trong file CSV trước khi nhập." },
    { q: "Muốn đổi giá một vài lô?", a: "Sửa giá trong Excel rồi dán lại các dòng đó. Cùng mã lô thì lô cũ được cập nhật." },
    { q: "Không có file CAD thì vẽ sơ đồ thế nào?", a: "Chụp rõ bản vẽ mặt bằng giấy hoặc chụp màn hình file PDF, tải ảnh đó lên rồi kéo chuột vẽ từng dãy." },
    { q: "Sales cũ còn vào được dự án không?", a: "Xóa họ trong thẻ Thành viên và tạo link mời mới để link cũ hết hiệu lực." },
    { q: "Lô khóa ngoại giao có hiện cho khách không?", a: "Có, lô hiện màu xám Chưa mở bán. Khách và sales không giữ chỗ được cho đến khi bạn mở bán lô đó." },
  ],
  related: ["web-du-an", "web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
