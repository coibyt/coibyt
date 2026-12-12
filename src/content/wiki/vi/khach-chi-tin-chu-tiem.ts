import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-tin-chu-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khach-chi-tin-chu-tiem-noi-sao-de-khach-thu-tho-khac",
  lesson: "khach-chi-tin-chu-tiem",
  category: "salon",
  title: "Khách chỉ tin chủ tiệm: câu nói giúp khách quen yên tâm thử thợ khác",
  metaTitle: "Khách chỉ tin chủ tiệm: nói sao để khách thử thợ khác",
  metaDescription:
    "Khách chỉ tin chủ tiệm, không chịu thợ khác? Câu nên nói, câu nên tránh, cách giới thiệu thợ mà vẫn đứng kế bên, và tin nhắn mẫu cho khách quen của tiệm nail.",
  keyword: "khách chỉ tin chủ tiệm",
  keywords: [
    "cách nói chuyện với khách quen tiệm nail",
    "giới thiệu thợ nail mới cho khách",
    "khách không chịu thợ khác làm",
    "chuyển khách cho thợ",
    "câu trả lời khách tiệm nail",
    "giữ khách quen tiệm nail",
  ],
  excerpt: "“Em chỉ tin chị thôi” nghe vui mà khó trả lời. Một câu nên tránh, hai câu nên dùng, kèm tin nhắn mẫu và cách theo dõi khách sau lần đầu làm với thợ mới.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-chi-tin-chu-tiem"),
    alt: "Tranh vẽ khách quen mặc áo len xanh ở bên trái, chủ tiệm mặc áo đỏ nâu đang giới thiệu thợ của mình ở bên phải",
  },
  takeaways: [
    "Khách nói “chỉ tin chị” vì cần yên tâm, họ sợ thợ khác làm không đẹp bằng.",
    "**Tránh câu “Dạo này chị bận lắm”.** Khách dễ hiểu thành chị không muốn làm cho họ nữa.",
    "**Giới thiệu đích danh một thợ** kèm thế mạnh của người đó, và bạn ở gần để kiểm tra.",
    "**Cho khách chọn** giữa ngày của chủ và ngày của thợ, đừng bắt khách từ bỏ điều gì.",
    "Nhắn hỏi thăm sau buổi đầu tiên. Lần hẹn thứ hai với thợ mới là lúc biết khách đã tin hay chưa.",
  ],
  intro: [
    "Khách chỉ tin chủ tiệm là chuyện vừa vui vừa khó. Vui vì tay nghề được thương, khó vì câu nào cũng có cái giá: nói không thì sợ mất khách, nói dạ thì lịch lại kín còn thợ lại ngồi chờ.",
    "Bài viết đi cùng video “Khách quen chỉ tin chủ tiệm: nói sao cho khéo?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa. Các câu nói mẫu bên dưới bạn cứ đổi xưng hô cho hợp với khách của mình.",
  ],
  sections: [
    {
      id: "khach-can-yen-tam",
      title: "Khách nói “em chỉ tin chị” thật ra đang lo điều gì",
      blocks: [
        { p: "Nghe câu này, nhiều chủ tiệm nghĩ khách muốn chiếm giờ của mình. Thử đặt mình vào chỗ khách: họ trả tiền cho thứ sẽ nằm trên tay mấy tuần liền, có khi đúng dịp cưới hay đi chơi xa. Họ đã biết chị làm ra sao. Người khác thì chưa." },
        { p: "Vậy thứ khách cần là yên tâm. Nỗi lo thường là một trong mấy câu này:" },
        {
          ul: [
            "Thợ khác làm có đẹp bằng không?",
            "Thợ có biết móng em yếu, hay bị xước da, thích form ngắn không?",
            "Nếu không ưng thì nói với ai, có bị khó chịu không?",
            "Có phải chị chê em là khách nhỏ nên đẩy qua người khác?",
          ],
        },
        { p: "Mỗi nỗi lo có một câu trả lời cụ thể. Khi trả lời trúng, bạn không phải năn nỉ. Còn nếu cả tiệm đang gặp cảnh ai cũng đòi chủ, hãy đọc thêm bài [khách chỉ chọn chủ tiệm](lesson:khach-chi-chon-chu-tiem) để sửa từ gốc: hồ sơ thợ, giá và lịch." },
      ],
    },
    {
      id: "cau-nen-tranh",
      title: "Câu nên tránh: “Dạo này chị bận lắm em”",
      blocks: [
        { p: "Chị Thu thử câu này trước, và nó sai. Chị chỉ muốn nói lịch mình kín. Khách lại nghe thành: chị không muốn làm cho em nữa. Câu nói đúng sự thật nhưng không có lối đi tiếp, khách chỉ còn cách chờ hoặc tìm tiệm khác." },
        { img: { src: img("chu-noi-ban-khach-nghe-khac"), alt: "Hai khung thoại: chị Thu nói “Dạo này chị bận lắm em”, khách nghe thành “Chị không muốn làm cho em nữa”", caption: "Cùng một câu, người nói và người nghe hiểu hai kiểu.", w: 900, h: 980 } },
        { p: "Bảng dưới gom vài câu hay buột miệng và cách nói lại." },
        {
          table: {
            head: ["Câu hay nói", "Khách dễ hiểu thành", "Nói lại thế này"],
            rows: [
              ["“Dạo này chị bận lắm em.”", "Chị không muốn làm cho em", "“Tuần này chị còn thứ Ba, cuối tuần thì Linh làm được. Em muốn ngày nào?”"],
              ["“Thợ nào cũng như nhau mà.”", "Chị không để ý em thích gì", "“Linh vẽ gel chắc tay nhất tiệm, đúng kiểu em hay chọn.”"],
              ["“Em làm đại với bạn kia nha.”", "Làm cho xong", "“Chị đã dặn Linh móng em mỏng, bạn sẽ dũa nhẹ tay.”"],
              ["“Không ưng thì lần sau chị làm.”", "Bộ này có thể xấu", "“Làm xong chị qua xem lại với hai em.”"],
            ],
          },
        },
      ],
    },
    {
      id: "gioi-thieu-va-o-gan",
      title: "Câu thứ nhất nên dùng: giới thiệu thợ, và chị vẫn ở đó",
      blocks: [
        { p: "Câu của chị Thu trong video: “Lần này em làm với Linh nha. Linh chuyên vẽ gel, chị đứng kế bên kiểm tra.” Ba ý ngắn, mỗi ý gỡ một nỗi lo: ai làm, vì sao là người đó, và nếu có gì thì chị ở ngay đây." },
        { img: { src: img("cau-gioi-thieu-linh"), alt: "Ba tin nhắn của chị Thu: “Lần này em làm với Linh nha”, “Linh chuyên vẽ gel”, “Chị đứng kế bên kiểm tra”", caption: "Tên thợ, thế mạnh, và lời hứa chị ở gần.", w: 900, h: 980 } },
        { p: "Lời giới thiệu chỉ có giá trị khi bạn làm đúng như đã nói. Hứa đứng kế bên thì phải ghé qua hai lần: một lần lúc chọn form và màu, một lần trước khi phủ lớp cuối. Mỗi lần nửa phút. Và nhớ khen thợ trước mặt khách khi bộ móng đẹp thật." },
        { note: "Trước khi khách tới, đưa cho thợ ba điều về khách: móng có vấn đề gì, thích form và màu nào, hay nói chuyện hay thích yên tĩnh. Ghi sẵn trong [sổ khách hàng](lesson:khach-hang) của VaraaAi thì thợ nào cũng đọc được trước giờ hẹn, nếu bạn cho họ quyền xem.", kind: "tip", title: "Bàn giao khách trong một phút" },
      ],
    },
    {
      id: "cho-khach-chon",
      title: "Câu thứ hai nên dùng: cho khách chọn ngày",
      blocks: [
        { p: "“Chị làm được thứ Ba. Cuối tuần thì Linh làm. Em muốn ngày nào?” Khách không mất gì, họ vẫn có thể chọn chị. Nhưng người chỉ rảnh cuối tuần sẽ tự chọn Linh, và vì tự chọn nên họ ngồi vào ghế với tâm trạng khác hẳn." },
        { img: { src: img("chon-thu-ba-hoac-cuoi-tuan"), alt: "Hai lựa chọn còn giờ: thứ Ba chị Thu làm, cuối tuần Linh làm, kèm câu hỏi “Em muốn ngày nào?”", caption: "Hai lựa chọn thật, cái nào cũng còn giờ.", w: 900, h: 980 } },
        { p: "Cách này chỉ đúng khi hai lựa chọn đều có thật. Đừng nói còn thứ Ba rồi báo kín. Nếu tiệm dùng lịch online, khách tự thấy giờ trống của từng người, còn bạn mở [lịch hẹn](lesson:lich-hen) ra là biết ngay ai còn chỗ." },
      ],
    },
    {
      id: "sau-buoi-dau",
      title: "Sau buổi đầu tiên: biến một lần thử thành khách quen của thợ",
      blocks: [
        { p: "Một tháng sau, trong video, nhiều khách quen đã quen tay Linh, ghế chủ bớt kín và ghế thợ có khách. Để tới được đó, phần việc sau buổi đầu quan trọng ngang câu giới thiệu." },
        { img: { src: img("lich-mot-thang-sau"), alt: "Lịch “Một tháng sau” với các cột Chị Thu, Linh, Thợ 2, Thợ 3, Thợ 4, ghế của thợ đã có khách", caption: "Lịch của cả tiệm sau một tháng trong câu chuyện.", w: 900, h: 980 } },
        { p: "Lấy một ví dụ để dễ hình dung: mỗi ngày bạn giới thiệu một khách, tuần làm 5 ngày, bốn tuần là 20 khách thử thợ khác. Nếu 12 người trong số đó đặt lại với thợ, tháng sau bạn đã nhẹ đi 12 bộ móng. Số này là ví dụ để bạn biết nên đếm cái gì: bao nhiêu khách thử, bao nhiêu người đặt lại." },
        { note: "“Em ơi, bộ móng Linh làm hôm qua em ưng không? Có chỗ nào muốn chỉnh thì nhắn chị, chị sắp lịch cho Linh sửa liền nha.”", kind: "tip", title: "Tin nhắn hỏi thăm, gửi sau 1 đến 2 ngày" },
        { p: "Nếu khách chê, cảm ơn khách đã nói và mời quay lại sửa. Cách chịu trách nhiệm mà không đổ lỗi cho thợ nằm trong bài [móng bong, lỗi tại ai](lesson:mong-bong-loi-tai-ai). Câu chốt của video cũng đáng nhớ: khách trung thành với cảm giác được chăm sóc. Cả tiệm cùng chăm thì khách ở lại với cả tiệm." },
      ],
    },
  ],
  howTo: {
    title: "Năm bước chuyển một khách quen sang thợ khác",
    id: "nam-buoc-chuyen-khach",
    after: "cho-khach-chon",
    lead: "Bắt đầu với những khách dễ tính và chỉ cần dịch vụ đúng thế mạnh của thợ.",
    steps: [
      { name: "Chọn khách và chọn thợ cho khớp", text: "Khách hay vẽ hoa thì giới thiệu thợ chuyên vẽ. Đừng bắt đầu bằng khách khó nhất hoặc khách sắp cưới." },
      { name: "Cho khách xem ảnh trước", text: "Gửi ba ảnh móng do chính thợ đó làm, đúng kiểu khách hay chọn." },
      { name: "Nói câu giới thiệu", text: "Tên thợ, thế mạnh, và bạn ở gần. Hoặc cho khách chọn ngày của bạn hay ngày của thợ." },
      { name: "Ghé qua hai lần", text: "Một lần lúc chọn form và màu, một lần trước khi hoàn tất. Nhìn kỹ rồi khen hoặc góp ý nhẹ nhàng." },
      { name: "Hỏi thăm và mời đặt lại với thợ", text: "Nhắn sau một hai ngày. Nếu khách ưng, gửi link đặt lịch và nhắc đúng tên thợ." },
    ],
  },
  faq: [
    { q: "Khách nói “em chỉ tin chị thôi” thì trả lời sao?", a: "Giới thiệu đích danh một thợ và ở gần: “Lần này em làm với Linh nha. Linh chuyên vẽ gel, chị đứng kế bên kiểm tra.” Hoặc cho khách chọn ngày của chị hay ngày của Linh." },
    { q: "Vì sao không nên nói mình bận?", a: "Vì khách dễ hiểu là bạn không muốn làm cho họ nữa. Câu đó cũng không cho khách một lựa chọn nào để đi tiếp. Nói ngày bạn còn trống và ngày thợ làm được sẽ dễ nghe hơn." },
    { q: "Khách nhất định không chịu thợ khác thì làm sao?", a: "Tôn trọng khách và xếp vào ngày của bạn. Lần sau thử lại khi khách cần gấp hoặc muốn kiểu đúng thế mạnh của thợ. Nếu tiệm có giá theo người làm, khách vẫn chọn bạn với mức giá của bạn." },
    { q: "Có nên giảm giá để khách thử thợ mới không?", a: "Không bắt buộc. Giảm giá dễ làm khách nghĩ thợ mới làm kém hơn. Lời giới thiệu của bạn, ảnh mẫu và việc bạn ghé xem thường trả lời đúng nỗi lo của khách hơn." },
    { q: "Giới thiệu khách cho thợ, lỡ thợ nghỉ rồi mang khách đi thì sao?", a: "Rủi ro đó có thật. Giữ lịch hẹn và ghi chú khách ở hệ thống của tiệm, để khách quen với nhiều người trong tiệm, và chăm thợ cho tốt. Các điều khoản ràng buộc trong hợp đồng thì mỗi nước một khác, nên hỏi người có chuyên môn." },
  ],
  related: ["khach-chi-chon-chu-tiem", "mong-bong-loi-tai-ai", "chia-khach-cho-tho", "khach-hang"],
};

export default article;
