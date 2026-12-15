import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vay-tien-mo-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "vay-tien-mo-tiem-nail",
  lesson: "vay-tien-mo-tiem",
  category: "salon",
  title: "Vay tiền mở tiệm nail: tính số mình trả nổi trước khi hỏi được vay bao nhiêu",
  metaTitle: "Vay tiền mở tiệm nail: mỗi tháng trả nổi bao nhiêu?",
  metaDescription:
    "Vay tiền mở tiệm nail thì nhìn tháng vắng nhất trước. Ba bước tính số trả nổi mỗi tháng, cách so hai khoản vay và danh sách câu hỏi mang theo khi đi vay.",
  keyword: "vay tiền mở tiệm nail",
  keywords: ["vay vốn mở tiệm nail", "nên vay bao nhiêu để mở tiệm", "cách tính tiền trả nợ mỗi tháng", "tổng tiền phải trả khi vay", "câu hỏi trước khi vay tiền"],
  excerpt: "Ngân hàng nói chị Thu vay 200 triệu cũng được. Chị nhìn lại tháng vắng nhất, thấy mình trả nổi khoảng 4 triệu một tháng, và chỉ vay 60 triệu.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-vay-tien-mo-tiem"),
    alt: "Tranh minh họa: bên trái chủ tiệm ngồi với người tư vấn trước máy tính, bên phải chủ tiệm đang suy nghĩ",
  },
  takeaways: [
    "Được vay bao nhiêu là chuyện của ngân hàng. **Trả nổi bao nhiêu** thì chỉ bạn biết.",
    "Tính theo **tháng vắng nhất**, vì tháng đó vẫn phải trả như mọi tháng.",
    "Chị Thu tự đặt mức: chỉ trả một phần ba số còn lời của tháng vắng nhất. Đó là cách của chị, bạn chọn mức của mình.",
    "Hỏi **tổng số tiền phải trả, cả gốc lẫn lãi và phí**. Trong ví dụ, vay 60 triệu thì trả 68,4 triệu.",
    "Nhờ người rành sổ sách xem giấy tờ trước khi ký.",
  ],
  intro: [
    "Đi vay tiền mở tiệm nail, câu nghe sướng tai nhất là “chị vay hai trăm triệu cũng được”. Chị Thu đang thiếu tiền mở tiệm hai, nghe xong cũng nhẹ người. Linh còn mừng hơn: “Vay luôn đi chị, cho thoải mái!” Nhưng tối đó chị Thu ngồi tính, và con số chị chọn nhỏ hơn nhiều.",
    "Bài này đi cùng bài học video “Vay tiền mở tiệm: mỗi tháng trả nổi bao nhiêu?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật và số tiền là ví dụ minh họa. Đây là thông tin chung, không phải lời khuyên tài chính. Điều kiện vay mỗi nơi một khác, nên trước khi ký hãy hỏi kế toán hoặc người tư vấn tài chính ở chỗ bạn.",
  ],
  sections: [
    {
      id: "duoc-vay-va-tra-noi",
      title: "Được vay bao nhiêu khác với trả nổi bao nhiêu",
      blocks: [
        { p: "Bên cho vay nhìn giấy tờ, thu nhập và tài sản rồi đưa ra một mức. Họ không thấy tháng Hai tiệm vắng ra sao, con bạn sắp vào năm học, hay cái máy nước nóng sắp hư. Những chuyện đó bạn phải tự đặt lên bàn." },
        { p: "Vay dư cho thoải mái cũng có giá của nó. Tiền nằm đó vẫn phải trả lãi, mà có sẵn tiền thì dễ mua thêm món này món kia. Vậy nên trước khi nghĩ tới vay, phải biết mình thiếu bao nhiêu. Bài [mở tiệm cần bao nhiêu tiền](lesson:mo-tiem-can-bao-nhieu-tien) tính ra chị Thu cần 320 triệu, đang có 300." },
      ],
    },
    {
      id: "thang-vang-nhat",
      title: "Bước 1: nhìn tháng vắng nhất",
      blocks: [
        { img: { src: img("thang-vang-nhat"), w: 900, h: 980, alt: "Khung hình video: “Tháng vắng nhất còn lời 12 triệu”, ghi chú ví dụ minh họa", caption: "Tháng vắng vẫn phải trả nợ như tháng đông." } },
        { p: "Tháng đông ai cũng trả nổi. Khó là tháng sau Tết hay tháng mưa dầm. Chị Thu mở sổ năm rồi, tìm tháng thấp nhất: trả hết tiền nhà, lương, đồ dùng xong, tiệm cũ còn lời 12 triệu." },
        { p: "Muốn có con số này, bạn cần ghi đủ mười hai tháng. Chưa có thì bắt đầu ghi từ tháng này, theo bài [năm con số mỗi tuần](lesson:nam-con-so-moi-tuan). Nếu bạn sống bằng tiền lời của tiệm, trừ luôn phần đưa về nhà rồi mới xem còn bao nhiêu." },
      ],
    },
    {
      id: "mot-phan-ba",
      title: "Bước 2: chỉ trả một phần của số đó",
      blocks: [
        { img: { src: img("chi-tra-mot-phan-ba"), w: 900, h: 980, alt: "Khung hình video: “Chỉ trả 1 phần 3, 4 triệu mỗi tháng”, ghi chú ví dụ minh họa", caption: "Mức một phần ba là chị Thu tự chọn cho mình." } },
        { p: "Chị chỉ dám trả một phần ba: 12 chia 3 là 4 triệu một tháng. Hai phần còn lại để cho lúc máy hư, thợ bệnh, hay một tháng còn vắng hơn nữa. Một phần ba là cách của chị Thu trong câu chuyện, không phải quy định hay chuẩn chung. Người chưa có tiền dự phòng có thể chọn mức thấp hơn." },
        { p: "Thử luôn với tháng xấu hơn. Giả sử tháng vắng nhất năm tới chỉ còn 9 triệu. Trả 3 triệu 8 xong vẫn còn 5 triệu 2. Chật, nhưng không phải đi mượn." },
      ],
    },
    {
      id: "hoi-tong-so-tien",
      title: "Bước 3: hỏi tổng số tiền phải trả",
      blocks: [
        { p: "“Mỗi tháng có ba triệu mấy thôi” nghe rất nhẹ. Câu cần hỏi tiếp là trả bao nhiêu tháng, và cộng hết lại là bao nhiêu. Đây là khoản vay của chị Thu:" },
        { img: { src: img("khoan-vay-cua-chi-thu"), w: 900, h: 980, alt: "Bảng khoản vay của chị Thu: vay 60 triệu, không phải 200 triệu; mỗi tháng trả 3,8 triệu trong 18 tháng; tổng phải trả cả gốc lẫn lãi 68,4 triệu; ví dụ minh họa", caption: "3,8 triệu × 18 tháng = 68,4 triệu." } },
        { p: "3,8 × 18 = 68,4 triệu. Vay 60, vậy tiền vay tốn thêm 8,4 triệu. Biết con số đó rồi, bạn mới so được hai lời mời. Thử với một khoản thứ hai, cũng là ví dụ:" },
        {
          table: {
            head: ["", "Khoản A (chị Thu)", "Khoản B (ví dụ thêm)"],
            rows: [
              ["Số tiền vay", "60 triệu", "60 triệu"],
              ["Trả mỗi tháng", "3,8 triệu", "2,9 triệu"],
              ["Số tháng", "18", "26"],
              ["Tổng phải trả", "68,4 triệu", "75,4 triệu"],
              ["Tốn thêm so với tiền vay", "8,4 triệu", "15,4 triệu"],
            ],
          },
        },
        { p: "Khoản B mỗi tháng nhẹ hơn 900 nghìn, nhưng cuối cùng tốn hơn 7 triệu. Có lúc khoản B vẫn hợp, ví dụ khi tháng vắng của bạn chỉ chịu nổi 3 triệu. Miễn là bạn biết mình đang trả 7 triệu cho sự nhẹ nhàng đó." },
        { img: { src: img("hoi-tong-so-tien"), w: 900, h: 980, alt: "Khung hình video: “Hỏi tổng số tiền, cả gốc lẫn lãi”", caption: "Nhớ hỏi luôn các loại phí." } },
      ],
    },
    {
      id: "neu-vay-200-trieu",
      title: "Nếu chị Thu vay luôn 200 triệu thì sao?",
      blocks: [
        { p: "Lấy đúng tỷ lệ của khoản 60 triệu để thử: 200 chia 60 rồi nhân 3,8, ra khoảng 12 triệu 670 nghìn mỗi tháng. Tháng vắng nhất tiệm chỉ còn lời 12 triệu. Vậy là tháng đó chị phải lấy tiền túi ra trả, dù tiệm không lỗ. Khoản vay thật có thể dài hơn nên mỗi tháng nhẹ hơn, nhưng khi đó tổng phải trả lại tăng." },
        { p: "Còn vay 60 triệu thì sao? Tiền để dành 300 cộng 60 là 360 triệu. Mở tiệm và nuôi tiệm ba tháng vắng cần 320. Còn lại 40 triệu cho chuyện bất ngờ. Nhớ là tiền trả nợ bắt đầu ngay khi tiệm mới còn vắng: ba tháng đầu là 3 × 3,8 = 11,4 triệu. Chị Thu tính lấy từ tiền lời tiệm cũ. Nếu bạn chưa có tiệm nào, phải cộng khoản này vào tiền nuôi tiệm." },
        { note: "Vay để mở tiệm khác với vay để trả lương cho một tiệm đang lỗ. Nếu tháng nào cũng thiếu, khoản vay chỉ dời ngày thiếu lại. Xem lại giá, lịch và tiền nhà trước.", kind: "warn", title: "Dừng lại một chút" },
      ],
    },
    {
      id: "cau-hoi-mang-theo",
      title: "Câu hỏi mang theo khi đi vay",
      blocks: [
        { p: "Chép danh sách này vào điện thoại, hỏi từng câu và ghi câu trả lời ngay tại chỗ:" },
        {
          ul: [
            "“Tổng cộng tôi phải trả bao nhiêu, tính cả gốc, lãi và phí?”",
            "“Lãi cố định hay thay đổi? Nếu tăng thì tiền mỗi tháng thành bao nhiêu?”",
            "“Trả sớm có bị phạt không?”",
            "“Trễ một tháng thì sao, tôi phải báo ai, báo trước mấy ngày?”",
            "“Có phải thế chấp gì không? Nếu tiệm đóng cửa, tôi và gia đình còn phải chịu những gì?”",
            "“Cho tôi xin bản hợp đồng đem về đọc được không?”",
          ],
        },
        { p: "Câu về thế chấp và gia đình là câu nhiều người ngại hỏi. Nên hỏi trước nhất. Vay của người thân cũng cần ghi ra giấy: bao nhiêu, trả mỗi tháng ngày nào, lỡ trễ thì sao. Còn nếu người đó muốn chia lời thay vì lấy lại tiền, đó là [hùn vốn](lesson:hun-von-voi-ban), và phải bàn theo cách khác." },
        { p: "Đi gặp bên cho vay, mang theo sổ thu chi mười hai tháng thì nói chuyện dễ hơn nhiều. Nếu tiệm dùng VaraaAi, trang [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) cho bạn số tiền từng thợ đem về. Phần tiền chi thì bạn vẫn phải ghi riêng." },
      ],
    },
  ],
  howTo: {
    title: "Tính số mình trả nổi trong mười phút",
    id: "tinh-so-tra-noi",
    after: "hoi-tong-so-tien",
    lead: "Mở sổ thu chi của mười hai tháng qua.",
    steps: [
      { name: "Tìm tháng thấp nhất", text: "Lấy tiền thu trừ hết tiền chi, kể cả phần đưa về nhà. Khoanh tháng còn ít nhất." },
      { name: "Chọn mức trả", text: "Chị Thu chọn một phần ba. Bạn chọn mức mà tháng đó vẫn ngủ được." },
      { name: "Nhân lên", text: "Lấy tiền trả mỗi tháng nhân số tháng, cộng các loại phí. Đó là giá thật của khoản vay." },
      { name: "Thử tháng xấu hơn", text: "Bớt một phần tư số lời của tháng thấp nhất rồi tính lại xem còn trả nổi không." },
    ],
  },
  faq: [
    { q: "Nên vay bao nhiêu tiền để mở tiệm nail?", a: "Vay đủ phần còn thiếu cộng một ít phòng xa, và tiền trả mỗi tháng phải nằm trong mức mà tháng vắng nhất vẫn chịu được. Chị Thu thiếu 20 triệu, vay 60 triệu, trả 3,8 triệu một tháng." },
    { q: "Mở tiệm đầu tiên, chưa có tháng vắng nào để nhìn thì sao?", a: "Dùng thu nhập hiện giờ của bạn. Giả sử tiệm mới chưa có lời trong mấy tháng đầu, thì mỗi tháng bạn lấy đâu ra tiền trả? Không trả lời được thì vay ít hơn hoặc chờ thêm." },
    { q: "Trả mỗi tháng ít hơn có phải là khoản vay tốt hơn?", a: "Chưa chắc. Trả ít thường đi với trả lâu, nên tổng số tiền có thể cao hơn. Luôn so tổng phải trả của hai khoản cùng số tiền vay." },
    { q: "Nên vay ngân hàng hay mượn người thân?", a: "Mỗi cách có cái được và cái khó. Mượn người thân có thể nhẹ tiền lãi nhưng dễ mất lòng khi trễ hẹn. Cách nào cũng nên có giấy ghi số tiền, ngày trả và cách xử lý khi trễ." },
    { q: "Hỏi ai trước khi ký giấy vay?", a: "Hỏi kế toán đang làm sổ cho tiệm, hoặc người tư vấn tài chính không ăn hoa hồng từ khoản vay đó. Đem theo hợp đồng và sổ thu chi mười hai tháng." },
  ],
  related: ["mo-tiem-can-bao-nhieu-tien", "hun-von-voi-ban", "thang-dong-thang-vang", "nam-con-so-moi-tuan"],
};

export default article;
