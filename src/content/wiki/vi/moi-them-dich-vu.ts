import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/moi-them-dich-vu/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-moi-khach-lam-them-dich-vu-tiem-nail",
  lesson: "moi-them-dich-vu",
  category: "salon",
  title: "Cách mời khách làm thêm dịch vụ ở tiệm nail mà khách không thấy bị ép",
  metaTitle: "Cách mời khách làm thêm dịch vụ ở tiệm nail",
  metaDescription:
    "Cách mời khách làm thêm dịch vụ trong ba bước: hỏi trước, mời đúng một thứ, nói giá rồi dừng. Có câu nói mẫu cho thợ và bảng tính tiền thêm mỗi ngày.",
  keyword: "mời khách làm thêm dịch vụ",
  keywords: ["bán thêm dịch vụ tiệm nail", "câu nói mời khách làm nail", "upsell tiệm nail", "dịch vụ thêm cho tiệm nail", "cách tư vấn khách làm móng", "tăng doanh thu tiệm nail"],
  excerpt: "Mời ba món một lúc thì khách ngại, không mời thì khách chẳng biết tiệm có. Ba bước mời một món đúng lúc, kèm câu nói mẫu và bảng tính.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-moi-them-dich-vu"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô thợ buộc tóc đuôi ngựa giơ ngón tay cái, bên phải là khách đang ngồi chờ",
  },
  takeaways: [
    "**Hỏi trước một câu** về móng của khách, rồi hãy nghĩ tới chuyện mời.",
    "Mời **đúng một thứ**, hợp với điều khách vừa kể.",
    "Nói giá ngay trong câu mời, rồi **dừng lại** cho khách quyết.",
    "Khách nói không thì cười, làm tiếp, và không mời lại trong buổi đó.",
    "Ví dụ trong video: 10 khách, 4 người thử món 50 nghìn, một ngày thêm 200 nghìn.",
  ],
  intro: [
    "Mời khách làm thêm dịch vụ là chuyện nhiều thợ ngại. Người thì mời một hơi ba bốn món cho xong, người thì im luôn vì sợ mang tiếng chèo kéo. Cả hai cách đều thiệt: khách bị mời dồn thì khó chịu, còn khách không được mời thì đâu biết tiệm có món đó.",
    "Bài viết này đi cùng bài học video “Mời khách làm thêm mà không bị ghét” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Bảng câu hỏi, câu nói mẫu và cách tính tiền được viết thêm để bạn dùng ở tiệm mình.",
  ],
  sections: [
    {
      id: "vi-sao-khach-cuoi-guong",
      title: "Vì sao mời ba món một lúc thì khách từ chối hết",
      blocks: [
        { p: "Trong câu chuyện, khách vừa ngồi xuống, Linh đã mời liền ba món: đắp tay, ngâm chân, đính đá. Khách cười gượng: “Thôi, chị làm như cũ.” Linh không nói gì sai, món nào cũng là món tốt. Cái sai nằm ở chỗ chưa biết khách cần gì mà đã mời." },
        { p: "Thử đứng vào chỗ của khách. Khách mới ngồi, túi còn cầm trên tay, màu sơn còn chưa chọn. Ba món kéo theo ba câu hỏi: có cần không, giá bao nhiêu, từ chối có kỳ không. Cách dễ nhất để thoát là nói “như cũ” cho cả ba." },
        { img: { src: img("moi-nhieu-hay-khong-moi"), w: 900, h: 980, alt: "Khung hình video so sánh hai kiểu: mời nhiều thì khách bị ép, không mời thì khách không biết", caption: "Mời dồn và im lặng đều làm mất một món khách có thể thích." } },
        { p: "Vậy có nên thôi không mời? Cũng không. Khách quen làm ở tiệm cả năm vẫn có người hỏi: “Ủa, ở đây có dưỡng móng hả?” Bảng giá treo trên tường ít ai đọc hết. Một câu hỏi đúng lúc của người thợ có ích hơn tấm bảng đó nhiều." },
      ],
    },
    {
      id: "ba-buoc-moi",
      title: "Ba bước mời của chị Thu",
      blocks: [
        { h3: "Bước một: hỏi trước" },
        { p: "“Dạo này móng chị có hay gãy không?” Câu này là hỏi thăm, khách trả lời thoải mái vì chưa có gì để mua. Và câu trả lời cho bạn biết nên mời gì, hoặc hôm nay khỏi mời." },
        { img: { src: img("hoi-truoc-mot-cau"), w: 900, h: 980, alt: "Khung hình video bước một “Hỏi trước”: bong bóng thoại của Linh ghi Móng chị có hay gãy không?", caption: "Hỏi về móng của khách trước khi nói tới món nào." } },
        { h3: "Bước hai: mời một thứ, đúng điều khách vừa nói" },
        { p: "Khách kể móng khô, dễ xước thì mời dưỡng móng. Khách kể tuần sau đi ăn cưới thì mời vẽ một ngón. Một món thôi, vì một món thì khách chỉ cần trả lời một câu. Đang có ba món hay thì chọn món gần với lời khách nhất, hai món kia để lần khác." },
        { h3: "Bước ba: nói giá, rồi dừng" },
        { p: "Linh nói: “Móng chị hơi khô. Có dưỡng móng năm mươi nghìn, chị muốn thử không?” Câu có đủ lý do, tên món, giá tiền và một câu hỏi. Nói xong thì im lặng, tay cứ làm tiếp. Khoảng im lặng đó là của khách. Nhiều thợ sợ im nên nói thêm “rẻ mà chị”, “ai cũng làm hết á”, và khách bắt đầu thấy bị đẩy." },
        { img: { src: img("cau-moi-co-gia"), w: 900, h: 980, alt: "Khung hình video với hai câu của Linh: Móng chị hơi khô, và Dưỡng móng 50K, chị thử không?", caption: "Một lý do, một món, một giá." } },
        { note: "Giá phải nói trước khi làm. Khách gật đầu với “dưỡng móng nha chị” rồi tới quầy mới biết thêm 50 nghìn thì lần sau món gì bạn mời khách cũng ngại.", kind: "warn", title: "Đừng để khách biết giá ở quầy" },
      ],
    },
    {
      id: "cau-hoi-va-mon-moi",
      title: "Hỏi câu gì, mời món gì: bảng cho thợ",
      blocks: [
        { p: "Thợ hay bí ở câu hỏi đầu tiên. Bảng dưới đây là ví dụ, bạn thay món và giá của tiệm mình vào rồi dán trong phòng thợ:" },
        {
          table: {
            head: ["Bạn hỏi hoặc để ý thấy", "Khách kể", "Món mời", "Câu mời"],
            rows: [
              ["“Móng chị có hay gãy không?”", "Hay tưa đầu móng", "Dưỡng móng", "“Em có dưỡng móng 50 nghìn, chị muốn thử không?”"],
              ["“Sắp tới chị có dịp gì không?”", "Cuối tuần ăn cưới", "Vẽ một ngón", "“Chị muốn em vẽ một ngón cho khác ngày thường không? Giá là…”"],
              ["“Dạo này chị đi làm có mệt không?”", "Đứng cả ngày, mỏi chân", "Ngâm chân", "“Hôm nay em còn dư giờ, chị ngâm chân thêm 15 phút không? Giá là…”"],
              ["Da tay khách khô", "“Mùa này chị hay bị vậy”", "Đắp tay", "“Tiệm có đắp tay, giá là… Chị muốn làm luôn không?”"],
              ["Hỏi mà khách trả lời ngắn", "“Bình thường em”", "Không mời", "“Dạ, vậy em làm như mọi khi nha.”"],
            ],
          },
        },
        { p: "Dòng cuối quan trọng ngang bốn dòng trên. Không phải khách nào cũng cần thêm món. Khi khách thấy có hôm Linh không mời gì, khách sẽ tin những hôm Linh có mời." },
        { note: "Móng đỏ, sưng, đau, hay đổi màu không rõ lý do thì đó không phải lúc mời dưỡng móng. Dừng lại và đọc bài [móng có dấu hiệu lạ](lesson:mong-co-dau-hieu-la). Cũng đừng hứa món dưỡng sẽ chữa được móng.", kind: "warn", title: "Khi không nên mời" },
      ],
    },
    {
      id: "khach-noi-khong",
      title: "Khách nói không thì làm gì",
      blocks: [
        { p: "Linh cười, và không mời lại. Một tiếng “dạ” rồi quay về chuyện đang nói dở là đủ. Đừng hỏi vì sao, đừng hạ giá ngay tại bàn. Hạ giá lúc đó làm khách nghĩ giá đầu là giá nói thách." },
        { p: "Bạn có thể ghi một dòng vào phần ghi chú riêng trong [sổ khách hàng](lesson:khach-hang) trên VaraaAi: “Đã hỏi dưỡng móng, khách không thích.” Lần sau thợ khác mở ra là biết, khỏi mời lại đúng món đó. Còn nếu khách thử và khen, ghi lại luôn để lần sau hỏi: “Lần trước chị dưỡng móng thấy sao?” Câu đó là bước một của lần mời kế tiếp." },
        { p: "Khách từ chối vì tiền thì cứ để khách thoải mái. Nếu khách quay qua xin bớt giá bộ đang làm, bài [khách xin bớt giá](lesson:khach-xin-bot-gia) có sẵn cách trả lời." },
      ],
    },
    {
      id: "tinh-tien-them",
      title: "Một món nhỏ thêm được bao nhiêu",
      blocks: [
        { p: "Ví dụ trong video: mười khách, bốn người thử món 50 nghìn. Một ngày thêm 200 nghìn." },
        { img: { src: img("muoi-khach-bon-nguoi-thu"), w: 900, h: 980, alt: "Khung hình video: 10 khách, 4 người thử, cộng 200K mỗi ngày, ghi chú ví dụ minh họa", caption: "4 × 50 nghìn = 200 nghìn. Đây là ví dụ, không phải mức ai cũng đạt." } },
        { p: "Tiệm bạn có thể ít người thử hơn. Bảng dưới tính cho 10 khách một ngày, món 50 nghìn, mở cửa 26 ngày một tháng:" },
        {
          table: {
            head: ["Số khách thử trong 10 khách", "Thêm mỗi ngày", "Thêm mỗi tháng (26 ngày)"],
            rows: [
              ["1", "50 nghìn", "1,3 triệu"],
              ["2", "100 nghìn", "2,6 triệu"],
              ["4", "200 nghìn", "5,2 triệu"],
            ],
          },
        },
        { p: "Đó là tiền thu, chưa phải tiền lời. Trừ tiền dầu dưỡng và trừ cả thời gian: nếu món này mất 5 phút, bốn khách là 20 phút một ngày. Lịch còn dư 20 phút thì tốt. Lịch đã kín thì món thêm sẽ đẩy khách sau phải chờ, hãy để dành món đó cho ngày vắng. Bài [lời của một bộ móng](lesson:loi-nhuan-mot-bo-mong) chỉ cách tính phần còn lại." },
        { p: "Những món hay được mời nên có sẵn trong [danh sách dịch vụ](lesson:dich-vu) của tiệm, ghi rõ giá và số phút. Trên VaraaAi khách nhìn thấy chúng ngay lúc đặt lịch, nên có người tự chọn trước khi thợ kịp hỏi, và mọi thợ đều nói cùng một giá." },
      ],
    },
  ],
  howTo: {
    title: "Tập cho cả tiệm mời khéo trong một tuần",
    id: "tap-moi-trong-mot-tuan",
    after: "tinh-tien-them",
    lead: "Bắt đầu với một món duy nhất để thợ nhớ và bạn dễ đếm.",
    steps: [
      { name: "Chọn một món", text: "Món nhanh, giá nhỏ, khách hay cần. Tính trước tiền vật liệu và số phút." },
      { name: "Viết câu hỏi và câu mời", text: "Mỗi câu một dòng, có giá trong câu mời. Thợ sửa lại theo cách nói của mình cho tự nhiên." },
      { name: "Hai thợ tập với nhau", text: "Một người làm khách và nói không. Người kia tập cười, nói “dạ” rồi đổi chuyện." },
      { name: "Đếm trong một tuần", text: "Ghi hai số: mời mấy khách, mấy người thử. Đừng đem ra so thợ này với thợ kia." },
      { name: "Ngồi lại 10 phút", text: "Câu nào khách hay gật thì giữ. Món không ai chọn thì đổi món, hoặc đổi câu hỏi." },
    ],
  },
  faq: [
    { q: "Nên mời khách lúc nào trong buổi làm?", a: "Lúc bạn đang xem móng của khách, sau vài câu chuyện đầu. Khi đó câu hỏi về móng nghe tự nhiên. Mời ngay lúc khách vừa ngồi thì quá sớm, còn mời khi đã sơn xong thì món dưỡng móng không làm được nữa." },
    { q: "Thợ ngại mời khách thì làm sao?", a: "Cho thợ bắt đầu bằng câu hỏi thăm, chưa cần mời. Sau vài ngày quen hỏi, thêm câu mời một món. Nói rõ với thợ là khách từ chối cũng không sao, thợ không bị trách." },
    { q: "Có nên đặt chỉ tiêu bán thêm cho thợ?", a: "Cẩn thận. Chỉ tiêu dễ làm thợ mời dồn, đúng cái khách ghét. Lúc đầu chỉ nên đếm để học. Nếu muốn thưởng theo món bán thêm, thỏa thuận rõ bằng giấy và kiểm tra quy định về lương nơi bạn mở tiệm." },
    { q: "Khách quen lần nào cũng từ chối, còn mời nữa không?", a: "Đừng mời lại món đã bị từ chối. Cứ hỏi thăm như thường. Khi khách kể một chuyện mới, ví dụ sắp đi chơi xa, bạn có thể mời một món khác hợp với chuyện đó." },
    { q: "Giá món thêm nên để bao nhiêu?", a: "Không có mức chung. Món trong video là 50 nghìn, nhỏ so với một bộ móng. Bạn cộng tiền vật liệu với thời gian làm, rồi xem còn lời không trước khi chọn giá." },
  ],
  related: ["khach-xin-bot-gia", "loi-nhuan-mot-bo-mong", "dich-vu", "the-tich-diem-co-loi"],
};

export default article;
