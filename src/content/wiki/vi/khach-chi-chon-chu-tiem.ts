import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-chon-chu-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tho-nail-khong-co-khach-khach-chi-chon-chu-tiem",
  lesson: "khach-chi-chon-chu-tiem",
  category: "salon",
  title: "Thợ nail không có khách vì ai cũng đòi chủ làm: 3 việc chủ tiệm cần đổi",
  metaTitle: "Thợ nail không có khách, ai cũng đòi chủ: 3 việc cần đổi",
  metaDescription:
    "Thợ nail không có khách trong khi lịch chủ tiệm kín từ sáng tới tối? Cách giới thiệu thợ, đặt giá theo người làm và mở lịch online để ghế nào cũng có khách.",
  keyword: "thợ nail không có khách",
  keywords: [
    "khách chỉ chọn chủ tiệm",
    "cách chia khách cho thợ nail",
    "giới thiệu thợ nail với khách",
    "giá làm nail theo tay nghề thợ",
    "chủ tiệm nail quá tải",
    "đặt lịch nail chọn thợ",
  ],
  excerpt: "Tiệm năm ghế mà chạy như tiệm một ghế. Ba việc giúp khách biết tới từng thợ: hồ sơ có ảnh mẫu, giá theo người làm, lịch online thấy giờ trống của mỗi người.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-chi-chon-chu-tiem"),
    alt: "Tranh vẽ chủ tiệm mặc áo đỏ nâu, tạp dề vàng đang suy nghĩ ở bên trái, bốn thợ ngồi ghế chờ khách ở bên phải",
  },
  takeaways: [
    "Khách chọn người họ biết. Nếu bốn thợ còn lại chưa được giới thiệu, khách sẽ tiếp tục đòi chủ làm.",
    "**Giới thiệu thợ bằng tên và tay nghề**, mỗi người một bộ ảnh mẫu riêng trên trang của tiệm.",
    "**Đặt giá theo người làm**: muốn đúng chủ làm thì giá cao hơn, thợ khác giá mềm hơn.",
    "**Mở lịch online** để khách thấy giờ trống của từng thợ, chủ khỏi trả lời từng tin nhắn.",
    "Đếm số khách của từng thợ mỗi tuần để biết việc đổi có ăn thua hay chưa.",
  ],
  intro: [
    "Thợ nail không có khách, còn lịch của chủ tiệm thì kín từ sáng tới tối: nhiều người mở tiệm riêng xong mới gặp cảnh này. Tay nghề của chủ kéo khách tới, rồi chính tay nghề đó giữ khách lại ở đúng một cái ghế.",
    "Bài viết đi cùng video “Khách chỉ chọn chủ tiệm, thợ ngồi chờ: 3 việc cần đổi” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và các thợ trong video là nhân vật minh họa, các con số là ví dụ. Bạn thay số của tiệm mình vào rồi tính lại theo cùng cách.",
  ],
  sections: [
    {
      id: "tiem-nam-ghe-chay-nhu-mot-ghe",
      title: "Vì sao tiệm năm ghế mà chạy như tiệm một ghế",
      blocks: [
        { p: "Chị Thu làm nail mười năm. Khách thương tay nghề nên chị mở tiệm riêng và thuê thêm bốn thợ. Ngày đầu tin nhắn đổ về liên tục, nhưng tin nào cũng giống nhau: “Chị làm cho em nha”, “Em đợi chị cũng được ạ”, “Thợ khác em chưa quen”." },
        { p: "Lịch của chị kín từ 9 giờ sáng tới 9 giờ tối. Bốn ghế kia ngồi chờ. Nhìn vào thì tiệm rất đông, thật ra chỉ có một người đang làm." },
        { img: { src: img("lich-hom-nay-chu-kin-tho-trong"), alt: "Bảng “Lịch hôm nay” với các cột Chị Thu, Thợ 1, Thợ 2, Thợ 3, Thợ 4: cột của chị Thu kín, cột của bốn thợ để trống", caption: "Một cột kín, bốn cột trống. Mở lịch tiệm bạn ra xem có giống vậy không.", w: 900, h: 980 } },
        { p: "Lỗi không nằm ở khách. Đi làm đẹp là giao bàn tay mình cho người khác, nên ai cũng chọn người họ đã biết. Khách biết chị Thu vì đã gặp chị nhiều năm. Còn Linh, Vy, Tú thì khách chưa từng nghe tên, chưa thấy một bộ móng nào họ làm. Với khách, “thợ khác” là một ô trống." },
        { note: "Hỏi thử năm khách quen gần nhất: “Em biết tên thợ nào trong tiệm chị không?”. Nếu đa số chỉ nhớ tên bạn, bạn đã biết phải bắt đầu từ đâu.", kind: "tip", title: "Thử ngay hôm nay" },
      ],
    },
    {
      id: "tinh-thu-ghe-trong",
      title: "Tính thử: ghế trống làm tiệm mất bao nhiêu",
      blocks: [
        { p: "Video đưa ra một phép tính đơn giản. Một người làm giỏi lắm được 8 khách một ngày. Năm ghế thì lẽ ra là 30 khách. Nếu chỉ ghế của chủ có khách, tiệm đang dùng 8 trên 30, tức khoảng 27% sức của mình." },
        { img: { src: img("tinh-thu-8-va-30-khach"), alt: "Biểu đồ “Tính thử”: 1 người làm giỏi lắm 8 khách, 5 ghế lẽ ra 30 khách, ghi chú ví dụ minh họa số khách mỗi ngày", caption: "8 khách so với 30 khách mỗi ngày, số ví dụ trong video.", w: 900, h: 980 } },
        { p: "Bây giờ ghép thêm giá. Lấy giá ví dụ trong video: chủ làm 450K, thợ làm 300K. Bảng dưới chỉ tính tiền thu một ngày, chưa trừ lương, mặt bằng và vật tư." },
        {
          table: {
            head: ["Cách chạy tiệm", "Cách tính", "Tiền thu một ngày"],
            rows: [
              ["Chỉ chủ có khách, giá chung 300K", "8 × 300K", "2,4 triệu"],
              ["Chủ làm 6 khách giá riêng 450K, thợ chưa có khách", "6 × 450K", "2,7 triệu"],
              ["Chủ 6 khách, bốn thợ mỗi người 3 khách", "6 × 450K + 12 × 300K", "6,3 triệu"],
              ["Chủ 6 khách, bốn thợ mỗi người 6 khách", "6 × 450K + 24 × 300K", "9,9 triệu"],
            ],
          },
        },
        { p: "Dòng thứ hai đáng để ý: chủ làm ít hơn hai khách mà tiền thu vẫn nhỉnh hơn. Hai khách dư ra đó là hai khách đầu tiên để giới thiệu cho thợ. Muốn biết sau khi trừ chi phí còn lại bao nhiêu, đọc tiếp bài [lợi nhuận một bộ móng](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "gioi-thieu-tho",
      title: "Việc thứ nhất: giới thiệu thợ bằng tên và tay nghề",
      blocks: [
        { p: "Dòng chữ “thợ lành nghề, nhiệt tình” không giúp khách chọn được ai. Khách cần một cái tên, một việc người đó làm tốt và vài tấm ảnh để tự nhìn. Trong video, chị Thu giới thiệu Linh chuyên vẽ gel, Vy chuyên đắp bột, Tú chuyên móng chân và spa." },
        { img: { src: img("gioi-thieu-ba-tho"), alt: "Bảng “Giới thiệu thợ”: Linh chuyên vẽ gel, Vy chuyên đắp bột, Tú chuyên móng chân và spa, mỗi người có ảnh mẫu riêng", caption: "Mỗi thợ một tên, một thế mạnh, một bộ ảnh mẫu.", w: 900, h: 980 } },
        { p: "Phần giới thiệu mỗi thợ chỉ cần bốn thứ:" },
        {
          ul: [
            "**Tên** khách gọi được, và một tấm ảnh chụp rõ mặt.",
            "**Một thế mạnh**, chọn đúng thứ thợ làm chắc tay nhất.",
            "**6 đến 10 ảnh mẫu do chính thợ đó làm.** Đừng lấy ảnh trên mạng hay ảnh của chủ, khách tới thấy khác là mất tin.",
            "**Một câu ngắn** kiểu người thật nói: “Linh thích vẽ hoa nhỏ và màu nhẹ, làm kỹ, hơi chậm một chút.”",
          ],
        },
        { p: "Trên VaraaAi, mỗi thợ có hồ sơ và lịch riêng, bạn làm theo bài [thêm nhân viên](lesson:nhan-vien). Sau khi có hồ sơ, nhắc tên thợ trong bài đăng, ở quầy và cả lúc bạn đang làm cho khách: “Bộ này Linh vẽ đó em.”" },
      ],
    },
    {
      id: "gia-theo-nguoi-lam",
      title: "Việc thứ hai: đặt giá theo người làm",
      blocks: [
        { p: "Khi giá của chủ bằng giá của thợ, khách không có lý do gì để thử thợ khác. Giá theo người làm cho khách một lựa chọn rõ ràng: muốn đúng chủ làm thì trả cao hơn, chọn thợ khác thì giá mềm mà bộ móng vẫn đẹp." },
        { img: { src: img("gia-theo-nguoi-lam"), alt: "Bảng “Giá theo người làm”: chị Thu làm theo yêu cầu 450K, thợ chính sơn gel tay 350K, thợ sơn gel tay 300K, ghi chú giá ví dụ", caption: "Ba mức giá ví dụ cho cùng một dịch vụ sơn gel tay.", w: 900, h: 980 } },
        { p: "Nhớ nói lý do cho gọn: chủ nhận ít khách hơn nên giờ của chủ có giá riêng. Tránh nói thợ rẻ vì tay nghề kém, câu đó vừa làm khách sợ vừa làm thợ buồn. Trong phần dịch vụ của VaraaAi, bạn đặt được giá riêng cho từng người cùng một dịch vụ, xem bài [menu dịch vụ](lesson:dich-vu). Nếu tiệm đang tính nâng giá chung, đọc thêm bài [tăng giá làm nail](lesson:tang-gia-lam-nail) để báo khách cho êm." },
      ],
    },
    {
      id: "lich-online-tung-tho",
      title: "Việc thứ ba: cho khách thấy giờ trống của từng thợ",
      blocks: [
        { p: "Khi khách nhắn “Chị Thu rảnh giờ nào?”, câu trả lời chỉ có thể nói về chị Thu. Còn khi khách mở trang đặt lịch, họ thấy chị Thu kín tới thứ Năm, trong khi Linh trống 2 giờ chiều nay. Người cần gấp sẽ tự chọn Linh, và chị không phải thuyết phục ai." },
        { p: "Dán [link đặt lịch](lesson:chia-se-link) vào tin nhắn trả lời tự động, trang cá nhân và chỗ ghim đầu trang. Câu trả lời mẫu:" },
        { note: "“Dạ em xem giờ trống ở đây nha, có lịch của cả chị và các bạn thợ. Chiều nay Linh còn chỗ, Linh chuyên vẽ gel, em bấm vào tên Linh xem ảnh mẫu thử.”", kind: "tip", title: "Câu trả lời để sẵn trong điện thoại" },
        { p: "Trong video, sau ba tháng ghế nào cũng có khách và chị Thu lần đầu nghỉ ngày Chủ nhật. Đó là câu chuyện minh họa, tiệm bạn có thể nhanh hơn hoặc chậm hơn. Cách biết chắc là đếm: mỗi Chủ nhật ghi lại từng thợ làm bao nhiêu khách, bao nhiêu người đòi đúng chủ." },
      ],
    },
  ],
  howTo: {
    title: "Kế hoạch bốn tuần để thợ bắt đầu có khách",
    id: "ke-hoach-bon-tuan",
    after: "lich-online-tung-tho",
    lead: "Làm từng tuần một, vừa làm khách vừa chuẩn bị được.",
    steps: [
      { name: "Tuần 1: đếm và chụp ảnh", text: "Ghi số khách của từng người trong tuần. Nhờ mỗi thợ chụp lại những bộ móng đẹp họ vừa làm, chụp gần cửa sổ, nền sạch." },
      { name: "Tuần 2: làm hồ sơ từng thợ", text: "Chọn một thế mạnh cho mỗi người, chọn 6 đến 10 ảnh, viết một câu giới thiệu rồi đưa lên trang của tiệm." },
      { name: "Tuần 3: đặt giá theo người làm", text: "Tách giá của chủ, thợ chính và thợ. Ghi ngày áp dụng và báo khách quen trước khi đổi." },
      { name: "Tuần 4: mở lịch online và giới thiệu tận miệng", text: "Gửi link đặt lịch cho mọi tin nhắn hỏi giờ. Mỗi ngày tự tay giới thiệu ít nhất một khách cho một thợ." },
      { name: "Cuối tháng: đếm lại", text: "So số khách của từng thợ với tuần 1. Ai vẫn trống thì xem lại ảnh mẫu, thế mạnh đã chọn và khung giờ người đó làm." },
    ],
  },
  faq: [
    { q: "Vì sao khách chỉ muốn chủ tiệm làm?", a: "Vì chủ là người duy nhất họ biết. Khách chưa thấy tên, ảnh mẫu hay thế mạnh của các thợ khác, nên họ chọn phương án chắc ăn. Khi thợ được giới thiệu rõ ràng, khách có căn cứ để thử." },
    { q: "Giá của chủ nên cao hơn giá của thợ bao nhiêu?", a: "Video dùng ví dụ 450K cho chủ, 350K cho thợ chính và 300K cho thợ. Đó không phải mức chuẩn. Hãy chọn mức chênh đủ để khách phải cân nhắc, rồi xem sau một tháng lịch của chủ có bớt kín không." },
    { q: "Đặt giá theo người làm có làm thợ buồn không?", a: "Có thể, nếu thợ chỉ nghe tin qua bảng giá. Hãy nói trước với cả nhóm: giá khác nhau theo kinh nghiệm và số khách mỗi người nhận, và nói rõ khi nào một thợ được lên mức giá cao hơn." },
    { q: "Khách quen nói chỉ tin chủ thì trả lời sao?", a: "Đừng nói bạn bận. Hãy giới thiệu một thợ cụ thể và ở gần để kiểm tra, hoặc cho khách chọn ngày của chủ hay ngày của thợ. Bài “Khách chỉ tin chủ tiệm” trong cùng khóa có sẵn câu nói mẫu." },
    { q: "Tiệm chỉ có hai người thì có cần làm không?", a: "Có, và còn dễ hơn vì bạn chỉ phải giới thiệu một người. Làm hồ sơ có ảnh mẫu cho thợ đó, mở lịch riêng và mời khách cần giờ gấp chọn thợ đó." },
  ],
  related: ["khach-chi-tin-chu-tiem", "chia-khach-cho-tho", "nhan-vien", "dich-vu"],
};

export default article;
