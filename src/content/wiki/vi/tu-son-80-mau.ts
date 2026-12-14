import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-son-80-mau/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "sap-xep-tu-son-gel-tiem-nail",
  lesson: "tu-son-80-mau",
  category: "salon",
  title: "Sắp xếp tủ sơn gel cho tiệm nail: 80 màu, màu nào giữ, màu nào thôi mua",
  metaTitle: "Sắp xếp tủ sơn gel: 80 màu mà chỉ dùng 20 thì sao?",
  metaDescription:
    "Sắp xếp tủ sơn gel theo ba bước: xem hạn từng chai, để màu hay dùng ngang tầm mắt và có sẵn hai chai, hết một màu mới mua một màu. Có cách tính tiền tồn.",
  keyword: "sắp xếp tủ sơn gel",
  keywords: ["tủ sơn tiệm nail", "tiệm nail nên có bao nhiêu màu sơn", "sơn gel để lâu có hư không", "quản lý sơn gel trong tiệm", "kiểm kê sơn gel", "sơn gel đặc lại phải làm sao"],
  excerpt: "Tủ có 80 màu mà khách hỏi hồng sữa thì hết. Chị Thu đếm lại, thấy 6 triệu nằm im trong tủ, rồi dọn theo ba bước để màu cần luôn có sẵn.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tu-son-80-mau"),
    alt: "Tranh minh họa: bên trái chị chủ tiệm nail bối rối trước tủ sơn bừa bộn, bên phải cô thợ cầm bảng ghi chép và chùm chìa khóa",
  },
  takeaways: [
    "Đếm xem màu nào **thật sự được dùng**. Trong ví dụ, 20 màu dùng hoài, 60 màu gần như đứng yên.",
    "60 chai, mỗi chai 100 nghìn, là **6 triệu nằm trong tủ**.",
    "Xem từng chai: đặc lại, tách lớp, quá hạn thì bỏ đúng cách, đừng đổ vô bồn rửa.",
    "20 màu hay dùng để ngang tầm mắt, **mỗi màu có sẵn hai chai**.",
    "Hết một màu cũ mới mua một màu mới. Mỗi sáng thứ Hai đếm tủ năm phút.",
  ],
  intro: [
    "Sắp xếp tủ sơn gel nghe như việc dọn dẹp, mà thật ra là chuyện tiền. Chị Thu mở tủ, thấy 80 màu, đẹp thì đẹp. Rồi khách hỏi màu hồng sữa, Linh phải nói: “Hết rồi chị ơi.” Tủ đầy mà đúng màu khách cần thì không có.",
    "Bài viết này đi cùng bài học video “Tủ sơn 80 màu mà chỉ dùng 20: dọn lại trong 3 bước” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, con số là ví dụ. Cách đếm bằng miếng dán, bảng quyết định từng chai và mẫu ghi sáng thứ Hai là phần viết thêm.",
  ],
  sections: [
    {
      id: "dem-mau-dang-dung",
      title: "Đếm trước: bao nhiêu màu thật sự được dùng?",
      blocks: [
        { p: "Chị Thu ngồi đếm. Hai mươi màu dùng hoài, sáu mươi màu gần như đứng yên. Tức là cứ bốn chai trong tủ thì ba chai không làm việc." },
        { img: { src: img("hai-muoi-mau-hay-dung"), w: 900, h: 980, alt: "Khung hình video: 20 màu dùng hoài, 60 màu đứng yên, ghi chú ví dụ minh họa", caption: "Một phần tư tủ làm gần hết công việc." } },
        { p: "Tiệm bạn thì sao? Đừng đoán, vì ai cũng nhớ màu mình thích. Cách đếm đơn giản nhất là miếng dán tròn nhỏ. Trong một tháng, mỗi lần thợ dùng chai nào thì dán một chấm lên nắp chai đó. Hết tháng, chai nhiều chấm là màu hay dùng, chai không có chấm nào là màu đứng yên. Không ai phải ghi sổ." },
        { p: "Làm đúng vào tháng có lễ thì màu đỏ và nhũ sẽ nhiều hơn bình thường. Bạn ghi chú lại, đừng vội kết luận cho cả năm." },
      ],
    },
    {
      id: "sau-trieu-trong-tu",
      title: "Sáu triệu đang nằm trong tủ",
      blocks: [
        { img: { src: img("sau-trieu-trong-tu"), w: 900, h: 980, alt: "Khung hình video phép tính 60 chai nhân 100 nghìn bằng 6 triệu", caption: "Tiền đã trả rồi mà chưa làm ra bộ móng nào." } },
        { p: "Phép tính của chị Thu chỉ có một dòng: 60 chai, mỗi chai 100 nghìn, là 6 triệu. Cả tủ 80 chai là 8 triệu, vậy ba phần tư số tiền đang đứng yên. Trong khi để mỗi màu hay dùng có thêm một chai dự phòng, chị chỉ cần 20 chai nữa, tức 2 triệu." },
        { p: "Tiền này đi lúc nào không hay vì mỗi lần mua chỉ một hai chai. Mỗi tháng thêm hai màu “cho có với người ta” là 24 chai một năm, 2,4 triệu. Nếu 24 chai đó không thay chai nào, tủ chỉ càng chật và càng khó tìm." },
        { p: "Tiền đã nằm trong chai cũ thì khó lấy lại. Cái bạn sửa được là lần mua tới. Vật tư là một phần trong [chi phí của một bộ móng](lesson:loi-nhuan-mot-bo-mong), nên bớt mua thừa là phần chi phí đó nhẹ đi." },
      ],
    },
    {
      id: "xem-tung-chai",
      title: "Bước 1: xem từng chai, bỏ chai hư đúng cách",
      blocks: [
        { img: { src: img("xem-tung-chai"), w: 900, h: 980, alt: "Khung hình video “Xem từng chai”: đặc lại, tách lớp, quá hạn", caption: "Ba dấu hiệu để loại một chai." } },
        { p: "Lấy hết sơn ra bàn, lau ngăn tủ, rồi cầm từng chai. Xem hạn in trên chai hoặc hộp. Nhiều sản phẩm còn có hình cái hũ mở nắp kèm số tháng, cho biết dùng được bao lâu sau khi mở. Vì vậy từ nay mở chai nào bạn ghi ngày mở lên đáy chai đó." },
        {
          table: {
            head: ["Bạn thấy", "Làm gì"],
            rows: [
              ["Còn hạn, chảy đều, màu đều", "Giữ, xếp theo mức hay dùng"],
              ["Lắng màu, lăn nhẹ chai thì đều lại", "Giữ, dùng trước"],
              ["Đặc, kéo sợi, tách lớp không trộn lại được", "Bỏ"],
              ["Quá hạn, hoặc mùi khác hẳn lúc mới", "Bỏ"],
              ["Không còn nhãn, không biết mở từ bao giờ", "Bỏ, vì không biết dùng có an toàn không"],
            ],
          },
        },
        { p: "Mở nắp là đủ biết mùi lạ, đừng kề mũi hít sâu, và làm ở chỗ thoáng. Cũng đừng pha acetone hay nước rửa móng vô chai đặc để cứu. Gel bị pha có thể không khô đủ khi hơ, mà gel chưa khô đủ dính vào da thì có thể gây [dị ứng](lesson:di-ung-hoa-chat)." },
        { note: "Sơn và gel cũ có thể bị xếp vào rác thải nguy hại. Không đổ vào bồn rửa, không gom chung thùng rác thường khi chưa hỏi. Bạn xem bảng an toàn sản phẩm của hãng và hỏi nơi thu gom rác ở địa phương xem đem bỏ ở đâu.", kind: "warn", title: "Bỏ sơn cũ cho đúng chỗ" },
      ],
    },
    {
      id: "hai-chai-moi-mau",
      title: "Bước 2: màu hay dùng ngang tầm mắt, có sẵn hai chai",
      blocks: [
        { img: { src: img("hai-chai-moi-mau"), w: 900, h: 980, alt: "Khung hình video “Màu hay dùng”: có sẵn 2 chai", caption: "Một chai đang dùng, một chai chờ." } },
        { p: "Hai mươi màu hay dùng để ngang tầm mắt, xếp theo tông: hồng sữa, nude, đỏ, đậm. Thợ với tay là lấy được, khách nhìn cũng thấy ngay. Mỗi màu có hai chai: một chai đang mở, một chai còn nguyên phía sau." },
        { p: "Chai thứ hai là tín hiệu. Ngày nào bạn mở nó ra thì ngày đó màu ấy vô danh sách mua. Đừng đợi tới lúc chai cuối cùng vét đáy, vì hàng còn phải đi đường. Nếu chỗ bạn mua giao lâu, hoặc một màu bán quá chạy, để sẵn ba chai cho riêng màu đó." },
        { p: "Có màu nào dùng hoài mà hay hết bất ngờ, bạn đưa nó vào mục [kho hàng](lesson:kho-hang) trên VaraaAi và đặt mức tối thiểu. Còn lại bằng mức đó là món tự hiện trong danh sách cần mua." },
      ],
    },
    {
      id: "het-mot-mua-mot",
      title: "Bước 3: hết một màu mới mua một màu",
      blocks: [
        { p: "Luật của chị Thu: muốn mua màu mới thì một màu cũ phải hết. Người bán gửi bảng màu mới, thợ mê, chị cũng mê. Lúc đó hỏi một câu: “Màu này thay cho chai nào?” Không trả lời được thì để lần sau." },
        { p: "Từ chối người bán cũng nhẹ nhàng thôi: “Màu đẹp quá, mà tiệm em đang xài hết rồi mới mua. Chị gửi em bảng màu, tháng sau em xem lại nha.”" },
        { h3: "Màu ít dùng thì làm gì?" },
        { p: "Chai còn tốt mà ít ai chọn, chị gom thành bộ mẫu theo mùa cho khách chọn. Khách khó hình dung một màu cam đất trong chai, nhưng thấy nó trên móng mẫu cạnh màu kem và một nét vàng thì dễ gật đầu. Ví dụ chọn 12 chai, làm bốn mẫu, mỗi mẫu ba màu, treo ngay bàn làm." },
        { p: "Bộ mẫu như vậy nên có [tên và giá rõ ràng trong bảng giá](lesson:bang-gia). Khách chọn theo hình, thợ biết dùng chai nào, và những chai đứng yên có cơ hội dùng hết trước hạn." },
      ],
    },
    {
      id: "nam-phut-thu-hai",
      title: "Năm phút mỗi sáng thứ Hai",
      blocks: [
        { p: "Dọn một lần rồi để đó thì vài tháng sau tủ lại như cũ. Nên mỗi sáng thứ Hai, Linh đếm tủ năm phút và ghi màu nào sắp hết. Giao cho một người cố định, có ghi tên, thì việc mới chạy. Bài [chủ tiệm giao việc](lesson:chu-tiem-giao-viec) nói thêm cách giao những việc nhỏ như vầy." },
        { ul: [
          "Màu nào trong 20 màu chỉ còn một chai?",
          "Base, top, dung dịch còn đủ tới tuần sau không?",
          "Tuần rồi có màu nào khách hỏi mà tiệm không có?",
          "Có chai nào để sai chỗ hay nắp không kín?",
        ] },
        { p: "Câu thứ ba đáng giá nhất. Một màu được hỏi ba lần trong tháng là lý do thật để mua. Lỡ hết thì đừng chỉ nói “hết rồi”: “Hồng sữa đang về, thứ Năm có. Hôm nay em có hai màu gần giống, để em sơn thử lên móng mẫu cho chị coi nha.”" },
      ],
    },
  ],
  howTo: {
    title: "Dọn tủ sơn trong một buổi vắng khách",
    id: "don-tu-trong-mot-buoi",
    after: "nam-phut-thu-hai",
    supplies: ["Khăn lau và găng tay", "Bút ghi được lên chai", "Miếng dán tròn nhỏ", "Một thùng riêng cho chai phải bỏ"],
    steps: [
      { name: "Lấy hết ra", text: "Đếm tổng số chai và ghi lại. Con số này là mốc để so sau ba tháng." },
      { name: "Loại chai hư", text: "Xem hạn, độ đặc, tách lớp, mùi. Chai bỏ để vào thùng riêng và hỏi chỗ thu gom." },
      { name: "Chọn màu chính", text: "Lấy những màu tiệm dùng thường xuyên, đặt ngang tầm mắt, ghi ra màu nào cần thêm chai thứ hai." },
      { name: "Gom màu ít dùng", text: "Chọn chai còn tốt, làm vài bộ mẫu theo mùa." },
      { name: "Dán luật mua", text: "Ghi “Hết một, mới mua một” trong cánh tủ, kèm tên người đếm mỗi sáng thứ Hai." },
    ],
  },
  faq: [
    { q: "Tiệm nail nên có bao nhiêu màu sơn gel?", a: "Không có số chuẩn. Chị Thu dùng thường xuyên 20 trong 80 màu. Bạn đánh dấu các chai được dùng trong một tháng, số màu có dấu là điểm bắt đầu, rồi thêm vài màu theo mùa." },
    { q: "Sơn gel để lâu có hư không?", a: "Có. Xem hạn và ký hiệu số tháng sau khi mở trên bao bì. Chai đặc, tách lớp không trộn lại được, hoặc mùi khác lúc mới thì nên bỏ dù còn nhiều." },
    { q: "Sơn cũ đem bỏ ở đâu?", a: "Tùy quy định rác thải nơi bạn ở, vì sơn và gel có thể là rác nguy hại. Hỏi nơi thu gom rác ở địa phương và xem bảng an toàn của sản phẩm." },
    { q: "Khách đòi màu tiệm không có thì sao?", a: "Đưa ra hai màu gần giống và sơn thử lên móng mẫu. Ghi lại màu khách hỏi. Nếu nhiều người cùng hỏi thì mua, đổi lại thì thôi mua thêm một màu ít dùng." },
  ],
  related: ["kho-hang", "loi-nhuan-mot-bo-mong", "chu-tiem-giao-viec", "mua-may-gia-re"],
};

export default article;
