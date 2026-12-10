import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-chon-mau/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "chon-website-mau-mien-phi",
  lesson: "web-chon-mau",
  category: "website",
  title: "Chọn website mẫu miễn phí và có trang web riêng trong 5 phút: hướng dẫn từng bước trên điện thoại",
  metaTitle: "Chọn website mẫu miễn phí, có web riêng trong 5 phút",
  metaDescription:
    "Hướng dẫn chọn website mẫu miễn phí trên VaraaAi: lọc theo ngành, xem web demo, bấm Dùng mẫu này, nhập tên tiệm và email là website chạy ngay, có đặt lịch.",
  keyword: "website mẫu miễn phí",
  keywords: [
    "mẫu website cho tiệm nail",
    "mẫu website spa có đặt lịch",
    "tạo website miễn phí trên điện thoại",
    "website mẫu cho cửa hàng nhỏ",
    "làm website không cần biết code",
    "chọn giao diện website cho doanh nghiệp nhỏ",
  ],
  excerpt: "Mở thư viện, lọc theo ngành, xem thử web demo, bấm “Dùng mẫu này”, nhập tên tiệm và email. Website của bạn chạy ngay, kèm 30 ngày dùng thử gói Pro.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-mau-lam-dep-aurelia-tren-may-tinh", 1200, 675),
    alt: "Trang chủ website mẫu Aurelia Beauty trên máy tính với ảnh salon sang trọng, tên tiệm và nút đặt lịch",
  },
  takeaways: [
    "Thư viện ở trang [Website](/website) có khoảng 50 mẫu, chia theo ngành và theo thị trường **Mẫu Việt Nam** hoặc **Mẫu châu Âu**.",
    "Mỗi mẫu là một website chạy thật: bấm **“Xem website”** để thử đặt lịch, xem dịch vụ, cửa hàng và ưu đãi như khách thật.",
    "Bấm **“Dùng mẫu này”**, nhập tên tiệm, email và mật khẩu là website của bạn được tạo ngay, tên mẫu được thay bằng tên tiệm.",
    "Website dùng **miễn phí mãi mãi**. Website mới được dùng thử gói Pro 30 ngày, không cần thẻ ngân hàng.",
    "Sau khi tạo, bạn sửa chữ, ảnh, dịch vụ và giá ngay trên điện thoại, không cần biết code.",
  ],
  intro: [
    "Nhiều chủ tiệm cần một trang web để khách xem dịch vụ và đặt lịch, nhưng ngại thuê thiết kế vì tốn tiền và mỗi lần đổi giá lại phải nhờ người. Website mẫu miễn phí của VaraaAi giải quyết chuyện đó: bạn chọn một mẫu đã làm sẵn đầy đủ chữ, ảnh, dịch vụ và sản phẩm, rồi chỉ đổi những gì là của tiệm mình.",
    "Bài này chỉ từng bước, từ lúc mở thư viện mẫu đến lúc website của bạn chạy, kèm ảnh chụp màn hình trên điện thoại. Cả quá trình mất khoảng 5 phút.",
  ],
  sections: [
    {
      id: "website-mau-la-gi",
      title: "Website mẫu là gì và khác gì tự làm từ đầu",
      blocks: [
        { p: "Một website mẫu trên VaraaAi là một tiệm mẫu hoàn chỉnh: có trang chủ, bảng dịch vụ kèm giá và thời gian, ảnh không gian, đội ngũ, đánh giá, cửa hàng sản phẩm, trang ưu đãi và nút đặt lịch. Khi bạn dùng mẫu, toàn bộ những thứ đó được chép sang tài khoản của bạn, và tên mẫu được đổi thành tên tiệm bạn nhập." },
        { p: "Tự làm từ đầu thì bạn phải nghĩ bố cục, tìm ảnh, viết từng dòng giới thiệu và nhập từng dịch vụ. Dùng mẫu thì bạn bắt đầu từ một website đã đẹp và đã chạy, rồi sửa dần. Phần lớn chủ tiệm chỉ cần đổi tên, vài tấm ảnh, giá dịch vụ và số điện thoại là có thể gửi link cho khách." },
        {
          table: {
            head: ["", "Tự làm từ đầu", "Dùng website mẫu"],
            rows: [
              ["Thời gian có web chạy", "Vài ngày đến vài tuần", "Khoảng 5 phút"],
              ["Ảnh và chữ", "Tự tìm, tự viết", "Có sẵn, đổi dần sang của tiệm"],
              ["Đặt lịch online", "Phải gắn thêm công cụ", "Có sẵn trong mẫu"],
              ["Cửa hàng, ưu đãi, đánh giá", "Thường phải trả thêm", "Có sẵn, miễn phí"],
              ["Sửa sau này", "Nhờ người làm web", "Tự sửa trên điện thoại"],
            ],
          },
        },
        { note: "Website mẫu không phải bản nháp để ngắm. Mỗi mẫu là một website chạy thật, nên điều bạn thấy khi bấm “Xem website” cũng chính là điều khách của bạn sẽ thấy.", kind: "info", title: "Xem thử là dùng thử" },
      ],
    },
    {
      id: "mo-thu-vien",
      title: "Mở thư viện website mẫu và chọn thị trường",
      blocks: [
        { p: "Vào trang [Website](/website) trên varaaai.com rồi kéo xuống phần **“Thư viện mẫu website”**. Ở trên cùng có hai nút: **“Mẫu Việt Nam”** và **“Mẫu châu Âu”**. Mẫu Việt Nam có giá bằng đồng và chữ tiếng Việt. Mẫu châu Âu có giá bằng euro và chữ tiếng Anh hoặc tiếng Phần Lan." },
        { img: { ...img("thu-vien-mau-website"), alt: "Thư viện mẫu website trên điện thoại với hai nút Mẫu Việt Nam và Mẫu châu Âu, nút Tất cả và ba nhóm ngành", caption: "Thư viện mẫu: chọn thị trường ở trên, rồi lọc theo nhóm ngành." } },
        { p: "Trang tự chọn thị trường theo nơi bạn đang ở, nhưng bạn đổi được bất cứ lúc nào. Nếu tiệm ở Việt Nam, hãy chọn Mẫu Việt Nam để giá và chữ đã đúng ngay từ đầu, đỡ phải sửa." },
      ],
    },
    {
      id: "loc-theo-nganh",
      title: "Lọc mẫu theo ngành: làm đẹp, ăn uống, dịch vụ, môi giới nhà đất",
      blocks: [
        { p: "Dưới hai nút thị trường là các nút lọc. **“Tất cả”** hiện mọi mẫu, xếp theo từng ngành. Ba nút còn lại mở ra danh sách ngành chi tiết:" },
        {
          ul: [
            "**Làm đẹp & Sức khỏe**: nail, tóc, mi, spa, phòng khám thẩm mỹ, y tế, gym, chăm sóc thú cưng.",
            "**Ăn uống & Giải trí**: nhà hàng, cà phê, karaoke, sân thể thao, workshop, chụp ảnh, thời trang và áo cưới.",
            "**Dịch vụ & Đào tạo**: du học và tư vấn, trung tâm ngoại ngữ, sửa xe và sửa điện thoại, dịch vụ gia đình, môi giới nhà đất và căn hộ.",
          ],
        },
        { img: { ...img("loc-mau-theo-nganh"), alt: "Menu Dịch vụ và Đào tạo đang mở, liệt kê các ngành như tư vấn, đào tạo, ô tô, dịch vụ gia đình và môi giới nhà đất kèm số mẫu", caption: "Mỗi ngành có số mẫu ở bên phải. Ngành chưa có mẫu ghi “Sắp có”." } },
        { p: "Ngành nào chưa có mẫu riêng sẽ ghi **“Sắp có”**. Trong lúc chờ, bạn chọn một mẫu gần giống rồi đổi chữ, ảnh và dịch vụ. Ví dụ tiệm gội đầu dưỡng sinh có thể dùng mẫu spa, tiệm sửa máy lạnh dùng mẫu dịch vụ gia đình." },
      ],
    },
    {
      id: "xem-thu-mau",
      title: "Xem thử web demo trước khi chọn",
      blocks: [
        { p: "Mỗi thẻ mẫu có ảnh trang chủ trong khung trình duyệt và ba nút. **“Xem website”** mở website mẫu ở tab mới. Bạn bấm thử mọi thứ như một khách thật: xem dịch vụ, chọn giờ đặt lịch, thêm sản phẩm vào giỏ, mở trang ưu đãi. Đơn và lịch trong mẫu là dữ liệu thử, không ai bị làm phiền." },
        { p: "**“Xem chi tiết”** mở trang giới thiệu của mẫu: ảnh chụp các trang, mẫu hợp với tiệm nào, có những trang gì, và đánh giá của người đã xem. Trên trang này cũng có nút lớn **“XEM WEB DEMO”** và nút **“Dùng mẫu này”**." },
        { img: { ...img("trang-mo-ta-mau-website"), alt: "Trang giới thiệu mẫu Flutter Lash Studio với ảnh website trên điện thoại và máy tính, dải ảnh demo và nút Xem web demo", caption: "Trang chi tiết của một mẫu: ảnh các trang, nút xem web demo và nút dùng mẫu." } },
        { note: "Mở mẫu trên chính điện thoại của bạn. Phần lớn khách xem web và đặt lịch bằng điện thoại, nên mẫu nào đẹp và dễ bấm trên điện thoại thì mẫu đó hợp với tiệm.", kind: "tip", title: "Xem bằng điện thoại" },
      ],
    },
    {
      id: "dung-mau",
      title: "Bấm “Dùng mẫu này” để tạo website của bạn",
      blocks: [
        { p: "Khi đã chọn được mẫu, bấm **“Dùng mẫu này”**. Một bảng nhỏ hiện lên từ dưới màn hình với các ô:" },
        {
          ul: [
            "**Tên tiệm**: tên sẽ thay cho tên mẫu ở mọi nơi trên website, ví dụ Lily Nail & Spa.",
            "**Email** và **Mật khẩu (ít nhất 8 ký tự)**: để tạo tài khoản quản lý. Nếu bạn đã có tiệm trên VaraaAi và đang đăng nhập, bảng không hỏi tên tiệm, email và mật khẩu: mẫu được áp vào tiệm bạn đang có.",
            "**Mã quà tặng (nếu có)**: mã trong quảng cáo của VaraaAi, giúp bạn dùng gói Pro miễn phí lâu hơn. Không có mã thì để trống.",
          ],
        },
        { img: { ...img("bang-dung-mau-website"), alt: "Bảng Dùng mẫu Aurelia Beauty Lounge với ô tên tiệm, email, mật khẩu, mã quà tặng và nút Tạo website", caption: "Chỉ bốn ô. Không có mã quà tặng thì để trống." } },
        { p: "Bấm **“Tạo website”**. Vài giây sau bạn được đưa thẳng tới website mới của tiệm. Mọi dịch vụ, ảnh, sản phẩm và ưu đãi của mẫu đã được chép sang, với tên tiệm của bạn. Ở trên cùng có thanh dành cho chủ tiệm với nút **“Sửa website”**, chỉ bạn mới thấy." },
      ],
    },
    {
      id: "gia-va-goi",
      title: "Website mẫu miễn phí đến đâu, gói Pro có gì thêm",
      blocks: [
        { p: "Website dùng miễn phí mãi mãi, không giới hạn thời gian và không cần thẻ ngân hàng. Gói Miễn phí đã có đủ những gì một tiệm cần để nhận khách:" },
        {
          table: {
            head: ["Gói Miễn phí", "Gói Pro thêm"],
            rows: [
              ["Website 7 trang, đặt lịch online không giới hạn", "Chat AI trả lời khách 24/7"],
              ["Cửa hàng sản phẩm và thẻ quà tặng", "Email marketing theo nhóm khách"],
              ["Dịch vụ, ảnh, ưu đãi, đánh giá, fanpage", "Tiếp thị liên kết, tính hoa hồng"],
              ["Quản lý lịch hẹn, khách, nhân viên, thu nhập", "Tên miền riêng, ví dụ tentiem.com"],
              ["Có dòng “Website tạo bởi VaraaAi” cuối trang", "Không có dòng VaraaAi"],
            ],
          },
        },
        { p: "Website mới được dùng thử gói Pro 30 ngày. Hết 30 ngày, website vẫn chạy bình thường ở gói Miễn phí, lịch hẹn và mọi thứ bạn đã sửa vẫn giữ nguyên. Giá gói Pro theo tháng và theo năm có ở phần **“Bảng giá”** trên trang [Website](/website)." },
      ],
    },
    {
      id: "sau-khi-tao",
      title: "Làm gì ngay sau khi website chạy",
      blocks: [
        { p: "Website đã chạy, nhưng vẫn đang mang ảnh và giá của mẫu. Hãy làm năm việc sau theo thứ tự, mỗi việc vài phút:" },
        {
          ol: [
            "Đổi **logo, số điện thoại, địa chỉ và giờ mở cửa** để khách gọi và tìm đúng tiệm.",
            "Đổi **giá và thời gian từng dịch vụ**, xóa dịch vụ tiệm không làm.",
            "Thay **ảnh đầu trang** bằng ảnh thật của tiệm. Ảnh sáng, rõ, chụp ngang là đẹp nhất.",
            "Sửa **dòng tiêu đề và đoạn giới thiệu** ở trang chủ bằng lời của bạn.",
            "Tự **đặt thử một lịch** từ điện thoại khác để chắc mọi thứ đúng, rồi gửi link cho khách.",
          ],
        },
        { p: "Bấm **“Sửa website”** trên thanh chủ tiệm, những chữ và ảnh sửa được sẽ có viền vàng. Chạm vào là sửa. Phần sửa bố cục, bộ màu và các phần trên trang chủ được hướng dẫn kỹ trong bài [làm website cho salon](lesson:website-salon). Các tính năng có sẵn trong mỗi mẫu được giải thích trong bài [tính năng của website mẫu](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Các bước tạo website từ mẫu có sẵn",
    lead: "Làm trên điện thoại hoặc máy tính đều được, mất khoảng 5 phút.",
    supplies: ["Tên tiệm", "Một email bạn dùng thường xuyên", "Mã quà tặng nếu có"],
    steps: [
      { name: "Mở thư viện mẫu", text: "Vào varaaai.com/website, kéo xuống phần “Thư viện mẫu website”." },
      { name: "Chọn thị trường", text: "Bấm “Mẫu Việt Nam” nếu tiệm ở Việt Nam, “Mẫu châu Âu” nếu tiệm ở châu Âu." },
      { name: "Lọc theo ngành", text: "Mở nhóm ngành và chọn ngành của bạn, hoặc để “Tất cả” để xem hết." },
      { name: "Xem thử web demo", text: "Bấm “Xem website” để thử như khách thật, hoặc “Xem chi tiết” để xem ảnh các trang." },
      { name: "Bấm “Dùng mẫu này”", text: "Nhập tên tiệm, email, mật khẩu và mã quà tặng nếu có." },
      { name: "Bấm “Tạo website”", text: "Website của bạn mở ra ngay. Bấm “Sửa website” để đổi chữ, ảnh và giá." },
    ],
  },
  faq: [
    { q: "Website mẫu có thật sự miễn phí không?", a: "Có. Website, đặt lịch online, cửa hàng, thẻ quà tặng và quản lý tiệm đều miễn phí, không giới hạn thời gian. Gói Pro trả phí chỉ thêm chat AI, email marketing, tiếp thị liên kết, tên miền riêng và bỏ dòng VaraaAi." },
    { q: "Tôi không rành máy tính, có tự làm được không?", a: "Được. Mẫu đã có sẵn chữ, ảnh và dịch vụ. Bạn chỉ chạm vào chỗ có viền vàng để sửa, ngay trên điện thoại. Cần giúp thì nhắn cho VaraaAi." },
    { q: "Tôi có đổi sang mẫu khác sau khi đã tạo được không?", a: "Bạn đổi được ảnh, chữ, bộ màu và bố cục trang chủ bất cứ lúc nào. Nếu muốn bắt đầu lại từ một mẫu khác hẳn, hãy nhắn cho VaraaAi để được hướng dẫn mà không mất lịch hẹn và khách hàng." },
    { q: "Website có địa chỉ gì?", a: "Gói Miễn phí chạy ở địa chỉ varaaai.com/site/ten-tiem. Gói Pro dùng được tên miền riêng như tentiem.com." },
    { q: "Ngành của tôi chưa có mẫu thì sao?", a: "Chọn mẫu gần giống nhất rồi đổi chữ, ảnh và dịch vụ. Ngành ghi “Sắp có” là ngành VaraaAi đang làm mẫu riêng." },
    { q: "Mẫu châu Âu có dùng cho tiệm ở Việt Nam được không?", a: "Được, nhưng giá trong mẫu là euro và chữ là tiếng Anh hoặc tiếng Phần Lan, nên bạn sẽ phải sửa nhiều hơn. Chọn Mẫu Việt Nam sẽ nhanh hơn." },
  ],
  related: ["web-tinh-nang", "website-salon", "web-moi-gioi"],
};

export default article;
