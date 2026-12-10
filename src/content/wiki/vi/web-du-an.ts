import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "phan-mem-gio-hang-du-an-bat-dong-san",
  lesson: "web-du-an",
  category: "website",
  title: "Phần mềm giỏ hàng dự án bất động sản: sơ đồ phân lô trực tuyến, giữ chỗ, duyệt cọc và màn hình LED ngày mở bán",
  metaTitle: "Phần mềm giỏ hàng dự án bất động sản, sơ đồ phân lô online",
  metaDescription:
    "Cách dùng giỏ hàng dự án bất động sản trên VaraaAi Estate: sơ đồ phân lô online, bảng tính giá, giữ chỗ có đếm ngược, cọc qua VietQR và kế toán duyệt cọc.",
  keyword: "phần mềm giỏ hàng dự án bất động sản",
  keywords: [
    "giỏ hàng bất động sản online",
    "sơ đồ phân lô trực tuyến",
    "phần mềm giữ chỗ bất động sản",
    "phần mềm mở bán dự án",
    "màn hình LED lễ mở bán",
    "bảng tính giá căn hộ đất nền",
  ],
  excerpt: "Đi qua dự án mẫu Marlowe Riverside: sơ đồ phân lô có màu theo trạng thái, bộ lọc, bảng tính chiết khấu và lịch thanh toán, giữ chỗ có đếm ngược, cọc qua VietQR, kế toán duyệt, phiếu đặt chỗ và màn hình LED.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("gio-hang-du-an-bat-dong-san-truc-tuyen", 1200, 675),
    alt: "Giỏ hàng dự án Marlowe Riverside trên máy tính với thanh chọn vai trò, bộ lọc và sơ đồ phân lô xanh, vàng, đỏ, xám",
  },
  takeaways: [
    "Mỗi lô trên sơ đồ có một màu: xanh **Còn trống**, vàng **Đang giữ chỗ**, cam **Chờ duyệt cọc**, đỏ **Đã bán**, xám **Chưa mở bán**. Mọi người cùng thấy một dữ liệu.",
    "Bấm vào lô để xem diện tích, giá, **Bảng tính giá** với chiết khấu, tiền cọc và **Lịch thanh toán** từng đợt.",
    "Có 4 vai trò: **Khách hàng**, **Nhân viên Sales**, **Kế toán**, **Chủ đầu tư**. Khách không bao giờ thấy tên người mua.",
    "Sales giữ lô có đếm ngược. Hết giờ chưa tải biên lai, lô tự trả về trạng thái trống. Hai người bấm cùng lúc chỉ một người giữ được.",
    "Kế toán xem biên lai rồi bấm **Xác nhận đã nhận cọc**. Lô chuyển đỏ trên mọi màn hình, kể cả màn hình LED ở hội trường.",
  ],
  intro: [
    "Ngày mở bán, chủ đầu tư thường quản lý giỏ hàng bằng file Excel gửi qua Zalo. Sales gọi về hỏi lô còn không, kế toán dò sao kê, và hai sales có khi chốt cùng một lô. Phần mềm giỏ hàng dự án bất động sản đưa tất cả lên một sơ đồ phân lô trực tuyến: ai cũng thấy lô nào trống, lô nào đang giữ, lô nào đã bán, cập nhật sau vài giây.",
    "Bài này dùng dự án mẫu Marlowe Riverside trong [VaraaAi Estate](/estate). Đây là dự án không có thật, dữ liệu tự làm mới sau 6 giờ, nên bạn cứ bấm thử mọi vai trò. Muốn tạo dự án của mình, đọc bài [tạo dự án, nhập lô và mời sales](lesson:web-du-an-quan-ly). Nếu bạn là công ty môi giới bán hàng nhiều chủ, xem bài [website công ty môi giới](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "du-an-mau",
      title: "Dự án mẫu Marlowe Riverside",
      blocks: [
        { p: "Mở trang VaraaAi Estate, bấm **Xem dự án mẫu Marlowe Riverside**, hoặc gõ thẳng varaaai.com/estate/marlowe-riverside. Trang đầu có ảnh phối cảnh, tên dự án, câu giới thiệu, nút **Xem giỏ hàng** và nút **Màn hình LED**. Bên dưới là các số chính: quy mô 86 ha, 304 sản phẩm, 3 phân khu, bàn giao Quý IV/2027, chủ đầu tư Marlowe Land." },
        { img: { ...img("trang-du-an-marlowe-riverside-dien-thoai"), alt: "Trang dự án Marlowe Riverside trên điện thoại với ảnh phối cảnh, nhãn Dự án mô phỏng, nút Xem giỏ hàng và Màn hình LED", caption: "Trang dự án mẫu trên điện thoại." } },
        {
          table: {
            head: ["Phân khu", "Loại sản phẩm", "Diện tích", "Tiền cọc giữ chỗ"],
            rows: [
              ["The Oakwood", "Biệt thự vườn", "240–280 m²", "500 triệu"],
              ["Willow Park", "Nhà phố", "120–160 m²", "200 triệu"],
              ["Harbor Lane", "Shophouse", "154–198 m²", "300 triệu"],
            ],
          },
        },
        { p: "Harbor Lane đang **Chưa mở bán**: cả phân khu hiện màu xám kẻ sọc, không ai giữ chỗ được cho đến khi chủ đầu tư mở giỏ hàng. Đây là cách mở bán từng đợt mà nhiều dự án vẫn làm." },
      ],
    },
    {
      id: "so-do-phan-lo",
      title: "Sơ đồ phân lô và 5 trạng thái của lô",
      blocks: [
        { p: "Bấm **Xem giỏ hàng** để xuống phần **Sơ đồ phân lô trực tuyến**. Phía trên sơ đồ là dòng chú thích màu, kèm số lô của từng trạng thái:" },
        {
          table: {
            head: ["Màu", "Trạng thái", "Ý nghĩa"],
            rows: [
              ["Xanh lá", "Còn trống", "Giữ chỗ được ngay"],
              ["Vàng", "Đang giữ chỗ", "Một sales đang giữ, đồng hồ đang đếm ngược"],
              ["Cam", "Chờ duyệt cọc", "Đã tải biên lai, chờ kế toán kiểm tra tiền"],
              ["Đỏ", "Đã bán", "Kế toán đã xác nhận nhận cọc"],
              ["Xám", "Chưa mở bán", "Lô khóa ngoại giao hoặc phân khu chưa mở"],
            ],
          },
        },
        { img: { ...img("so-do-phan-lo-mau-trang-thai"), alt: "Sơ đồ phân lô trên điện thoại với chú thích Còn trống 102, Đang giữ chỗ 8, Chờ duyệt cọc 2, Đã bán 68, Chưa mở bán 124 và bộ lọc", caption: "Chú thích màu, bộ lọc và sơ đồ." } },
        { p: "Sơ đồ dùng như bản đồ: chụm hai ngón để phóng to, kéo để di chuyển, hoặc dùng nút **Phóng to**, **Thu nhỏ**, **Xem toàn bộ** ở góc. Khi phóng đủ to, mã lô hiện trên từng ô. Trang tự tải lại trạng thái vài giây một lần, nên bạn không cần bấm làm mới." },
        { h3: "Bộ lọc" },
        {
          ul: [
            "**Chỉ xem lô trống**: các lô khác mờ đi, chỉ còn lô bán được.",
            "**Tất cả phân khu**: chọn một phân khu, ví dụ Willow Park.",
            "**Giá**: dưới 5 tỷ, 5 đến 8 tỷ, 8 đến 12 tỷ, trên 12 tỷ.",
            "**Diện tích**: dưới 130 m², 130 đến 200 m², trên 200 m².",
            "**Hướng**: Bắc hoặc Nam.",
          ],
        },
        { p: "Khi đang lọc, góc phải hiện số **lô phù hợp**. Sales hay dùng bộ lọc khi khách nói “tôi có 5 tỷ, muốn hướng Nam”: chọn hai ô là thấy ngay những lô đáp ứng." },
      ],
    },
    {
      id: "bang-tinh-gia",
      title: "Chi tiết lô và bảng tính giá",
      blocks: [
        { p: "Bấm vào một lô, trên điện thoại một bảng trượt lên từ dưới. Bảng có tên phân khu, loại sản phẩm, mã lô, trạng thái, nhãn **Lô góc** nếu có, rồi diện tích, mặt tiền, hướng. Khung tối ghi **Giá niêm yết** và **Đơn giá** theo m²." },
        { p: "Phần **Bảng tính giá** có hai ô đánh dấu: **Thanh toán nhanh 95%** (dự án mẫu giảm 8%) và **Mua từ 2 nền trở lên** (giảm 2%). Đánh dấu ô nào, **Giá sau chiết khấu** và lịch thanh toán tính lại ngay." },
        { img: { ...img("bang-tinh-gia-chiet-khau-lich-thanh-toan"), alt: "Bảng tính giá lô nhà phố 3,86 tỷ với hai ô chiết khấu, tiền cọc giữ chỗ 200 triệu và lịch thanh toán 5 đợt", caption: "Bảng tính giá của một lô nhà phố." } },
        { p: "Ví dụ lô nhà phố 120 m² giá niêm yết 3,86 tỷ, không chọn chiết khấu. **Tiền cọc giữ chỗ** là 200 triệu. Lịch thanh toán của dự án mẫu:" },
        {
          table: {
            head: ["Đợt", "Tỷ lệ", "Thời điểm", "Số tiền"],
            rows: [
              ["Đợt 1", "30%", "Sau 15 ngày ký", "958 triệu (đã trừ cọc)"],
              ["Đợt 2", "20%", "Sau 90 ngày ký", "772 triệu"],
              ["Đợt 3", "20%", "Sau 180 ngày ký", "772 triệu"],
              ["Đợt 4", "25%", "Sau 360 ngày ký", "965 triệu"],
              ["Đợt 5", "5%", "Khi nhận sổ", "193 triệu"],
            ],
          },
        },
        { p: "Nếu chọn **Thanh toán nhanh 95%**, lịch chỉ còn hai đợt: 95% sau 15 ngày ký (trừ tiền cọc) và 5% khi nhận sổ. Khách tự bấm thử trên điện thoại, không cần chờ sales gửi bảng tính." },
        { note: "Khách chỉ thấy giá niêm yết, bảng tính và trạng thái. Tên, số điện thoại của người đã giữ hay đã mua không bao giờ hiện cho khách. Trong mục hoạt động, khách chỉ thấy “Một khách hàng”.", kind: "info", title: "Khách thấy gì" },
      ],
    },
    {
      id: "bon-vai-tro",
      title: "Bốn vai trò và việc của từng người",
      blocks: [
        { p: "Trong dự án mẫu có thanh **Bạn đang xem với vai trò** ở trên sơ đồ để bạn đổi qua lại. Ở dự án thật, vai trò đi theo tài khoản: khách không đăng nhập là Khách hàng, sales và kế toán vào dự án bằng link mời." },
        {
          table: {
            head: ["Vai trò", "Thấy gì", "Làm được gì"],
            rows: [
              ["Khách hàng", "Giá niêm yết, trạng thái lô", "Lọc, xem lô, tính giá, gọi hotline hoặc Zalo của dự án"],
              ["Nhân viên Sales", "Thêm tên khách trong giao dịch của mình", "Giữ chỗ, tải biên lai, hủy giữ chỗ, in phiếu đặt chỗ"],
              ["Kế toán", "Mọi giao dịch và biên lai", "Duyệt nhận cọc, trả lại, hủy giữ chỗ, in phiếu"],
              ["Chủ đầu tư", "Mọi thứ", "Mở hoặc khóa giỏ hàng từng phân khu, khóa lô ngoại giao, điều chỉnh giá, làm mọi việc của kế toán"],
            ],
          },
        },
        { p: "Sales có danh sách **Giỏ hàng của tôi** với các lô mình đang giữ và đồng hồ còn lại. Kế toán và chủ đầu tư có danh sách **Chờ duyệt cọc**. Ai cũng thấy **Hoạt động mới nhất**: giữ chỗ, nhả lô, tải biên lai, đã bán, kèm giờ." },
      ],
    },
    {
      id: "giu-cho",
      title: "Sales giữ chỗ: đếm ngược và tự nhả lô",
      blocks: [
        { p: "Sales bấm một lô xanh. Dưới bảng tính giá có khung nhập thông tin khách: **Họ tên khách**, **Số điện thoại**, **Số CCCD (không bắt buộc)**, **Địa chỉ (không bắt buộc)**. Khách phải đồng ý cho chủ đầu tư lưu thông tin: sales đánh dấu ô **Khách đồng ý cho chủ đầu tư lưu thông tin để làm thủ tục đặt chỗ (Nghị định 13/2023).** Chưa đánh dấu thì nút **Giữ chỗ lô này** còn mờ." },
        { img: { ...img("sales-giu-cho-lo-nhap-thong-tin-khach"), alt: "Khung giữ chỗ cho sales với ô họ tên, số điện thoại, CCCD, địa chỉ, ô đồng ý theo Nghị định 13/2023 và nút Giữ chỗ lô này", caption: "Nhập thông tin khách và ô đồng ý trước khi giữ chỗ." } },
        { p: "Bấm giữ chỗ, lô chuyển vàng và đồng hồ bắt đầu đếm. Dự án mẫu giữ 15 phút, dự án của bạn tự đặt. Dưới nút có dòng nhắc: hết giờ chưa tải biên lai, hệ thống tự nhả lô. Khi còn dưới 2 phút, đồng hồ chuyển đỏ." },
        {
          ul: [
            "**Hai người bấm cùng giây**: chỉ một người giữ được. Người chậm hơn thấy “Rất tiếc, lô này vừa có người giữ trước bạn.”",
            "**Khách trùng**: nếu số điện thoại hoặc CCCD đã được sales khác đăng ký ở lô khác, hệ thống báo tên sales đó và chặn đăng ký trùng. Tránh tranh chấp hoa hồng về sau.",
            "**Giới hạn**: mỗi sales chỉ giữ tối đa 3 lô cùng lúc.",
            "**Phân khu chưa mở**: không giữ chỗ được.",
          ],
        },
        { note: "Dự án mẫu ghi rõ là dữ liệu thử. Đừng nhập tên hay số điện thoại thật của khách khi bấm thử.", kind: "warn", title: "Khi thử bản demo" },
      ],
    },
    {
      id: "chuyen-khoan-coc",
      title: "Chuyển khoản cọc bằng VietQR và tải biên lai",
      blocks: [
        { p: "Khi lô đang giữ, sales mở lại lô (hoặc bấm vào lô trong **Giỏ hàng của tôi**) sẽ thấy khung **Chuyển khoản tiền cọc**. Mã VietQR đã có sẵn số tiền cọc và nội dung là mã lô kèm số điện thoại khách. Khách quét bằng app ngân hàng nào cũng được, không phải gõ số tài khoản." },
        { img: { ...img("ma-vietqr-chuyen-khoan-tien-coc"), alt: "Khung Chuyển khoản tiền cọc với mã VietQR có chữ DEMO, số tiền 500.000.000 đồng, ngân hàng Vietcombank và nút Tải ảnh biên lai chuyển khoản", caption: "Mã VietQR có sẵn số tiền và nội dung." } },
        { p: "Khách chuyển xong, sales chụp biên lai rồi bấm **Tải ảnh biên lai chuyển khoản**. Ảnh được thu nhỏ trước khi gửi. Lô chuyển cam, trạng thái **Chờ duyệt cọc**. Từ lúc này đồng hồ dừng, lô không tự nhả nữa." },
        { note: "Mã QR trong dự án mẫu là tài khoản DEMO. Đừng chuyển tiền thật. Ở dự án thật, tiền về thẳng tài khoản ngân hàng của chủ đầu tư, VaraaAi không giữ tiền.", kind: "warn" },
      ],
    },
    {
      id: "ke-toan-duyet-coc",
      title: "Kế toán duyệt cọc và phiếu đặt chỗ",
      blocks: [
        { p: "Kế toán mở danh sách **Chờ duyệt cọc**, bấm vào một lô để xem ảnh biên lai cùng tên sales, tên khách, số điện thoại. Đối chiếu với sao kê ngân hàng rồi chọn:" },
        {
          ul: [
            "**Xác nhận đã nhận cọc**: lô chuyển đỏ **Đã bán** trên mọi màn hình.",
            "**Chưa thấy tiền, trả lại**: lô quay về vàng, sales có thêm một lượt giữ chỗ mới để khách chuyển lại.",
            "**Hủy giữ chỗ**: lô trở về trống, thông tin khách bị xóa khỏi lô.",
          ],
        },
        { img: { ...img("ke-toan-duyet-bien-lai-coc"), alt: "Màn hình kế toán với biên lai mẫu 200.000.000 đồng, nút Xác nhận đã nhận cọc, Chưa thấy tiền trả lại và Phiếu đặt chỗ PDF", caption: "Kế toán xem biên lai rồi duyệt." } },
        { p: "Với lô đang giữ, chờ duyệt hoặc đã bán, sales của giao dịch đó, kế toán và chủ đầu tư bấm được **Phiếu đặt chỗ (PDF)**. Phiếu mở ở tab mới, có thông tin khách, mã lô, diện tích, hướng, giá niêm yết, tiền cọc, sales giữ, lịch thanh toán theo giá niêm yết, ba điều khoản và ba chỗ ký: khách hàng, nhân viên kinh doanh, đại diện chủ đầu tư. Bấm **In / Lưu PDF** để in hoặc lưu thành file." },
        { img: { ...img("phieu-dat-cho-pdf"), alt: "Phiếu đặt chỗ lô WP-C27 Willow Park với tên khách, số điện thoại, diện tích 120 m², giá niêm yết và nút In / Lưu PDF", caption: "Phiếu đặt chỗ in ra ngay tại bàn." } },
      ],
    },
    {
      id: "man-hinh-led",
      title: "Màn hình LED cho lễ mở bán",
      blocks: [
        { p: "Nút **Màn hình LED** mở một trang riêng để chiếu lên màn hình lớn ở hội trường. Trang có sơ đồ phân lô, số **Đã bán**, **Còn lại**, **Đang giữ chỗ**, thanh phần trăm đã bán và danh sách lô vừa bán. Bấm **Toàn màn hình** để che hết thanh trình duyệt." },
        { img: { ...img("man-hinh-led-le-mo-ban", 1200, 675), alt: "Màn hình LED lễ mở bán Marlowe Riverside với sơ đồ phân lô, số đã bán 68, còn lại 102, đang giữ chỗ 10 và 22% đã bán", caption: "Màn hình LED tự cập nhật khi có lô bán ra." } },
        { p: "Mỗi khi kế toán duyệt một lô, màn hình hiện hiệu ứng chúc mừng trong vài giây với dòng **Chúc mừng khách hàng** và mã lô. Tên khách chỉ hiện dạng rút gọn, ví dụ “Anh N.”, nên không lộ họ tên đầy đủ trước đám đông." },
      ],
    },
    {
      id: "du-lieu-ca-nhan",
      title: "Dữ liệu cá nhân của khách",
      blocks: [
        { p: "Thông tin khách chỉ được lưu khi sales đánh dấu ô đồng ý theo Nghị định 13/2023 về bảo vệ dữ liệu cá nhân. Hãy đọc cho khách nghe câu đó trước khi đánh dấu. Mỗi sales chỉ thấy khách của chính mình. Kế toán và chủ đầu tư thấy tất cả. Khách xem trang thì không thấy thông tin của ai." },
        { p: "Khi lô được nhả (hết giờ hoặc hủy giữ chỗ), tên, số điện thoại, CCCD, địa chỉ của khách bị xóa khỏi lô đó." },
      ],
    },
  ],
  howTo: {
    title: "Thử trọn một giao dịch trên dự án mẫu",
    lead: "Mất khoảng 10 phút, không cần đăng nhập.",
    supplies: ["Điện thoại hoặc máy tính", "Tên và số điện thoại giả để thử"],
    steps: [
      { name: "Mở dự án mẫu", text: "Vào VaraaAi Estate, bấm Xem dự án mẫu Marlowe Riverside, rồi Xem giỏ hàng." },
      { name: "Lọc lô", text: "Bấm Chỉ xem lô trống, chọn phân khu Willow Park và mức giá." },
      { name: "Tính giá", text: "Bấm một lô xanh, đánh dấu Thanh toán nhanh 95% để xem lịch thanh toán thay đổi." },
      { name: "Giữ chỗ", text: "Đổi sang vai trò Nhân viên Sales, nhập tên và số điện thoại giả, đánh dấu ô đồng ý, bấm Giữ chỗ lô này." },
      { name: "Tải biên lai", text: "Trong khung Chuyển khoản tiền cọc, tải một ảnh bất kỳ làm biên lai thử." },
      { name: "Duyệt cọc", text: "Đổi sang vai trò Kế toán, mở danh sách Chờ duyệt cọc, bấm Xác nhận đã nhận cọc." },
      { name: "Xem màn hình LED", text: "Mở Màn hình LED ở tab khác để thấy lô vừa bán." },
    ],
  },
  faq: [
    { q: "Hai sales bấm giữ cùng một lô cùng lúc thì sao?", a: "Chỉ một người giữ được. Người còn lại nhận thông báo lô vừa có người giữ trước, và sơ đồ của họ cập nhật ngay." },
    { q: "Hết giờ giữ chỗ mà khách chưa chuyển tiền?", a: "Lô tự trả về Còn trống, thông tin khách bị xóa khỏi lô. Sales muốn giữ tiếp phải giữ lại từ đầu, nếu lô còn trống." },
    { q: "Khách có thấy ai đã mua lô bên cạnh không?", a: "Không. Khách chỉ thấy trạng thái và giá. Màn hình LED chỉ hiện tên rút gọn như Anh N." },
    { q: "Tiền cọc chuyển vào tài khoản nào?", a: "Vào tài khoản ngân hàng chủ đầu tư nhập trong trang quản lý. Mã VietQR có sẵn số tiền và nội dung mã lô cộng số điện thoại khách." },
    { q: "Kế toán bấm nhầm Chưa thấy tiền thì sao?", a: "Lô quay về Đang giữ chỗ với một lượt giữ mới. Sales tải lại biên lai, kế toán duyệt lại." },
    { q: "Màn hình LED và phiếu đặt chỗ có trong gói miễn phí không?", a: "Không. Màn hình LED, mã VietQR và phiếu đặt chỗ PDF thuộc gói Pro. Dự án mới có 14 ngày dùng thử Pro." },
  ],
  related: ["web-du-an-quan-ly", "web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
