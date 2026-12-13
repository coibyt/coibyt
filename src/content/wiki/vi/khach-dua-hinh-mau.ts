import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dua-hinh-mau/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khach-dua-hinh-mau-mong",
  lesson: "khach-dua-hinh-mau",
  category: "salon",
  title: "Khách đưa hình mẫu móng “làm y như vầy”: ba việc thợ làm trước khi gật đầu",
  metaTitle: "Khách đưa hình mẫu móng: hỏi gì trước khi làm?",
  metaDescription:
    "Khách đưa hình mẫu móng dài nhọn đính đá mà móng thật thì ngắn và mỏng. Ba việc thợ nên làm trước, câu nói mẫu, bảng so hai bản và cách xin chụp lại móng.",
  keyword: "khách đưa hình mẫu móng",
  keywords: ["làm móng theo hình mẫu", "khách đòi làm y như hình", "móng ngắn mỏng có làm móng dài được không", "tư vấn mẫu nail cho khách", "móng gãy sau 3 ngày", "xin phép chụp hình móng khách"],
  excerpt: "Hình trên mạng là tay người khác. Ba việc giúp thợ giữ lại cái khách thích trong hình, mà vẫn hợp với móng thật, kèm câu nói mẫu cho thợ mới.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dua-hinh-mau"),
    alt: "Tranh minh họa tiệm nail: bên trái là người khách đưa điện thoại có hình mẫu, bên phải là cô thợ mới đang làm móng",
  },
  takeaways: [
    "Đừng gật đầu ngay. Làm **ba việc**: hỏi khách thích gì trong hình, nhìn móng thật, đưa một bản hợp hơn.",
    "Khách thường chỉ mê một hai thứ trong hình: màu, kiểu hay độ dài.",
    "Móng mỏng mà làm quá dài thì dễ gãy. Nói thẳng điều đó **trước khi** làm.",
    "Khách vẫn muốn dài thì nói rõ rồi để khách quyết.",
    "Làm xong thì xin phép chụp lại. Lần sau, mẫu là chính móng của khách.",
  ],
  intro: [
    "Khách đưa hình mẫu móng ra và nói “Làm y như hình này cho chị nhé” là chuyện mỗi ngày ở tiệm nail. Trong hình, móng dài, nhọn, đính đá lấp lánh. Còn bàn tay đang đặt trên khăn thì móng ngắn và mỏng.",
    "Bài viết này đi cùng bài học video “Khách đòi làm y như hình: ba việc trước khi gật đầu” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Hân, cô thợ mới, là nhân vật minh họa, chuyện trong bài là ví dụ. Bảng đối chiếu và câu nói cho nhiều loại hình là phần viết thêm.",
  ],
  sections: [
    {
      id: "gat-dau-dai",
      title: "Gật đầu đại, ba ngày sau gãy hai móng",
      blocks: [
        { p: "Hân mới vào nghề nên không dám nói. Em gật đầu đại: “Dạ được chị.” Ba ngày sau, khách gãy hai móng. Khách bực, Hân buồn, còn tiệm thì phải sửa." },
        { img: { src: img("trong-hinh-va-mong-that"), w: 900, h: 980, alt: "Khung hình video so sánh: trong hình là móng dài, nhọn, đính đá; móng của khách thì ngắn và mỏng", caption: "Cùng một câu “y như hình”, nhưng hai bộ móng khác hẳn." } },
        { p: "Hình mẫu có nhiều điều nó không kể. Bạn không biết bộ đó làm trên móng thật hay nối dài, chụp ngay lúc vừa xong hay sau hai tuần, có chỉnh màu không. Khách cũng không biết, và chẳng ai trách khách được. Người duy nhất trong phòng vừa thấy hình vừa thấy móng thật là thợ, nên thợ phải là người nói ra." },
        { p: "Lúc đó im lặng có vẻ lịch sự. Thật ra nó chỉ dời cuộc nói chuyện khó qua ba ngày sau, khi khách đã trả tiền và đã thất vọng. Nếu tiệm bạn từng gặp cảnh đó, bài [móng bong sau 3 ngày](lesson:mong-bong-loi-tai-ai) chỉ cách tìm nguyên nhân và nói chuyện với khách." },
      ],
    },
    {
      id: "ba-viec-truoc-khi-lam",
      title: "Ba việc trước khi làm theo hình mẫu",
      blocks: [
        { h3: "Việc một: hỏi khách thích gì trong hình" },
        { p: "Màu, kiểu, hay độ dài? Rất nhiều khi khách chỉ mê cái màu, hoặc mê mấy viên đá, còn độ dài thì sao cũng được. Biết được điều khách mê nhất, bạn giữ nó lại, những thứ khác đổi cho hợp." },
        { img: { src: img("thich-gi-trong-hinh"), w: 900, h: 980, alt: "Khung hình video “Thích gì trong hình?” với ba lựa chọn: màu, kiểu, độ dài", caption: "Hỏi một câu, ba ý để khách chọn." } },
        { p: "Hỏi sao cho khách dễ trả lời: “Trong hình này chị thích nhất cái gì, màu, kiểu hay độ dài?” Đừng hỏi “chị có chắc không”, nghe như mình không muốn làm. Khách nào không có hình mà chỉ nói “tự nhiên thôi em” thì cũng cần hỏi lại, bài [khách nói làm tự nhiên](lesson:khach-noi-lam-tu-nhien) có sẵn câu hỏi." },
        { h3: "Việc hai: nhìn móng thật" },
        { p: "Trước khi sơn hay nối, cầm tay khách lên nhìn dưới đèn sáng. Móng dài tới đâu, dày hay mỏng, có chỗ nào tách, khách làm việc gì bằng tay mỗi ngày. Móng mỏng thì nói thẳng là dài quá dễ gãy. Nếu thấy da đỏ, sưng hay móng có màu lạ thì dừng ở đó, đó là chuyện khác, xem bài [khi nào không làm cho khách](lesson:khi-nao-khong-lam)." },
        { h3: "Việc ba: đưa một bản hợp hơn" },
        { p: "Đừng chỉ nói “không làm được”. Đưa luôn một bản thay thế: giữ màu, giữ đá, mà ngắn lại, bo tròn. Khách thấy điều mình mê vẫn còn đó." },
        { img: { src: img("so-hai-ban"), w: 900, h: 980, alt: "Khung hình video “So hai bản”: trong hình là dài, nhọn, đá 10 ngón; bản của chị là ngắn, bo tròn, đá 2 ngón", caption: "Nói cả hai bản ra để khách so." } },
        {
          table: {
            head: ["", "Trong hình", "Bản của khách", "Vì sao đổi"],
            rows: [
              ["Màu", "Giữ nguyên", "Giữ nguyên", "Đây là thứ khách thích"],
              ["Độ dài", "Dài", "Ngắn", "Móng mỏng, dài quá dễ gãy"],
              ["Dáng", "Nhọn", "Bo tròn", "Đầu nhọn dễ vướng và mẻ hơn"],
              ["Đá", "10 ngón", "2 ngón", "Vẫn có điểm lấp lánh, ít chỗ vướng hơn"],
            ],
          },
        },
      ],
    },
    {
      id: "cau-noi-cho-tho",
      title: "Câu nói cho thợ, nhất là thợ mới",
      blocks: [
        { p: "Thợ mới thường biết là không ổn, chỉ không biết mở miệng sao. Chị Thu cho Hân tập một câu: “Em giữ màu với đá trong hình, móng làm ngắn lại cho chắc.” Câu này bắt đầu bằng cái giữ lại, rồi mới tới cái đổi." },
        { img: { src: img("han-tap-noi"), w: 900, h: 980, alt: "Khung hình video Hân tập nói: Em giữ màu với đá, móng ngắn lại cho chắc", caption: "Nói cái giữ trước, cái đổi sau." } },
        { p: "Vài câu cho những loại hình hay gặp. Mẫu câu thì giống nhau, chỉ đổi nội dung:" },
        {
          table: {
            head: ["Khách đưa hình", "Thợ có thể nói"],
            rows: [
              ["Móng rất dài, khách làm bếp hay gõ máy nhiều", "“Kiểu này đẹp lắm chị. Em làm ngắn hơn một chút để chị làm việc khỏi vướng nha.”"],
              ["Hình có vẽ tay phức tạp, thợ chưa làm bao giờ", "“Phần vẽ này em làm chưa quen. Chị Linh làm đẹp hơn, hay em làm kiểu gần giống, đơn giản hơn?”"],
              ["Màu trong hình khác màu sơn ở tiệm", "“Hình lên màn hình màu hay khác lắm. Chị xem bảng màu thật với em, chọn màu gần nhất nha.”"],
              ["Bộ trong hình tốn nhiều giờ hơn giờ đã đặt", "“Bộ này em cần thêm giờ. Hôm nay mình làm bản gọn, hay chị hẹn hôm khác làm đủ?”"],
            ],
          },
        },
        { note: "Giá cũng nói ở bước này. Chỉ vào bảng giá và nói bản nào bao nhiêu, trước khi bắt đầu. Đợi tới lúc tính tiền mới nói vẽ thêm phải trả thêm là dễ sinh chuyện nhất.", kind: "info", title: "Nói giá trước khi làm" },
      ],
    },
    {
      id: "khach-van-muon-dai",
      title: "Khách vẫn muốn dài thì sao?",
      blocks: [
        { p: "Móng là của khách. Bạn nói rõ là dễ gãy, rồi để khách quyết. Nói một lần, bằng lời bình thường, đừng dọa: “Móng chị mỏng nên để dài vầy dễ gãy lắm. Chị vẫn thích thì em làm, có gãy chị ghé em sửa nha.”" },
        { p: "Câu cuối là chỗ tiệm phải thống nhất trước: gãy thì sửa miễn phí trong mấy ngày, hay tính tiền? Mỗi tiệm một cách, miễn là cả tiệm nói giống nhau và khách biết trước khi làm. Ghi lại vào hồ sơ khách, ví dụ “đã báo móng mỏng, khách chọn dài”. Trên VaraaAi có ô ghi chú riêng trong [sổ khách hàng](lesson:khach-hang), chỉ tiệm thấy, nên người làm lần sau đọc là hiểu." },
        { p: "Có lúc thợ vẫn nên nói không: khi móng hoặc da có vấn đề, hoặc khi thợ chưa đủ tay nghề cho kiểu đó. Từ chối một phần và mời bản khác thì tốt hơn là làm liều." },
      ],
    },
    {
      id: "chup-lai-mong-khach",
      title: "Làm xong, xin phép chụp lại",
      blocks: [
        { p: "Khi bộ móng xong và khách đang vui, xin phép chụp một tấm. Lần sau khách tới, hình mẫu là chính móng của khách: đúng độ dài, đúng dáng tay, đúng màu sơn tiệm có. Không còn phải đoán nữa." },
        { p: "Hỏi cho rõ hình dùng vào đâu: “Em chụp lại để lần sau làm cho nhanh nha chị. Em có được đăng lên trang của tiệm không ạ?” Đồng ý cho lưu chưa phải là đồng ý cho đăng. Khách nói không thì thôi. Những tấm được phép đăng, bạn đưa lên [trang tiệm](lesson:ho-so-salon) để khách mới thấy móng thật do thợ của bạn làm, trên những bàn tay bình thường, thay cho hình lấy trên mạng." },
      ],
    },
  ],
  howTo: {
    title: "Năm phút tư vấn khi khách đưa hình mẫu",
    id: "nam-phut-tu-van",
    after: "chup-lai-mong-khach",
    lead: "Thứ tự này in ra dán ở bàn làm được.",
    steps: [
      { name: "Khen và hỏi", text: "“Kiểu này đẹp nha chị. Chị thích nhất màu, kiểu hay độ dài?”" },
      { name: "Nhìn móng dưới đèn", text: "Xem độ dài, độ dày, chỗ tách, và hỏi khách hay làm gì bằng tay." },
      { name: "Nói điều mình thấy", text: "“Móng chị hơi mỏng, để dài như hình thì dễ gãy.” Ngắn, đúng, không chê." },
      { name: "Đưa bản hợp hơn, kèm giá", text: "Nói cái giữ lại trước, cái đổi sau, rồi chỉ giá trên bảng." },
      { name: "Để khách chốt", text: "Nhắc lại bản khách chọn một lần rồi mới bắt đầu làm." },
      { name: "Xin phép chụp lại", text: "Lưu vào hồ sơ khách để lần sau dùng làm mẫu." },
    ],
  },
  faq: [
    { q: "Khách đòi làm móng y như hình mà móng ngắn quá thì sao?", a: "Hỏi khách thích nhất điều gì trong hình, rồi đưa một bản giữ điều đó mà hợp với móng thật, ví dụ giữ màu và đá nhưng làm ngắn, bo tròn. Nếu khách vẫn muốn dài, nói rõ là dễ gãy rồi để khách quyết." },
    { q: "Thợ mới sợ nói ra thì khách bỏ đi, làm sao?", a: "Cho thợ tập một câu bắt đầu bằng phần giữ lại: “Em giữ màu với đá trong hình, móng làm ngắn lại cho chắc.” Tập với người trong tiệm vài lần. Nếu vẫn bí, thợ gọi người vững tay qua xem cùng." },
    { q: "Móng gãy sau ba ngày thì tiệm có phải sửa miễn phí không?", a: "Tùy quy định của tiệm, video không nêu. Bạn nên đặt sẵn số ngày sửa miễn phí, báo khách trước khi làm, và ghi lại nếu khách đã được dặn là móng mỏng dễ gãy." },
    { q: "Dùng hình trên mạng làm mẫu cho tiệm được không?", a: "Để khách chỉ kiểu mình thích thì bình thường. Nhưng đừng đăng hình của người khác như thể tiệm mình làm. Hình móng thật của khách, có xin phép, nói đúng về tay nghề tiệm bạn hơn." },
    { q: "Có được đăng hình móng khách lên mạng không?", a: "Hỏi khách trước và nói rõ đăng ở đâu. Khách đồng ý cho chụp để lưu thì chưa có nghĩa là đồng ý cho đăng." },
  ],
  related: ["khach-noi-lam-tu-nhien", "mong-bong-loi-tai-ai", "khach-hang", "ho-so-salon"],
};

export default article;
