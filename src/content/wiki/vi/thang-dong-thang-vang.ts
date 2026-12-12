import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thang-dong-thang-vang/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tiem-nail-vang-khach-nen-de-danh-bao-nhieu",
  lesson: "thang-dong-thang-vang",
  category: "salon",
  title: "Tiệm nail vắng khách sau Tết: để dành bao nhiêu thì đủ qua tháng vắng?",
  metaTitle: "Tiệm nail vắng khách sau Tết: nên để dành bao nhiêu?",
  metaDescription:
    "Tiệm nail vắng khách sau Tết vẫn phải trả tiền nhà và lương. Cách chia tiền tháng đông vào bốn hũ, tính quỹ ba tháng chi phí và việc nên làm khi tiệm vắng.",
  keyword: "tiệm nail vắng khách",
  keywords: ["quản lý tiền tiệm nail", "quỹ dự phòng tiệm nail", "chi phí cố định tiệm nail", "tiệm nail sau Tết", "chia tiền bốn hũ", "tháng vắng làm gì"],
  excerpt: "Tháng trước Tết thu 120 triệu, qua Tết còn 45 triệu mà chi phí vẫn 60 triệu. Bốn hũ tiền giúp tiệm của chị Thu không hụt vào tháng sau.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-thang-dong-thang-vang"),
    alt: "Tranh minh họa: bên trái chủ tiệm đang làm móng ở bàn, bên phải chủ tiệm ngồi bên bàn đầy hóa đơn",
  },
  takeaways: [
    "Tiền thu tháng đông chưa phải tiền lời. Trong đó có sẵn tiền nhà, lương và thuế của những tháng tới.",
    "Chia tiền vào **bốn hũ**: chi phí cố định, vật liệu và thuế, để dành, lương của chủ.",
    "Mục tiêu quỹ: **ba tháng chi phí cố định**. Ví dụ 60 triệu một tháng thì cần 180 triệu.",
    "Mỗi tháng đông bỏ 20 triệu, chín lần là đủ. Không cần gom một lần.",
    "Tháng vắng dùng để nhắn khách cũ, sửa đồ và tập tay nghề.",
  ],
  intro: [
    "Tiệm nail vắng khách sau Tết là chuyện năm nào cũng biết trước, vậy mà năm nào cũng có tiệm hụt tiền. Tiệm chị Thu cũng vậy: tháng trước Tết kín lịch, thu 120 triệu. Chị mừng, mua ghế mới, đổi luôn điện thoại. Qua Tết, cả tháng chỉ thu 45 triệu.",
    "Bài viết đi cùng video “Tháng đông, tháng vắng: tiệm nail nên để dành bao nhiêu?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, mọi con số là ví dụ. Phần dưới chỉ cách chia tiền, cách tính quỹ của riêng tiệm bạn và những việc nên làm khi ghế trống.",
  ],
  sections: [
    {
      id: "vi-sao-hut-tien",
      title: "Thu 120 triệu tháng trước, sao tháng này vẫn thiếu?",
      blocks: [
        { p: "Khách có thể giảm hơn một nửa, còn chi phí cố định thì đứng yên. Tiền nhà, lương, điện nước của chị Thu tháng nào cũng 60 triệu. Thu 45 triệu, trừ 60 triệu, thiếu 15 triệu. Đó là chưa tính tiền mua gel." },
        { img: { src: img("truoc-va-sau-tet"), alt: "Hai cột so sánh doanh thu: trước Tết 120 triệu, sau Tết 45 triệu, có ghi ví dụ minh họa", w: 900, h: 980, caption: "Doanh thu tụt 75 triệu, chi phí cố định không đổi." } },
        { p: "Linh hỏi: “Tháng trước thu 120 triệu mà chị?” Câu này nhiều chủ tiệm cũng tự hỏi mình. 120 triệu là tiền đi qua tay. Một phần của nó đã có chỗ phải trả, một phần phải nuôi tháng sau. Cái ghế mới và chiếc điện thoại đã lấy mất đúng phần đó." },
        { p: "Nếu cộng hai tháng lại, tiệm thu 165 triệu và có 120 triệu chi phí cố định. Tính gộp vẫn dư 45 triệu trước vật liệu và thuế. Tiệm không yếu, chỉ là tiền tháng đông đi ra trước khi tháng vắng tới." },
      ],
    },
    {
      id: "bon-hu-tien",
      title: "Chia tiền tháng đông vào bốn hũ",
      blocks: [
        { p: "Từ đó, tháng nào đông, chị Thu chia tiền trước rồi mới tiêu. Bốn hũ, theo đúng thứ tự:" },
        {
          table: {
            head: ["Hũ", "Dùng cho", "Số tiền ví dụ", "Phần của 120 triệu"],
            rows: [
              ["1. Chi phí cố định", "Tiền nhà, lương thợ, điện nước", "60 triệu", "50%"],
              ["2. Vật liệu và thuế", "Mua đồ, nộp thuế", "25 triệu", "khoảng 21%"],
              ["3. Để dành", "Cho tháng vắng", "20 triệu", "khoảng 17%"],
              ["4. Lương của chủ", "Phần còn lại", "15 triệu", "12,5%"],
            ],
          },
        },
        { img: { src: img("chia-tien-bon-hu"), alt: "Bảng bốn hũ: chi phí cố định 60 triệu, vật liệu và thuế 25 triệu, để dành 20 triệu, lương của chủ 15 triệu", w: 900, h: 980 } },
        { p: "Hũ để dành đứng trước lương của chủ. Nếu để cuối cùng, tháng nào cũng có lý do để hũ đó trống. Ngược lại, chủ vẫn phải có lương, vì tiệm nuôi được thợ mà không nuôi được bạn thì chưa ổn." },
        { p: "Cách làm dễ nhất là mở thêm một tài khoản riêng cho hũ hai và ba, rồi chuyển tiền ngay ngày chốt sổ. Tiền nằm chung với tài khoản tiêu hằng ngày thì rất khó giữ. Tiền cọc của khách chưa tới làm cũng nên xem là tiền chưa xài được." },
        { note: "Thuế và cách kê khai khác nhau theo từng nước và từng loại hình. Phần 25 triệu ở trên chỉ là ví dụ. Hãy hỏi kế toán xem tiệm bạn cần giữ lại bao nhiêu mỗi tháng.", kind: "warn", title: "Về thuế" },
      ],
    },
    {
      id: "de-danh-bao-nhieu",
      title: "Để dành bao nhiêu thì đủ?",
      blocks: [
        { p: "Nhắm ba tháng chi phí cố định. Với chị Thu là 60 × 3 = 180 triệu. Con số nghe lớn, nhưng không ai bắt bỏ vào một lần. Mỗi tháng đông bỏ 20 triệu thì chín lần là đủ." },
        { img: { src: img("quy-ba-thang-chi-phi"), alt: "Phép tính quỹ ba tháng chi phí cố định: 60 nhân 3 bằng 180 triệu, có ghi ví dụ minh họa", w: 900, h: 980 } },
        { p: "180 triệu chịu được bao lâu? Nếu tiệm phải đóng cửa hẳn, không có đồng nào vào, quỹ trả được ba tháng. Nếu chỉ vắng như tháng sau Tết, mỗi tháng thiếu 15 triệu, quỹ bù được 180 : 15 = 12 tháng như vậy. Vì thế có ba tháng chi phí trong tay là ngủ ngon hơn nhiều." },
        { h3: "Tính cho tiệm nhỏ hơn" },
        { p: "Ví dụ một tiệm hai ghế có chi phí cố định 25 triệu. Quỹ cần là 75 triệu. Tháng đông bỏ được 8 triệu thì mười lần là gần đủ, đúng hơn là 75 : 8 = 9,4 lần. Nếu một năm chỉ có bốn tháng đông, bạn mất hơn hai năm. Khi đó đặt mốc gần trước: một tháng chi phí, rồi hai, rồi ba." },
        { note: "Quỹ chỉ dùng cho tháng vắng, máy hỏng hay chuyện bất ngờ. Rút bao nhiêu thì ghi lại, và bỏ vào lại ở tháng đông kế tiếp.", kind: "tip" },
      ],
    },
    {
      id: "thang-vang-lam-gi",
      title: "Tháng vắng làm gì cho khỏi phí?",
      blocks: [
        { p: "Tiệm vắng thì thợ ngồi không, chủ ngồi lo. Chị Thu đổi lại: việc nào tháng đông không có giờ làm thì để dành cho tháng này." },
        { img: { src: img("viec-nen-lam-thang-vang"), alt: "Bảng tháng vắng làm gì: nhắn khách cũ hỏi thăm và mời quay lại, sửa đồ và tập tay nghề vì tháng đông không có giờ", w: 900, h: 980 } },
        {
          ul: [
            "**Nhắn khách cũ.** Mở nhóm “Lâu chưa quay lại” trong [sổ khách hàng](lesson:khach-hang) của VaraaAi và nhắn từng người. Nhắc đúng mẫu họ thích thì khách thấy mình được nhớ.",
            "**Sửa và lau máy.** Đèn, máy mài, ghế, ống hút bụi. Kiểm kho, bỏ đồ hết hạn.",
            "**Tập tay nghề.** Mỗi tuần một kỹ thuật, thợ giỏi chỉ thợ mới. Chụp mẫu làm ảnh cho trang tiệm.",
            "**Xem lại giờ mở.** Buổi nào bốn tuần liền không có khách thì cân nhắc xếp ca mỏng hơn, sau khi bàn với thợ.",
            "**Xếp nghỉ phép.** Để thợ nghỉ vào lúc vắng, tháng đông có đủ người.",
          ],
        },
        { p: "Tin nhắn mẫu: “Chị Hà ơi, em Linh bên tiệm đây. Bộ hồng sữa lần trước chị giữ được lâu không? Tuần này tiệm còn chỗ sáng Thứ Tư và chiều Thứ Năm, chị rảnh thì ghé tụi em nha.” Tin này không cần giảm giá. Nếu vẫn muốn khuyến mãi, hãy bấm thử theo bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi) trước." },
      ],
    },
    {
      id: "nhin-truoc-ca-nam",
      title: "Nhìn trước cả năm để khỏi bất ngờ",
      blocks: [
        { p: "Mở doanh thu 12 tháng qua và đánh dấu tháng đông, tháng vắng. Trang [tổng quan](lesson:tong-quan) của VaraaAi cho bạn thấy tình hình lịch hẹn và doanh thu. Tiệm mới chưa đủ một năm thì ghi dần từ tháng này. Mùa ở mỗi nơi mỗi khác: tiệm gần trường học vắng lúc nghỉ hè, tiệm gần biển lại đông." },
        { p: "Khi biết trước tháng nào vắng, bạn dời được việc mua sắm lớn. Cái ghế mới của chị Thu vẫn mua được, chỉ là mua sau khi bốn hũ đã đầy. Muốn biết mỗi bộ móng góp bao nhiêu vào chi phí, xem bài [một bộ móng lời bao nhiêu](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
  ],
  howTo: {
    title: "Lập quỹ tháng vắng trong năm bước",
    id: "lap-quy-thang-vang",
    after: "de-danh-bao-nhieu",
    lead: "Làm vào ngày chốt sổ của một tháng đông.",
    steps: [
      { name: "Cộng chi phí cố định", text: "Tiền nhà, lương, điện nước, điện thoại, phần mềm, bảo hiểm. Lấy trung bình ba tháng." },
      { name: "Nhân ba", text: "Đó là đích của quỹ. Viết ra giấy, dán ở chỗ bạn tính sổ." },
      { name: "Mở chỗ cất riêng", text: "Một tài khoản khác với tài khoản trả tiền hằng ngày." },
      { name: "Chuyển tiền trước khi tiêu", text: "Chia bốn hũ ngay ngày chốt sổ. Hũ để dành đi trước lương của chủ." },
      { name: "Xem lại mỗi ba tháng", text: "Lấy số tiền trong quỹ chia cho chi phí một tháng, bạn biết tiệm trụ được mấy tháng." },
    ],
  },
  faq: [
    { q: "Tiệm nail vắng khách sau Tết thì nên làm gì trước?", a: "Nhắn khách cũ trước, vì họ đã biết tiệm. Sau đó dùng giờ trống để sửa đồ, tập tay nghề và xếp nghỉ phép. Đừng vội giảm giá sâu khi chưa tính chi phí." },
    { q: "Tiệm nail nên có quỹ dự phòng bao nhiêu?", a: "Video gợi ý ba tháng chi phí cố định. Nếu tiền nhà, lương, điện nước của bạn là 60 triệu một tháng thì quỹ là 180 triệu. Tiệm mới có thể đặt mốc đầu tiên là một tháng." },
    { q: "Chi phí cố định của tiệm nail gồm những gì?", a: "Những khoản tháng nào cũng trả dù có khách hay không: tiền nhà, lương cố định, điện nước, phần mềm, bảo hiểm. Vật liệu thì tăng giảm theo số khách nên để ở hũ khác." },
    { q: "Chủ tiệm nên tự trả lương cho mình bao nhiêu?", a: "Trong ví dụ, sau khi chia ba hũ đầu, chị Thu còn 15 triệu. Tiệm bạn khác thì số khác. Điều quan trọng là có một con số cố định, để tiền nhà và tiền tiệm không lẫn vào nhau." },
    { q: "Đang nợ thì có nên để dành không?", a: "Nên giữ một khoản nhỏ để tháng vắng khỏi phải vay thêm, rồi dồn phần còn lại trả nợ. Lãi suất và điều kiện mỗi khoản vay khác nhau, bạn hỏi kế toán hoặc ngân hàng để xếp thứ tự." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "khach-hang", "nghi-mot-tuan-tiem-van-chay"],
};

export default article;
