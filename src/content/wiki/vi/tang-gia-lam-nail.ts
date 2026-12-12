import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tang-gia-lam-nail/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tang-gia-lam-nail-bao-khach-the-nao",
  lesson: "tang-gia-lam-nail",
  category: "salon",
  title: "Tăng giá làm nail: cách tính, cách báo khách và cách giữ khách quen",
  metaTitle: "Tăng giá làm nail: cách tính và cách báo khách quen",
  metaDescription:
    "Tăng giá làm nail mà sợ mất khách? Bảng tính số khách hòa tiền thu, tin nhắn báo tăng giá viết sẵn, và cách giữ giá cũ cho khách quen thêm hai tháng.",
  keyword: "tăng giá làm nail",
  keywords: [
    "thông báo tăng giá tiệm nail",
    "tin nhắn báo tăng giá cho khách",
    "cách tính giá làm nail",
    "tăng giá dịch vụ có mất khách không",
    "bảng giá mới tiệm nail",
    "giảm giá tiệm nail có lợi không",
  ],
  excerpt: "Từ 300K lên 330K, tiệm chỉ cần giữ 92 trên 100 khách là tiền thu không giảm. Ba bước tăng giá, bảng tính sẵn và tin nhắn mẫu để báo khách quen.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tang-gia-lam-nail"),
    alt: "Tranh vẽ chủ tiệm mặc áo đỏ nâu cầm máy tính ở bên trái, khách nhìn điện thoại với vẻ hài lòng ở bên phải",
  },
  takeaways: [
    "Tăng 10% giá thì tiệm có thể bớt khoảng 9% số khách mà **tiền thu vẫn như cũ**.",
    "Giảm 20% giá thì phải **thêm 1/4 số khách** mới thu bằng cũ, và thợ phải làm nhiều hơn.",
    "**Báo trước một tháng** ở ba chỗ: quầy, tin nhắn cho khách quen, trang đặt lịch.",
    "**Nói lý do thật**: gel tốt hơn, có bảo hành làm lại 7 ngày.",
    "**Giữ giá cũ cho khách quen thêm hai tháng** để họ thấy mình được trân trọng.",
  ],
  intro: [
    "Tăng giá làm nail là việc nhiều chủ tiệm hoãn hết năm này sang năm khác. Bộ gel tay của chị Thu trong video giá 300 nghìn, ba năm chưa đổi. Tiền thuê tăng, gel tăng, lương thợ tăng, chỉ có giá là đứng yên.",
    "Bài viết đi cùng video “Tăng giá làm nail mà sợ mất khách: 3 bước” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa và các con số là ví dụ. Bên dưới có bảng tính và tin nhắn mẫu để bạn làm với số của tiệm mình.",
  ],
  sections: [
    {
      id: "gia-dung-yen-chi-phi-tang",
      title: "Giá đứng yên thì ai đang trả phần tăng thêm",
      blocks: [
        { p: "Mỗi năm mặt bằng lên một ít, gel và dụng cụ nhập vào đắt hơn, thợ giỏi thì phải tăng lương mới giữ được. Nếu giá không đổi, phần tăng đó lấy từ tiền chủ mang về. Không ai thông báo cho bạn chuyện này, nó chỉ hiện ra ở cuối tháng." },
        { img: { src: img("chi-phi-tang-gia-dung-yen"), alt: "Bảng ba khoản đều ghi Tăng: tiền thuê mỗi năm một tăng, gel và dụng cụ nhập vào đắt hơn, lương thợ phải tăng mới giữ được người. Dòng cuối: giá đứng yên", caption: "Ba khoản đi lên, một con số đứng yên.", w: 900, h: 980 } },
        { p: "Làm thử với tiệm bạn: lấy hóa đơn ba năm trước và hóa đơn tháng này, so từng dòng. Giả sử tiền mặt bằng, gel và lương cộng lại trên mỗi bộ móng đã tăng 25K (số ví dụ) mà giá giữ nguyên 300K, thì với 100 khách một tháng bạn đang nhận ít đi 2,5 triệu cho cùng một lượng việc. Cách tách từng khoản có trong bài [lợi nhuận một bộ móng](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "tinh-thu-truoc-khi-tang",
      title: "Tính thử: mất bao nhiêu khách thì tiền thu vẫn như cũ",
      blocks: [
        { p: "Nỗi sợ của chị Thu là “khách quen bỏ đi thì sao?”. Cách bớt sợ là tính. Mỗi tháng 100 lượt khách, giá 300K, thu 30 triệu. Tăng lên 330K, chỉ cần còn 92 khách là thu khoảng 30,4 triệu. Tiền không giảm, mà tiệm làm ít hơn 8 bộ." },
        { img: { src: img("so-sanh-300k-va-330k"), alt: "Biểu đồ so sánh: giá 300K với 100 khách thu 30 triệu, giá 330K chỉ còn 92 khách thu 30,4 triệu, làm ít hơn 8 bộ, ghi chú ví dụ minh họa", caption: "Tiền thu gần như bằng nhau, việc ít hơn 8 bộ.", w: 900, h: 980 } },
        { p: "Công thức: lấy tiền thu hiện tại chia cho giá mới. Bảng dưới tính cho mức đang có 100 khách, giá 300K, số khách được làm tròn lên." },
        {
          table: {
            head: ["Thay đổi", "Giá mới", "Số khách để thu đủ 30 triệu", "So với 100 khách"],
            rows: [
              ["Tăng 5%", "315K", "96", "được bớt 4"],
              ["Tăng 10%", "330K", "91", "được bớt 9"],
              ["Tăng 15%", "345K", "87", "được bớt 13"],
              ["Tăng 20%", "360K", "84", "được bớt 16"],
              ["Giảm 10%", "270K", "112", "phải thêm 12"],
              ["Giảm 20%", "240K", "125", "phải thêm 25"],
            ],
          },
        },
        { p: "Hai dòng cuối giải thích vì sao giảm giá hay mệt mà không dư. Giảm 20% thì phải thêm 1/4 số khách mới thu bằng cũ, kèm theo 25 bộ móng, gel và giờ công. Khách quen còn học được một điều: chờ khuyến mãi rồi mới đi làm. Chuyện này có bài riêng: [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi)." },
        { note: "Bảng chỉ nói về tiền thu. Làm ít bộ hơn thì tốn ít gel và ít giờ công hơn, nên phần còn lại của tiệm thường khá hơn con số trong bảng. Muốn biết chính xác, hãy tính với chi phí thật của bạn.", kind: "info", title: "Đọc bảng cho đúng" },
      ],
    },
    {
      id: "bao-truoc-mot-thang",
      title: "Bước một: báo trước một tháng, ở ba chỗ",
      blocks: [
        { p: "Khách khó chịu nhất khi biết giá mới lúc đứng ở quầy thanh toán. Báo trước một tháng cho họ thời gian quyết định. Chị Thu báo ở ba chỗ: dán ở quầy, nhắn cho khách quen, và ghi trên trang đặt lịch." },
        { img: { src: img("bao-truoc-mot-thang-ba-cho"), alt: "Bảng “Báo trước 1 tháng”: dán ở quầy bảng giá mới ghi ngày áp dụng, nhắn khách quen qua Zalo và Messenger, trang đặt lịch để khách thấy trước khi đặt", caption: "Ba chỗ báo giá mới, chỗ nào cũng có ngày áp dụng.", w: 900, h: 980 } },
        {
          ul: [
            "**Ở quầy:** một tờ ghi giá mới và ngày áp dụng. Bạn có thể làm nhanh bằng công cụ [bảng giá](lesson:bang-gia) của VaraaAi rồi in ra.",
            "**Tin nhắn:** gửi cho khách quen trước khi họ thấy tờ giấy, để họ nghe từ bạn.",
            "**Trang đặt lịch:** viết một dòng trong mô tả dịch vụ, ví dụ “Từ ngày 1 tháng 2: 330K”. Tới ngày thì sửa giá trong [menu dịch vụ](lesson:dich-vu).",
          ],
        },
        { note: "“Chào em, từ ngày 1/2 bộ sơn gel tay bên chị sẽ là 330K. Chị đổi sang loại gel tốt hơn và bảo hành làm lại trong 7 ngày. Em là khách quen nên chị giữ giá 300K cho em tới hết tháng 3 nha. Cảm ơn em đã ủng hộ tiệm!”", kind: "tip", title: "Tin nhắn báo tăng giá cho khách quen" },
      ],
    },
    {
      id: "ly-do-that-va-gia-cu",
      title: "Bước hai và ba: lý do thật, và giá cũ cho khách quen",
      blocks: [
        { p: "Lý do của chị Thu ngắn và kiểm chứng được: gel tốt hơn, bảo hành làm lại 7 ngày. Chỉ nói điều bạn thật sự làm. Nếu không đổi gel, cứ nói thẳng là mặt bằng và vật tư đã tăng ba năm nay, khách cũng đi chợ mỗi ngày nên họ hiểu. Chưa có quy định bảo hành thì xem bài [móng bong, lỗi tại ai](lesson:mong-bong-loi-tai-ai) để viết." },
        { img: { src: img("gia-cu-cho-khach-quen"), alt: "Bảng “Giữ giá cũ cho khách quen”: khách quen giá cũ thêm 2 tháng 300K, khách mới giá mới 330K", caption: "Khách quen có thêm hai tháng giá cũ, khách mới theo giá mới.", w: 900, h: 980 } },
        { p: "Giữ giá cũ cho khách quen hai tháng tốn bao nhiêu? Giả sử 60 trong 100 khách là khách quen: 60 × 300K + 40 × 330K = 31,2 triệu. Vẫn hơn mức 30 triệu cũ. Hai tháng đó là lời cảm ơn mà tiệm vẫn trả được." },
        { p: "Có khách bỏ đi không? Trong video, có vài người. Phần lớn ở lại và tiệm bớt chạy theo số lượng. Với người hỏi giảm, trả lời nhẹ và dứt khoát:" },
        {
          ul: [
            "“Dạ giá mới áp dụng cho mọi khách em ạ, riêng em chị giữ giá cũ tới hết tháng 3.”",
            "“Nếu em muốn nhẹ tiền hơn, mình làm sơn gel trơn, bỏ phần vẽ, chị tính lại cho em.”",
            "“Chị hiểu mà. Khi nào em muốn quay lại thì tiệm luôn có chỗ cho em.”",
          ],
        },
      ],
    },
    {
      id: "dan-tho-va-theo-doi",
      title: "Dặn thợ trước, rồi theo dõi sau khi tăng",
      blocks: [
        { p: "Khách hỏi thợ nhiều hơn hỏi chủ. Cả tiệm cần nói cùng một câu: giá mới là bao nhiêu, từ ngày nào, vì sao, khách quen được gì. Thợ cũng sẽ hỏi phần của mình có đổi không, nên trả lời trước khi họ phải hỏi. Giá là cách tiệm nói tay nghề của thợ đáng bao nhiêu." },
        { p: "Sau khi đổi giá, mỗi tháng ghi ba con số: số lượt khách, tiền thu, số khách quen chưa quay lại. So với số hòa tiền trong bảng trên. Nếu khách giảm nhiều hơn mức đó hai tháng liền, gọi hỏi vài người đã ngưng tới trước khi quyết định làm gì tiếp." },
      ],
    },
  ],
  howTo: {
    title: "Lịch tăng giá trong ba tháng",
    id: "lich-tang-gia",
    after: "ly-do-that-va-gia-cu",
    lead: "Lấy ngày áp dụng làm mốc rồi đếm ngược lại.",
    steps: [
      { name: "Trước 5 tuần: tính", text: "Tính chi phí mỗi bộ, chọn giá mới, tính số khách hòa tiền thu theo công thức tiền thu cũ chia giá mới." },
      { name: "Trước 4 tuần: nói với thợ và báo khách", text: "Họp ngắn với thợ, sau đó dán ở quầy, nhắn khách quen và ghi trên trang đặt lịch." },
      { name: "Ngày áp dụng: đổi giá", text: "Sửa giá trong menu dịch vụ, thay bảng giá ở quầy, gỡ bảng giá cũ trên mạng." },
      { name: "Hai tháng đầu: giữ giá cũ cho khách quen", text: "Ghi chú ai được giữ giá cũ và tới ngày nào, để thợ nào thu tiền cũng tính đúng." },
      { name: "Sau hai tháng: xem lại số", text: "So số khách và tiền thu với trước khi tăng, rồi đặt lịch xem lại giá mỗi năm một lần." },
    ],
  },
  faq: [
    { q: "Nên tăng giá làm nail bao nhiêu phần trăm?", a: "Video lấy ví dụ từ 300K lên 330K, tức 10%. Tiệm bạn nên tính từ chi phí thật và giá quanh khu vực. Mức tăng nhỏ mà đều mỗi năm thường dễ báo khách hơn một lần tăng lớn sau nhiều năm." },
    { q: "Tăng giá có mất khách không?", a: "Có thể mất vài người. Với ví dụ trong video, tiệm còn 92 trên 100 khách thì tiền thu vẫn như cũ mà làm ít hơn 8 bộ. Hãy tính số của tiệm bạn trước khi quyết định." },
    { q: "Nên báo tăng giá trước bao lâu?", a: "Chị Thu báo trước một tháng, đủ để khách làm nail hằng tháng thấy ít nhất một lần. Ghi rõ ngày áp dụng ở quầy, trong tin nhắn và trên trang đặt lịch." },
    { q: "Khách đã đặt lịch trước ngày tăng giá thì tính giá nào?", a: "Nên giữ giá khách đã thấy khi đặt. Quy định về giá đã báo cho khách mỗi nước một khác, nhưng giữ đúng lời thì khách nào cũng vui." },
    { q: "Thay vì tăng giá, chạy khuyến mãi có hơn không?", a: "Thử tính: giảm 20% thì phải thêm 1/4 số khách mới thu bằng cũ. Nếu thợ đã kín lịch, bạn không có chỗ cho số khách thêm đó. Khách quen cũng dễ quen với việc chờ khuyến mãi." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "vi-sao-bo-mong-gia-khac-nhau", "bang-gia"],
};

export default article;
