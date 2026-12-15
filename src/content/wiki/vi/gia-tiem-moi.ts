import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gia-tiem-moi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-tinh-gia-dich-vu-salon",
  lesson: "gia-tiem-moi",
  category: "salon",
  title: "Cách tính giá dịch vụ salon khi có tiệm thứ hai: món cũ giữ giá, món mới tính riêng",
  metaTitle: "Cách tính giá dịch vụ salon cho tiệm mới, có ví dụ",
  metaDescription:
    "Cách tính giá dịch vụ salon cho tiệm thứ hai: món giống nhau để một giá, món mới cộng đồ dùng, tiền công, tiền nhà. Ví dụ gội sấy 180 nghìn còn lại 50 nghìn.",
  keyword: "cách tính giá dịch vụ salon",
  keywords: ["bảng giá tiệm nail tóc", "cách tính giá gội sấy", "giá hai chi nhánh salon", "quà khai trương tiệm nail", "định giá dịch vụ mới"],
  excerpt: "Vy muốn tăng hết, Hân muốn giảm cho đông. Chị Thu giữ một giá cho món giống nhau, tính riêng món mới, và mừng khai trương bằng quà.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-gia-tiem-moi"),
    alt: "Tranh minh họa: bên trái chủ tiệm cầm tấm bảng trống, bên phải khách vui vẻ nhìn điện thoại",
  },
  takeaways: [
    "Cùng một bộ móng thì hai tiệm **cùng một giá**, khách khỏi thắc mắc.",
    "Món mới cộng ba khoản: **đồ dùng, tiền công, tiền nhà**. Cộng xong mới nghĩ tới lời.",
    "Gội và sấy trong ví dụ tốn 130 nghìn, bán 180 nghìn, còn 50 nghìn, chưa tính thuế.",
    "Mừng khai trương bằng **quà có ngày hết hạn**, đừng hạ giá rồi phải tăng lại.",
    "Để bảng giá cả hai tiệm lên mạng, ghi rõ thời gian làm và giá.",
  ],
  intro: [
    "Cách tính giá dịch vụ salon tưởng đã xong từ tiệm đầu, cho tới khi khách quen hỏi: “Tiệm mới có mắc hơn không em?” Vy nói: “Tăng giá hết đi chị.” Hân nói: “Giảm đi, cho đông khách.” Chị Thu nghe cả hai, rồi lấy giấy ra tính.",
    "Bài viết này đi cùng bài học video “Giá ở tiệm mới: bằng hay khác tiệm cũ?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ và chưa tính thuế. Phần so sánh quà với giảm giá, cách xử lý khi tiền nhà hai nơi khác nhau và câu trả lời cho khách là phần viết thêm. Thuế mỗi nước một khác, bạn hỏi kế toán.",
  ],
  sections: [
    {
      id: "mon-giong-nhau",
      title: "Cách 1: món giống nhau thì giá giống nhau",
      blocks: [
        { img: { src: img("mon-giong-nhau-cung-gia"), w: 900, h: 980, alt: "Khung hình video cách thứ nhất: “Món giống nhau. Cùng một giá”", caption: "Một bộ móng, hai tiệm, một giá." } },
        { p: "Khách của bạn nói chuyện với nhau, và họ xem giá trên mạng. Cùng bộ móng, cùng thợ, cùng thời gian mà hai giá thì chỗ nào cũng có người khó chịu. Khách ở nơi mắc thấy mình bị hớ. Khách ở nơi rẻ thì nghĩ chắc bên đây làm kém hơn." },
        { p: "Vậy tiền nhà bên tiệm mới cao hơn thì sao? Đem chia ra từng khách rồi hãy lo. Ví dụ tiền nhà cao hơn 6 triệu một tháng, tiệm làm 300 lượt khách, vậy mỗi lượt thêm 20 nghìn. Nếu phần còn lại của một bộ móng vẫn ổn khi trừ 20 nghìn đó thì cứ giữ giá. Nếu không ổn, tính lại giá cho cả hai tiệm và đổi cùng ngày, theo bài [tăng giá làm nail](lesson:tang-gia-lam-nail)." },
        { p: "Giá chỉ nên khác khi món khác. Làm lâu hơn, dùng loại gel khác, thợ tay nghề cao hơn thì ghi ra thành dòng riêng, khách nhìn vào hiểu ngay." },
      ],
    },
    {
      id: "mon-moi",
      title: "Cách 2: món mới thì tính riêng từ đầu",
      blocks: [
        { img: { src: img("bang-tinh-goi-va-say"), w: 900, h: 980, alt: "Khung hình video “Gội và sấy, 45 phút”: đồ dùng 20K, tiền công thợ tóc 80K, tiền nhà và điện nước tính theo giờ 30K, cộng lại chưa có lời 130K; ghi chú ví dụ minh họa", caption: "130 nghìn là vốn của một lần gội sấy." } },
        { p: "Tiệm cũ không làm tóc, nên chị Thu chưa có giá nào để dựa vào. Nhìn giá tiệm bên cạnh thì nhanh, nhưng bạn không biết tiền nhà và tiền công của họ ra sao. Chị cộng ba khoản của chính mình cho một lần gội và sấy 45 phút:" },
        {
          table: {
            head: ["Khoản", "Gồm những gì", "Số tiền"],
            rows: [
              ["Đồ dùng", "Dầu gội, dầu xả, giặt khăn", "20 nghìn"],
              ["Tiền công", "Thợ tóc, 45 phút", "80 nghìn"],
              ["Tiền nhà, điện nước", "Tính theo giờ dùng ghế", "30 nghìn"],
              ["Cộng lại", "Chưa có lời", "130 nghìn"],
            ],
          },
        },
        { p: "Tiền nhà là khoản hay bị quên nhất. Cách chia đơn giản: lấy tiền nhà và điện nước một tháng, chia cho tổng số giờ các ghế thật sự có khách, rồi nhân với thời gian làm món đó. Dùng giờ có khách, đừng dùng giờ mở cửa, vì ghế trống cũng phải có người trả tiền nhà giùm." },
        { p: "Cách tách từng khoản của một bộ móng thì có ở bài [lời bao nhiêu một bộ móng](lesson:loi-nhuan-mot-bo-mong). Làm mi cũng tính y như vậy, chỉ khác là thời gian dài hơn nên tiền công và tiền nhà nặng hơn." },
      ],
    },
    {
      id: "con-lai-bao-nhieu",
      title: "Bán 180 nghìn thì còn lại bao nhiêu?",
      blocks: [
        { img: { src: img("gia-ban-con-lai"), w: 900, h: 980, alt: "Khung hình video: “Giá bán 180K, còn lại 50K”, ghi chú ví dụ minh họa", caption: "180 trừ 130 còn 50, chưa tính thuế." } },
        { p: "Chị bán 180 nghìn, trừ 130 nghìn, còn 50 nghìn. Số này chưa tính thuế, và cũng chưa phải tiền bỏ túi. Nó còn trả cho máy hư, cho giờ vắng, cho quảng cáo, cho lương của chính chị." },
        { p: "Để so món này với món kia, đổi ra một tiếng. Gội sấy 45 phút còn 50 nghìn, tức khoảng 67 nghìn một tiếng. Món nào có số này thấp quá thì hoặc là giá thấp, hoặc là làm lâu hơn bạn tưởng. Thử đổi vài con số xem giá chịu được tới đâu:" },
        {
          table: {
            head: ["Nếu", "Vốn", "Còn lại khi bán 180 nghìn"],
            rows: [
              ["Đúng như tính", "130 nghìn", "50 nghìn"],
              ["Đồ dùng lên 30 nghìn", "140 nghìn", "40 nghìn"],
              ["Làm 60 phút thay vì 45", "Công khoảng 107, nhà 40, đồ 20: khoảng 167 nghìn", "Khoảng 13 nghìn"],
              ["Giảm giá 20 phần trăm", "130 nghìn", "144 trừ 130, còn 14 nghìn"],
            ],
          },
        },
        { p: "Dòng thứ ba đáng để ý nhất. Trễ 15 phút ăn gần hết phần còn lại. Nên bấm giờ mười lần gội sấy đầu tiên rồi mới chốt giá và thời gian trên lịch." },
      ],
    },
    {
      id: "qua-khong-giam-gia",
      title: "Cách 3: mừng khai trương bằng quà",
      blocks: [
        { img: { src: img("qua-khai-truong"), w: 900, h: 980, alt: "Khung hình video cách thứ ba: “Tặng quà, không giảm giá. Dưỡng tay, 2 tuần”", caption: "Quà có ngày hết hạn, giá thì giữ nguyên." } },
        { p: "Giá giảm ngày khai trương dễ dính lại trong đầu khách. Hai tuần sau trở về giá thường, khách thấy như bị tăng giá. Món quà thì không đụng tới giá. Chị Thu tặng dưỡng tay miễn phí trong hai tuần, ai cũng hiểu là dịp mừng." },
        { p: "So tiền thử, với ba mươi khách. Phần kem và khăn 12 nghìn một người là số chúng tôi đặt ra làm ví dụ:" },
        {
          table: {
            head: ["Cách mừng", "Tốn cho một khách", "Tốn cho 30 khách"],
            rows: [
              ["Giảm 20% món 180 nghìn", "36 nghìn", "1 triệu 80 nghìn"],
              ["Tặng dưỡng tay", "12 nghìn", "360 nghìn"],
            ],
          },
        },
        { p: "Nhớ tính cả thời gian. Dưỡng tay nên làm trong lúc khách đang ủ tóc hoặc chờ khô, đừng để nó đẩy khách kế trễ giờ. Chuyện giảm giá sâu thì có riêng bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "tra-loi-khach",
      title: "Ghi rõ trên mạng để khách khỏi phải hỏi",
      blocks: [
        { p: "Nhiều khách ngại hỏi giá, họ chỉ lặng lẽ không đặt. Chị Thu để bảng giá cả hai tiệm lên mạng, cùng một cách viết: tên món, số phút, giá. Món nào chỉ có ở tiệm mới thì ghi rõ. Giá đã gồm thuế hay chưa cũng phải ghi theo đúng quy định nơi bạn ở. Ở nhiều nước, giá cho khách lẻ phải là giá đã có thuế." },
        { p: "Trên VaraaAi, mỗi chi nhánh có danh sách [dịch vụ và giá](lesson:dich-vu) riêng. Sửa giá ở tiệm này nhớ mở tiệm kia sửa luôn. Cần một tờ để in hoặc đăng thì dùng công cụ [bảng giá](lesson:bang-gia), miễn phí." },
        { p: "Vẫn sẽ có người hỏi. Cho cả nhóm cùng một câu trả lời, vì câu Vy nói với khách cũng là giá của tiệm:" },
        { note: "“Dạ không chị, làm móng thì hai tiệm bằng giá nhau. Bên mới có thêm làm tóc với nối mi, giá em để trên mạng hết. Hai tuần này chị ghé thì em tặng thêm dưỡng tay nha.”", kind: "tip", title: "Khi khách hỏi “tiệm mới mắc hơn không?”" },
      ],
    },
  ],
  howTo: {
    title: "Tính giá một món mới trong mười lăm phút",
    id: "tinh-gia-mon-moi",
    after: "tra-loi-khach",
    lead: "Làm từng món một, viết ra giấy.",
    steps: [
      { name: "Bấm giờ", text: "Tính từ lúc khách ngồi xuống tới lúc ghế sẵn sàng cho người kế." },
      { name: "Cộng đồ dùng", text: "Lấy giá chai chia cho số lần dùng, cộng tiền giặt khăn." },
      { name: "Cộng tiền công", text: "Tiền công một giờ nhân số phút chia 60. Nhớ các khoản phải đóng thêm cho thợ, nếu nơi bạn ở có." },
      { name: "Cộng tiền nhà", text: "Tiền nhà, điện nước một tháng chia số giờ ghế có khách, nhân thời gian làm." },
      { name: "Đặt giá rồi thử", text: "Cộng phần muốn còn lại, cộng thuế theo quy định. Một tháng sau xem lại bằng số thật." },
    ],
  },
  faq: [
    { q: "Hai tiệm cùng chủ có nên để giá khác nhau không?", a: "Món giống nhau thì nên để một giá cho khách khỏi thắc mắc. Giá khác khi món khác thật: thời gian, loại đồ dùng hoặc tay nghề, và ghi rõ chỗ khác đó." },
    { q: "Tiệm mới ở khu mắc tiền hơn thì làm sao?", a: "Chia phần tiền nhà cao hơn cho số lượt khách để biết mỗi lượt thêm bao nhiêu. Nếu phần còn lại không chịu nổi, đổi giá cả hai tiệm cùng một ngày, hoặc xem lại mặt bằng trước khi ký." },
    { q: "Gội và sấy nên lấy bao nhiêu tiền?", a: "Cộng đồ dùng, tiền công và tiền nhà của chính tiệm bạn. Trong ví dụ là 130 nghìn vốn và 180 nghìn giá bán, chưa tính thuế. Đừng lấy nguyên con số này." },
    { q: "Khai trương nên giảm giá hay tặng quà?", a: "Chị Thu chọn quà, vì giá không bị kéo xuống và quà có ngày kết thúc. Bạn có thể tính cả hai cách theo bảng trong bài rồi chọn." },
    { q: "Bao lâu thì nên xem lại giá?", a: "Món mới thì xem sau một tháng, khi đã biết thời gian làm thật và lượng đồ dùng thật. Sau đó xem lại mỗi khi tiền nhà, tiền công hay giá hàng thay đổi." },
  ],
  related: ["giam-gia-50-co-loi", "loi-nhuan-mot-bo-mong", "ngay-khai-truong", "bang-gia"],
};

export default article;
