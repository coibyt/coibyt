import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-tho-hay-mo-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "nen-lam-tho-hay-mo-tiem-nail",
  lesson: "lam-tho-hay-mo-tiem",
  category: "salon",
  title: "Nên làm thợ hay mở tiệm nail riêng? So tiền, giờ giấc, áp lực và ba câu tự hỏi",
  metaTitle: "Nên làm thợ hay mở tiệm nail riêng? Ba câu tự hỏi",
  metaDescription:
    "Muốn mở tiệm nail riêng mà còn phân vân? So làm thợ với làm chủ về tiền, giờ giấc, áp lực, tính thử một năm và trả lời ba câu hỏi trước khi quyết định.",
  keyword: "mở tiệm nail riêng",
  keywords: ["có nên mở tiệm nail", "mở tiệm nail cần bao nhiêu vốn", "làm thợ nail hay làm chủ", "thuê ghế trong tiệm nail", "thu nhập chủ tiệm nail", "chuẩn bị mở tiệm nail"],
  excerpt: "Linh hỏi có nên mở tiệm riêng không. Chị Thu kẻ một cái bảng so tiền, giờ giấc, áp lực, rồi hỏi lại ba câu. Bạn có thể làm đúng bài đó cho mình.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-lam-tho-hay-mo-tiem"),
    alt: "Tranh minh họa: bên trái cô thợ tóc đuôi ngựa cầm cọ sơn móng, bên phải chủ tiệm đang suy nghĩ",
  },
  takeaways: [
    "Làm thợ: tiền khá đều, hết ca là về. Làm chủ: được tự quyết, nhưng tiền lên xuống theo tháng.",
    "Trong ví dụ, thợ được 15 triệu một tháng, còn chủ có tháng 30 triệu, có tháng âm 10 triệu.",
    "Tự hỏi ba câu: **có sẵn sáu tháng chi phí chưa, chịu được tháng âm không, có thích quản người không**.",
    "Thiếu một câu thì làm thợ thêm một năm cũng không muộn.",
    "Có đường ở giữa: **thuê một ghế** trong tiệm người khác.",
  ],
  intro: [
    "Ý định mở tiệm nail riêng thường đến vào một ngày đông khách, lúc bạn nhẩm thấy mình làm ra nhiều tiền cho tiệm. Linh cũng hỏi chị Thu như vậy: “Em có nên mở tiệm riêng không chị?” Chị Thu không trả lời liền. Chị lấy giấy, kẻ một cái bảng.",
    "Bài viết đi cùng video “Làm thợ hay mở tiệm nail riêng? Ba câu tự hỏi trước” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ. Bài không khuyên bạn mở hay đừng mở, chỉ đưa cách tính để bạn tự quyết.",
  ],
  sections: [
    {
      id: "lam-tho-va-lam-chu",
      title: "Làm thợ và làm chủ khác nhau ở đâu?",
      blocks: [
        {
          table: {
            head: ["", "Làm thợ", "Làm chủ"],
            rows: [
              ["Tiền", "15 triệu một tháng, khá đều", "Có tháng 30 triệu, có tháng âm 10 triệu"],
              ["Giờ giấc", "Hết ca là về", "Về nhà còn tính sổ"],
              ["Áp lực", "Lo cho bộ móng", "Lo tiền nhà, lo thợ, lo khách"],
              ["Được cái gì", "Yên tâm với nghề", "Tự quyết"],
            ],
          },
        },
        { img: { src: img("so-tien-tho-va-chu"), alt: "Bảng so tiền: làm thợ khá đều 15 triệu, làm chủ lên xuống theo tháng từ âm 10 đến 30 triệu, ví dụ minh họa", w: 900, h: 980 } },
        { h3: "Tính thử cả một năm" },
        { p: "Nhìn tháng 30 triệu thì ai cũng muốn làm chủ. Nhưng phải cộng cả năm. Thợ được 15 × 12 = 180 triệu. Chủ thì tùy số tháng tốt:" },
        {
          table: {
            head: ["Một năm của chủ tiệm", "Cách tính", "Cả năm", "So với thợ 180 triệu"],
            rows: [
              ["9 tháng tốt, 3 tháng âm", "9 × 30 − 3 × 10", "240 triệu", "hơn 60 triệu"],
              ["8 tháng tốt, 4 tháng âm", "8 × 30 − 4 × 10", "200 triệu", "hơn 20 triệu"],
              ["7 tháng tốt, 5 tháng âm", "7 × 30 − 5 × 10", "160 triệu", "kém 20 triệu"],
            ],
          },
        },
        { p: "Đây chỉ là phép cộng từ hai con số trong video, đời thật còn nhiều tháng lưng chừng. Nhưng nó cho thấy một điều: hơn hay kém nhau chỉ cách có một tháng. Và phần hơn đó còn phải bù cho tiền vốn bạn bỏ ra lúc đầu." },
      ],
    },
    {
      id: "gio-giac-va-ap-luc",
      title: "Giờ giấc và áp lực: phần ít ai nói trước",
      blocks: [
        { p: "Thợ tháo găng là xong ngày. Chủ về nhà còn trả lời tin nhắn, đặt đồ, tính sổ. Nếu bạn đang có con nhỏ hoặc một việc khác, hãy ghi ra bạn lấy những giờ đó từ đâu." },
        { img: { src: img("so-gio-giac"), alt: "Bảng so giờ giấc: làm thợ hết ca là về, làm chủ về nhà còn tính sổ", w: 900, h: 980 } },
        { p: "Áp lực cũng đổi loại. Thợ lo bộ móng trước mặt có đẹp, có bền không. Chủ lo ba thứ cùng lúc: tiền nhà cuối tháng, người thợ hôm nay báo bệnh, và khách vừa chê. Có người chịu lo toan rất giỏi. Có người chỉ thấy vui khi ngồi vẽ móng. Cả hai đều ổn, miễn là biết mình thuộc loại nào." },
        { img: { src: img("so-ap-luc"), alt: "Bảng so áp lực: làm thợ lo cho bộ móng, làm chủ lo tiền nhà, lo thợ, lo khách", w: 900, h: 980 } },
        { note: "Xin chủ tiệm cho bạn phụ phần sổ sách, đặt đồ và xếp lịch trong một tháng. Bạn sẽ biết mình có chịu được việc đó không mà chưa mất đồng nào.", kind: "tip", title: "Thử trước" },
      ],
    },
    {
      id: "ba-cau-tu-hoi",
      title: "Ba câu chị Thu hỏi Linh",
      blocks: [
        { img: { src: img("ba-cau-tu-hoi"), alt: "Danh sách tự hỏi 3 câu: có sẵn 6 tháng chi phí, chịu được tháng âm, thích quản người", w: 900, h: 980 } },
        { h3: "1. Có sẵn sáu tháng chi phí chưa?" },
        { p: "Chi phí gồm tiền nhà, lương, vật liệu. Ví dụ tiệm nhỏ của bạn cần 25 triệu một tháng thì sáu tháng là 150 triệu. Đó là tiền nuôi tiệm, chưa kể tiền cọc mặt bằng, sửa sang, mua bàn ghế. Nếu Linh để dành 5 triệu một tháng thì 150 : 5 = 30 tháng. Bỏ được 8 triệu thì chừng 19 tháng." },
        { h3: "2. Chịu được tháng âm không?" },
        { p: "Nghĩa là tháng đó bạn không có lương mà nhà vẫn ổn. Hãy cộng tiền ăn ở, con cái, nợ của gia đình. Nếu một tháng không lương đã phải đi vay, bạn cần thêm quỹ riêng cho nhà, tách khỏi quỹ của tiệm." },
        { h3: "3. Có thích quản người không?" },
        { p: "Quản người là dạy, nhắc, giải quyết chuyện. Nhớ lại lần gần nhất bạn phải nói với một người bạn làm rằng bộ móng chưa đạt. Bạn nói được, hay né luôn? Làm thợ giỏi không tự động thành người quản lý giỏi, nhưng kỹ năng này học được." },
        { p: "Ba câu đều có thì tính tiếp. Thiếu một câu thì chờ thêm. Làm thợ thêm một năm, bạn có thêm tiền, thêm khách quen, và biết rõ mình muốn một cái tiệm ra sao." },
      ],
    },
    {
      id: "thue-mot-ghe",
      title: "Đường ở giữa: thuê một ghế trong tiệm",
      blocks: [
        { p: "Bạn trả tiền thuê một chỗ trong tiệm có sẵn, tự có khách, tự tính giá, mà chưa phải lo cả tiệm. Đây là cách thử làm chủ với rủi ro nhỏ hơn. Ví dụ tiền thuê ghế 5 triệu một tháng và mỗi bộ còn lại 270 nghìn sau vật liệu, bạn cần 5.000 : 270, tức 19 bộ là đủ trả tiền ghế. Từ bộ thứ 20 mới bắt đầu là tiền của bạn, trước thuế." },
        { p: "Trước khi thuê, hỏi rõ: ai giữ danh sách khách, ai trả vật liệu, đồ hỏng ai đền, báo trước bao lâu khi nghỉ. Ghi hết ra giấy. So ba kiểu làm chung có trong bài [lương, ăn chia hay thuê ghế](lesson:luong-an-chia-thue-ghe)." },
        { note: "Luật về thuê ghế, lao động tự do, giấy phép và thuế mỗi nước một khác. Có nơi người thuê ghế vẫn bị xem là nhân viên nếu làm việc như nhân viên. Hãy hỏi kế toán và cơ quan địa phương trước khi ký.", kind: "warn" },
      ],
    },
    {
      id: "viec-lam-trong-nam-nay",
      title: "Nếu chọn chờ, năm nay làm gì?",
      blocks: [
        { p: "Linh nghĩ một hồi rồi nói: “Vậy năm nay, em lo để dành trước.” Chị Thu cười: “Khi nào em mở tiệm, chị qua phụ một tay.” Một năm chờ như vậy không hề phí nếu bạn dùng nó cho mấy việc sau:" },
        {
          ul: [
            "Để dành một khoản cố định ngay ngày nhận lương.",
            "Ghi doanh thu của chính mình mỗi tháng. Tiệm dùng [báo cáo thu nhập theo thợ](lesson:doanh-thu-nhan-vien) thì bạn có sẵn số.",
            "Học tính [một bộ móng lời bao nhiêu](lesson:loi-nhuan-mot-bo-mong), đủ cả tiền nhà và lương.",
            "Học một việc của chủ mỗi quý: đặt đồ, xếp lịch, trả lời khách chê, nói chuyện giá.",
            "Nói thật với chủ tiệm về dự định. Giữ khách của tiệm cho tiệm, và ra đi đàng hoàng.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Tự làm bảng so sánh trong một buổi tối",
    id: "tu-lam-bang-so-sanh",
    after: "ba-cau-tu-hoi",
    lead: "Một tờ giấy, hai cột, số thật của bạn.",
    steps: [
      { name: "Ghi thu nhập 12 tháng qua", text: "Cộng lương và tip rồi chia 12. Đó là cột làm thợ." },
      { name: "Liệt kê chi phí của tiệm bạn muốn mở", text: "Hỏi giá thuê thật ở khu bạn nhắm, cộng điện nước, vật liệu, lương, bảo hiểm." },
      { name: "Tính điểm hòa vốn", text: "Lấy chi phí một tháng chia cho tiền còn lại của mỗi bộ, ra số bộ phải làm." },
      { name: "Thử tháng xấu", text: "Cắt số khách còn một nửa rồi tính lại. Xem quỹ của bạn chịu được mấy tháng." },
      { name: "Trả lời ba câu", text: "Viết có hoặc chưa. Câu nào chưa thì ghi việc cần làm và ngày xem lại." },
    ],
  },
  faq: [
    { q: "Có nên mở tiệm nail riêng không?", a: "Tùy ba điều: có sẵn sáu tháng chi phí, chịu được tháng không lương, và thích quản người. Đủ cả ba thì tính tiếp. Thiếu một thì chuẩn bị thêm, làm thợ lâu hơn một năm cũng không muộn." },
    { q: "Mở tiệm nail cần để dành bao nhiêu tiền?", a: "Theo video, ít nhất sáu tháng chi phí gồm tiền nhà, lương, vật liệu. Ví dụ 25 triệu một tháng thì là 150 triệu, chưa tính cọc mặt bằng và sửa sang. Giá ở mỗi nơi khác nhau nên hãy hỏi giá thật." },
    { q: "Chủ tiệm nail kiếm được nhiều hơn thợ không?", a: "Có tháng nhiều hơn, có tháng âm. Trong ví dụ, chủ có tháng 30 triệu và có tháng lỗ 10 triệu, còn thợ đều 15 triệu. Cộng cả năm thì chênh nhau không nhiều như nhìn một tháng đẹp." },
    { q: "Thuê ghế trong tiệm nail là gì?", a: "Là trả tiền để dùng một chỗ làm trong tiệm của người khác, tự có khách và tự tính giá. Bạn chưa phải lo tiền nhà cả tiệm hay quản thợ. Quy định về thuê ghế khác nhau theo nước, cần hỏi trước." },
    { q: "Làm thợ lâu năm có gì không tốt không?", a: "Không. Thợ giỏi được yên tâm với nghề, hết ca là về, thu nhập khá đều. Không phải ai cũng cần mở tiệm, và bạn vẫn có thể tăng thu nhập bằng tay nghề và khách quen." },
  ],
  related: ["luong-an-chia-thue-ghe", "loi-nhuan-mot-bo-mong", "thang-dong-thang-vang", "tho-gioi-muon-nghi"],
};

export default article;
