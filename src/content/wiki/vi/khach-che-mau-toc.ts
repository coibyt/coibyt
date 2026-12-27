import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-che-mau-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "nhuom-toc-bi-sai-mau-khach-che",
  lesson: "khach-che-mau-toc",
  category: "salon",
  title: "Nhuộm tóc bị sai màu, khách không chịu: sửa miễn phí, bớt tiền hay hoàn tiền?",
  metaTitle: "Nhuộm tóc bị sai màu: tiệm nên sửa hay hoàn tiền?",
  metaDescription:
    "Nhuộm tóc bị sai màu thì tiệm xin lỗi trước, hỏi ba câu, rồi chọn một trong ba cách: sửa miễn phí, bớt giá hoặc hoàn tiền. Có câu nói mẫu và cách phòng.",
  keyword: "nhuộm tóc bị sai màu",
  keywords: ["khách chê màu tóc", "nhuộm tóc bị đỏ", "chính sách sửa màu tóc", "hoàn tiền dịch vụ salon", "bảng màu nhuộm cho khách chọn"],
  excerpt: "Khách xin nâu khói mà tóc ra đỏ. Vy muốn hoàn tiền cho lẹ. Chị Thu xin lỗi trước, hỏi ba câu, rồi mới chọn cách sửa.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-khach-che-mau-toc"),
    alt: "Tranh minh họa: bên trái khách tóc đỏ đồng cầm gương buồn bã cạnh thợ tóc đang ngại, bên phải chủ tiệm chắp tay xin lỗi khách",
  },
  takeaways: [
    "**Xin lỗi trước**, rồi hỏi ba câu: đã hẹn màu gì, tóc còn khỏe không, khách muốn gì nhất.",
    "Tiệm làm sai màu thì **sửa miễn phí**. Đúng màu mà khách đổi ý thì bớt giá sửa. Không sửa được thì hoàn tiền.",
    "Tóc yếu thì **khoan nhuộm lại**. Hẹn ngày khác hoặc nói thật là chưa làm được.",
    "Trước khi pha màu, cho khách **chỉ vào bảng màu rồi chụp lại**.",
    "“Trong 7 ngày” là quy định riêng của tiệm trong truyện. Quyền của khách theo luật thì mỗi nước một khác.",
  ],
  intro: [
    "Nhuộm tóc bị sai màu là lúc cả tiệm đứng hình. Khách nhìn gương, xịu mặt: “Em xin nâu khói mà. Sao ra đỏ vậy?” Tuấn đỏ mặt. Vy nói nhỏ: “Hay hoàn tiền cho lẹ đi chị?” Chị Thu chưa trả lời vội. Chị xin lỗi khách, rồi hỏi ba câu.",
    "Bài viết này đi cùng bài học video “Khách chê màu tóc: sửa, bớt tiền hay hoàn tiền?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ. Phần so sánh chi phí, câu nói mẫu và phiếu ghi màu là phần viết thêm. Bài này không phải tư vấn pháp lý.",
  ],
  sections: [
    {
      id: "xin-loi-truoc",
      title: "Vì sao chưa nên hoàn tiền ngay?",
      blocks: [
        { p: "Hoàn tiền nghe gọn, nhưng khách vẫn ra về với mái tóc đỏ. Tối nay cô ấy soi gương lại buồn, và bạn bè hỏi thì cô ấy kể tên tiệm. Có khách cần đúng màu hơn cần tiền. Cũng có khách chỉ muốn tiền lại để đi nơi khác. Bạn chưa hỏi thì chưa biết." },
        { p: "Xin lỗi trước không có nghĩa là nhận hết lỗi. Bạn xin lỗi vì khách đang buồn trong tiệm của mình. Nói ngắn, nhìn vào khách, đừng giải thích về thuốc nhuộm lúc này." },
        { note: "“Chị xin lỗi em, em buồn vậy là chị hiểu. Em ngồi đây chút, chị coi lại với em nha. Mình mở hình lúc nãy ra xem chung.”", kind: "tip", title: "Câu đầu tiên" },
        { p: "Đừng hỏi lỗi của thợ trước mặt khách. Tuấn đã ngại sẵn rồi. Chuyện đó để sau, hai chị em nói riêng." },
      ],
    },
    {
      id: "ba-cau-hoi",
      title: "Ba câu hỏi trước khi quyết",
      blocks: [
        { h3: "Lúc đầu hai bên hẹn màu gì?" },
        { img: { src: img("mo-hinh-xem-lai"), w: 900, h: 980, alt: "Khung hình video câu hỏi thứ nhất: “Đã hẹn màu gì? Mở hình xem lại”", caption: "Có hình thì khỏi cãi nhau bằng trí nhớ." } },
        { p: "“Nâu khói” trong đầu khách và trong đầu thợ có thể là hai màu. Mở hình mẫu ra, để cạnh mái tóc, dưới ánh sáng ban ngày nếu được. Đèn vàng trong tiệm làm màu nào cũng ấm hơn." },
        { p: "Không có hình thì sao? Vậy là tiệm chưa hẹn cho rõ. Trong trường hợp đó chúng tôi nghĩ tiệm nên nhận phần thiệt về mình, và từ lần sau thì chụp." },
        { h3: "Tóc còn khỏe không?" },
        { img: { src: img("toc-con-khoe-khong"), w: 900, h: 980, alt: "Khung hình video câu hỏi thứ hai: “Tóc còn khỏe không? Tóc yếu: khoan nhuộm lại”", caption: "Thợ tóc là người trả lời câu này." } },
        { p: "Câu này để thợ tóc trả lời, chủ tiệm và khách đều không quyết thay. Tóc khô xơ, dễ đứt, da đầu đang rát hay nổi đỏ thì không nhuộm lại, dù khách năn nỉ và dù tiệm muốn sửa cho xong. Da đầu sưng hoặc đau thì khuyên khách đi khám." },
        { h3: "Khách muốn gì nhất?" },
        { p: "Hỏi thẳng và cho hai lựa chọn: “Em muốn chị chỉnh lại cho đúng màu, hay em muốn lấy lại tiền?” Nhiều khi câu trả lời làm bạn bất ngờ. Có người chỉ cần tóc tối đi một chút trước đám cưới bạn vào thứ Bảy." },
      ],
    },
    {
      id: "ba-cach-tra-loi",
      title: "Ba cách trả lời, viết sẵn từ trước",
      blocks: [
        { img: { src: img("ba-cach-tra-loi"), w: 900, h: 980, alt: "Khung hình video “3 cách trả lời”: tiệm làm sai màu, trong 7 ngày, sửa miễn phí; đúng màu nhưng khách đổi ý, khách trả một phần, bớt giá; không sửa được, nói rõ và xin lỗi, hoàn tiền", caption: "Ba dòng này dán ở quầy cho cả nhóm cùng đọc." } },
        {
          table: {
            head: ["Chuyện gì xảy ra", "Tiệm làm gì", "Nói với khách"],
            rows: [
              ["Màu ra khác hình đã hẹn", "Sửa miễn phí, khách báo trong 7 ngày", "“Lỗi bên em, em chỉnh lại, chị không trả thêm.”"],
              ["Đúng màu, khách đổi ý", "Bớt giá cho lần sửa", "“Màu đúng như hình rồi chị, chị muốn đổi thì em tính giá bớt cho chị.”"],
              ["Không sửa được", "Nói rõ lý do, hoàn tiền", "“Tóc chị đang yếu, em không dám nhuộm thêm. Em gửi lại tiền chị.”"],
            ],
          },
        },
        { p: "Bảy ngày là quy định riêng của tiệm chị Thu, bạn chọn số khác cũng được. Nhưng quy định của tiệm không thay được luật. Khách được đòi gì khi dịch vụ làm không đúng thì mỗi nước quy định một kiểu, bạn hỏi cơ quan bảo vệ người tiêu dùng nơi bạn ở. Khách báo trễ hơn bảy ngày cũng nên được nghe hết câu chuyện." },
        { p: "Viết ba dòng này lên trang tiệm và nói ngắn lúc nhận khách làm màu. Với móng thì cách làm tương tự, xem bài [móng bong, lỗi tại ai](lesson:mong-bong-loi-tai-ai)." },
      ],
    },
    {
      id: "chi-phi",
      title: "Sửa lại tốn bao nhiêu so với hoàn tiền?",
      blocks: [
        { p: "Tính thử một ca. Đây là số chúng tôi đặt ra làm ví dụ: khách trả 800 nghìn, sửa lại mất một tiếng rưỡi, công thợ 110 nghìn một tiếng, thuốc 120 nghìn." },
        {
          table: {
            head: ["Cách", "Tiệm mất thêm", "Khách nhận được"],
            rows: [
              ["Sửa miễn phí", "165 công + 120 thuốc = 285 nghìn", "Đúng màu đã xin"],
              ["Hoàn tiền", "800 nghìn", "Tiền, tóc vẫn màu cũ"],
              ["Khách đổi ý, trả một nửa phần sửa", "285 trừ 142,5 còn 142,5 nghìn", "Màu mới, giá nhẹ hơn"],
            ],
          },
        },
        { p: "Nhìn bảng thì sửa rẻ hơn, nhưng đừng vì vậy mà ép khách phải sửa. Khách đã mất lòng tin thì ngồi thêm một tiếng rưỡi chỉ thêm khó chịu. Còn với tóc yếu, sửa cho rẻ có thể biến một chuyện nhỏ thành tóc gãy." },
      ],
    },
    {
      id: "lan-nay",
      title: "Lần này chị Thu làm gì?",
      blocks: [
        { p: "Mở hình ra, trong hình ghi rõ là nâu khói. Vậy là tiệm sai. Tuấn kiểm tra, tóc khách còn khỏe. Khách nói muốn đúng màu. Ba câu trả lời xong thì cách làm cũng rõ: sáng thứ Năm khách quay lại, Tuấn chỉnh màu, không lấy tiền." },
        { p: "Trước khi khách ra về hôm đó, chị Thu làm thêm hai việc nhỏ. Chị ghi buổi hẹn vào lịch ngay trước mặt khách, và ghi vào [hồ sơ khách](lesson:khach-hang) một dòng về công thức đã dùng, màu đã ra, màu khách muốn. Lần sau ai làm cho khách này cũng đọc được." },
        { note: "“Dạ chị ơi, em là Thu ở tiệm. Em hẹn chị sáng thứ Năm để anh Tuấn chỉnh lại màu nâu khói, chị không phải trả gì. Giờ đó có tiện cho chị không? Em xin lỗi chị lần nữa.”", kind: "tip", title: "Tin nhắn xác nhận" },
      ],
    },
    {
      id: "phong-truoc",
      title: "Phòng trước: chỉ bảng màu, chụp lại",
      blocks: [
        { img: { src: img("chi-bang-mau-chup-lai"), w: 900, h: 980, alt: "Khung hình video: “Trước khi pha màu. Chỉ bảng màu, chụp lại”", caption: "Một tấm hình trước khi mở ống thuốc." } },
        { p: "Từ hôm đó, trước khi pha màu, Tuấn cho khách chỉ tay vào bảng màu rồi chụp lại. Tấm hình đó thay cho lời nói “nâu khói”. Nhớ hỏi khách trước khi chụp nếu có mặt khách trong hình. Thêm bốn dòng ghi chú là đủ:" },
        {
          ul: [
            "Mã màu khách chỉ, và hình mẫu khách đưa nếu có.",
            "Tóc đã nhuộm hay tẩy lần nào chưa, khoảng khi nào.",
            "Thợ đã nói gì: màu có thể ra khác thế nào trên nền tóc này.",
            "Khách từng bị ngứa hay nổi mẩn vì thuốc nhuộm chưa.",
          ],
        },
        { p: "Dòng thứ ba hay bị bỏ qua nhất. Cùng một ống thuốc mà nền tóc khác nhau thì ra khác nhau, xem bài [màu nhuộm mấy theo nền tóc](lesson:mau-nhuom-may-theo-toc). Nếu thợ thấy màu khó ra giống hình thì nói trước khi bôi. Cách nói cho khéo có ở bài [khách đưa hình mẫu](lesson:khach-dua-hinh-mau)." },
      ],
    },
  ],
  howTo: {
    title: "Khi khách chê màu, làm theo thứ tự này",
    id: "xu-ly-khach-che-mau",
    after: "phong-truoc",
    steps: [
      { name: "Xin lỗi và mời ngồi", text: "Nói một câu, giọng chậm. Chưa nói tới tiền, chưa giải thích." },
      { name: "Mở hình ra xem chung", text: "So màu tóc với hình đã hẹn, dưới ánh sáng ban ngày nếu được." },
      { name: "Để thợ kiểm tra tóc", text: "Tóc hay da đầu yếu thì dừng, không nhuộm lại ngay." },
      { name: "Hỏi khách muốn gì nhất", text: "Đúng màu hay lấy lại tiền. Nghe hết rồi mới trả lời." },
      { name: "Chọn một trong ba cách", text: "Sửa miễn phí, bớt giá hoặc hoàn tiền. Hẹn ngày giờ cụ thể và ghi vào hồ sơ khách." },
    ],
  },
  faq: [
    { q: "Nhuộm tóc bị sai màu có được đòi lại tiền không?", a: "Còn tùy luật bảo vệ người tiêu dùng nơi bạn ở và chuyện hai bên đã hẹn gì. Tiệm trong bài sửa miễn phí khi làm sai màu và hoàn tiền khi không sửa được, đó là quy định riêng của tiệm." },
    { q: "Tóc ra đỏ có nhuộm lại liền được không?", a: "Để thợ tóc xem tận tay rồi mới trả lời. Tóc yếu, dễ đứt hoặc da đầu đang rát thì đừng nhuộm lại ngay. Tóc còn khỏe thì thợ chọn cách chỉnh màu và ngày làm." },
    { q: "Khách đổi ý, có phải sửa miễn phí không?", a: "Trong ví dụ thì không, vì màu đúng như hình đã hẹn. Chị Thu bớt giá để khách trả một phần. Muốn nói được vậy thì phải có hình chụp trước khi làm." },
    { q: "Thợ làm sai màu, có trừ tiền thợ không?", a: "Đừng tự ý trừ. Tiền lương do luật và hợp đồng quy định, mỗi nước một khác. Ngồi xem lại với thợ sai từ khúc nào thì ích hơn, rồi sửa cách hỏi khách." },
    { q: "Khách đăng bài chê trên mạng rồi thì sao?", a: "Trả lời lịch sự, ngắn, và mời khách liên lạc riêng để sửa. Đừng đăng hình hay kể chuyện của khách. Mẫu câu có ở bài trả lời đánh giá 1 sao." },
  ],
  related: ["mong-bong-loi-tai-ai", "tra-loi-danh-gia-1-sao", "khach-dua-hinh-mau", "chu-nail-quan-tho-toc"],
};

export default article;
