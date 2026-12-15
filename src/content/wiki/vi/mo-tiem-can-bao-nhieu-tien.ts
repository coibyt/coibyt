import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-can-bao-nhieu-tien/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mo-tiem-nail-can-bao-nhieu-tien",
  lesson: "mo-tiem-can-bao-nhieu-tien",
  category: "salon",
  title: "Mở tiệm nail cần bao nhiêu tiền? Tính đủ ba phần, kể cả mấy tháng đầu vắng khách",
  metaTitle: "Mở tiệm nail cần bao nhiêu tiền? Tính đủ ba phần",
  metaDescription:
    "Mở tiệm nail cần bao nhiêu tiền: cộng tiền trả một lần, tiền cọc mặt bằng và tiền nuôi tiệm ba tháng đầu. Có bảng tính mẫu, danh sách khoản hay quên.",
  keyword: "mở tiệm nail cần bao nhiêu tiền",
  keywords: ["chi phí mở tiệm nail", "vốn mở tiệm nail", "tiền cọc mặt bằng tiệm nail", "tiền nuôi tiệm ba tháng đầu", "bảng tính vốn mở tiệm"],
  excerpt: "Chị Thu có 300 triệu, sửa tiệm và đặt cọc hết 240 triệu, tưởng còn dư. Tính thêm ba tháng đầu vắng khách thì thiếu 20 triệu. Bài này có bảng tính để bạn làm theo.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-mo-tiem-can-bao-nhieu-tien"),
    alt: "Tranh minh họa: bên trái chủ tiệm cầm máy tính bấm số, bên phải chủ tiệm ngước nhìn mặt tiền một tiệm",
  },
  takeaways: [
    "Tiền mở tiệm có ba phần: **tiền trả một lần, tiền cọc, và tiền nuôi tiệm** khi khách còn ít.",
    "Phần thứ ba hay bị quên nhất. Lấy tiền chi trừ tiền thu của từng tháng đầu rồi cộng lại.",
    "Trong ví dụ, 180 + 60 + 80 = **320 triệu**. Chị Thu có 300, thiếu 20 triệu.",
    "Tính thêm một bản “khách tới chậm” trước khi ký bất cứ giấy tờ nào.",
    "Tiền để dành của gia đình và của tiệm cũ thì để riêng, đừng tính vào vốn tiệm mới.",
  ],
  intro: [
    "Hỏi mười người “mở tiệm nail cần bao nhiêu tiền?”, bạn sẽ nghe mười con số, và phần lớn chỉ kể tiền sửa tiệm với tiền ghế. Chị Thu cũng bắt đầu như vậy. Chị để dành được 300 triệu, cộng tiền sửa tiệm và tiền cọc thấy còn dư 60 triệu. Linh tưởng vậy là đủ. Rồi chị viết thêm một phần nữa ra giấy.",
    "Bài này đi cùng bài học video “Mở tiệm cần bao nhiêu tiền? Tính đủ ba phần” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, mọi số tiền đều là ví dụ để bạn thấy cách tính. Đây là thông tin chung, chưa phải lời khuyên tài chính cho riêng ai. Giá nhà, giá sửa và giấy phép ở chỗ bạn sẽ khác.",
  ],
  sections: [
    {
      id: "tra-mot-lan",
      title: "Phần 1: tiền trả một lần",
      blocks: [
        { p: "Đây là tiền bỏ ra để cửa tiệm mở được: sửa tiệm, ghế, bảng hiệu. Trong video, phần này là 180 triệu. Thử chia nhỏ ra cho dễ hình dung: sửa tiệm 80 triệu, bàn ghế và máy 80 triệu, bảng hiệu 20 triệu. Cách chia này là ví dụ thêm, tiệm bạn tự điền số của mình." },
        { img: { src: img("tien-tra-mot-lan"), w: 900, h: 980, alt: "Khung hình video: “Trả một lần: 180 triệu”, ghi chú ví dụ minh họa", caption: "Sửa tiệm, ghế, bảng hiệu." } },
        { p: "Khoản lớn thì ai cũng nhớ. Mấy khoản nhỏ mới hay lọt sổ, mà cộng lại cũng thành tiền. Đọc danh sách này và đánh dấu món nào tiệm bạn cần:" },
        {
          ul: [
            "Giấy phép, đăng ký kinh doanh, bảo hiểm.",
            "Vật liệu cho tháng đầu: sơn, gel, dung dịch sát khuẩn, khăn, đồ dùng một lần.",
            "Đèn, máy hút bụi, máy nước nóng, ổ điện thêm.",
            "Internet, máy tính tiền, điện thoại của tiệm.",
            "Tiền nhà trong lúc còn đang sửa, khi chưa có khách nào.",
            "Tiền công cho thợ vào tập trước ngày mở.",
          ],
        },
        { p: "Mỗi món ghi một giá thật, hỏi được từ chỗ bán hay thợ sửa. Món nào chưa hỏi thì ghi chữ “đoán” kế bên. Khi tờ giấy còn nhiều chữ “đoán”, tổng cộng chưa tin được." },
      ],
    },
    {
      id: "tien-coc",
      title: "Phần 2: tiền cọc mặt bằng",
      blocks: [
        { p: "Chị Thu tính 60 triệu tiền cọc. Tiền cọc khác tiền sửa tiệm ở chỗ có thể lấy lại khi trả mặt bằng, nếu hợp đồng ghi như vậy. Nhưng trong lúc mở tiệm, số tiền đó nằm ở chỗ chủ nhà. Bạn không dùng nó để trả lương hay mua gel được, nên vẫn phải tính là tiền cần có." },
        { p: "Trước khi đưa tiền cọc, hỏi rõ bao giờ trả lại và bị trừ trong trường hợp nào. Bài [hợp đồng thuê mặt bằng](lesson:hop-dong-thue-mat-bang) có sẵn danh sách câu hỏi." },
        { p: "Cộng hai phần: 180 + 60 = 240 triệu. Có 300 triệu, còn dư 60. Nhiều người dừng ở đây rồi đi ký hợp đồng." },
      ],
    },
    {
      id: "tien-nuoi-tiem",
      title: "Phần 3: tiền nuôi tiệm khi khách còn ít",
      blocks: [
        { p: "Tiệm mới mở cửa thì tiền nhà, lương và đồ dùng bắt đầu chạy ngay ngày đầu. Khách thì tới từ từ. Phần chênh giữa hai bên, bạn phải bù bằng tiền để dành." },
        { img: { src: img("thang-dau-tiem-moi"), w: 900, h: 980, alt: "Bảng tháng đầu tiệm mới: tiền chi ra gồm nhà, lương, đồ dùng 70 triệu; tiền thu vô khi khách còn ít 30 triệu; còn thiếu 40 triệu lấy từ tiền để dành; ví dụ minh họa", caption: "70 trừ 30, tháng đầu thiếu 40 triệu." } },
        { p: "Mỗi tháng chi 70 triệu. Ba tháng đầu của chị Thu nhìn như sau:" },
        {
          table: {
            head: ["Tháng", "Tiền chi", "Tiền thu", "Còn thiếu", "Cộng dồn"],
            rows: [
              ["Tháng 1", "70 triệu", "30 triệu", "40 triệu", "40 triệu"],
              ["Tháng 2", "70 triệu", "45 triệu", "25 triệu", "65 triệu"],
              ["Tháng 3", "70 triệu", "55 triệu", "15 triệu", "80 triệu"],
            ],
          },
        },
        { img: { src: img("thieu-ba-thang-dau"), w: 900, h: 980, alt: "Bảng thiếu 3 tháng đầu: tháng 1 khách mới biết tiệm 40 triệu, tháng 2 bắt đầu có khách quen 25 triệu, tháng 3 thiếu 15 triệu, cộng lại là 80 triệu; ví dụ minh họa", caption: "Mỗi tháng thiếu ít hơn, nhưng vẫn phải có tiền bù." } },
        { p: "Để ý là tháng thứ ba tiệm vẫn còn thiếu 15 triệu. Chị Thu chọn tính ba tháng, còn tháng thứ tư chưa chắc đã đủ bù. Vì vậy ba tháng là mức tối thiểu trong câu chuyện này. Ở bài [mở tiệm thứ hai](lesson:mo-tiem-thu-hai), chị từng lấy mốc sáu tháng để thử sức mình. Bạn chọn mốc nào cũng được, miễn là có tính và ngủ ngon với con số đó." },
        { note: "Bảng trên chưa có tiền lương cho chính bạn. Nếu nhà sống nhờ thu nhập của bạn, thêm một dòng “tiền đưa về nhà” vào tiền chi mỗi tháng.", kind: "warn", title: "Đừng quên mình" },
      ],
    },
    {
      id: "tong-cong",
      title: "Cộng lại, và tính thêm bản xấu hơn",
      blocks: [
        { img: { src: img("tong-tien-can"), w: 900, h: 980, alt: "Khung hình video: “Cần 320 triệu, mới có 300”, ghi chú ví dụ minh họa", caption: "Thiếu 20 triệu, chưa kể lúc trục trặc." } },
        { p: "180 + 60 + 80 = 320 triệu. Chị Thu có 300, thiếu 20 triệu, mà chưa có đồng nào cho chuyện bất ngờ. Để biết mình chịu được tới đâu, tính thêm hai bản nữa trên cùng tờ giấy:" },
        {
          table: {
            head: ["Bản tính", "Cách tính", "Cần có", "So với 300 triệu"],
            rows: [
              ["Như trong video", "180 + 60 + 80", "320 triệu", "thiếu 20 triệu"],
              ["Sửa tiệm và đồ đạc đội lên 10%", "180 + 18 + 60 + 80", "338 triệu", "thiếu 38 triệu"],
              ["Khách tới chậm một tháng", "180 + 60 + (40 + 40 + 25 + 15)", "360 triệu", "thiếu 60 triệu"],
            ],
          },
        },
        { p: "Bản thứ ba nghĩa là tháng hai vẫn vắng y như tháng đầu, rồi khách mới đông dần. Chỉ chậm một tháng mà cần thêm 40 triệu. Con số 10% và một tháng chậm là ví dụ để thử, bạn đổi theo tình hình của mình." },
      ],
    },
    {
      id: "con-thieu-thi-sao",
      title: "Còn thiếu thì làm gì?",
      blocks: [
        { p: "Thấy thiếu trên giấy là tin tốt, vì chưa mất gì. Có bốn hướng, thường người ta ghép hai ba hướng lại:" },
        {
          ul: [
            "**Chờ thêm.** Thiếu 20 triệu, mỗi tháng để dành 4 triệu thì mất 5 tháng.",
            "**Làm nhỏ lại.** Mở trước với ít ghế hơn, món trang trí mua sau. Nhớ [giữ giá sửa tiệm khỏi đội lên](lesson:sua-tiem-doi-gia).",
            "**Chọn chỗ rẻ hơn.** Tiền nhà giảm thì tháng nào cũng đỡ thiếu. Xem cách [chọn mặt bằng](lesson:chon-mat-bang-mo-tiem).",
            "**Tìm thêm vốn.** [Vay một khoản trả nổi](lesson:vay-tien-mo-tiem) hoặc [hùn vốn với người khác](lesson:hun-von-voi-ban), và ghi ra giấy đàng hoàng.",
          ],
        },
        { p: "Có một cách không nên dùng: gom luôn tiền dự phòng của tiệm cũ, hay tiền học của con. Tiệm mới trục trặc thì cả hai bên cùng kẹt. Nếu tiền tiệm và tiền nhà còn chung một chỗ, hãy [tách ra](lesson:tach-tien-tiem-tien-nha) trước khi tính vốn." },
        { p: "Tiền thu mấy tháng đầu cũng có thể nhích lên nếu khách biết tiệm từ trước ngày mở. Bạn có thể dựng sẵn trang tiệm trên VaraaAi với ảnh, bảng giá và nút đặt lịch, miễn phí, rồi gửi đường dẫn cho khách quen. Cách điền nằm ở bài [hồ sơ salon](lesson:ho-so-salon). Đừng ghi khoản khách này vào bảng tính khi chưa có ai đặt." },
      ],
    },
  ],
  howTo: {
    title: "Tự tính trên một tờ giấy",
    id: "tu-tinh-tren-giay",
    after: "tong-cong",
    lead: "Cần khoảng một buổi tối, một cây bút và vài cuộc gọi hỏi giá vào hôm sau.",
    steps: [
      { name: "Liệt kê tiền trả một lần", text: "Ghi từng món và giá. Món chưa hỏi giá thì ghi chữ “đoán”." },
      { name: "Ghi tiền cọc", text: "Hỏi chủ nhà số tiền, ngày trả lại và những gì có thể bị trừ." },
      { name: "Cộng tiền chi một tháng", text: "Tiền nhà, lương, đồ dùng, điện nước, internet, và tiền đưa về nhà nếu bạn cần." },
      { name: "Đoán tiền thu từng tháng", text: "Lấy số khách mỗi ngày nhân giá trung bình nhân số ngày mở cửa. Tháng đầu đoán thấp." },
      { name: "Trừ ra và cộng ba phần", text: "Tiền chi trừ tiền thu cho từng tháng, cộng lại, rồi cộng với hai phần đầu. So với tiền bạn đang có." },
    ],
  },
  faq: [
    { q: "Mở tiệm nail nhỏ cần bao nhiêu tiền?", a: "Không có con số chung, vì tiền nhà và tiền sửa mỗi nơi một khác. Cộng ba phần: tiền trả một lần, tiền cọc, và tiền bù cho những tháng thu chưa đủ chi. Ví dụ trong bài ra 320 triệu." },
    { q: "Nên để dành tiền cho mấy tháng vắng?", a: "Chị Thu tính ba tháng và biết tháng thứ ba vẫn còn thiếu. Nếu chỗ bạn ít người qua lại, hoặc bạn chưa có khách quen, tính thêm vài tháng cho chắc." },
    { q: "Tiền cọc có tính là chi phí mở tiệm không?", a: "Có tính vào số tiền phải có sẵn, vì trong lúc thuê bạn không dùng được. Nhưng nên ghi thành dòng riêng, vì có thể được trả lại theo hợp đồng." },
    { q: "Làm sao đoán tiền thu tháng đầu?", a: "Lấy số khách bạn khá chắc sẽ tới mỗi ngày, nhân giá trung bình, nhân số ngày mở cửa. Ví dụ 4 khách × 300 nghìn × 25 ngày = 30 triệu. Đoán thấp rồi được cao hơn thì vui, ngược lại thì kẹt." },
    { q: "Mở tiệm mới xong, theo dõi tiền thế nào?", a: "Mỗi cuối tháng so số thật với tờ giấy ban đầu. Thiếu nhiều hơn dự tính hai tháng liền thì ngồi lại xem tiền nhà, lịch thợ và giá, đừng chờ tới khi hết tiền để dành." },
  ],
  related: ["vay-tien-mo-tiem", "chon-mat-bang-mo-tiem", "mo-tiem-thu-hai", "tach-tien-tiem-tien-nha"],
};

export default article;
