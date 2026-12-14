import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-3-thang-khong-toi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "nhan-tin-khach-cu-lau-khong-quay-lai",
  lesson: "khach-3-thang-khong-toi",
  category: "salon",
  title: "Nhắn tin cho khách cũ lâu không quay lại: ba phần của một tin dễ trả lời",
  metaTitle: "Nhắn tin cho khách cũ lâu không quay lại tiệm nail",
  metaDescription:
    "Nhắn tin cho khách cũ ba tháng không tới: chọn ai để nhắn, ba phần của một tin dễ trả lời, tin mẫu cho từng trường hợp và khi nào nên thôi, đừng nhắn nữa.",
  keyword: "nhắn tin cho khách cũ",
  keywords: ["tin nhắn mời khách quay lại tiệm nail", "khách lâu không quay lại", "mẫu tin nhắn cho khách cũ", "chăm sóc khách cũ tiệm nail", "cách kéo khách cũ quay lại", "lọc danh sách khách cũ"],
  excerpt: "Khách ba tháng không tới chưa chắc đã bỏ tiệm. Một tin gọi đúng tên, mời một giờ cụ thể và dễ từ chối thường được trả lời hơn tin giảm giá.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-khach-3-thang-khong-toi"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô chủ tiệm ngồi bên bàn xem sổ, bên phải cô cầm điện thoại nhắn tin",
  },
  takeaways: [
    "Ba tháng không tới chưa có nghĩa là đổi tiệm. Nhiều khi khách **chỉ bận rồi quên**.",
    "Lọc sổ, rồi **nhắn trước cho mười người quen nhất**, đừng nhắn cả danh sách.",
    "Tin có ba phần: **gọi tên và nhớ một chuyện, mời một giờ cụ thể, để khách dễ từ chối**.",
    "Khách không trả lời thì thôi. **Một lần là đủ.**",
    "Chỉ nhắn người đã đồng ý nhận tin, và ai muốn dừng thì dừng ngay.",
  ],
  intro: [
    "Nhắn tin cho khách cũ là việc chủ tiệm nào cũng định làm rồi để đó. Phần vì bận, phần vì ngại: không biết viết gì, sợ khách nghĩ mình kẹt khách nên mới nhắn. Vậy là mở điện thoại, gõ “Giảm giá 50%!”, gửi cho cả trăm người, rồi im lìm.",
    "Bài viết này đi cùng bài học video “Khách 3 tháng không tới: nhắn câu gì cho khéo?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và chị Lan là nhân vật minh họa, các con số là ví dụ. Tin mẫu cho từng trường hợp và cách đếm kết quả được viết thêm để bạn dùng.",
  ],
  sections: [
    {
      id: "khach-bo-tiem-hay-chi-ban",
      title: "Khách bỏ tiệm, hay chỉ là bận?",
      blocks: [
        { p: "Chị Thu mở sổ khách. Chị Lan, ba tháng rồi không tới. Linh nói: “Chắc chị ấy đổi tiệm rồi.” Có thể. Mà cũng có thể khách bận, rồi quên. Nhà có em bé, đổi ca làm, về quê một tháng, lúc nhớ ra thì ngại vì lâu quá không ghé." },
        { p: "Ngồi đoán thì không biết được. Một tin nhắn lịch sự sẽ cho bạn câu trả lời, và nếu khách chỉ quên thì bạn vừa mở sẵn cửa cho họ quay lại. Còn nếu khách đã không hài lòng, tin nhắn cũng cho họ dịp để nói ra." },
        { note: "Trước khi nhắn, xem lại lần cuối khách tới. Nếu lần đó móng bong hay có chuyện không vui thì câu đầu tiên phải là hỏi thăm chuyện đó, chưa mời gì cả. Bài [móng bong, lỗi tại ai](lesson:mong-bong-loi-tai-ai) có cách mở lời.", kind: "tip", title: "Nhìn lại lần cuối" },
      ],
    },
    {
      id: "loc-so-chon-muoi-nguoi",
      title: "Lọc sổ, chọn mười người để nhắn trước",
      blocks: [
        { p: "Chị Thu lọc sổ và thấy ba mươi người đã lâu không tới. Chị không nhắn cả ba mươi. Chị chọn mười người quen nhất, vì chị còn nhớ chuyện của họ để viết một câu thật." },
        { img: { src: img("loc-so-khach"), w: 900, h: 980, alt: "Khung hình video “Lọc sổ khách”: lâu không tới hơn 3 tháng có 30 người, nhắn trước 10 khách quen nhất, ghi chú ví dụ minh họa", caption: "30 người lâu không tới, nhắn trước 10 người." } },
        { p: "Chọn ai trong danh sách? Bạn đi theo thứ tự này:" },
        {
          ol: [
            "Khách đã tới nhiều lần và lần cuối vui vẻ.",
            "Khách mà bạn hoặc một thợ còn nhớ được một chuyện cụ thể.",
            "Khách đã đồng ý nhận tin từ tiệm.",
            "Bỏ ra những người đã nói chuyển nhà, đã xin đừng nhắn, hoặc đang có lịch hẹn.",
          ],
        },
        { p: "Trên VaraaAi, [sổ khách hàng](lesson:khach-hang) có sẵn nhóm “Lâu chưa quay lại”, và hồ sơ mỗi khách có lịch sử làm cùng ô ghi chú riêng chỉ tiệm thấy. Sổ giấy cũng làm được: lật lại bốn tháng trước, gạch tên những người đã ghé từ đó tới nay, còn lại là danh sách của bạn." },
        { note: "Khách cho số điện thoại để đặt lịch chưa chắc đã đồng ý nhận tin mời. Quy định về sự đồng ý và dữ liệu cá nhân mỗi nơi một khác (ở châu Âu có GDPR và quy định về tin nhắn quảng cáo). Chỉ nhắn người đã đồng ý, và luôn cho khách cách xin dừng.", kind: "warn", title: "Hỏi sự đồng ý trước" },
      ],
    },
    {
      id: "ba-phan-cua-tin-nhan",
      title: "Ba phần của một tin dễ trả lời",
      blocks: [
        { p: "Tin “Giảm giá năm mươi phần trăm!” thì khoan gửi. Khách nhìn là biết gửi hàng loạt, và khách quen bắt đầu tự hỏi lâu nay mình trả đủ giá để làm gì. Chuyện giảm nửa giá còn tốn tiền ra sao thì đã có trong bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi)." },
        { h3: "Một: gọi tên, và nhớ một chuyện của khách" },
        { img: { src: img("goi-ten-nho-chuyen"), w: 900, h: 980, alt: "Khung hình video “Gọi tên, nhớ chuyện”: tin của chị Thu ghi Chị Lan ơi, bé nhà chị khỏe chưa?", caption: "Một câu chỉ gửi được cho đúng một người." } },
        { p: "“Chị Lan ơi, bé nhà chị khỏe chưa?” Câu này không chép lại cho người khác được, nên khách biết bạn nhớ thật. Chỉ nhắc chuyện khách từng tự kể và kể vui vẻ. Chuyện bệnh tật nặng, tiền bạc hay gia đình đang căng thì đừng đưa vào tin nhắn." },
        { h3: "Hai: mời một giờ cụ thể" },
        { img: { src: img("moi-mot-gio-cu-the"), w: 900, h: 980, alt: "Khung hình video “Mời một giờ cụ thể”: tin của chị Thu ghi Thứ Tư này em còn trống 10 giờ", caption: "Khách chỉ cần trả lời được hay không." } },
        { p: "“Thứ Tư này em còn trống 10 giờ.” So với “khi nào rảnh chị ghé nha”, câu này dễ trả lời hơn nhiều. Chọn giờ gần với thói quen cũ của khách, và nhớ là giờ đó phải còn trống thật." },
        { h3: "Ba: để khách dễ từ chối" },
        { p: "“Chị bận thì để khi khác nha.” Nghe như mời bớt đi, nhưng chính câu này làm khách thoải mái trả lời. Khách không thấy mắc nợ, nên dù chưa tới được họ vẫn nhắn lại một câu." },
        { p: "Ghép lại thành một tin: “Chị Lan ơi, bé nhà chị khỏe chưa? Thứ Tư này em còn trống 10 giờ, chị ghé em làm móng nha. Chị bận thì để khi khác nha. Thu, tiệm nail.” Ngắn, đọc một hơi là hết." },
      ],
    },
    {
      id: "tin-mau",
      title: "Tin mẫu cho từng trường hợp",
      blocks: [
        { p: "Đổi tên, đổi chuyện, đổi giờ. Nếu đọc lên mà thấy gửi cho ai cũng được thì viết lại câu đầu." },
        {
          table: {
            head: ["Khách nào", "Tin mẫu"],
            rows: [
              ["Khách hay làm một màu", "“Chị Hoa ơi, em mới có màu hồng sữa giống màu chị hay làm. Thứ Năm 2 giờ em trống, chị qua thử không? Bận thì thôi nha chị.”"],
              ["Khách hay đi với một thợ", "“Chị Mai ơi, Linh nhắc chị hoài. Sáng Thứ Sáu 9 giờ Linh trống, em giữ cho chị không? Chưa tiện thì khi khác nha.”"],
              ["Khách sắp có dịp từng kể", "“Chị ơi, em nhớ chị nói tháng này cưới em gái. Chị muốn em giữ một giờ trước hôm đó không? Nếu chị lo xong rồi thì em chúc cả nhà vui nha.”"],
              ["Lần cuối khách không vui", "“Chị ơi, lần trước bộ móng bong sớm, em vẫn áy náy. Mấy hôm sau móng chị có sao không? Chị rảnh thì nói em biết nha.”"],
              ["Khách trả lời “dạo này chị bận”", "“Dạ chị cứ lo việc đi. Khi nào muốn làm chị nhắn em một tiếng nha.”"],
              ["Khách nói đã làm chỗ khác", "“Dạ em cảm ơn chị đã nói. Có gì tiệm làm chị chưa ưng, chị cứ cho em biết. Khi nào tiện chị ghé chơi.”"],
            ],
          },
        },
        { p: "Nhắn từng người một, từ số hoặc trang của tiệm, trong giờ làm việc. Mười tin viết tay mất khoảng nửa tiếng nếu mỗi tin ba phút. Nếu muốn gửi email cho cả nhóm thì xem bài [email khuyến mãi](lesson:email-marketing), và để dành tin viết tay cho người quen nhất." },
      ],
    },
    {
      id: "dem-ket-qua-va-dung-lai",
      title: "Đếm kết quả, và biết lúc dừng",
      blocks: [
        { img: { src: img("nhan-muoi-nguoi-bon-nguoi-hen"), w: 900, h: 980, alt: "Khung hình video “Nhắn 10 người”: 6 người trả lời trong 2 ngày, 4 người hẹn lại trong tháng này, ghi chú ví dụ minh họa", caption: "Kết quả trong câu chuyện, không phải lời hứa." } },
        { p: "Trong ví dụ, chị Thu nhắn mười người, sáu người trả lời, bốn người hẹn lại. Nếu mỗi bộ 400 nghìn như các tập khác thì bốn lịch hẹn là 1,6 triệu. Tiệm bạn có thể được hai người, có thể không ai. Muốn biết thì ghi lại ba số: nhắn, trả lời, hẹn." },
        { p: "Không trả lời thì thôi. Đừng nhắn “chị ơi”, “chị thấy tin chưa”, đừng tuần nào cũng gửi. Ghi vào hồ sơ khách: “Đã nhắn 14/12, không trả lời”, để thợ khác khỏi nhắn lại lần nữa. Khách có thể quay lại sau nửa năm, miễn là tiệm không làm họ khó chịu." },
        { p: "Và để sổ bớt dài, giữ khách từ đầu thì nhẹ hơn. Hẹn luôn lần sau lúc tính tiền, như trong bài [khách mới không quay lại](lesson:khach-moi-khong-quay-lai), là việc chỉ tốn một câu hỏi." },
      ],
    },
  ],
  howTo: {
    title: "Một buổi nhắn khách cũ, từng bước",
    id: "mot-buoi-nhan-khach-cu",
    after: "dem-ket-qua-va-dung-lai",
    lead: "Chọn một buổi sáng vắng, mỗi tháng một lần là vừa.",
    steps: [
      { name: "Lọc sổ", text: "Tìm khách hơn ba tháng chưa tới và chưa có lịch hẹn." },
      { name: "Chọn mười người", text: "Quen nhất, lần cuối vui vẻ, đã đồng ý nhận tin. Hỏi thợ xem ai còn nhớ chuyện gì của khách." },
      { name: "Xem giờ trống", text: "Viết ra mười giờ trống thật trong tuần này và tuần sau, mỗi người một giờ." },
      { name: "Viết từng tin", text: "Tên và một chuyện, một giờ, một câu cho khách dễ từ chối. Đọc lại thành tiếng trước khi gửi." },
      { name: "Ghi kết quả", text: "Ai trả lời, ai hẹn, ai xin đừng nhắn. Không trả lời thì để yên." },
    ],
  },
  faq: [
    { q: "Khách bao lâu không tới thì nên nhắn?", a: "Trong video là ba tháng. Bạn nhìn thói quen của từng khách: người vốn đi ba tuần một lần mà tám tuần chưa thấy thì đã có thể hỏi thăm." },
    { q: "Có nên kèm giảm giá để khách quay lại không?", a: "Lần đầu thì chưa cần. Khách quên hay khách bận đâu phải vì giá. Nếu muốn tặng, một món nhỏ như vẽ một ngón nhẹ hơn là giảm nửa giá." },
    { q: "Khách không trả lời thì có nhắn lại không?", a: "Không. Một lần là đủ. Ghi lại ngày đã nhắn để cả tiệm biết và không ai gửi thêm." },
    { q: "Nên gọi điện hay nhắn tin?", a: "Nhắn tin cho khách thời gian nghĩ và dễ từ chối hơn. Gọi điện chỉ hợp với khách vốn hay gọi cho bạn." },
    { q: "Có cần khách đồng ý mới được nhắn không?", a: "Chỉ nên nhắn người đã đồng ý nhận tin từ tiệm. Quy định khác nhau theo từng nước, nên bạn kiểm tra nơi mình mở tiệm. Ai xin dừng thì bỏ tên khỏi danh sách ngay." },
  ],
  related: ["khach-hang", "khach-moi-khong-quay-lai", "email-marketing", "giam-gia-50-co-loi"],
};

export default article;
