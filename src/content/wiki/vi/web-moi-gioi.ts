import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "website-cong-ty-moi-gioi-nha-dat",
  lesson: "web-moi-gioi",
  category: "website",
  title: "Website công ty môi giới nhà đất: trang cho khách mua, kho hàng, chia khách và hoa hồng trong một hệ thống",
  metaTitle: "Website công ty môi giới nhà đất miễn phí, có kho hàng",
  metaDescription:
    "Mẫu website công ty môi giới nhà đất của VaraaAi: khách tìm nhà phố, căn hộ, hẹn xem nhà; nhân viên nhập căn, chia khách, tính hoa hồng. Hướng dẫn từng bước.",
  keyword: "website công ty môi giới nhà đất",
  keywords: [
    "phần mềm quản lý môi giới bất động sản",
    "website môi giới nhà phố căn hộ",
    "quản lý kho hàng bất động sản",
    "chia khách cho sale bất động sản",
    "tính hoa hồng môi giới nhà đất",
    "mẫu website bất động sản miễn phí",
  ],
  excerpt: "Một website cho khách mua và thuê, cùng một khu làm việc cho giám đốc, trưởng nhóm và sale. Bài này đi qua cả hai phía và cách tạo công ty của bạn.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("chuyen-vien-moi-gioi-dan-khach-xem-can-ho", 1200, 675),
    alt: "Chuyên viên môi giới dẫn một cặp vợ chồng trẻ xem căn hộ có cửa kính lớn nhìn ra thành phố",
  },
  takeaways: [
    "Website công ty môi giới có **hai phía**: trang cho khách tìm nhà, và **Khu vực nhân viên** để quản lý kho hàng, khách và tiền.",
    "Khách lọc theo **mua hoặc thuê, loại nhà, quận, giá, số phòng ngủ**, xem ảnh, thông số, tính khoản vay và để lại số **hẹn xem nhà**.",
    "Số nhà chính xác **không hiện công khai**. Khách chỉ biết khu vực cho tới khi hẹn xem.",
    "Có ba vai trò: **Giám đốc, Trưởng nhóm, Nhân viên sale**, mỗi người thấy và làm được những việc khác nhau.",
    "Bản demo **An Cư Realty** có 20 căn mẫu, bạn thử mọi vai trò mà không cần đăng ký.",
  ],
  intro: [
    "Một website công ty môi giới nhà đất thường chỉ là nơi đăng tin. Còn kho hàng nằm trong file Excel, khách nằm trong Zalo của từng sale, và hoa hồng thì cuối tháng mới ngồi tính. Mẫu website môi giới của VaraaAi gộp những việc đó vào một chỗ: khách xem nhà trên web, còn nhân viên nhập căn, gọi chủ, chăm khách và xem hoa hồng ngay trên điện thoại.",
    "Bài này giới thiệu cả hệ thống qua bản demo An Cư Realty, một công ty môi giới giả lập ở TP. Hồ Chí Minh. Hai bài tiếp theo đi sâu vào [nhập căn và kho hàng](lesson:web-moi-gioi-nhap-can) và [chia khách, hoa hồng](lesson:web-moi-gioi-hoa-hong).",
  ],
  sections: [
    {
      id: "xem-ban-demo",
      title: "Xem bản demo An Cư Realty",
      blocks: [
        { p: "Vào trang [Website](/website), mở nhóm **Dịch vụ & Đào tạo**, chọn **Môi giới nhà đất & Căn hộ**. Thẻ mẫu An Cư Realty có ba nút: **“Xem web”** mở trang cho khách, **“Thử quản lý”** mở Khu vực nhân viên, **“Dùng mẫu này”** tạo công ty của bạn." },
        { img: { ...img("the-mau-moi-gioi"), alt: "Thẻ mẫu An Cư Realty trong thư viện website với ảnh trang chủ, nút Xem web, Thử quản lý và Dùng mẫu này", caption: "Thẻ mẫu môi giới trong thư viện website." } },
        { p: "Bạn cũng mở thẳng bản demo ở địa chỉ [varaaai.com/estate/agency/an-cu-realty](/estate/agency/an-cu-realty). Dải vàng ở trên cùng nhắc đây là web mẫu: tên và số điện thoại đều không thật, dữ liệu tự làm mới sau mỗi 6 giờ. Bạn cứ bấm thử mọi nút." },
      ],
    },
    {
      id: "trang-cho-khach",
      title: "Trang cho khách: tìm nhà phố và căn hộ",
      blocks: [
        { p: "Trang chủ mở bằng một ảnh lớn, dòng tiêu đề của công ty và khung tìm kiếm. Khách chọn **Mua** hoặc **Thuê**, rồi lọc theo:" },
        {
          ul: [
            "**Loại nhà**: nhà phố hoặc căn hộ.",
            "**Khu vực**: các quận công ty đang có hàng.",
            "**Mức giá**: các khoảng giá bán hoặc giá thuê mỗi tháng.",
            "**Số phòng ngủ**.",
          ],
        },
        { img: { ...img("web-moi-gioi-trang-chu"), alt: "Trang chủ web môi giới An Cư Realty với ảnh thành phố, tiêu đề tìm nhà phố và căn hộ đã kiểm tra pháp lý và khung tìm Mua hoặc Thuê", caption: "Trang chủ có khung tìm kiếm ngay đầu trang." } },
        { p: "Bấm **“Tìm”**, khách thấy danh sách căn phù hợp. Mỗi thẻ có ảnh, giá, trạng thái như **Đang bán**, loại nhà, quận, mã căn, diện tích, số phòng ngủ, phòng tắm và số tầng. Dưới khung tìm kiếm là **Căn nổi bật**, **Căn mới đăng** và lý do nên mua qua công ty." },
        { img: { ...img("web-moi-gioi-tim-can"), alt: "Kết quả tìm kiếm 2 căn phù hợp, mỗi căn có ảnh nhà phố, giá 9,8 tỷ và 23,5 tỷ, mã căn, diện tích và số phòng", caption: "Kết quả tìm kiếm: ảnh, giá, mã căn và thông số chính." } },
      ],
    },
    {
      id: "trang-tung-can",
      title: "Trang từng căn: ảnh, thông số, khoản vay, hẹn xem nhà",
      blocks: [
        { p: "Bấm vào một căn, khách thấy ảnh lướt ngang, mã căn, tiêu đề, đường và quận, giá, rồi bảng thông số: diện tích, số tầng, phòng ngủ, phòng tắm, hướng, mặt tiền, đường hoặc hẻm, và **pháp lý** (sổ hồng riêng, sổ chung, hợp đồng mua bán, đang thế chấp)." },
        { img: { ...img("web-moi-gioi-chi-tiet-can"), alt: "Trang chi tiết căn AC101 nhà phố 4 tầng hẻm xe hơi với ảnh, giá 9,8 tỷ, diện tích 72 mét vuông và nút Gọi ngay, Hẹn xem nhà", caption: "Trang một căn: ảnh, giá, thông số, và hai nút luôn ở cuối màn hình." } },
        { p: "Số nhà chính xác không hiện. Khách chỉ thấy đường, phường, quận và bản đồ khu vực. Như vậy khách không tự tìm tới gặp chủ nhà để bỏ qua công ty." },
        { p: "Phía dưới có **máy tính khoản vay**: khách kéo tỷ lệ vay, số năm và lãi suất để thấy số tiền trả tháng đầu. Cuối trang là form **Hẹn xem nhà**: khách để lại tên và số điện thoại, yêu cầu đi thẳng tới một chuyên viên, kèm mã căn khách đang xem." },
        { img: { ...img("web-moi-gioi-hen-xem-nha"), alt: "Máy tính khoản vay báo trả tháng đầu khoảng 82,9 triệu đồng và form Hẹn xem nhà với ô họ tên, số điện thoại, nhu cầu và nút Gửi yêu cầu", caption: "Máy tính khoản vay và form hẹn xem nhà." } },
        { note: "Nút **“Gọi ngay”** gọi hotline của công ty, không phải số của chủ nhà. Mọi khách đều đi qua công ty.", kind: "info" },
      ],
    },
    {
      id: "khu-vuc-nhan-vien",
      title: "Khu vực nhân viên và ba vai trò",
      blocks: [
        { p: "Cuối trang chủ có đường dẫn **Khu vực nhân viên**. Ở bản demo, bạn chọn đóng vai một trong sáu người để xem hệ thống dưới góc nhìn của họ. Ở công ty thật, mỗi nhân viên đăng nhập bằng tài khoản VaraaAi của mình." },
        { img: { ...img("web-moi-gioi-chon-vai-tro"), alt: "Màn hình Thử với vai trò liệt kê giám đốc Trần Minh Quân, trưởng nhóm Lê Thu Hà và bốn nhân viên sale chuyên lấy hàng hoặc chuyên bán khách", caption: "Bản demo: chọn một người để thử vai trò của họ." } },
        {
          table: {
            head: ["Vai trò", "Làm được gì"],
            rows: [
              ["Giám đốc", "Duyệt căn, chốt giao dịch, chi hoa hồng, đổi tỷ lệ chia và tiền thưởng, thêm hoặc cho nghỉ nhân viên"],
              ["Trưởng nhóm", "Duyệt căn mới, chia lại khách, xem toàn bộ kho hàng của nhóm"],
              ["Nhân viên sale", "Nhập căn mới, gọi chủ nhà, chăm khách được chia, xem hoa hồng của mình"],
            ],
          },
        },
        { p: "Khu vực nhân viên có các thẻ: **Hôm nay** (việc cần làm ngay), **Kho hàng**, **Nhập căn**, **Duyệt căn** (cho quản lý), **Khách**, **Hoa hồng** và **Cài đặt** (cho giám đốc)." },
      ],
    },
    {
      id: "tao-cong-ty",
      title: "Tạo website môi giới cho công ty của bạn",
      blocks: [
        {
          ol: [
            "Đăng nhập hoặc tạo tài khoản VaraaAi.",
            "Trong thư viện website, ở thẻ An Cư Realty, bấm **“Dùng mẫu này”**.",
            "Nhập **Tên công ty / văn phòng**, **Hotline** và **Thành phố**, rồi bấm **“Tạo web”**.",
            "Bạn được đưa vào Khu vực nhân viên với vai trò **Giám đốc**. Website cho khách đã có địa chỉ riêng theo tên công ty.",
            "Vào **Cài đặt**, thêm nhân viên và gửi link mời qua Zalo. Cách làm có trong bài [chia khách và hoa hồng](lesson:web-moi-gioi-hoa-hong).",
            "Nhân viên bắt đầu [nhập căn đầu tiên](lesson:web-moi-gioi-nhap-can) ngay trên điện thoại.",
          ],
        },
        { p: "Website dùng miễn phí. Công ty mới được dùng thử gói Pro 30 ngày, đầu Khu vực nhân viên hiện số ngày còn lại. Mỗi tài khoản tạo được một công ty." },
        { note: "Hãy nhập vài căn thật và duyệt chúng trước khi gửi link website cho khách. Website trống sẽ làm khách mất niềm tin.", kind: "tip", title: "Có hàng rồi mới quảng cáo" },
      ],
    },
  ],
  howTo: {
    title: "Thử toàn bộ hệ thống trên bản demo trong 10 phút",
    steps: [
      { name: "Mở trang cho khách", text: "Vào varaaai.com/estate/agency/an-cu-realty, chọn Mua, Nhà phố, bấm Tìm." },
      { name: "Hẹn xem một căn", text: "Mở căn AC101, kéo xuống form Hẹn xem nhà, nhập một tên và số điện thoại thử." },
      { name: "Vào Khu vực nhân viên", text: "Bấm Khu vực nhân viên ở cuối trang, chọn vai Nhân viên sale." },
      { name: "Xem khách vừa để lại", text: "Ở thẻ Hôm nay hoặc Khách, yêu cầu bạn vừa gửi đã được chia cho một sale." },
      { name: "Đổi sang Giám đốc", text: "Bấm Đổi vai trò, chọn Giám đốc, xem thẻ Hoa hồng và Cài đặt." },
    ],
  },
  faq: [
    { q: "Website môi giới có tốn phí không?", a: "Website dùng miễn phí. Công ty mới được dùng thử gói Pro 30 ngày." },
    { q: "Khách có thấy số điện thoại chủ nhà không?", a: "Không. Khách chỉ thấy hotline của công ty và khu vực của căn, không thấy số nhà chính xác hay số chủ nhà." },
    { q: "Có đăng được căn cho thuê không?", a: "Được. Mỗi căn chọn Mua hoặc Thuê. Căn cho thuê hiện giá thuê mỗi tháng." },
    { q: "Một công ty có bao nhiêu nhân viên?", a: "Giám đốc thêm bao nhiêu nhân viên cũng được, chia vào các nhóm có trưởng nhóm." },
    { q: "Dữ liệu demo có bị người khác thấy không?", a: "Bản demo là công ty giả lập dùng chung, ai cũng thử được và dữ liệu tự làm mới sau 6 giờ. Công ty bạn tạo là riêng của bạn." },
    { q: "Website có ba thứ tiếng không?", a: "Có. Khách và nhân viên đổi giữa tiếng Việt, tiếng Anh và tiếng Phần Lan bằng nút ở trên cùng." },
  ],
  related: ["web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-chon-mau"],
};

export default article;
