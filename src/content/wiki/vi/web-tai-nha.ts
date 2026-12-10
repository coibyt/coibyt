import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tai-nha/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-website-dich-vu-tai-nha-don-dep-sua-chua",
  lesson: "web-tai-nha",
  category: "website",
  title: "Làm website dịch vụ tại nhà: dọn nhà, vệ sinh máy lạnh, sửa điện nước, khách nhập địa chỉ và đặt giờ thợ đến",
  metaTitle: "Làm website dịch vụ tại nhà: dọn dẹp, sửa máy lạnh",
  metaDescription:
    "Hướng dẫn làm website dịch vụ tại nhà từ mẫu có sẵn: khách nhập địa chỉ, chọn ngày và giờ thợ đến, bạn xem lịch kèm địa chỉ và bấm chỉ đường. Miễn phí.",
  keyword: "website dịch vụ tại nhà",
  keywords: [
    "website dọn nhà theo giờ",
    "đặt lịch vệ sinh máy lạnh online",
    "website thợ sửa điện nước",
    "phần mềm quản lý dịch vụ giúp việc",
    "đặt thợ đến nhà",
    "website giặt sofa tại nhà",
  ],
  excerpt: "Hai mẫu cho dịch vụ đến tận nhà khách: Sparkle Home Cleaning (dọn nhà, giặt sofa) và CoolFix Home (máy lạnh, điện nước). Khách nhập địa chỉ khi đặt, bạn bật Tại nhà cho từng dịch vụ và xem lịch đến nhà kèm nút chỉ đường.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-don-dep-nha-sparkle-home", 1200, 675),
    alt: "Trang chủ website Sparkle Home Cleaning trên máy tính với tiêu đề Về nhà là thấy sạch thơm, ảnh nhân viên hút bụi và nút Đặt lịch dọn nhà",
  },
  takeaways: [
    "Có mẫu cho **dọn nhà, tổng vệ sinh, giặt sofa** (Sparkle Home Cleaning) và **máy lạnh, điện nước** (CoolFix Home).",
    "Mỗi dịch vụ làm ở nhà khách được bật ô **Tại nhà** trong mục **Dịch vụ tại nhà**. Khi đặt, khách phải nhập **Địa chỉ của bạn** trước rồi mới chọn ngày, giờ.",
    "Khách chọn **Giờ đến**, không chọn thợ. Hệ thống tự giao cho người đang rảnh giờ đó.",
    "Bạn thấy **Lịch đến nhà khách (14 ngày tới)** với tên, số điện thoại, địa chỉ và nút **Chỉ đường** mở Google Maps.",
    "Hệ thống không tự tính đường đi. Hãy cộng thời gian di chuyển vào ô **Thời gian dọn dẹp sau (phút)** và ghi rõ khu vực phục vụ trên web.",
  ],
  intro: [
    "Khách gọi dọn nhà hay thợ sửa máy lạnh thường hỏi ba câu: giá bao nhiêu, mấy giờ đến được, và có đến tận chỗ tôi không. Một website dịch vụ tại nhà trả lời cả ba ngay trên điện thoại: bảng giá rõ ràng, giờ trống thật, và khách tự nhập địa chỉ khi đặt. Bạn bớt phải nghe máy, nhắn tin hỏi địa chỉ, ghi chép vào sổ.",
    "Bài này dùng hai mẫu ở TP. Hồ Chí Minh trong thư viện [website mẫu](/website) của VaraaAi: Sparkle Home Cleaning cho dọn dẹp và CoolFix Home cho máy lạnh, điện nước. Nếu chưa có website, bạn đọc bài [chọn website mẫu miễn phí](lesson:web-chon-mau) trước.",
  ],
  sections: [
    {
      id: "chon-mau-tai-nha",
      title: "Chọn mẫu theo loại việc",
      blocks: [
        {
          table: {
            head: ["Mẫu", "Hợp với", "Nhóm dịch vụ có sẵn"],
            rows: [
              ["Sparkle Home Cleaning", "Giúp việc theo giờ, tổng vệ sinh, giặt sofa thảm", "Dọn nhà định kỳ, Tổng vệ sinh, Sofa & thảm"],
              ["CoolFix Home", "Thợ máy lạnh, điện nước, sửa đồ gia dụng", "Máy lạnh, Điện nước"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-don-dep-nha"), alt: "Trang chủ website Sparkle Home Cleaning trên điện thoại với tiêu đề Về nhà là thấy sạch thơm và nút Đặt lịch dọn nhà", caption: "Mẫu Sparkle Home Cleaning cho dịch vụ dọn nhà." } },
        { img: { ...img("trang-chu-website-sua-may-lanh"), alt: "Trang chủ website CoolFix Home Technicians với ảnh thợ mặc đồng phục xanh đang vệ sinh máy lạnh trên tường", caption: "Mẫu CoolFix Home cho thợ máy lạnh và điện nước." } },
        { p: "Cả hai mẫu đều có trang chủ, bảng giá, ưu đãi, cửa hàng và đặt lịch. Mỗi mẫu có sẵn 3 nhân viên và 6 sản phẩm: nước lau sàn, khăn microfiber cho Sparkle; lưới lọc máy lạnh, bóng LED, lõi lọc nước cho CoolFix. Bạn thay bằng đồ mình thật sự bán, hoặc xóa hết sản phẩm thì mục cửa hàng tự ẩn." },
      ],
    },
    {
      id: "bang-gia-tai-nha",
      title: "Bảng giá: bán theo giờ hoặc theo việc",
      blocks: [
        { p: "Dọn nhà dễ bán theo giờ, khách biết ngay trả bao nhiêu. Mẫu Sparkle có:" },
        {
          table: {
            head: ["Dịch vụ", "Giá", "Thời gian"],
            rows: [
              ["Dọn nhà 2 tiếng", "300.000đ", "120 phút"],
              ["Dọn nhà 3 tiếng", "420.000đ", "180 phút"],
              ["Giặt ủi & gấp đồ", "150.000đ", "60 phút"],
              ["Tổng vệ sinh nhà", "1.200.000đ", "300 phút"],
              ["Dọn nhà trả phòng", "1.600.000đ", "360 phút"],
              ["Giặt sofa", "600.000đ", "90 phút"],
            ],
          },
        },
        { img: { ...img("bang-gia-don-nha-theo-gio"), alt: "Bảng giá dọn nhà định kỳ trên điện thoại: dọn nhà 2 tiếng 300.000 đồng, 3 tiếng 420.000 đồng, giặt ủi gấp đồ 150.000 đồng", caption: "Giá dọn nhà bán theo giờ, mỗi dịch vụ có nút Đặt." } },
        { p: "Thợ sửa chữa thì bán theo việc. Mẫu CoolFix có **Vệ sinh máy lạnh** 200.000đ (60 phút), **Nạp gas & kiểm tra** 350.000đ, **Sửa máy lạnh tại nhà** 250.000đ, **Lắp bình nóng lạnh** 400.000đ, **Sửa ống nước, bồn rửa** và **Sửa máy giặt** 250.000đ." },
        { img: { ...img("bang-gia-ve-sinh-sua-may-lanh"), alt: "Bảng giá máy lạnh của CoolFix: vệ sinh máy lạnh 200.000 đồng, nạp gas và kiểm tra 350.000 đồng, sửa máy lạnh tại nhà 250.000 đồng", caption: "Giá máy lạnh chia theo từng việc." } },
        {
          ul: [
            "Với việc sửa chữa, giá trên web là **phí đến kiểm tra và công sửa**. Ghi rõ trong mô tả là vật tư, linh kiện tính riêng, như mẫu CoolFix ghi “vật tư tính riêng”.",
            "Ghi **thời gian** đủ cho ca khó nhất. Nhà 3 phòng ngủ mà chỉ ghi 120 phút thì thợ sẽ trễ ca sau.",
            "Nhà to hay nhỏ khác nhau nhiều thì tách dịch vụ: căn hộ dưới 70m², nhà phố, biệt thự.",
          ],
        },
      ],
    },
    {
      id: "khach-nhap-dia-chi",
      title: "Khách đặt lịch và nhập địa chỉ thế nào",
      blocks: [
        { p: "Khách bấm **Đặt** cạnh dịch vụ, hoặc nút đặt lịch trên trang chủ. Trang đặt dịch vụ tại nhà khác trang đặt thường ở chỗ: ô địa chỉ nằm đầu tiên, và khách không chọn nhân viên." },
        {
          ol: [
            "Ô **Địa chỉ của bạn**: khách gõ số nhà, đường, phường/xã, thành phố. Dòng nhắc bên dưới ghi **“Nhân viên sẽ đến địa chỉ này. Ghi thêm tầng, mã cổng nếu có.”** Địa chỉ phải có ít nhất 5 ký tự, tối đa 300.",
            "Mục **Ngày**: chọn **Hôm nay**, **Ngày mai** hoặc ngày khác trong 21 ngày tới. Ngày kín lịch hiện **“Ngày này đã kín. Hãy chọn ngày khác.”**",
            "Mục **Giờ đến**: mỗi giờ trống là một nút. Có hai thợ cùng rảnh lúc 9:00 thì vẫn chỉ một nút 9:00.",
          ],
        },
        { img: { ...img("nhap-dia-chi-dat-lich-tai-nha"), alt: "Bước đặt dọn nhà 2 tiếng với ô Địa chỉ của bạn đã điền số nhà ở Thảo Điền, bên dưới là mục Ngày và Giờ đến", caption: "Địa chỉ được nhập trước, rồi mới chọn ngày và giờ." } },
        { img: { ...img("chon-gio-tho-den-tong-tien"), alt: "Bước chọn ngày và giờ thợ đến với nút Ngày mai đang chọn và lưới giờ đến từ 07:00, mỗi nút cách nhau 15 phút", caption: "Khách chọn giờ thợ đến nhà." } },
        { p: "Chọn giờ xong, phía dưới hiện ô **Ghi chú (không bắt buộc)**. Đây là chỗ khách tả bệnh của máy: “máy lạnh phòng ngủ chảy nước”, “nhà có chó”, “gửi xe ở hầm B1”. Khách chưa đăng nhập thì điền **Thông tin của bạn**: họ tên, email, số điện thoại và mật khẩu. Tài khoản VaraaAi được tạo cùng lúc để khách xem và hủy lịch." },
        { img: { ...img("ghi-chu-thong-tin-khach-dat-tai-nha"), alt: "Phần ghi chú với dòng máy lạnh phòng ngủ chảy nước tầng 3, bên dưới là Thông tin của bạn gồm họ tên, email, số điện thoại, mật khẩu", caption: "Ghi chú giúp thợ mang đúng đồ nghề." } },
        { p: "Cuối cùng là dòng **Tổng · thanh toán khi xong việc** với giá dịch vụ, và nút **“Đặt lịch tại nhà”**. Đặt xong, khách thấy **“Đã đặt lịch!”** và nhận email xác nhận. Dịch vụ tại nhà không thu cọc online: khách trả khi thợ làm xong." },
        { note: "Website mẫu không nhận đặt thật. Bạn có thể bấm thử đến bước chọn giờ để xem khách thấy gì, nhưng phải tạo website của riêng mình thì mới nhận được lịch.", kind: "info", title: "Đặt thử trên mẫu" },
      ],
    },
    {
      id: "chu-cai-dat-tai-nha",
      title: "Chủ tiệm cài đặt: bật Tại nhà và xem lịch kèm địa chỉ",
      blocks: [
        { p: "Bạn tạo dịch vụ như bình thường trong mục **Dịch vụ** (tên, giá, thời gian, ảnh). Sau đó đánh dấu dịch vụ nào làm ở nhà khách:" },
        {
          ol: [
            "Mở mục **Dịch vụ tại nhà** trong menu quản lý. Nếu ngành của bạn là dịch vụ tại nhà, mục này có sẵn. Nếu không thấy, vào **Cài đặt**, phần **Đặt lịch & chính sách**, mục **Chức năng thêm**, bật **Dịch vụ tại nhà**.",
            "Trong danh sách dịch vụ, đánh dấu ô **Tại nhà** cho từng dịch vụ thợ đến nhà khách. Lưu ngay khi bấm, không cần nút lưu.",
            "Mở website, bấm thử một dịch vụ: trang đặt phải có ô **Địa chỉ của bạn**.",
          ],
        },
        { p: "Một tiệm có thể vừa làm tại tiệm vừa làm tại nhà. Ví dụ tiệm nail bật **Tại nhà** chỉ cho dịch vụ “Làm nail tại nhà”, các dịch vụ khác vẫn đặt như cũ và khách vẫn chọn thợ. Mẫu CoolFix cũng vậy: ngành gốc là làm đẹp, nhưng vì đã có dịch vụ bật Tại nhà nên mục này luôn hiện trong menu." },
        { p: "Khi có lịch, đầu trang **Dịch vụ tại nhà** hiện **Lịch đến nhà khách (14 ngày tới)**: ngày giờ, tên và số điện thoại khách, dịch vụ, thợ được giao, địa chỉ. Nút **Chỉ đường** mở Google Maps chỉ đường tới địa chỉ đó, thợ bấm là đi. Địa chỉ cũng được ghi ở dòng đầu phần ghi chú của lịch hẹn, nên trong lịch làm việc hằng ngày bạn và thợ đều thấy." },
        { note: "Hệ thống không kiểm tra khách ở quận nào và không tự cộng thời gian đi đường. Hãy ghi rõ khu vực phục vụ (ví dụ Quận 1, 3, Bình Thạnh, Thủ Đức) trên trang chủ và trong mô tả dịch vụ. Gặp địa chỉ quá xa, gọi khách để đổi giờ hoặc hủy.", kind: "warn", title: "Khu vực phục vụ" },
      ],
    },
    {
      id: "thoi-gian-di-chuyen",
      title: "Thời gian đi đường, ca làm của thợ và giữ khách quay lại",
      blocks: [
        { p: "Giờ trống trên web đi theo ca làm của từng nhân viên, giống tiệm bình thường. Muốn thợ có thời gian chạy xe sang nhà sau, mở dịch vụ trong mục **Dịch vụ** và nhập số phút vào ô **Thời gian dọn dẹp sau (phút)**, ví dụ 30. Khách vẫn thấy 60 phút, nhưng thợ được giữ trống thêm 30 phút sau mỗi ca." },
        {
          ul: [
            "Thêm thợ trong **Nhân viên** và cài đúng ca làm. Thợ nghỉ ngày nào thì ngày đó ít giờ trống hơn.",
            "Dọn nhà định kỳ: tặng **Thẻ tích điểm**, ví dụ dọn 10 lần tặng 1 lần.",
            "Vào mùa nóng, đăng **ưu đãi** vệ sinh máy lạnh có đếm ngược, hoặc **mã giảm giá** cho khách cũ.",
            "**Thẻ quà tặng** gói tổng vệ sinh là món quà tân gia dễ bán.",
            "Email nhắc lịch trước giờ hẹn giúp khách nhớ ở nhà mở cửa.",
          ],
        },
        { p: "Cách bật các chức năng này có trong bài [tính năng của website mẫu](lesson:web-tinh-nang). Tiệm sửa xe, rửa xe mà khách mang xe tới thì xem bài [website garage, rửa xe](lesson:web-sua-xe). Massage, vật lý trị liệu tại nhà có thể đọc thêm bài [website trị liệu](lesson:web-tri-lieu)." },
      ],
    },
  ],
  howTo: {
    title: "Mở đặt lịch dịch vụ tại nhà",
    lead: "Mất khoảng 30 phút.",
    supplies: ["Bảng giá từng việc", "Danh sách quận, huyện phục vụ", "Ca làm của từng thợ"],
    steps: [
      { name: "Tạo website từ mẫu", text: "Chọn Sparkle Home Cleaning hoặc CoolFix Home, bấm Dùng mẫu này." },
      { name: "Sửa bảng giá", text: "Đổi tên, giá, thời gian cho đúng việc bạn làm. Ghi vật tư tính riêng nếu có." },
      { name: "Bật Tại nhà", text: "Mở Dịch vụ tại nhà, đánh dấu Tại nhà cho từng dịch vụ thợ đến nhà khách." },
      { name: "Cộng thời gian đi đường", text: "Trong mỗi dịch vụ, nhập số phút đi đường vào ô Thời gian dọn dẹp sau." },
      { name: "Thêm thợ và ca làm", text: "Thêm nhân viên với ảnh và ca làm thật." },
      { name: "Ghi khu vực phục vụ", text: "Viết rõ các quận bạn đến trên trang chủ và trong mô tả dịch vụ." },
      { name: "Kiểm tra", text: "Mở website trên điện thoại, chọn một dịch vụ và xem có ô Địa chỉ của bạn." },
    ],
  },
  faq: [
    { q: "Website dịch vụ tại nhà có miễn phí không?", a: "Có. Website và đặt lịch tại nhà đều miễn phí. Website mới được dùng thử gói Pro 30 ngày." },
    { q: "Khách nhập địa chỉ ở đâu?", a: "Ở ô Địa chỉ của bạn, nằm đầu trang đặt lịch. Chưa nhập địa chỉ thì không bấm được nút Đặt lịch tại nhà." },
    { q: "Khách có chọn được thợ không?", a: "Không. Khách chọn giờ đến, hệ thống giao cho thợ đang rảnh giờ đó. Bạn xem thợ nào đi trong mục Dịch vụ tại nhà và trong lịch." },
    { q: "Có giới hạn khu vực phục vụ không?", a: "Hệ thống không tự chặn theo khu vực. Ghi rõ các quận bạn phục vụ trên web, và gọi lại cho khách nếu địa chỉ quá xa." },
    { q: "Khách trả tiền thế nào?", a: "Khách trả khi thợ làm xong. Trang đặt ghi rõ Tổng · thanh toán khi xong việc, không thu cọc online." },
    { q: "Thợ tìm đường đến nhà khách thế nào?", a: "Trong Lịch đến nhà khách, mỗi lịch có nút Chỉ đường mở Google Maps tới đúng địa chỉ khách nhập." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-sua-xe", "web-tri-lieu"],
};

export default article;
