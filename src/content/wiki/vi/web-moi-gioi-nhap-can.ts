import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-nhap-can/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "nhap-can-quan-ly-kho-hang-moi-gioi",
  lesson: "web-moi-gioi-nhap-can",
  category: "website",
  title: "Nhập căn và quản lý kho hàng môi giới trên điện thoại: ảnh, sổ, giữ căn, duyệt căn, gọi chủ nhà",
  metaTitle: "Nhập căn, quản lý kho hàng môi giới trên điện thoại",
  metaDescription:
    "Hướng dẫn nhập căn tại nhà chủ bằng điện thoại: ảnh, vị trí, sổ, giấy ký gửi, giữ căn 3 tháng, kiểm tra trùng, duyệt căn có thưởng và nhắc gọi lại chủ nhà.",
  keyword: "quản lý kho hàng môi giới",
  keywords: [
    "nhập căn bất động sản",
    "phần mềm kho hàng nhà đất",
    "kiểm tra căn trùng môi giới",
    "giữ căn cho người lấy hàng",
    "ẩn số điện thoại chủ nhà",
    "thưởng nhập căn cho sale",
  ],
  excerpt: "Sale nhập căn ngay tại nhà chủ, quản lý duyệt và thưởng, hệ thống nhắc gọi lại chủ nhà và tự ẩn căn lâu không ai cập nhật.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("nha-pho-4-tang-trong-hem-xe-hoi", 1200, 675),
    alt: "Nhà phố 4 tầng mới xây trong hẻm xe hơi, mặt tiền gỗ và kính, cây xanh hai bên",
  },
  takeaways: [
    "Sale nhập căn tại nhà chủ bằng điện thoại: **ít nhất 5 ảnh nhà**, vị trí GPS, **ảnh sổ 2 mặt** và **giấy ký gửi** có chữ ký chủ.",
    "Người lấy căn được **giữ căn 3 tháng** (đổi được từng căn) và tự **gia hạn**.",
    "Hệ thống **báo trùng** khi cùng số điện thoại chủ, cùng số sổ hoặc cùng địa chỉ.",
    "Quản lý bấm **Duyệt & đăng**, người lấy căn được **thưởng 100.000đ** mỗi căn. Giám đốc đổi được số tiền này.",
    "Sau **7 ngày** chưa gọi chủ, căn hiện **Cần gọi lại**. Sau **30 ngày** không ai gọi, căn tự ẩn khỏi web.",
  ],
  intro: [
    "Kho hàng là tài sản lớn nhất của một công ty môi giới. Nhưng ở nhiều văn phòng, kho hàng nằm rải rác trong điện thoại từng sale: ảnh trong Zalo, số chủ nhà trong danh bạ, giá cũ trong file Excel. Khi sale nghỉ việc, công ty mất luôn cả kho hàng. Phần quản lý kho hàng môi giới trong website mẫu của VaraaAi giữ mọi căn ở một chỗ, có người chịu trách nhiệm, có lịch sử, và tự nhắc khi căn bị bỏ quên.",
    "Bài này đi theo đường đi của một căn: từ lúc sale ngồi ở nhà chủ, tới lúc quản lý duyệt, lên web, rồi được gọi kiểm tra định kỳ. Ảnh chụp từ bản demo [An Cư Realty](/estate/agency/an-cu-realty).",
  ],
  sections: [
    {
      id: "nhap-can-moi",
      title: "Nhập căn mới ngay tại nhà chủ",
      blocks: [
        { p: "Trong Khu vực nhân viên, bấm thẻ **Nhập căn**. Đầu trang ghi rõ thưởng mỗi căn được duyệt. Sale điền từ trên xuống:" },
        {
          ul: [
            "**Hình thức**: Mua hoặc Thuê. **Loại nhà**: Nhà phố hoặc Căn hộ.",
            "**Tiêu đề tin**, ví dụ “Nhà phố 4 tầng hẻm xe hơi”.",
            "**Số nhà / tầng, Đường, Phường, Quận / huyện**. Bấm **“Lấy vị trí hiện tại”** để ghim vị trí bằng GPS khi đang đứng ở nhà.",
            "Diện tích, số tầng, phòng ngủ, phòng tắm, hướng, mặt tiền, đường hoặc hẻm, pháp lý.",
          ],
        },
        { img: { ...img("moi-gioi-form-nhap-can"), alt: "Form Nhập căn mới với nút Mua hoặc Thuê, Nhà phố hoặc Căn hộ, ô tiêu đề tin, địa chỉ và nút Lấy vị trí hiện tại", caption: "Phần đầu form nhập căn." } },
        { p: "Phần dưới là giá và thông tin chủ nhà:" },
        {
          ul: [
            "**Giá chủ chào** và **Giá thấp nhất chủ chịu bán**. Giá thấp nhất chỉ nhân viên thấy, khách không bao giờ thấy.",
            "**Phí môi giới chủ nhà trả** (phần trăm).",
            "**Giữ căn (tháng)**, mặc định 3.",
            "**Tên chủ nhà** và **SĐT chủ nhà**.",
            "**Mô tả** căn nhà.",
          ],
        },
      ],
    },
    {
      id: "anh-so-ky-gui",
      title: "Ảnh nhà, ảnh sổ và giấy ký gửi",
      blocks: [
        { p: "Cuối form có ba nút chụp ảnh. Bấm là mở camera điện thoại, hoặc chọn ảnh có sẵn:" },
        {
          table: {
            head: ["Nút", "Cần gì", "Ai thấy"],
            rows: [
              ["Chụp / chọn ảnh nhà", "Ít nhất 5, tối đa 15 ảnh", "Khách trên web và nhân viên"],
              ["Chụp sổ 2 mặt", "Tối đa 4 ảnh", "Chỉ người lấy căn và quản lý"],
              ["Chụp giấy ký gửi có chữ ký chủ nhà", "Tối đa 2 ảnh", "Chỉ người lấy căn và quản lý"],
            ],
          },
        },
        { img: { ...img("moi-gioi-anh-nhap-can"), alt: "Phần dưới form nhập căn với ô giá chủ chào, giá thấp nhất, phí môi giới, giữ căn 3 tháng, chủ nhà, mô tả và ba nút chụp ảnh nhà, sổ, giấy ký gửi", caption: "Giá, chủ nhà và ba nút chụp ảnh." } },
        { p: "Ảnh được tự thu nhỏ trước khi gửi, nên gửi được cả khi sóng yếu. Ảnh sổ và giấy ký gửi không bao giờ hiện trên web cho khách. Bấm **“Gửi duyệt”**, căn nhận mã, ví dụ AC121, và nằm ở trạng thái **Chờ duyệt**." },
        { note: "Chụp ảnh nhà ban ngày, đủ mặt tiền, phòng khách, bếp, phòng ngủ, toilet và view. Căn đủ ảnh rõ thì quản lý duyệt nhanh, khách trên web cũng hỏi nhiều hơn.", kind: "tip", title: "Ảnh tốt duyệt nhanh" },
      ],
    },
    {
      id: "kiem-tra-trung",
      title: "Kiểm tra căn trùng",
      blocks: [
        { p: "Hai sale cùng lấy một căn là chuyện thường gặp, và hay dẫn tới tranh cãi hoa hồng. Khi căn được gửi, hệ thống so với kho hàng theo ba thứ: **số điện thoại chủ nhà**, **số sổ** và **địa chỉ**. Số điện thoại được so cả khi viết có dấu cách hay không." },
        { p: "Nếu giống một căn đã có, căn mới mang dòng cảnh báo **“Có thể trùng với căn AC101. Quản lý sẽ kiểm tra khi duyệt.”** Quản lý mở cả hai căn ra so trước khi quyết định duyệt hay trả lại. Công ty nên thống nhất từ đầu quy tắc khi trùng, ví dụ căn nào có giấy ký gửi trước thì được giữ." },
      ],
    },
    {
      id: "duyet-can",
      title: "Duyệt căn và thưởng nhập căn",
      blocks: [
        { p: "Trưởng nhóm và giám đốc thấy thẻ **Duyệt căn**. Mỗi căn chờ có mã, người lấy căn, giờ gửi, tiêu đề, giá, diện tích, quận, pháp lý và ảnh nhà xếp trước ảnh sổ." },
        { img: { ...img("moi-gioi-duyet-can"), alt: "Thẻ Duyệt căn với hai căn chờ AC118 và AC119, mỗi căn có ảnh, giá, diện tích, nút Duyệt và đăng cộng 100.000 đồng và nút Trả lại", caption: "Quản lý duyệt căn, thưởng hiện ngay trên nút." } },
        {
          ul: [
            "**“Duyệt & đăng (+100.000 đ)”**: căn lên web ở trạng thái **Đang bán**, người lấy căn được ghi một khoản thưởng.",
            "**“Trả lại”**: quản lý ghi lý do, ví dụ “thiếu ảnh bếp”. Căn chuyển sang **Bị trả lại** và không lên web. Sale nhập lại căn với đủ thông tin.",
          ],
        },
        { p: "Thưởng nhập căn được cộng dồn trong thẻ **Hoa hồng**. Giám đốc bấm **“Chi thưởng”** khi đã trả tiền. Số tiền thưởng mỗi căn do giám đốc đặt trong **Cài đặt**, mặc định 100.000đ." },
      ],
    },
    {
      id: "giu-can",
      title: "Giữ căn: ai lấy căn thì được hưởng phần người lấy căn",
      blocks: [
        { p: "Người lấy căn được giữ căn trong thời hạn ghi khi nhập, mặc định 3 tháng. Trong thời hạn đó, khi căn được bán, phần hoa hồng **Người lấy căn** thuộc về họ, dù ai là người bán. Trang căn trong Khu vực nhân viên ghi **Giữ căn đến** ngày nào." },
        { p: "Gần hết hạn, người lấy căn bấm **“Gia hạn giữ căn”** và chọn số tháng. Quá hạn mà chưa gia hạn, căn hiện **Hết hạn giữ căn** để quản lý biết và giao lại cho người khác chăm. Giám đốc đổi thời hạn mặc định cho căn mới trong **Cài đặt**." },
      ],
    },
    {
      id: "kho-hang-goi-chu",
      title: "Kho hàng, gọi chủ nhà và nhắc gọi lại",
      blocks: [
        { p: "Thẻ **Kho hàng** có ô tìm theo mã căn, đường, quận, và hai nút lọc **Tất cả** và **Căn của tôi**. Mỗi căn hiện trạng thái, mã, giá, quận, người lấy căn, lần gọi chủ gần nhất và chủ nhà." },
        { img: { ...img("moi-gioi-kho-hang"), alt: "Kho hàng với ô tìm kiếm, nút Tất cả và Căn của tôi, ba căn có trạng thái Đang bán hoặc Chờ duyệt và số chủ nhà bị che một phần", caption: "Sale khác thấy số chủ nhà bị che." } },
        { p: "**Số chủ nhà được che** với sale không phải người lấy căn, ví dụ 0123 ••• 120. Họ bấm **“Gọi chủ nhà”**: hệ thống ghi lại ai gọi lúc nào, rồi mở cuộc gọi. Người lấy căn và quản lý thấy số đầy đủ cùng giá thấp nhất, phí môi giới, số sổ, ảnh sổ và giấy ký gửi." },
        { img: { ...img("moi-gioi-goi-chu-nha"), alt: "Khu vực nhân viên trong trang căn AC101 với người lấy căn, ngày giữ căn, lần gọi chủ cuối, giá thấp nhất và các nút Gọi chủ nhà, Đổi giá, Gia hạn giữ căn", caption: "Khu vực nhân viên trong trang một căn." } },
        { note: "Khi mở cuộc gọi, điện thoại của sale vẫn hiện số chủ nhà. Muốn giấu số hoàn toàn cần dùng thêm dịch vụ tổng đài ảo. Nút gọi hiện tại giúp biết ai đã liên hệ chủ nhà và khi nào.", kind: "warn", title: "Che số chưa phải giấu số" },
        { p: "Sau mỗi cuộc gọi, bấm **“Đã gọi, chủ vẫn bán”**, **“Đổi giá”**, **“Ghi chú sau cuộc gọi”** hoặc **“Đổi trạng thái”** (Đang thương lượng, Đã đặt cọc, Đã bán, Tạm ngưng). Mọi thao tác được ghi vào **Lịch sử** của căn." },
        { p: "Nếu **7 ngày** chưa ai gọi chủ, căn hiện trong mục **“Căn cần gọi lại chủ nhà”** ở thẻ **Hôm nay** của người lấy căn. Nếu **30 ngày** không ai gọi, căn chuyển sang **Cần kiểm tra** và tự ẩn khỏi web, để khách không gọi hỏi một căn đã bán. Gọi lại và bấm “Đã gọi, chủ vẫn bán” là căn lên web lại." },
        { img: { ...img("moi-gioi-viec-hom-nay"), alt: "Thẻ Hôm nay của sale với hoa hồng tháng này 104 triệu, một khách mới chờ gọi và căn AC106 cần gọi lại chủ nhà sau 9 ngày", caption: "Thẻ Hôm nay gom khách chờ gọi và căn cần gọi lại." } },
      ],
    },
  ],
  howTo: {
    title: "Nhập một căn từ đầu đến khi lên web",
    supplies: ["Điện thoại có camera và GPS", "Sổ và giấy ký gửi có chữ ký chủ nhà"],
    steps: [
      { name: "Mở Nhập căn", text: "Trong Khu vực nhân viên, bấm thẻ Nhập căn." },
      { name: "Điền thông tin căn", text: "Chọn Mua hoặc Thuê, loại nhà, tiêu đề, địa chỉ, bấm Lấy vị trí hiện tại, điền diện tích và số phòng." },
      { name: "Điền giá và chủ nhà", text: "Giá chủ chào, giá thấp nhất, phí môi giới, thời hạn giữ căn, tên và số chủ nhà." },
      { name: "Chụp ảnh", text: "Ít nhất 5 ảnh nhà, sổ 2 mặt và giấy ký gửi." },
      { name: "Gửi duyệt", text: "Bấm Gửi duyệt. Căn nhận mã và chờ quản lý." },
      { name: "Quản lý duyệt", text: "Trưởng nhóm hoặc giám đốc bấm Duyệt & đăng. Căn lên web, người lấy căn được thưởng." },
    ],
  },
  faq: [
    { q: "Khách có thấy ảnh sổ không?", a: "Không. Ảnh sổ, giấy ký gửi, giá thấp nhất và số chủ nhà chỉ người lấy căn và quản lý thấy." },
    { q: "Hai sale nhập cùng một căn thì sao?", a: "Hệ thống báo trùng theo số chủ nhà, số sổ hoặc địa chỉ. Quản lý xem và quyết định khi duyệt." },
    { q: "Ai được đổi giá căn?", a: "Người lấy căn và quản lý. Lần đổi giá được ghi vào lịch sử căn." },
    { q: "Căn bị tự ẩn có mất không?", a: "Không. Căn chỉ ẩn khỏi web cho khách. Gọi lại chủ và bấm “Đã gọi, chủ vẫn bán” là căn hiện lại." },
    { q: "Nhập căn khi mất sóng được không?", a: "Cần có mạng khi bấm Gửi duyệt. Ảnh được thu nhỏ nên gửi nhanh cả khi sóng yếu." },
    { q: "Đổi số ngày nhắc gọi lại ở đâu?", a: "Giám đốc vào Cài đặt, ô “Ẩn căn nếu không ai gọi chủ trong (ngày)”." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
