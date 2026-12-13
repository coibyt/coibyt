import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-con-nho/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khach-dan-con-nho-di-lam-nail",
  lesson: "khach-dan-con-nho",
  category: "salon",
  title: "Khách dẫn con nhỏ đi làm nail: giữ bé an toàn mà mẹ vẫn làm được móng",
  metaTitle: "Khách dẫn con nhỏ đi làm nail: tiệm nên làm gì?",
  metaDescription:
    "Khách dẫn con nhỏ đi làm nail đúng ngày đông: góc riêng cho bé, làm từng tay một, câu nói với mẹ và dòng ghi trên trang đặt lịch để xếp vào giờ vắng.",
  keyword: "khách dẫn con nhỏ đi làm nail",
  keywords: ["góc trẻ em trong tiệm nail", "trẻ em chạy trong tiệm nail", "an toàn cho bé ở tiệm nail", "quy định trẻ em đi cùng tiệm nail", "mẹ có con nhỏ đi làm móng", "xếp giờ vắng cho khách có bé"],
  excerpt: "Thứ Bảy kín ghế, bé ba tuổi chạy quanh tiệm với tay lấy chai sơn. Ba việc làm ngay tại chỗ, và một dòng trên trang đặt lịch để lần sau ai cũng dễ thở.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dan-con-nho"),
    alt: "Tranh minh họa tiệm nail: bên trái là người mẹ đi cùng bé trai hiếu động, bên phải là chủ tiệm giơ hai ngón tay",
  },
  takeaways: [
    "Nghĩ tới **an toàn** trước, chuyện ồn ào tính sau: tiệm có đồ sắc, hóa chất, đèn nóng và dây điện.",
    "Ba việc làm ngay: **góc riêng cho bé** xa bàn làm, **làm từng tay một**, **nói rõ với mẹ**.",
    "Thợ đang cầm kéo không canh bé được. **Mẹ vẫn là người trông bé.**",
    "Ghi lên trang đặt lịch: có bé đi cùng thì nhắn trước, tiệm xếp giờ vắng.",
    "Hóa chất và đồ sắc luôn cất ngoài tầm tay bé, kể cả ngày không có bé nào tới.",
  ],
  intro: [
    "Khách dẫn con nhỏ đi làm nail thường vì không gửi bé cho ai được, và họ bước vào với vẻ mặt đã sẵn sàng xin lỗi. Trong câu chuyện này là một ngày Thứ Bảy kín ghế. Bé ba tuổi chạy quanh tiệm, với tay lấy chai sơn. Khách ngồi cạnh nhăn mặt, mẹ bé ngại quá, định bỏ về.",
    "Bài viết này đi cùng bài học video “Khách dẫn bé theo lúc tiệm đông: làm sao cho an toàn?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và hai mẹ con là nhân vật minh họa. Danh sách kiểm tra trong tiệm và các câu nói mẫu là phần viết thêm.",
  ],
  sections: [
    {
      id: "an-toan-truoc",
      title: "Chuyện đầu tiên là an toàn",
      blocks: [
        { p: "Khách bên cạnh khó chịu, mẹ bé ngại, thợ mất tập trung. Nhưng chị Thu lo nhất một chuyện: an toàn. Tiệm nail được sắp xếp cho người lớn ngồi yên. Bé ba tuổi thì cao ngang mặt bàn, tay với tới đúng chỗ để kềm, và thấy chai sơn màu nào cũng muốn cầm." },
        { img: { src: img("khong-phai-cho-chay-choi"), w: 900, h: 980, alt: "Khung hình video “Không phải chỗ chạy chơi”: kéo, máy mài là đồ sắc; chất tháo gel, keo là hóa chất; đèn, dây điện nóng và dễ vấp", caption: "Ba nhóm đồ cần để ý khi có bé trong tiệm." } },
        { p: "Bạn thử ngồi xổm xuống, nhìn tiệm mình từ tầm mắt của bé. Những gì thấy được ở độ cao đó là những gì bé sẽ chạm vào trước:" },
        {
          table: {
            head: ["Trong tiệm có", "Vì sao đáng lo", "Cất thế nào"],
            rows: [
              ["Kéo, kềm, đầu mài, máy mài", "Sắc, bé cầm lên là đứt tay", "Trong ngăn kéo hoặc hộp có nắp, không để mép bàn"],
              ["Chất tháo gel, keo, dung dịch khử trùng", "Không được uống, không để dính mắt, da", "Trên kệ cao hoặc tủ khóa, đậy nắp ngay sau khi dùng"],
              ["Đèn hơ gel, dây điện", "Nóng, dễ vấp, kéo dây là rơi cả đèn", "Dây đi sát tường, gom gọn dưới bàn"],
              ["Đá, hạt trang trí nhỏ", "Bé hay bỏ vào miệng", "Hộp có nắp, quét sàn sau mỗi bộ"],
              ["Cửa ra đường", "Bé mở cửa chạy ra rất nhanh", "Cửa có chuông, góc của bé ở phía trong"],
            ],
          },
        },
        { note: "Bé uống phải hóa chất, hay bị hóa chất vào mắt: gọi ngay số cấp cứu hoặc đường dây chống độc nơi bạn ở, và cầm theo chai để đọc tên sản phẩm. Viết sẵn hai số này, dán cạnh quầy.", kind: "warn", title: "Dán số khẩn cấp ở quầy" },
      ],
    },
    {
      id: "ba-viec-lam-ngay",
      title: "Ba việc làm liền, ngay ngày đông",
      blocks: [
        { h3: "Việc một: một góc cho bé, xa bàn làm" },
        { p: "Ghế nhỏ, giấy, bút màu. Chừng đó là đủ, không cần khu vui chơi. Chọn chỗ mẹ ngồi làm vẫn nhìn thấy, xa bàn có hóa chất và bụi dũa, không nằm trên lối thợ đi lại. Đồ chơi thì chọn loại to, dễ lau, không có mảnh rời." },
        { img: { src: img("goc-rieng-cho-be"), w: 900, h: 980, alt: "Khung hình video về việc thứ nhất “Góc riêng cho bé”: xa bàn làm, có ghế nhỏ, giấy, bút màu", caption: "Việc 1: một góc nhỏ, xa bàn làm." } },
        { h3: "Việc hai: làm từng tay một" },
        { p: "Bình thường thợ hay luân phiên hai tay cho nhanh: tay này hơ đèn, tay kia sơn. Có bé thì làm xong hẳn một tay rồi mới qua tay kia. Mẹ còn một tay để giữ bé, đưa bình nước, nhặt cây bút. Bé thấy mẹ chạm được vào mình nên cũng yên hơn." },
        { img: { src: img("lam-tung-tay-mot"), w: 900, h: 980, alt: "Khung hình video về việc thứ hai “Làm từng tay một”: mẹ còn 1 tay giữ bé", caption: "Việc 2: mẹ luôn còn một tay rảnh." } },
        { p: "Cách này có thể lâu hơn một chút. Lúc đặt lịch, bạn chừa thêm thời gian, ví dụ 15 phút, rồi chỉnh lại theo thực tế. Nếu hôm đó không còn giờ dư, mời mẹ chọn bộ đơn giản như sơn một màu. Đừng rút ngắn thời gian hơ đèn để kịp giờ." },
        { h3: "Việc ba: nói rõ với mẹ" },
        { p: "Chị Thu nói: “Bàn làm có đồ sắc, chị để bé ngồi góc này nhé.” Câu này có lý do, có chỗ cụ thể, và không chê bé hư. Thợ đang cầm kéo, không canh bé được, nên mẹ vẫn là người trông bé. Nói trước khi bắt đầu thì nhẹ nhàng. Đợi bé làm đổ chai sơn mới nói thì câu nào cũng nghe như trách." },
      ],
    },
    {
      id: "noi-sao-voi-moi-nguoi",
      title: "Nói sao với mẹ, với khách khác và với bé",
      blocks: [
        {
          table: {
            head: ["Tình huống", "Bạn có thể nói"],
            rows: [
              ["Mẹ ngại: “Chắc để bữa khác quá em…”", "“Không sao đâu chị. Em có góc cho bé ngồi tô màu, mình làm từng tay một nha.”"],
              ["Bé rời khỏi góc, chạy lại bàn", "“Chị ơi em ngưng chút nha, chị dẫn bé về góc giúp em, ở đây có kéo.”"],
              ["Khách bên cạnh khó chịu", "“Em xin lỗi chị, em dời chị qua bàn trong cho yên nha.”"],
              ["Nói với bé", "“Con ngồi đây vẽ cho cô một cái bông nha. Lát cô dán lên tường.”"],
              ["Bé mệt, khóc, không ngồi được nữa", "“Mình làm xong tay này rồi chị cho bé nghỉ. Tay kia em hẹn chị sáng Thứ Ba, vắng hơn.”"],
            ],
          },
        },
        { p: "Thợ được phép ngưng tay khi bé tới gần bàn. Bạn nói điều này với cả tiệm, để thợ không ráng vừa cầm máy mài vừa canh chừng. Cũng đừng ai trong tiệm nhận lời “để em giữ bé cho”, kể cả lúc rảnh. Khách đông lên một chút là không còn ai giữ, mà mẹ thì tưởng vẫn có người." },
        { p: "Còn khách bên cạnh cũng trả tiền cho một buổi dễ chịu. Dời chỗ, xin lỗi một câu, hỏi thăm lúc làm xong. Họ thấy tiệm có để ý thì thường dễ thông cảm hơn." },
      ],
    },
    {
      id: "ghi-tren-trang-dat-lich",
      title: "Ghi lên trang đặt lịch, xếp vào giờ vắng",
      blocks: [
        { p: "Ba việc trên cứu được ngày Thứ Bảy. Để lần sau nhẹ hơn, chị Thu ghi thêm lên trang đặt lịch: có bé đi cùng thì nhắn trước, tiệm xếp giờ vắng, ví dụ sáng Thứ Ba." },
        { img: { src: img("ghi-tren-trang-dat-lich"), w: 900, h: 980, alt: "Khung hình video “Trang đặt lịch”: có bé đi cùng thì nhắn trước cho tiệm; sáng Thứ Ba là giờ vắng, dễ xếp chỗ", caption: "Khách biết trước, tiệm cũng chuẩn bị trước." } },
        { note: "“Chị có bé đi cùng? Chị nhắn trước để tiệm xếp giờ vắng và chuẩn bị chỗ ngồi cho bé nha. Trong tiệm có đồ sắc và hóa chất, nên nhờ chị trông bé giúp tiệm.”", kind: "tip", title: "Đoạn chữ chép về dùng được" },
        { p: "Trên VaraaAi, bạn viết đoạn này vào phần giới thiệu của [trang tiệm](lesson:ho-so-salon) hoặc mô tả dịch vụ. Muốn biết giờ nào vắng, mở trang [lịch hẹn](lesson:lich-hen) xem lại vài tuần gần đây. Giờ nào hay trống thì mời khách có bé vào giờ đó, tiệm cũng có thêm khách lúc vắng. Bài [tháng đông, tháng vắng](lesson:thang-dong-thang-vang) nói thêm về chuyện lấp giờ trống." },
        { p: "Trong câu chuyện, tuần sau mẹ bé hẹn sáng Thứ Ba. Tiệm vắng, bé ngồi tô màu, mẹ làm xong bộ móng. Tiệm bạn có thể khác: có nơi quá chật để đặt một góc riêng. Vậy thì nói thẳng là tiệm chưa có chỗ an toàn cho bé, và gợi ý giờ mẹ đi một mình. Nói trước trên trang đặt lịch vẫn dễ nghe hơn là từ chối ở cửa." },
      ],
    },
  ],
  howTo: {
    title: "Chuẩn bị tiệm cho khách có bé trong một buổi",
    id: "chuan-bi-tiem",
    after: "ghi-tren-trang-dat-lich",
    lead: "Làm một lần, những ngày sau chỉ cần giữ.",
    steps: [
      { name: "Nhìn từ tầm mắt bé", text: "Ngồi xổm ở cửa, ở bàn làm, ở quầy. Cái gì với tới được mà sắc, nóng hay là hóa chất thì cất đi." },
      { name: "Dọn một góc", text: "Một ghế nhỏ, giấy, bút màu, chỗ mẹ nhìn thấy được từ ghế làm." },
      { name: "Thống nhất với thợ", text: "Làm từng tay một, ngưng tay khi bé tới gần, không nhận trông bé." },
      { name: "Viết câu trên trang đặt lịch", text: "Nhắn trước khi có bé đi cùng, tiệm xếp giờ vắng, mẹ trông bé." },
      { name: "Dán số khẩn cấp", text: "Số cấp cứu và đường dây chống độc nơi bạn ở, để cạnh điện thoại của tiệm." },
    ],
  },
  faq: [
    { q: "Tiệm nail có nên nhận khách dẫn theo con nhỏ không?", a: "Tùy chỗ ngồi của tiệm. Nếu có một góc xa bàn làm và mẹ trông bé được thì nhận, tốt nhất vào giờ vắng. Nếu tiệm quá chật, nói trước trên trang đặt lịch là chưa có chỗ an toàn cho bé." },
    { q: "Ai chịu trách nhiệm trông bé trong tiệm?", a: "Mẹ hoặc người lớn đi cùng. Thợ đang cầm đồ sắc nên không canh được. Phần của tiệm là cất đồ nguy hiểm ngoài tầm tay bé. Quy định về trách nhiệm khi có tai nạn mỗi nơi một khác, bạn hỏi bên bảo hiểm của tiệm." },
    { q: "Góc cho bé cần có những gì?", a: "Ghế nhỏ, giấy và bút màu là đủ. Đặt xa bàn làm, mẹ nhìn thấy được, không có mảnh nhỏ bé nuốt được, và lau sạch sau mỗi lần dùng." },
    { q: "Khách khác than phiền vì bé ồn thì làm sao?", a: "Xin lỗi, mời khách qua bàn yên hơn nếu còn chỗ, và nhờ mẹ cùng bé về góc riêng. Lần sau xếp khách có bé vào giờ vắng." },
    { q: "Có sơn móng cho bé ba tuổi luôn được không?", a: "Video không nói chuyện này. Da và móng của bé còn mỏng, và bé hay đưa tay lên miệng, nên bạn đừng dùng gel hay hóa chất tiệm cho bé. Cho bé tô màu trên giấy là vui rồi." },
  ],
  related: ["lich-hen", "ho-so-salon", "thang-dong-thang-vang", "di-ung-hoa-chat"],
};

export default article;
