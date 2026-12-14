import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nam-con-so-moi-tuan/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "con-so-chu-tiem-nail-can-theo-doi",
  lesson: "nam-con-so-moi-tuan",
  category: "salon",
  title: "Năm con số chủ tiệm nail cần theo dõi mỗi tuần, chỉ mười phút sáng Thứ Hai",
  metaTitle: "5 con số chủ tiệm nail cần theo dõi mỗi tuần",
  metaDescription:
    "Năm con số chủ tiệm nail cần theo dõi mỗi tuần: số khách, tiền thu, hẹn lần sau, giờ trống và khách hủy. Có bảng mẫu, cách đọc và việc nên sửa trước tiên.",
  keyword: "con số chủ tiệm nail cần theo dõi",
  keywords: ["quản lý tiệm nail bằng con số", "theo dõi doanh thu tiệm nail", "bảng theo dõi tiệm nail hàng tuần", "tỉ lệ khách hẹn lại", "giờ trống tiệm nail", "chỉ số kinh doanh salon"],
  excerpt: "“Tiệm dạo này sao?” “Chắc cũng được.” Năm con số viết vào một hàng mỗi sáng Thứ Hai sẽ cho bạn câu trả lời thật, và biết tuần này nên sửa gì.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-nam-con-so-moi-tuan"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô chủ tiệm ngồi bấm máy tính, bên phải cô giơ hai ngón tay",
  },
  takeaways: [
    "Năm số: **khách tới, tiền thu, khách hẹn lần sau, giờ trống, khách hủy hoặc không tới**.",
    "Mỗi sáng **Thứ Hai, mười phút**, viết năm số vào một hàng.",
    "Một tuần chưa nói lên gì. **So với các tuần trước** mới thấy tiệm đi lên hay đi xuống.",
    "Số nào xấu đi thì tuần đó **chỉ sửa một số đó**.",
    "Số nào chưa biết thì bắt đầu đếm từ tuần này, chưa cần đếm hoàn hảo.",
  ],
  intro: [
    "Những con số chủ tiệm nail cần theo dõi không nhiều như bạn sợ. Năm số là đủ, và lấy được hết từ cuốn sổ hẹn với ngăn kéo tiền. Không có chúng thì chuyện hay gặp là thế này: bạn hỏi chị Thu “Tiệm dạo này sao?”, chị nói “Chắc cũng được.” “Chắc” là bao nhiêu thì chị cũng không biết.",
    "Bài viết này đi cùng bài học video “5 con số chủ tiệm nên nhìn mỗi sáng Thứ Hai” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Các phép tính, bảng nhiều tuần và phần “số xấu thì sửa gì” được viết thêm để bạn dùng.",
  ],
  sections: [
    {
      id: "nam-con-so",
      title: "Năm con số, mỗi số trả lời một câu hỏi",
      blocks: [
        {
          table: {
            head: ["Con số", "Ví dụ tuần này", "Trả lời câu hỏi", "Lấy ở đâu"],
            rows: [
              ["Số khách tới", "62", "Tiệm đông hay vắng?", "Đếm lịch đã làm xong"],
              ["Tiền thu", "24,8 triệu", "Đông vậy có ra tiền không?", "Sổ thu cuối mỗi ngày"],
              ["Khách hẹn luôn lần sau", "25", "Mấy tuần tới có khách không?", "Đánh dấu lúc tính tiền"],
              ["Giờ trống", "18 giờ", "Còn chỗ cho ai nữa?", "Giờ mở cửa của thợ trừ giờ có khách"],
              ["Khách hủy, không tới", "5", "Giờ nào mất vào phút chót?", "Đánh dấu trong lịch"],
            ],
          },
        },
        { h3: "Số khách và tiền thu: nhìn chung một cặp" },
        { img: { src: img("tien-thu-tuan-nay"), w: 900, h: 980, alt: "Khung hình video “Tiền thu”: 24,8 triệu trong tuần, ghi chú ví dụ minh họa", caption: "24,8 triệu chia cho 62 khách là 400 nghìn một khách." } },
        { p: "Lấy 24,8 triệu chia 62 khách ra 400 nghìn một khách. Con số chia này rất đáng nhìn. Khách tăng mà tiền mỗi khách giảm thì có thể tuần đó bạn giảm giá nhiều, hoặc khách chọn toàn bộ rẻ. Nhớ là tiền thu chưa phải tiền lời, còn trừ chi phí như trong bài [lời của một bộ móng](lesson:loi-nhuan-mot-bo-mong)." },
        { h3: "Khách hẹn luôn lần sau: con số nhìn về phía trước" },
        { img: { src: img("hen-lan-sau-25-tren-62"), w: 900, h: 980, alt: "Khung hình video “Hẹn lần sau”: 25 trên 62 khách, ghi chú ví dụ minh họa", caption: "Cứ 10 khách thì khoảng 4 người đã có hẹn kế tiếp." } },
        { p: "25 trên 62 là khoảng 40%. Bốn số kia kể chuyện tuần đã qua, còn số này cho biết vài tuần tới lịch sẽ dày hay thưa. Tăng được nó cũng không tốn tiền, chỉ cần một câu hỏi lúc tính tiền." },
        { h3: "Giờ trống: ghi cả ngày nào" },
        { img: { src: img("gio-trong-chieu-thu-ba"), w: 900, h: 980, alt: "Khung hình video “Giờ trống”: 18 giờ, chiều Thứ Ba, ghi chú ví dụ minh họa", caption: "Biết trống lúc nào thì mới biết mời ai." } },
        { p: "Trống 18 giờ mà dồn vào chiều Thứ Ba thì dễ xử lý hơn 18 giờ rải rác khắp tuần. Nếu một bộ mất 90 phút, 18 giờ là chỗ cho 12 bộ. Với 400 nghìn một bộ, đó là 4,8 triệu nếu lấp kín, mà chẳng ai lấp kín được hết. Con số đó chỉ để bạn biết chỗ nào đáng bỏ công nhất." },
        { h3: "Khách hủy, không tới" },
        { p: "Năm khách trong một tuần. Nếu không lấp được người khác, năm bộ 400 nghìn là 2 triệu. Ghi riêng hai loại: hủy sớm thì bạn còn kịp mời người khác, không tới mà không báo thì giờ đó mất luôn." },
      ],
    },
    {
      id: "viet-vao-mot-hang",
      title: "Viết năm số vào một hàng",
      blocks: [
        { img: { src: img("bang-nam-con-so"), w: 900, h: 980, alt: "Khung hình video bảng năm con số: số khách 62, tiền thu 24,8 triệu, hẹn lần sau 25, giờ trống 18 giờ, hủy hoặc không tới 5, ghi chú ví dụ minh họa", caption: "Hẹn lần sau càng nhiều càng tốt. Giờ trống và khách hủy càng ít càng tốt." } },
        { p: "Một cuốn vở, một bảng tính, hay một tờ giấy dán trong bếp đều được. Mỗi tuần một hàng. Bảng dưới lấy tuần của chị Thu, ba tuần sau là số giả định để bạn thấy cách đọc:" },
        {
          table: {
            head: ["Tuần", "Khách", "Tiền thu", "Hẹn lần sau", "Giờ trống", "Hủy, không tới"],
            rows: [
              ["1", "62", "24,8 triệu", "25", "18", "5"],
              ["2", "60", "24 triệu", "31", "19", "4"],
              ["3", "64", "25,6 triệu", "33", "16", "5"],
              ["4", "66", "26,4 triệu", "34", "14", "9"],
            ],
          },
        },
        { p: "Đọc theo cột, đừng đọc theo hàng. Hẹn lần sau đi lên đều, giờ trống giảm: việc đang làm có vẻ đúng hướng. Nhưng tuần bốn khách hủy nhảy từ 5 lên 9. Nếu chỉ nhìn tiền thu thì tuần bốn là tuần đẹp nhất, và bạn bỏ sót chuyện đó." },
        { note: "Đừng lo vì một tuần xấu. Mưa, lễ, trường nghỉ, một thợ ốm đều làm số lệch. Ghi một chữ bên cạnh, ví dụ “nghỉ lễ”, rồi nhìn ba, bốn tuần liền. So tuần có lễ với cùng dịp năm trước thì đúng hơn.", kind: "tip", title: "Nhìn cả dãy" },
      ],
    },
    {
      id: "moi-tuan-sua-mot-so",
      title: "Số nào xấu đi, tuần đó chỉ sửa một số",
      blocks: [
        { p: "Sửa năm thứ một lúc thì tuần sau có khá lên cũng không biết nhờ đâu, mà thợ cũng mệt. Chọn một số, làm một việc, rồi Thứ Hai tới nhìn lại." },
        {
          table: {
            head: ["Số xấu đi", "Một việc để thử tuần này", "Đọc thêm"],
            rows: [
              ["Số khách", "Nhắn mười khách quen lâu không tới", "[Khách 3 tháng không tới](lesson:khach-3-thang-khong-toi)"],
              ["Tiền mỗi khách", "Hỏi thăm móng, mời đúng một món", "[Mời khách làm thêm](lesson:moi-them-dich-vu)"],
              ["Hẹn lần sau", "Hỏi từng khách lúc tính tiền, đưa một ngày cụ thể", "[Khách mới không quay lại](lesson:khach-moi-khong-quay-lai)"],
              ["Giờ trống", "Gợi ý giờ vắng cho khách linh động, hoặc dùng giờ đó để tập nghề", "[Tháng đông, tháng vắng](lesson:thang-dong-thang-vang)"],
              ["Hủy, không tới", "Nhắc hẹn trước một ngày, xem lại chính sách cọc", "[Đặt cọc giữ lịch](lesson:dat-coc-giu-lich)"],
            ],
          },
        },
        { p: "Hai số cùng xấu thì chọn số nào dễ làm hơn. Hẹn lần sau thường là chỗ bắt đầu nhẹ nhất, vì cả tiệm làm được ngay hôm nay." },
        { note: "Đây là số của tiệm, đừng biến thành bảng xếp hạng thợ. Người làm bộ khó sẽ ít khách hơn, người mới sẽ trống nhiều hơn. Muốn nói chuyện với riêng ai thì nói riêng, kèm câu hỏi em cần gì.", kind: "warn", title: "Đừng đem số ra so thợ" },
      ],
    },
    {
      id: "lay-so-o-dau",
      title: "Lấy số ở đâu khi chưa có phần mềm, và khi đã có",
      blocks: [
        { p: "Chưa có gì thì dùng sổ hẹn. Cuối ngày gạch một vạch cho mỗi khách đã làm, khoanh tròn khách đã hẹn lần sau, đánh chữ X cho khách hủy. Cuối tuần chỉ việc đếm. Giờ trống thì tính gọn: thợ làm bao nhiêu giờ trong tuần, trừ giờ có khách." },
        { p: "Nếu lịch của tiệm nằm trên VaraaAi, trang [Tổng quan](lesson:tong-quan) cho bạn thấy doanh thu, lịch hẹn và khách mới của tháng, có so với cùng kỳ tháng trước. Phần [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) cho số tiền thu trong kỳ bạn chọn. Giờ trống thì nhìn trên lịch, còn khách không tới thì bấm “Không đến” để sau này đếm lại được. Riêng hàng năm con số, bạn vẫn nên tự viết tay: viết ra thì mới nhớ." },
        { p: "Tuần đầu thiếu một hai số cũng không sao. Viết “chưa biết” vào ô đó. Trong năm số, số nào bạn chưa biết thì tuần này thử đếm số đó trước." },
      ],
    },
  ],
  howTo: {
    title: "Mười phút sáng Thứ Hai",
    id: "muoi-phut-thu-hai",
    after: "lay-so-o-dau",
    lead: "Làm trước khi mở cửa, pha ly cà phê rồi ngồi xuống.",
    supplies: ["Sổ hẹn hoặc lịch trên máy", "Sổ thu tiền của tuần trước", "Một trang có sáu cột"],
    steps: [
      { name: "Ba phút: đếm", text: "Số khách đã làm, số khách hẹn lần sau, số khách hủy hoặc không tới." },
      { name: "Hai phút: cộng tiền", text: "Tổng tiền thu cả tuần. Chia cho số khách để có tiền mỗi khách." },
      { name: "Hai phút: giờ trống", text: "Cộng giờ trống của các thợ, ghi ngày nào trống nhiều nhất." },
      { name: "Một phút: viết một hàng", text: "Năm số, thêm một chữ nếu tuần đó có gì lạ." },
      { name: "Hai phút: chọn một việc", text: "So với tuần trước, chọn một số để sửa và nói cho cả tiệm biết việc tuần này." },
    ],
  },
  faq: [
    { q: "Chủ tiệm nail nên theo dõi những con số nào?", a: "Năm số là đủ để bắt đầu: khách tới, tiền thu, khách hẹn luôn lần sau, giờ trống, khách hủy hoặc không tới. Khi đã quen, bạn có thể thêm tiền mỗi khách." },
    { q: "Bao nhiêu phần trăm khách hẹn lần sau là tốt?", a: "Không có mức chung cho mọi tiệm. Ví dụ trong video là 25 trên 62, khoảng 40%. Bạn so với chính tiệm mình tháng trước, thấy tăng là được." },
    { q: "Sao lại chọn Thứ Hai?", a: "Vì tuần trước vừa xong và tuần mới chưa bận. Tiệm nghỉ Thứ Hai thì chọn ngày khác, miễn tuần nào cũng đúng ngày đó." },
    { q: "Có cần tính tiền lời mỗi tuần không?", a: "Không cần. Tiền nhà, lương và thuế trả theo tháng nên tính lời theo tháng hợp hơn. Năm số mỗi tuần giúp bạn thấy chuyện sớm, trước khi tới cuối tháng." },
    { q: "Tiệm một mình tôi làm thì có cần không?", a: "Có, và còn nhanh hơn vì chỉ có một cột lịch. Làm một mình thì giờ trống và khách không tới là hai số đáng nhìn nhất." },
  ],
  related: ["tong-quan", "doanh-thu-nhan-vien", "khach-3-thang-khong-toi", "thang-dong-thang-vang"],
};

export default article;
