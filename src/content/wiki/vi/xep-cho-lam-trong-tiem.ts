import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xep-cho-lam-trong-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-bo-tri-tiem-nail",
  lesson: "xep-cho-lam-trong-tiem",
  category: "salon",
  title: "Cách bố trí tiệm nail có thêm tóc và mi: thợ đỡ đi, khách đỡ chờ",
  metaTitle: "Cách bố trí tiệm nail, tóc, mi cho thợ đỡ đi lại",
  metaDescription:
    "Cách bố trí tiệm nail có khu tóc và khu mi: đồ trong tầm tay, giường mi xa máy sấy, máy hút tại bàn, dán băng keo đi thử một ngày trước khi khoan tường.",
  keyword: "cách bố trí tiệm nail",
  keywords: ["sơ đồ tiệm nail", "thiết kế tiệm nail nhỏ", "bố trí giường nối mi", "máy hút bụi nail tại bàn", "sắp xếp tiệm nail tóc mi"],
  excerpt: "Linh đứng dậy lấy đồ ba mươi lần một ngày, mất đúng một tiếng. Lần này chị Thu vẽ ra giấy trước, dán băng keo lên sàn, cho cả nhóm đi thử rồi mới khoan.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-xep-cho-lam-trong-tiem"),
    alt: "Tranh minh họa: bên trái chủ tiệm ngồi bàn vẽ sơ đồ tiệm, bên phải chủ tiệm đang làm móng cho khách",
  },
  takeaways: [
    "Đếm số lần thợ đứng dậy. 30 lần × 2 phút là **một tiếng mỗi ngày**.",
    "Đồ dùng cho mọi khách phải nằm **trong tầm tay**, đồ ít dùng mới cất xa.",
    "Giường nối mi cần yên: **xa máy sấy tóc, xa cửa ra vào**, đèn trần không rọi vào mắt.",
    "Bụi móng và mùi gel xử lý ngay tại bàn bằng máy hút, làm theo hướng dẫn của hãng.",
    "Dán băng keo lên sàn, cả nhóm **đi thử một ngày** rồi mới khoan tường.",
  ],
  intro: [
    "Cách bố trí tiệm nail quyết định mỗi ngày thợ đi bao nhiêu bước. Ở tiệm cũ của chị Thu, Linh đứng dậy đi lấy đồ ba mươi lần một ngày, mỗi lần hai phút. Cộng lại mất một tiếng, bằng thời gian làm một bộ móng. Tiệm mới có tới ba khu: móng, tóc và nối mi, nên chị quyết định vẽ ra giấy trước.",
    "Bài viết này đi cùng bài học video “Xếp chỗ làm trong tiệm: thợ đỡ đi, khách đỡ chờ” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Bảng xếp đồ, cách đếm bước chân và danh sách thử một ngày là phần viết thêm.",
  ],
  sections: [
    {
      id: "mot-tieng-di-lay-do",
      title: "Một tiếng mỗi ngày chỉ để đi lấy đồ",
      blocks: [
        { img: { src: img("ba-muoi-lan-hai-phut"), w: 900, h: 980, alt: "Khung hình video: “30 lần × 2 phút = mất 1 tiếng”, ghi chú ví dụ minh họa", caption: "Hai phút nghe ít, ba mươi lần thì thành một tiếng." } },
        { p: "Không ai để ý hai phút. Lấy khăn, tìm màu sơn, rửa cọ, ghé quầy xem khách kế. Khách ngồi một mình với bàn tay đang làm dở, và thợ ngồi xuống lại phải nhớ xem mình đang tới đâu." },
        { p: "Tính thử cho Linh, một tuần làm sáu ngày:" },
        {
          table: {
            head: ["Số lần đứng dậy", "Một ngày", "Một tuần 6 ngày"],
            rows: [
              ["30 lần × 2 phút", "60 phút", "6 tiếng"],
              ["20 lần × 2 phút", "40 phút", "4 tiếng"],
              ["10 lần × 2 phút", "20 phút", "2 tiếng"],
            ],
          },
        },
        { p: "Từ 30 xuống 10 lần thì mỗi ngày dư 40 phút. Chưa chắc đủ nhận thêm một khách, nhưng đủ để thợ kịp ăn trưa và khách kế đỡ phải chờ. Mà đây mới là một người." },
      ],
    },
    {
      id: "trong-tam-tay",
      title: "Luật 1: đồ hay dùng nằm trong tầm tay",
      blocks: [
        { p: "Muốn biết món nào phải để gần, cứ đếm. Đặt một tờ giấy cạnh bàn, mỗi lần đứng dậy thì ghi món mình đi lấy. Sau hai ngày, ba bốn món đứng đầu sẽ hiện ra. Thường đó là những thứ rất rẻ, mua thêm một bộ cho mỗi bàn là xong." },
        {
          table: {
            head: ["Khu", "Ngay tại chỗ", "Trong tiệm, vài bước", "Trong kho"],
            rows: [
              ["Móng", "Dũa, bông, nước lau, gel nền, gel phủ, khăn", "Tủ màu dùng chung", "Hàng dự trữ, mẫu ít dùng"],
              ["Tóc", "Lược, kẹp, máy sấy, áo choàng", "Dầu gội, khăn tại bồn", "Thuốc nhuộm còn nguyên"],
              ["Mi", "Nhíp, miếng dán mắt, keo, gương", "Gối, chăn sạch", "Hộp mi dự trữ"],
            ],
          },
        },
        { p: "Tủ màu thì khó, vì không bàn nào chứa hết. Để mỗi bàn một khay những màu khách hay chọn, phần còn lại ở tủ chung, xếp theo bài [tủ sơn 80 màu](lesson:tu-son-80-mau). Hóa chất nào cũng để trong bao bì có nhãn, cất đúng như hãng ghi, ngoài tầm với của trẻ em." },
      ],
    },
    {
      id: "khu-noi-mi",
      title: "Luật 2: khu nối mi cần yên",
      blocks: [
        { img: { src: img("khu-noi-mi-can-yen"), w: 900, h: 980, alt: "Khung hình video luật thứ hai: “Khu mi cần yên. Xa máy sấy, xa cửa”", caption: "Khách nhắm mắt thì tai nghe rõ hơn." } },
        { p: "Khách nối mi nằm nhắm mắt rất lâu. Tiếng máy sấy, tiếng cửa mở, người đi ngang đều làm họ giật mình, mà thợ thì đang cầm nhíp sát mắt. Gió từ cửa và máy sấy còn thổi bay sợi mi. Chị Thu đặt giường vào góc trong cùng, đầu giường quay vào tường." },
        { p: "Phải nằm thử mới biết hết. Linh vừa nằm xuống đã kêu: “Chị ơi, đèn trần chói mắt quá!” Thợ đứng thì không thấy chuyện đó. Cách sửa thường đơn giản: xoay giường, tắt bớt một bóng, dùng đèn riêng cho thợ có thể chỉnh hướng. Nếu tiệm bạn mới làm mi, xem thêm bài [trước khi nối mi](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "bui-va-mui",
      title: "Luật 3: bụi móng và mùi gel xử lý ngay tại bàn",
      blocks: [
        { img: { src: img("may-hut-tai-ban"), w: 900, h: 980, alt: "Khung hình video luật thứ ba: “Bụi và mùi. Có máy hút tại bàn”", caption: "Hút tại chỗ, đừng để bay qua ghế khác." } },
        { p: "Khi tiệm chỉ làm móng, mọi người quen mùi. Có thêm khách tóc và khách mi thì khác: họ không chờ đợi bụi móng rơi lên áo. Nặng hơn nữa là thợ, vì thợ ngồi đó cả ngày. Máy hút đặt ngay chỗ dũa sẽ bắt bụi trước khi nó bay xa." },
        { p: "Máy hút bụi tại bàn và thông gió cho cả phòng là hai việc khác nhau, máy hút bụi chưa chắc đã xử lý được hơi hóa chất. Đọc tờ an toàn (SDS) của từng loại gel, bột và keo, trong đó hãng ghi cần thông gió ra sao. Quy định nơi làm việc mỗi nước một khác, hãy hỏi cơ quan an toàn lao động nơi bạn ở. Thay túi lọc theo hướng dẫn của máy, túi đầy thì máy chỉ còn kêu to." },
        { note: "Nhớ báo thợ điện biết mỗi bàn có máy hút, đèn gel và máy mài cùng cắm. Số ổ và đường dây phải tính từ đầu, đừng dồn hết vào một ổ nối dài.", kind: "warn", title: "Trước khi đi dây" },
      ],
    },
    {
      id: "cho-ngoi-cho",
      title: "Luật 4: khách ngồi chờ thấy quầy, không chắn lối",
      blocks: [
        { p: "Khách vào mà không thấy ai thì sẽ đứng lúng túng ở cửa, rồi đi thẳng vào chỗ thợ đang làm. Ghế chờ nên nhìn thấy quầy, và người ở quầy nhìn thấy ghế chờ. Chỉ một cái gật đầu chào là khách yên tâm ngồi xuống." },
        { p: "Lối đi phải trống, kể cả khi khách kéo ghế ra và để túi xuống sàn. Thử đi từ cửa tới bồn gội với một chồng khăn trên tay. Thử thêm với xe đẩy em bé hoặc xe lăn. Lối thoát hiểm thì không bao giờ được chắn, và nơi bạn ở có thể có quy định riêng về chiều rộng lối đi, hỏi trước cho chắc." },
        { p: "Ghế chờ ít lại cũng được nếu lịch không dồn. Lịch hẹn chia theo từng thợ trên VaraaAi cho thấy giờ nào ba khu cùng đón khách, bạn [xếp lịch hẹn](lesson:lich-hen) lệch nhau mười lăm phút là sảnh đỡ chật." },
      ],
    },
    {
      id: "di-thu-mot-ngay",
      title: "Dán băng keo lên sàn, đi thử một ngày, rồi mới khoan",
      blocks: [
        { img: { src: img("di-thu-mot-ngay"), w: 900, h: 980, alt: "Khung hình video: “Đi thử một ngày, rồi mới khoan tường”", caption: "Gỡ băng keo dễ hơn trám tường." } },
        { p: "Trên giấy cái gì cũng vừa. Chị Thu dán băng keo lên sàn đúng kích thước bàn, giường, bồn gội, rồi cả nhóm làm như có khách thật. Người đóng vai khách, người đóng vai thợ. Ai vướng chỗ nào thì dán dấu X chỗ đó." },
        { ul: [
          "Đi từ cửa tới quầy, tới ghế chờ, tới từng khu: có phải lách không?",
          "Ngồi ở bàn móng, với tay lấy đủ đồ cho một khách: có phải đứng dậy không?",
          "Nằm trên giường mi, bật máy sấy ở khu tóc: nghe ồn cỡ nào, đèn có chói không?",
          "Hai thợ cùng lùi ghế: có đụng lưng nhau không?",
          "Mở hết cửa tủ, ngăn kéo: có chắn lối không?",
        ] },
        { p: "Dời một miếng băng keo mất một phút. Dời một ổ điện sau khi sơn thì phải gọi thợ lại, và tiền cứ thế tăng như trong bài [sửa tiệm đội giá](lesson:sua-tiem-doi-gia). Nên xếp chỗ xong hết, chụp hình lại, rồi mới đưa bản vẽ cho thợ điện và thợ nước." },
      ],
    },
  ],
  howTo: {
    title: "Làm thử với tiệm đang có, trong một tuần",
    id: "lam-thu-mot-tuan",
    after: "di-thu-mot-ngay",
    lead: "Không cần mở tiệm mới mới làm được.",
    supplies: ["Giấy kẻ ô và bút chì", "Thước dây", "Băng keo giấy", "Giấy ghi bên mỗi bàn"],
    steps: [
      { name: "Đếm hai ngày", text: "Mỗi thợ gạch một vạch khi đứng dậy và ghi món đi lấy." },
      { name: "Nhân ra phút", text: "Lấy số lần nhân số phút một lần. Bấm giờ vài lần cho gần đúng." },
      { name: "Vẽ lại sơ đồ", text: "Đo phòng, vẽ bàn ghế theo tỷ lệ, kéo ba món hay lấy nhất về gần." },
      { name: "Dán băng keo và đi thử", text: "Cho cả nhóm làm một ngày, ghi lại chỗ vướng." },
      { name: "Đếm lại", text: "Sau khi dời, đếm thêm hai ngày. Số vạch giảm thì giữ, không giảm thì thử kiểu khác." },
    ],
  },
  faq: [
    { q: "Tiệm nail nhỏ nên bố trí thế nào?", a: "Giữ lối đi từ cửa tới quầy cho trống, đặt bàn gần nguồn điện, đưa đồ lên tường thay vì để dưới sàn. Dán băng keo thử trước khi mua bàn, vì bàn to hơn mình tưởng." },
    { q: "Giường nối mi đặt ở đâu trong tiệm nail?", a: "Góc yên nhất, xa cửa, xa máy sấy tóc và xa bàn dũa móng. Nằm thử để xem đèn trần có rọi vào mắt khách không." },
    { q: "Có máy hút bụi tại bàn thì có cần thông gió nữa không?", a: "Đừng coi cái này thay cái kia. Xem tờ an toàn của từng sản phẩm và quy định nơi bạn ở, rồi hỏi người làm thông gió cho đúng phòng của mình." },
    { q: "Nên đặt bồn gội ở đâu?", a: "Gần đường nước và đường thoát có sẵn thì đỡ tốn hơn. Hỏi thợ nước trước khi chốt sơ đồ, vì dời đường nước là việc khó sửa lại nhất." },
    { q: "Thợ không quen chỗ mới thì sao?", a: "Cho họ góp ý từ lúc còn là băng keo. Người ngồi đó mỗi ngày thấy những thứ chủ tiệm không thấy, như chuyện cái đèn trần của Linh." },
  ],
  related: ["sua-tiem-doi-gia", "tu-son-80-mau", "chon-mat-bang-mo-tiem", "them-dich-vu-moi"],
};

export default article;
