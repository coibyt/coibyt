import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/loi-nhuan-mot-bo-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "loi-nhuan-tiem-nail-tinh-tu-mot-bo-mong",
  lesson: "loi-nhuan-mot-bo-mong",
  category: "salon",
  title: "Lợi nhuận tiệm nail tính từ một bộ móng: khách trả 400K, chủ còn lại bao nhiêu",
  metaTitle: "Lợi nhuận tiệm nail: khách trả 400K, chủ còn bao nhiêu",
  metaDescription:
    "Lợi nhuận tiệm nail tính từ một bộ móng 400K: tiền thợ, mặt bằng, vật tư, thuế, lễ tân. Bảng tính từng khoản, cảnh tháng vắng và cách tự tính cho tiệm bạn.",
  keyword: "lợi nhuận tiệm nail",
  keywords: [
    "mở tiệm nail lời bao nhiêu",
    "chi phí tiệm nail hàng tháng",
    "cách tính chi phí một bộ móng",
    "chủ tiệm nail thu nhập bao nhiêu",
    "ăn chia tiệm nail 4 6",
    "tiệm nail vắng khách có lỗ không",
  ],
  excerpt: "Khách trả 400K, thợ nhận 160K, và sau bảy khoản chi nữa chủ tiệm còn 60K. Bảng tính từng đồng, kèm cách làm lại phép tính này cho tiệm của bạn.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-loi-nhuan-mot-bo-mong"),
    alt: "Tranh vẽ chủ tiệm ngồi bàn đầy hóa đơn buổi tối ở bên trái, khách mặc áo len xanh ở bên phải",
  },
  takeaways: [
    "Trong ví dụ của video, một bộ móng 400K tốn 340K chi phí. **Chủ tiệm còn 60K, tức 15%.**",
    "“Chủ lấy 6 phần” nghe nhiều, nhưng 180K trong 240K đó đi trả mặt bằng, vật tư, thuế và các khoản khác.",
    "Mặt bằng, lễ tân, phần mềm phải trả dù vắng khách. **Ít khách hơn thì mỗi bộ gánh nhiều hơn.**",
    "Tính mỗi tháng một lần: chia từng khoản cố định cho số bộ móng thật sự làm trong tháng.",
    "Cho thợ xem bảng tính một cách bình tĩnh giúp hai bên cùng hiểu và cùng giữ tiệm.",
  ],
  intro: [
    "Lợi nhuận tiệm nail thường bị đoán qua giá một bộ móng. Khách trả 400 nghìn, nhiều người nghĩ chủ tiệm lời to. Thợ cũng nghĩ vậy: trong video, Linh hỏi chị Thu “Chị lấy sáu phần, chắc giàu lắm ha chị?”. Tối đó chị ngồi tính lại từng đồng.",
    "Bài viết đi cùng video “Khách trả 400K, chủ tiệm còn lại bao nhiêu?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, con số là ví dụ cho một tiệm 5 ghế trong tháng đông khách. Tiệm bạn sẽ ra số khác, nhưng cách tính thì dùng lại được.",
  ],
  sections: [
    {
      id: "tien-tho",
      title: "Khoản đầu tiên: tiền của thợ",
      blocks: [
        { p: "Linh làm bộ móng và nhận 40%, tức 160K. Còn lại 240K, là “sáu phần” mà Linh nhắc tới. Nếu dừng ở đây thì đúng là chủ được nhiều hơn thợ. Nhưng thợ nhận xong là xong, còn 240K của chủ mới bắt đầu đi trả nợ từng nơi." },
        { img: { src: img("tho-nhan-160k"), alt: "Bảng “Tính lại 1 bộ móng”: Linh làm, nhận 40% là 160K trong số tiền khách trả cho một bộ gel, ghi chú ví dụ minh họa tiệm 5 ghế, tháng đông khách", caption: "Khoản lớn nhất trong một bộ móng là công thợ.", w: 900, h: 980 } },
        { p: "Tỷ lệ 40% là ví dụ của video. Tiệm trả lương cứng, ăn chia hay cho thuê ghế sẽ có cách tính khác, xem bài [lương, ăn chia hay thuê ghế](lesson:luong-an-chia-thue-ghe). Quy định về lương, bảo hiểm và hợp đồng mỗi nước một khác, nên hỏi kế toán trước khi chọn." },
      ],
    },
    {
      id: "bay-khoan-con-lai",
      title: "Bảy khoản tiếp theo ít ai kể với thợ",
      blocks: [
        { p: "Tiền mặt bằng chia cho mỗi bộ là 50K. Sơn, gel, khăn, dụng cụ 40K. Điện, nước, máy lạnh 15K. Mới tới đây đã hết 105K." },
        { img: { src: img("mat-bang-vat-tu-dien-nuoc"), alt: "Bảng “Tính lại 1 bộ móng” thêm các khoản: mặt bằng 50K, sơn gel dụng cụ 40K, điện nước máy lạnh 15K, cạnh phần thợ 160K", caption: "Mặt bằng, vật tư, điện nước cộng lại là 105K.", w: 900, h: 980 } },
        { p: "Rồi tới thuế 28K, lễ tân 25K, phần mềm và quảng cáo 12K, làm lại và khách hủy 10K. Các khoản này nhỏ và đến rải rác trong tháng nên dễ bị quên khi nhẩm tính." },
        { img: { src: img("du-tam-khoan-chi-phi"), alt: "Bảng “Tính lại 1 bộ móng” đủ tám khoản: thợ 160, mặt bằng 50, vật tư 40, điện nước 15, thuế 28, lễ tân 25, phần mềm và quảng cáo 12, làm lại và khách hủy 10", caption: "Đủ tám khoản trong một bộ móng 400K.", w: 900, h: 980 } },
        {
          table: {
            head: ["Khoản", "Số tiền", "Phần của 400K", "Vắng khách có giảm không"],
            rows: [
              ["Thợ (40%)", "160K", "40%", "Có, nếu trả theo ăn chia"],
              ["Mặt bằng", "50K", "12,5%", "Không"],
              ["Sơn, gel, khăn, dụng cụ", "40K", "10%", "Có"],
              ["Điện, nước, máy lạnh", "15K", "3,75%", "Một phần"],
              ["Thuế (số ví dụ)", "28K", "7%", "Tùy cách tính thuế"],
              ["Lễ tân", "25K", "6,25%", "Không"],
              ["Phần mềm, quảng cáo", "12K", "3%", "Không"],
              ["Làm lại, khách hủy", "10K", "2,5%", "Thay đổi theo tháng"],
              ["**Tổng chi phí**", "**340K**", "**85%**", ""],
              ["**Chủ còn lại**", "**60K**", "**15%**", ""],
            ],
          },
        },
        { note: "28K tiền thuế là con số minh họa. Loại thuế, mức thuế và cách khai tùy nước và tùy hình thức kinh doanh của bạn. Hãy nhờ kế toán cho số đúng trước khi dùng bảng này để quyết định giá.", kind: "warn", title: "Về thuế" },
      ],
    },
    {
      id: "chu-con-60k",
      title: "Chủ còn 60K, và đó là tháng đông khách",
      blocks: [
        { img: { src: img("chu-con-lai-60k"), alt: "Bảng “Chủ tiệm còn lại 60K, 15%”: chi phí 340K, chủ còn 60K, ghi chú ví dụ minh họa", caption: "Mười lăm phần trăm, với điều kiện tiệm kín khách.", w: 900, h: 980 } },
        { p: "Thử nhân lên: nếu một tháng tiệm làm 500 bộ như vậy thì chủ còn 30 triệu. Con số đó phải lo cả những khoản chưa có trong bảng, như trả nợ tiền mở tiệm, thay đèn, thay ghế, và tiền công của chính chủ cho những giờ đặt hàng, trả lời tin nhắn, làm sổ." },
        { p: "Tháng vắng thì sao? Mặt bằng, lễ tân, phần mềm và quảng cáo cộng lại 87K mỗi bộ khi tiệm kín khách. Số tiền đó không giảm khi khách giảm, nó chia cho ít bộ hơn. Bảng dưới giữ nguyên các khoản khác ở mức 253K mỗi bộ." },
        {
          table: {
            head: ["Số khách so với tháng đông", "Khoản cố định mỗi bộ", "Chủ còn lại mỗi bộ"],
            rows: [
              ["100%", "87K", "60K"],
              ["80%", "khoảng 109K", "khoảng 38K"],
              ["70%", "khoảng 124K", "khoảng 23K"],
              ["60%", "145K", "2K"],
              ["50%", "174K", "lỗ 27K"],
            ],
          },
        },
        { p: "Với bộ số này, mất khoảng bốn phần mười số khách là chủ tiệm gần như làm không công. Đây là lý do một ghế trống hay một khách không tới đáng lo hơn vẻ ngoài của nó. Hai bài liên quan: [đặt cọc giữ lịch](lesson:dat-coc-giu-lich) và [tháng đông, tháng vắng](lesson:thang-dong-thang-vang)." },
      ],
    },
    {
      id: "lam-sao-de-con-nhieu-hon",
      title: "Muốn còn lại nhiều hơn thì chỉnh ở đâu",
      blocks: [
        { p: "Nhìn bảng sẽ thấy vài chỗ chỉnh được ngay, vài chỗ phải chờ." },
        {
          ul: [
            "**Giá:** tăng 10% lên 440K. Thợ nhận 40% là 176K, thuế theo tỷ lệ ví dụ 7% là 30,8K, các khoản khác giữ 152K. Chủ còn 81,2K thay vì 60K. Cách báo khách nằm trong bài [tăng giá làm nail](lesson:tang-gia-lam-nail).",
            "**Ghế trống:** thêm khách vào giờ vắng thì khoản cố định mỗi bộ nhẹ đi, không phải tăng giá.",
            "**Vật tư:** cân thử lượng gel dùng cho một bộ, kiểm kho mỗi tháng, đừng mua nhiều màu nằm yên.",
            "**Làm lại và khách hủy:** tìm nguyên nhân móng bong, nhắc lịch trước hẹn, có quy định hủy rõ ràng.",
          ],
        },
        { p: "Muốn biết từng thợ thu được bao nhiêu trong tháng, bạn xem phần [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) trên VaraaAi rồi chép số lượt khách sang bảng tính của mình. Số thật luôn tốt hơn số nhớ." },
      ],
    },
    {
      id: "noi-chuyen-voi-tho",
      title: "Nói chuyện tiền bạc với thợ thế nào cho nhẹ nhàng",
      blocks: [
        { p: "Linh nhìn bảng tính, im lặng một lúc rồi nói: “Em không biết chị gánh nhiều vậy.” Chị Thu không than và không trách câu hỏi của Linh. Chủ không cần thợ thương, chỉ cần thợ hiểu." },
        { note: "“Em hỏi vậy là đúng, để chị cho em xem một bộ móng 400K đi đâu. Đây là phần của em, đây là mặt bằng, gel, thuế. Tháng đông chị còn chừng này. Chị cho em xem để mình cùng tính xem giờ vắng làm sao cho có khách.”", kind: "tip", title: "Cách mở lời" },
        { p: "Bạn chỉ cần cho xem phép tính một bộ móng, không phải cả sổ sách hay lương người khác. Cũng đừng dùng bảng này để từ chối tăng lương. Nếu thợ hỏi lương, hãy trả lời chuyện lương." },
      ],
    },
  ],
  howTo: {
    title: "Tự tính một bộ móng của tiệm bạn trong 30 phút",
    id: "tu-tinh-mot-bo-mong",
    after: "lam-sao-de-con-nhieu-hon",
    lead: "Lấy số của một tháng đã xong, đừng lấy số ước chừng.",
    supplies: ["Hóa đơn mặt bằng, điện nước, vật tư của tháng", "Bảng lương hoặc tiền ăn chia", "Số bộ móng đã làm trong tháng"],
    steps: [
      { name: "Đếm số bộ móng trong tháng", text: "Mở lịch hẹn, đếm số khách đã làm xong. Tiệm có nhiều dịch vụ thì tính theo giờ làm thay cho số bộ." },
      { name: "Cộng các khoản cố định", text: "Mặt bằng, lễ tân, phần mềm, quảng cáo, bảo hiểm. Chia tổng cho số bộ móng vừa đếm." },
      { name: "Tính các khoản theo từng bộ", text: "Tiền thợ, vật tư, thuế. Vật tư thì lấy tổng tiền mua trong tháng chia cho số bộ." },
      { name: "Thêm dòng làm lại và khách hủy", text: "Ước tính số giờ mất vì làm lại và khách không tới, quy ra tiền rồi chia đều." },
      { name: "Lấy giá trừ tổng, rồi thử tháng vắng", text: "Xem còn lại bao nhiêu. Sau đó giảm số bộ xuống còn 80% và 60% để biết tiệm chịu được tới đâu." },
    ],
  },
  faq: [
    { q: "Một bộ móng 400K chủ tiệm lời bao nhiêu?", a: "Trong ví dụ của video, chi phí là 340K nên chủ còn 60K, tức 15%. Đó là tháng kín khách của một tiệm 5 ghế minh họa. Tiệm bạn cần tính bằng số của mình." },
    { q: "Ăn chia 4/6 thì chủ có lời nhiều không?", a: "Phần sáu của chủ là 240K trên bộ 400K. Sau mặt bằng, vật tư, điện nước, thuế, lễ tân, phần mềm và làm lại, còn 60K trong ví dụ này. Tỷ lệ chia chỉ là một phần của bức tranh." },
    { q: "Vì sao tiệm đông khách mà cuối tháng không dư?", a: "Thường do giá đã lâu không đổi, giảm giá nhiều, hoặc có giờ trống xen giữa. Tách từng khoản cho một bộ móng sẽ thấy tiền đi vào đâu, rồi chọn một khoản để chỉnh trước." },
    { q: "Có nên cho thợ xem chi phí của tiệm không?", a: "Nên cho xem phép tính của một bộ móng, nói bình tĩnh và không than. Không cần mở lương của người khác hay toàn bộ sổ sách." },
    { q: "Bao lâu nên tính lại một lần?", a: "Mỗi tháng xem nhanh số bộ móng và khoản cố định. Mỗi khi mặt bằng, lương hoặc giá vật tư thay đổi thì tính lại từ đầu, và xem giá bán còn hợp lý không." },
  ],
  related: ["tang-gia-lam-nail", "luong-an-chia-thue-ghe", "thang-dong-thang-vang", "doanh-thu-nhan-vien"],
};

export default article;
