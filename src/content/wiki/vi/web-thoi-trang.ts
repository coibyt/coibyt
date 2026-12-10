import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thoi-trang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-thoi-trang-ao-cuoi-may-do",
  lesson: "web-thoi-trang",
  category: "website",
  title: "Làm website cho shop phụ kiện, tiệm áo cưới và tiệm may đo: bán hàng online, hẹn thử váy, hẹn lấy số đo",
  metaTitle: "Làm website thời trang, áo cưới, tiệm may đo",
  metaDescription:
    "Hướng dẫn làm website thời trang từ mẫu có sẵn: cửa hàng online cho trang sức, phụ kiện, đặt lịch thử váy cưới và hẹn lấy số đo cho tiệm may, miễn phí.",
  keyword: "website thời trang",
  keywords: [
    "website bán trang sức",
    "website shop phụ kiện",
    "website áo cưới",
    "đặt lịch thử váy cưới online",
    "website tiệm may đo",
    "bán hàng online nhận tại cửa hàng",
  ],
  excerpt: "Ba mẫu cho ngành thời trang: Aurum Accessories (trang sức, phụ kiện tóc), Maison Blanche Bridal (áo cưới, veston) và Thread & Needle Tailors (may đo). Cách bày cửa hàng online, nhận đơn và mở lịch hẹn thử đồ.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-ao-cuoi-maison-blanche", 1200, 675),
    alt: "Trang chủ website Maison Blanche Bridal trên máy tính với tiêu đề Chiếc váy bạn sẽ nhớ mãi, ảnh phòng thử váy có đèn chùm và nút Đặt lịch thử váy",
  },
  takeaways: [
    "Có mẫu cho **shop trang sức, phụ kiện**, **tiệm áo cưới** và **tiệm may đo**. Cả ba đều có cửa hàng online và đặt lịch.",
    "Menu **Cửa hàng** chỉ hiện khi bạn đã thêm sản phẩm trong mục **Sản phẩm**.",
    "Khách đặt hàng rồi **nhận tại tiệm**. Khách chọn **Thanh toán tại salon**, **Chuyển khoản ngân hàng** hoặc **Trao đổi với salon**. Website không thu tiền thẻ online.",
    "Điền **Giá gốc (khi đang giảm giá)** để khách thấy giá cũ gạch ngang và nhãn phần trăm giảm.",
    "Hẹn thử váy, hẹn đo veston là dịch vụ đặt lịch bình thường: khách chọn người phục vụ, ngày và giờ.",
  ],
  intro: [
    "Khách mua trang sức, chọn váy cưới hay may veston đều muốn xem kỹ trước khi quyết định. Một website thời trang tốt cho họ xem ảnh đẹp và giá rõ, rồi làm đúng bước tiếp theo: bỏ vào giỏ, hoặc đặt một buổi thử đồ. Bạn thì nhận đơn và lịch hẹn trên điện thoại, không phải trả lời từng tin nhắn hỏi giá.",
    "Bài này dùng ba mẫu trong thư viện [website mẫu](/website) của VaraaAi: Aurum Accessories ở Đà Nẵng, Maison Blanche Bridal ở Hà Nội và Thread & Needle Tailors ở Hội An. Nếu bạn chưa có website, hãy đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-thoi-trang",
      title: "Chọn mẫu theo cách bạn bán",
      blocks: [
        { p: "Ba mẫu khác nhau ở chỗ khách làm gì đầu tiên. Shop phụ kiện bán hàng là chính, dịch vụ chỉ đi kèm. Tiệm áo cưới và tiệm may thì ngược lại: khách phải đến thử, sản phẩm bán thêm là phụ kiện." },
        {
          table: {
            head: ["Mẫu", "Hợp với", "Có sẵn"],
            rows: [
              ["Aurum Accessories", "Shop trang sức, phụ kiện tóc, túi, quà tặng", "12 sản phẩm, dịch vụ bấm lỗ tai, chỉnh size nhẫn, sửa đồ"],
              ["Maison Blanche Bridal", "Tiệm áo cưới, veston cưới", "Hẹn thử váy, tư vấn thiết kế, đo veston, 6 phụ kiện cưới"],
              ["Thread & Needle Tailors", "Tiệm may đo, sửa đồ", "Đo veston, may sơ mi, áo dài, sửa đồ, 6 phụ kiện"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-phu-kien-trang-suc"), alt: "Trang chủ website Aurum Accessories trên điện thoại với tiêu đề Chi tiết nhỏ, phong cách lớn, nút Mua sắm ngay và nút Đặt lịch bấm lỗ tai", caption: "Mẫu Aurum Accessories: nút đầu tiên dẫn vào cửa hàng." } },
        { p: "Ở mẫu Aurum, nút chính là **Mua sắm ngay**, nút thứ hai mới là đặt lịch bấm lỗ tai. Bạn đổi chữ trên trang chủ theo đúng thứ khách hay hỏi nhất ở tiệm mình." },
      ],
    },
    {
      id: "cua-hang-online",
      title: "Shop phụ kiện: bày cửa hàng online",
      blocks: [
        { p: "Vào mục **Sản phẩm** trong trang quản lý, bấm **Thêm sản phẩm**. Mỗi sản phẩm có:" },
        {
          ul: [
            "**Hình ảnh**: tối đa 8 ảnh, ảnh đầu tiên là ảnh bìa. Chụp trên nền trơn, đủ sáng, thêm một ảnh đeo thật để khách thấy kích thước.",
            "**Tên sản phẩm**, **Thương hiệu** và **Mô tả**: chất liệu, kích thước, cách bảo quản. Trang sức nên ghi rõ mạ vàng hay vàng thật, có chứa niken không.",
            "**Nhóm**: mỗi nhóm là một mục trên cửa hàng. Mẫu Aurum chia **Trang sức**, **Phụ kiện tóc** và **Túi & quà tặng**.",
            "**Giá bán** và **Giá gốc (khi đang giảm giá)**. Khi có giá gốc, khách thấy giá cũ gạch ngang và nhãn giảm phần trăm.",
            "**Sản phẩm nổi bật**: ghim lên mục **Được yêu thích** ở đầu cửa hàng.",
            "**Hết hàng** (vẫn hiện nhưng khách chưa đặt được) và **Ẩn khỏi cửa hàng** (chỉ bạn thấy).",
          ],
        },
        { img: { ...img("cua-hang-online-phu-kien-trang-suc"), alt: "Cửa hàng online Aurum Accessories với ô tìm sản phẩm, bộ lọc Tất cả, Đang giảm giá, Trang sức và mục Lựa chọn của chuyên viên", caption: "Cửa hàng có ô tìm, bộ lọc theo nhóm và mục sản phẩm nổi bật." } },
        { p: "Khách lọc theo nhóm, xem hàng **Đang giảm giá** hoặc sắp xếp theo giá. Trong mẫu Aurum, **Dây chuyền nhiều tầng** bán 750.000đ, giá gốc 890.000đ, và **Bộ quà Aurum** 990.000đ, giá gốc 1.130.000đ. Hai món này hiện nhãn giảm giá ngay trên thẻ sản phẩm." },
        { img: { ...img("trang-san-pham-day-chuyen-giam-gia"), alt: "Trang sản phẩm Dây chuyền nhiều tầng với giá 750.000 đồng, giá cũ 890.000 đồng gạch ngang, nhãn Tiết kiệm 140.000 đồng và nút Thêm vào giỏ", caption: "Trang sản phẩm: giá, số tiền tiết kiệm, số lượng và nút thêm vào giỏ." } },
        { note: "Shop phụ kiện bán quà rất chạy dịp 8/3, 20/10, Valentine và Noel. Tạo trước một nhóm quà tặng và ghim vài bộ quà làm sản phẩm nổi bật khoảng hai tuần trước dịp lễ.", kind: "tip", title: "Mùa quà tặng" },
      ],
    },
    {
      id: "khach-dat-hang",
      title: "Khách đặt hàng và trả tiền thế nào",
      blocks: [
        { p: "Đây là phần nhiều chủ shop hỏi nhất, nên cần nói rõ website làm được gì:" },
        {
          ol: [
            "Khách bấm **Thêm vào giỏ** hoặc **Mua ngay**, rồi mở giỏ hàng.",
            "Giỏ hàng ghi **Nhận hàng tại** tên tiệm của bạn. Khách bấm **Tiến hành đặt hàng**. Nếu chưa đăng nhập, khách thấy nút **Đăng nhập để đặt hàng**.",
            "Khách chọn cách trả tiền: **Thanh toán tại salon** (tiền mặt hoặc thẻ khi nhận hàng), **Chuyển khoản ngân hàng** hoặc **Trao đổi với salon** (nhắn tin để thống nhất).",
            "Khách có thể viết **Lời nhắn cho salon**, ví dụ giờ muốn ghé lấy, rồi bấm **Xác nhận đặt hàng**.",
          ],
        },
        { img: { ...img("gio-hang-nhan-tai-tiem"), alt: "Giỏ hàng trên website Aurum Accessories với một dây chuyền 750.000 đồng, ba bước Giỏ hàng, Thanh toán, Hoàn tất và nút Đăng nhập để đặt hàng", caption: "Giỏ hàng có ba bước. Khách cần đăng nhập trước khi đặt." } },
        {
          ul: [
            "Website **không thu tiền thẻ online**. Tiền đến tay bạn khi khách trả tại tiệm hoặc chuyển khoản, bạn tự đối chiếu.",
            "Muốn nhận chuyển khoản, vào **Cài đặt**, điền thẻ **Nhận thanh toán qua chuyển khoản** (ngân hàng, số tài khoản, chủ tài khoản). Khách thấy thông tin này ngay sau khi đặt. Chưa điền thì khách không chọn được chuyển khoản.",
            "Mặc định là **nhận tại tiệm**. Giỏ hàng không có ô địa chỉ giao hàng. Nếu bạn có giao tận nơi, hãy ghi trong mô tả sản phẩm và nhờ khách ghi địa chỉ trong lời nhắn, hoặc thỏa thuận qua tin nhắn.",
            "Đơn hiện trong trang **Đơn hàng sản phẩm**. Đơn chọn trao đổi nằm ở tab **Chờ xác nhận**, đơn trả tại tiệm hoặc chuyển khoản vào tab **Đã xác nhận**. Khi khách lấy hàng, chuyển đơn sang **Hoàn thành**.",
          ],
        },
        { note: "Một số chữ trong giỏ hàng dùng từ “salon”, như Thanh toán tại salon. Khách vẫn hiểu là trả tại cửa hàng của bạn.", kind: "info" },
        { note: "Website mẫu chỉ để xem thử, không nhận đơn thật. Khi bấm đặt trên mẫu, khách sẽ thấy thông báo đây là tiệm mẫu. Đơn thật chỉ đến khi bạn dùng mẫu cho tiệm của mình.", kind: "warn" },
      ],
    },
    {
      id: "tiem-ao-cuoi",
      title: "Tiệm áo cưới: hẹn thử váy trong phòng riêng",
      blocks: [
        { img: { ...img("trang-chu-website-ao-cuoi"), alt: "Trang chủ website Maison Blanche Bridal trên điện thoại với dòng Áo cưới và veston Hà Nội, tiêu đề Chiếc váy bạn sẽ nhớ mãi và nút Đặt lịch thử váy", caption: "Mẫu Maison Blanche Bridal." } },
        { p: "Cô dâu thường đến cùng mẹ, chị em hoặc bạn thân, và cần một khung giờ yên tĩnh. Vì vậy mẫu Maison Blanche đặt nút **Đặt lịch thử váy** ngay đầu trang. Dịch vụ chia hai nhóm:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Hẹn thử váy cưới", "0đ", "90 phút"],
              ["Tư vấn thiết kế váy riêng", "1.000.000đ", "60 phút"],
              ["Thử & chỉnh váy", "500.000đ", "60 phút"],
              ["Phối phụ kiện", "300.000đ", "45 phút"],
              ["Đo may veston (chú rể)", "0đ", "60 phút"],
              ["Thử & chỉnh veston (chú rể)", "400.000đ", "45 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-hen-thu-vay-cuoi"), alt: "Bảng giá Maison Blanche Bridal với nhóm Cho cô dâu và Cho chú rể, Hẹn thử váy cưới 0 đồng 90 phút và Tư vấn thiết kế váy riêng 1.000.000 đồng", caption: "Hẹn thử váy để giá 0đ, ghi rõ trong mô tả là miễn phí." } },
        { p: "Buổi thử váy đầu tiên thường miễn phí, nên để giá 0đ và viết trong mô tả: “Phòng riêng, champagne, thử tối đa 5 mẫu”. Đặt thời gian đủ dài, 90 phút là vừa, để buổi sau không bị dồn." },
        { p: "Khách chọn dịch vụ, bấm **Tiếp tục**, rồi ở bước **Chọn nhân viên** chọn nhà thiết kế, stylist hoặc **Bất kỳ ai còn trống**. Sau đó chọn ngày, giờ và bấm **Xác nhận đặt lịch**." },
        { img: { ...img("chon-stylist-hen-thu-vay"), alt: "Bước Chọn nhân viên khi đặt Hẹn thử váy cưới, với Bất kỳ ai còn trống, NTK Vũ Hạnh, Thanh Trúc và lịch Chọn ngày tháng 12", caption: "Cô dâu chọn nhà thiết kế hoặc stylist mình muốn." } },
        { p: "Bán thêm khăn voan, vương miện, giày cưới trong **Cửa hàng**. Mẫu có **Khăn voan dài** 3.500.000đ, **Vương miện pha lê** 2.200.000đ và **Giày cưới satin** 1.600.000đ. Cô dâu xem trước ở nhà, đến buổi thử là đã biết mình muốn món nào." },
      ],
    },
    {
      id: "tiem-may-do",
      title: "Tiệm may đo: hẹn lấy số đo và hẹn thử",
      blocks: [
        { img: { ...img("trang-chu-website-tiem-may-do"), alt: "Trang chủ website Thread & Needle Tailors với tiêu đề lớn, dòng Quần áo may cho đúng một người và nút Đặt lịch đo may", caption: "Mẫu Thread & Needle Tailors ở Hội An." } },
        { p: "Tiệm may cần khách đến đúng giờ để đo, rồi quay lại thử. Mẫu Thread & Needle tách nhóm **May đo** và **Sửa đồ**:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Tư vấn & đo veston", "0đ", "60 phút"],
              ["Thử veston", "0đ", "45 phút"],
              ["May sơ mi theo số đo", "450.000đ", "30 phút"],
              ["May đầm / áo dài", "1.200.000đ", "60 phút"],
              ["Lên lai quần", "80.000đ", "20 phút"],
              ["Sửa áo vest", "250.000đ", "30 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-may-do-sua-do"), alt: "Bảng giá Thread & Needle Tailors với nhóm May đo và Sửa đồ, Tư vấn và đo veston 0 đồng, Thử veston 0 đồng, May sơ mi theo số đo 450.000 đồng", caption: "Giá may đo và sửa đồ, mỗi dịch vụ có ảnh và thời gian." } },
        {
          ul: [
            "Giá veston thay đổi theo vải, nên để buổi đo giá 0đ và ghi trong mô tả “giá theo vải, báo khi chọn vải”.",
            "Thời gian là thời gian khách ngồi ở tiệm (đo, thử), không phải thời gian may. Thời gian may ghi trên trang chủ hoặc trong mô tả, ví dụ “lấy trong 48 giờ”.",
            "Thêm thợ trong mục **Nhân viên**: thợ cả, thợ may nữ, người thử đồ. Khách may áo dài chọn thợ nữ.",
            "Khách du lịch ở Hội An chỉ có vài ngày. Website có nút đổi ngôn ngữ ở góc trên. Ghi thêm tên tiếng Anh trong mô tả dịch vụ để khách nước ngoài đặt buổi đo ngay ngày đầu.",
          ],
        },
        { p: "Sửa đồ nhỏ như lên lai quần chỉ 20 phút. Khách có thể đặt cùng lúc với buổi đo. Cách bán kèm cà vạt, khăn cài túi trong cửa hàng giống như shop phụ kiện ở trên." },
      ],
    },
    {
      id: "giu-khach-thoi-trang",
      title: "Giữ khách quay lại",
      blocks: [
        {
          ul: [
            "**Thẻ quà tặng** cho một dịch vụ, ví dụ buổi tư vấn thiết kế hay may một chiếc sơ mi. Khách mua tặng người thân, mã QR được kiểm tra tại tiệm.",
            "**Mã giảm giá** và **ưu đãi** có đếm ngược cho mùa cưới hoặc mùa quà tặng.",
            "**Thẻ tích điểm** cho khách sửa đồ thường xuyên.",
            "Email nhắc lịch 24 giờ và 2 giờ trước buổi thử giúp cô dâu, chú rể không quên hẹn.",
            "Khách đăng nhập có thể bấm **Viết đánh giá** trên trang sản phẩm. Đánh giá thật giúp khách mới yên tâm mua trang sức online.",
          ],
        },
        { p: "Cách cài chi tiết các phần này có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Nếu bạn còn chụp ảnh cưới hoặc mở lớp phối đồ, xem thêm bài [website studio ảnh, workshop](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Mở cửa hàng online và lịch thử đồ cho tiệm thời trang",
    lead: "Mất khoảng 45 phút nếu bạn đã có ảnh sản phẩm.",
    supplies: ["Ảnh sản phẩm trên nền trơn", "Bảng giá dịch vụ thử, đo, sửa", "Thông tin tài khoản ngân hàng"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Aurum, Maison Blanche hoặc Thread & Needle, bấm Dùng mẫu này." },
      { name: "Thêm sản phẩm", text: "Vào Sản phẩm, tạo nhóm, thêm ảnh, giá, mô tả. Ghim vài món làm sản phẩm nổi bật." },
      { name: "Điền thông tin chuyển khoản", text: "Vào Cài đặt, điền thẻ Nhận thanh toán qua chuyển khoản để khách chọn được chuyển khoản." },
      { name: "Sửa dịch vụ", text: "Đặt buổi thử váy, buổi đo veston với thời gian đủ dài. Buổi miễn phí để giá 0đ và ghi rõ trong mô tả." },
      { name: "Thêm nhân viên", text: "Thêm nhà thiết kế, stylist, thợ may với ảnh và ca làm." },
      { name: "Đặt thử", text: "Từ một điện thoại khác, đặt thử một đơn hàng và một buổi hẹn, rồi xem trong Đơn hàng sản phẩm và lịch hẹn." },
    ],
  },
  faq: [
    { q: "Website thời trang có miễn phí không?", a: "Có. Website, cửa hàng online và đặt lịch đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Khách trả tiền thẻ online được không?", a: "Không. Khách chọn trả tại tiệm khi nhận hàng, chuyển khoản theo số tài khoản bạn cài, hoặc nhắn tin để thống nhất cách trả." },
    { q: "Có giao hàng tận nơi không?", a: "Mặc định khách nhận tại tiệm. Giỏ hàng không có ô địa chỉ. Nếu bạn giao hàng, khách ghi địa chỉ trong lời nhắn hoặc thỏa thuận qua tin nhắn." },
    { q: "Hết hàng thì làm sao?", a: "Bật Hết hàng cho sản phẩm. Sản phẩm vẫn hiện nhưng khách không đặt được, và có nút liên hệ tiệm." },
    { q: "Buổi thử váy miễn phí thì ghi giá thế nào?", a: "Để giá 0đ và viết trong mô tả là miễn phí, kèm những gì khách được trong buổi thử." },
    { q: "Tôi không có sản phẩm, chỉ may đo thì sao?", a: "Không thêm sản phẩm là được. Menu Cửa hàng chỉ hiện khi tiệm có sản phẩm." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-studio"],
};

export default article;
