import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-hoa-hong/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "vi",
  slug: "chia-khach-tinh-hoa-hong-moi-gioi",
  lesson: "web-moi-gioi-hoa-hong",
  category: "website",
  title: "Chia khách và tính hoa hồng môi giới tự động: khách chia lần lượt, giao dịch, tỷ lệ chia và nhân viên",
  metaTitle: "Chia khách, tính hoa hồng môi giới tự động",
  metaDescription:
    "Hướng dẫn chia khách lần lượt cho sale, tự chuyển sau 15 phút chưa gọi, tạo giao dịch và tính hoa hồng môi giới theo tỷ lệ 20/40/5/35, thêm nhân viên bằng link.",
  keyword: "tính hoa hồng môi giới",
  keywords: [
    "chia khách cho sale bất động sản",
    "phân chia hoa hồng môi giới nhà đất",
    "quản lý khách hàng môi giới",
    "tỷ lệ hoa hồng người lấy hàng người bán",
    "quản lý nhân viên môi giới",
  ],
  excerpt: "Khách để lại số được chia lần lượt cho từng sale, 15 phút chưa gọi thì chuyển người khác. Giao dịch chốt xong, hoa hồng tự chia cho người lấy căn, người bán, trưởng nhóm và công ty.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("van-phong-cong-ty-moi-gioi-bat-dong-san", 1200, 675),
    alt: "Văn phòng công ty môi giới bất động sản với nhân viên làm việc bên máy tính, cửa kính nhìn ra các tòa nhà cao tầng",
  },
  takeaways: [
    "Khách để lại số trên web được **chia lần lượt** cho từng sale đang làm việc.",
    "Sau **15 phút** chưa ai bấm gọi, khách **tự chuyển** sang người kế tiếp.",
    "Khi chốt, quản lý tạo **giao dịch**. Phí công ty nhận được chia **20% người lấy căn, 40% người bán, 5% trưởng nhóm, 35% công ty**.",
    "Hoa hồng đi qua ba trạng thái: **Đã cọc · chờ**, **Được nhận**, **Đã chi**. Mỗi sale chỉ thấy phần của mình.",
    "Giám đốc đổi tỷ lệ, tiền thưởng, thời gian chuyển khách và thêm nhân viên trong **Cài đặt**.",
  ],
  intro: [
    "Hai chuyện làm văn phòng môi giới mất đoàn kết nhất là chia khách và tính hoa hồng. Khách vào web mà không ai gọi lại thì mất khách. Khách chỉ dồn về vài người thì người khác bỏ đi. Còn tính hoa hồng môi giới bằng tay thì cuối tháng luôn có người thắc mắc. Website mẫu môi giới của VaraaAi làm hai việc đó theo luật rõ ràng mà mọi người cùng thấy.",
    "Bài này đi qua thẻ **Khách**, **Hoa hồng** và **Cài đặt** trong Khu vực nhân viên. Ảnh chụp từ bản demo [An Cư Realty](/estate/agency/an-cu-realty/team). Nếu bạn chưa xem tổng quan, hãy đọc bài [website công ty môi giới](lesson:web-moi-gioi) trước.",
  ],
  sections: [
    {
      id: "chia-khach",
      title: "Khách được chia lần lượt cho từng sale",
      blocks: [
        { p: "Khi khách gửi form **Hẹn xem nhà** trên web, hệ thống chọn ngay người nhận: trong các sale và trưởng nhóm đang làm việc, ai **lâu nhất chưa được chia khách** thì nhận. Cứ thế lần lượt, nên khách chia đều mà không ai phải ngồi phân." },
        { p: "Người nhận thấy khách ở thẻ **Hôm nay**, mục **Khách mới chờ gọi**, và ở thẻ **Khách**. Mỗi khách có tên, số điện thoại, nguồn (Web, Facebook, Zalo, Giới thiệu, Đến văn phòng), căn khách quan tâm và nhu cầu." },
        { img: { ...img("moi-gioi-khach-duoc-chia"), alt: "Thẻ Khách với nút Khách của tôi và Tất cả khách, khách Chị Mỹ từ web quan tâm căn AC110, trạng thái Chưa gọi, nút Gọi khách, Đổi trạng thái và Chuyển cho", caption: "Mỗi khách có nguồn, căn quan tâm, người phụ trách và nút gọi." } },
        { p: "Sale bấm **“Gọi khách”** để mở cuộc gọi. Từ lúc đó khách thuộc về sale này. Sau cuộc gọi, bấm **“Đổi trạng thái”**: Đã gọi, Đã đi xem, Chốt hoặc Không mua." },
        { p: "Khách tới từ Facebook, Zalo, người quen giới thiệu hoặc khách đến văn phòng, sale bấm **“+ Thêm khách”** để nhập tay. Như vậy mọi khách đều nằm trong hệ thống chứ không chỉ trong điện thoại của một người." },
      ],
    },
    {
      id: "chuyen-sau-15-phut",
      title: "Chưa gọi sau 15 phút: khách tự chuyển người khác",
      blocks: [
        { p: "Khách nhà đất thường hỏi nhiều công ty cùng lúc. Ai gọi lại trước thường được chọn. Vì vậy mỗi khách mới hiện dòng **“còn … phút trước khi chuyển người khác”**. Hết 15 phút mà người nhận chưa bấm “Gọi khách”, khách tự chuyển sang người kế tiếp trong danh sách." },
        { p: "Trưởng nhóm và giám đốc thấy **Tất cả khách**, và chuyển một khách cho người khác bất cứ lúc nào bằng nút **“Chuyển cho”**, ví dụ khi sale nghỉ phép." },
        { note: "Sale nên bật thông báo và giữ Khu vực nhân viên trên màn hình chính điện thoại. 15 phút trôi qua rất nhanh khi đang dẫn khách khác đi xem nhà.", kind: "tip", title: "Đừng để khách bị chuyển" },
        { p: "Giám đốc đổi số phút trong **Cài đặt**, ô **“Chuyển khách nếu chưa gọi sau (phút)”**." },
      ],
    },
    {
      id: "tao-giao-dich",
      title: "Chốt căn và tạo giao dịch",
      blocks: [
        { p: "Khi khách đặt cọc, trưởng nhóm hoặc giám đốc mở căn trong Khu vực nhân viên và bấm **“Chốt giao dịch”**. Điền:" },
        {
          ul: [
            "**Giá chốt (VNĐ)**. Phí công ty nhận được tính tự động bằng giá chốt nhân với phần trăm phí môi giới chủ nhà trả đã ghi khi nhập căn.",
                        "**Người bán được**: sale đã dẫn khách và chốt.",
            "**Tên người mua**, và chọn **Từ khách** nếu khách đến từ thẻ Khách.",
          ],
        },
        { p: "Bấm **“Tạo giao dịch”**. Hệ thống tính ngay phần của từng người, ghi giao dịch ở trạng thái **Đã cọc · chờ**, và chuyển căn sang **Đã đặt cọc** để không ai dẫn khách khác tới xem nữa." },
      ],
    },
    {
      id: "chia-hoa-hong",
      title: "Cách tính hoa hồng môi giới: 20/40/5/35",
      blocks: [
        { p: "Phí công ty nhận được chia cho bốn phần theo tỷ lệ giám đốc đặt. Mặc định:" },
        {
          table: {
            head: ["Phần", "Tỷ lệ", "Ví dụ căn 9,5 tỷ, phí 190 triệu"],
            rows: [
              ["Người lấy căn", "20%", "38 triệu"],
              ["Người bán", "40%", "76 triệu"],
              ["Trưởng nhóm của người bán", "5%", "9,5 triệu"],
              ["Công ty", "35%", "66,5 triệu"],
            ],
          },
        },
        { p: "Một người vừa lấy căn vừa bán thì nhận cả hai phần. Nhóm không có trưởng nhóm thì phần trưởng nhóm về công ty." },
        { img: { ...img("moi-gioi-hoa-hong"), alt: "Thẻ Hoa hồng của giám đốc với tổng Chờ 210 triệu, Được nhận 312 triệu, Đã chi 0 và giao dịch AC103 chia cho người lấy căn, người bán, trưởng nhóm và công ty", caption: "Giám đốc thấy mọi giao dịch và phần của từng người." } },
        { p: "Giao dịch đi qua ba trạng thái, giám đốc bấm để chuyển:" },
        {
          ol: [
            "**Đã cọc · chờ**: khách đã cọc, tiền chưa về.",
            "**Được nhận**: bấm **“Đã công chứng & nhận phí”** khi công ty đã nhận phí.",
            "**Đã chi**: bấm **“Đã chi cho nhân viên”** khi đã trả hoa hồng.",
          ],
        },
        { p: "Mỗi sale chỉ thấy **Hoa hồng của tôi**: tổng Chờ, Được nhận, Đã chi, và từng giao dịch có phần của mình. Thẻ **Hôm nay** có tổng hoa hồng tháng này và **Xếp hạng tháng này** theo số căn nhập và số giao dịch." },
        { img: { ...img("moi-gioi-hoa-hong-nhan-vien"), alt: "Thẻ Hoa hồng của tôi của một sale với Được nhận 125 triệu và giao dịch AC109 có phần người bán 124,8 triệu được tô đậm", caption: "Sale thấy phần của mình được tô đậm." } },
      ],
    },
    {
      id: "cai-dat",
      title: "Cài đặt hoa hồng và quy định",
      blocks: [
        { p: "Chỉ giám đốc thấy thẻ **Cài đặt**. Ở đây có:" },
        {
          ul: [
            "**Chia hoa hồng**: bốn ô phần trăm. Tổng phải bằng 100%.",
            "**Thưởng mỗi căn được duyệt (VNĐ)**, mặc định 100.000.",
            "**Thời hạn giữ căn mặc định (tháng)**, mặc định 3.",
            "**Chuyển khách nếu chưa gọi sau (phút)**, mặc định 15.",
            "**Ẩn căn nếu không ai gọi chủ trong (ngày)**, mặc định 30.",
          ],
        },
        { img: { ...img("moi-gioi-cai-dat-hoa-hong"), alt: "Cài đặt hoa hồng và quy định với bốn ô tỷ lệ 20, 40, 5, 35 phần trăm, tổng 100 phần trăm, thưởng mỗi căn 100000 và thời hạn giữ căn 3 tháng", caption: "Giám đốc đặt tỷ lệ chia và các quy định." } },
        { note: "Thay đổi tỷ lệ chỉ áp dụng cho giao dịch tạo sau lúc lưu. Giao dịch cũ giữ nguyên số tiền đã tính, nên không ai bị đổi hoa hồng sau khi đã chốt.", kind: "info" },
      ],
    },
    {
      id: "them-nhan-vien",
      title: "Thêm nhân viên bằng link mời",
      blocks: [
        { p: "Cuối thẻ **Cài đặt** là danh sách **Nhân viên**. Giám đốc bấm **“+ Thêm nhân viên”**, nhập họ tên, số điện thoại, vai trò (Giám đốc, Trưởng nhóm, Nhân viên sale) và nhóm." },
        { img: { ...img("moi-gioi-them-nhan-vien"), alt: "Danh sách nhân viên với nút Thêm nhân viên, giám đốc Trần Minh Quân, trưởng nhóm Lê Thu Hà và sale Phạm Văn Tài có nút Cho nghỉ", caption: "Danh sách nhân viên trong Cài đặt." } },
        { p: "Hệ thống tạo một **đường link mời** riêng. Bấm **“Sao chép”** rồi gửi qua Zalo. Nhân viên đăng nhập VaraaAi, mở link, bấm **“Tham gia”** là vào được Khu vực nhân viên. Mỗi link chỉ dùng một lần. Danh sách ghi rõ ai **Đã vào**, ai **Chưa vào**." },
        { p: "Khi nhân viên nghỉ, bấm **“Cho nghỉ”**. Người đó không vào được nữa và không được chia khách mới, nhưng căn họ đã nhập và lịch sử giao dịch vẫn ở lại công ty. Bấm **“Bật lại”** nếu họ quay lại." },
      ],
    },
  ],
  howTo: {
    title: "Cài đặt công ty mới trong 10 phút",
    steps: [
      { name: "Mở Cài đặt", text: "Đăng nhập với vai trò giám đốc, bấm thẻ Cài đặt." },
      { name: "Đặt tỷ lệ chia", text: "Nhập phần trăm cho người lấy căn, người bán, trưởng nhóm và công ty sao cho tổng bằng 100%." },
      { name: "Đặt quy định", text: "Tiền thưởng mỗi căn, thời hạn giữ căn, số phút chuyển khách, số ngày ẩn căn. Bấm Lưu." },
      { name: "Thêm nhân viên", text: "Bấm + Thêm nhân viên, nhập tên, số điện thoại, vai trò và nhóm." },
      { name: "Gửi link mời", text: "Bấm Sao chép và gửi link qua Zalo cho từng người." },
      { name: "Kiểm tra", text: "Đợi danh sách báo Đã vào, rồi gửi thử một yêu cầu hẹn xem nhà trên web để xem khách được chia." },
    ],
  },
  faq: [
    { q: "Tỷ lệ 20/40/5/35 có bắt buộc không?", a: "Không. Đó là con số mặc định. Giám đốc đổi trong Cài đặt, miễn tổng bằng 100%." },
    { q: "Ai được tạo giao dịch?", a: "Trưởng nhóm và giám đốc. Chỉ giám đốc chuyển giao dịch sang Được nhận và Đã chi." },
    { q: "Sale có thấy hoa hồng của người khác không?", a: "Không. Sale chỉ thấy các giao dịch có phần của mình. Giám đốc thấy tất cả." },
    { q: "Giám đốc có được chia khách không?", a: "Không. Khách chỉ được chia cho sale và trưởng nhóm đang làm việc." },
    { q: "Nhân viên mất link mời thì sao?", a: "Giám đốc sao chép lại link trong danh sách nhân viên khi người đó chưa vào." },
    { q: "Khách sale tự nhập có bị chuyển sau 15 phút không?", a: "Khách sale tự nhập thuộc về người nhập. Người đó vẫn cần bấm “Gọi khách” trong 15 phút, nếu không khách cũng được chuyển như khách từ web. Khách do quản lý nhập được chia lần lượt." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
