import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mot-nam-cua-chi-thu/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "kinh-nghiem-lam-chu-tiem-nail",
  lesson: "mot-nam-cua-chi-thu",
  category: "salon",
  title: "Kinh nghiệm làm chủ tiệm nail: bốn dòng cuối sổ sau một năm của chị Thu",
  metaTitle: "Kinh nghiệm làm chủ tiệm nail: bốn dòng sau một năm",
  metaDescription:
    "Kinh nghiệm làm chủ tiệm nail gói trong bốn dòng: tính trước, nói thẳng mà nhẹ, ghi ra giấy, lo cho mình. Có bảng chuyện hay gặp và mẫu trang đầu cuốn sổ.",
  keyword: "kinh nghiệm làm chủ tiệm nail",
  keywords: ["bài học khi mở tiệm nail", "chủ tiệm nail mới cần biết gì", "chủ tiệm nail kiệt sức", "sổ tay chủ tiệm", "quản lý tiệm nail cho người mới"],
  excerpt: "Một năm trước chị Thu làm mười hai tiếng một ngày mà không biết tiền đi đâu. Tập cuối nhìn lại ba nỗi sợ, bốn dòng cuối sổ, và tám chuyện nên đọc lại trước.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mot-nam-cua-chi-thu"),
    alt: "Tranh minh họa: bên trái cả nhóm bốn người trong tiệm cùng reo mừng, bên phải chủ tiệm nằm nghỉ trên ghế bãi biển",
  },
  takeaways: [
    "Tiệm nào cũng **vẫn có chuyện**. Khác nhau ở chỗ bạn có biết bắt đầu từ đâu không.",
    "**Tính trước, rồi mới quyết**: tăng giá, giảm giá, mở thêm tiệm đều vậy.",
    "**Nói thẳng, mà nói nhẹ**, với thợ, với khách và với người viết một sao.",
    "**Ghi ra giấy.** Giá, luật, việc của từng người, đừng nhớ trong đầu.",
    "**Lo cho mình nữa.** Chủ tiệm mệt thì cả tiệm mệt.",
  ],
  intro: [
    "Kinh nghiệm làm chủ tiệm nail ít ai có sẵn từ ngày khai trương. Phần lớn chúng ta giỏi làm móng trước, rồi mới học làm chủ bằng cách đụng đâu sửa đó. Chị Thu cũng vậy. Tối nay tiệm đóng cửa sớm, cả nhóm ngồi ăn với nhau, và chị mở lại cuốn sổ tay đã viết suốt một năm.",
    "Bài viết này đi cùng bài học video “Một năm của chị Thu: bốn dòng đáng ghi nhất”, tập cuối của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần bài tập cho mỗi dòng, bảng tìm nhanh và mẫu trang đầu tiên được viết thêm để bạn bắt đầu cuốn sổ của mình.",
  ],
  sections: [
    {
      id: "mot-nam-truoc",
      title: "Một năm trước: làm nhiều mà không biết tiền đi đâu",
      blocks: [
        { img: { src: img("muoi-hai-tieng-moi-ngay"), w: 900, h: 980, alt: "Khung hình video: “Một năm trước, 12 tiếng mỗi ngày”", caption: "Ngày nào cũng mười hai tiếng." } },
        { p: "Mười hai tiếng một ngày, sáu ngày một tuần là bảy mươi hai tiếng. Vậy mà cuối tháng chị không trả lời được câu “tiệm lời bao nhiêu?”. Làm nhiều hơn nữa cũng không trả lời được, vì chị thiếu con số chứ không thiếu giờ." },
        { p: "Việc giúp chị thở được là giao bớt. Trong bài [chủ tiệm giao việc gì trước](lesson:chu-tiem-giao-viec), chị bớt được một tiếng rưỡi mỗi ngày nhờ giao xác nhận lịch, đặt hàng và dọn bàn. Sáu ngày là chín tiếng một tuần. Chín tiếng đó đủ để ngồi xuống bấm máy tính, và đủ để ăn cơm tối." },
      ],
    },
    {
      id: "ba-noi-so",
      title: "Ba nỗi sợ hồi đó, và bây giờ bắt đầu từ đâu",
      blocks: [
        { img: { src: img("hoi-do-chi-so"), w: 900, h: 980, alt: "Khung hình video “Hồi đó, chị sợ”: tăng giá, sợ mất khách; thợ nghỉ việc, sợ không ai làm; đánh giá xấu, sợ cả đêm", caption: "Ba chuyện làm chị mất ngủ." } },
        { p: "Bây giờ giá vẫn phải tăng, thợ vẫn có người muốn nghỉ, và một sao vẫn có thể hiện lên vào sáng mai. Chị chỉ khác ở chỗ biết việc đầu tiên cần làm." },
        {
          table: {
            head: ["Nỗi sợ", "Việc đầu tiên", "Sau đó"],
            rows: [
              ["Tăng giá thì mất khách", "Tính xem còn bao nhiêu khách thì tiền thu vẫn bằng cũ", "Báo trước một tháng, nói lý do thật"],
              ["Thợ nghỉ thì không ai làm", "Hỏi thợ điều gì làm họ mệt nhất, trước khi họ xin nghỉ", "Hứa điều làm được, ghi ra giấy"],
              ["Khách chấm một sao", "Chờ một tiếng cho nguội", "Trả lời ba câu: xin lỗi đúng chuyện, đã sửa gì, mời nói riêng"],
            ],
          },
        },
        { p: "Để ý là cả ba việc đầu tiên đều nhỏ, làm được trong ngày, không tốn tiền. Một nỗi sợ to thường dễ chịu hơn khi nó biến thành một việc có tên." },
      ],
    },
    {
      id: "bon-dong-cuoi-so",
      title: "Bốn dòng cuối sổ, mỗi dòng một bài tập nhỏ",
      blocks: [
        { img: { src: img("bon-dong-cuoi-so"), w: 900, h: 980, alt: "Khung hình video: chị Thu mở sổ tay, “4 dòng cuối sổ”", caption: "Trang cuối của cuốn sổ." } },
        { h3: "Một: tính trước, rồi mới quyết" },
        { p: "Trước khi treo bảng giảm 50%, chị bấm thử và thấy bộ 300 nghìn chỉ còn 20 nghìn sau vật liệu và công thợ. Phép tính mất ba phút. Bài tập: tuần này chọn một quyết định bạn đang định làm theo cảm giác, viết ra ba con số của nó. Tốn bao nhiêu, thu bao nhiêu, bao lâu thì biết kết quả." },
        { h3: "Hai: nói thẳng, mà nói nhẹ" },
        { p: "Khách trễ hẹn, thợ làm chậm, hai thợ giận nhau, chuyện nào để lâu cũng nặng hơn. Nói thẳng là nói đúng việc đó, không vòng vo. Nói nhẹ là không lôi chuyện cũ, không nói trước mặt người khác. Bài tập: nghĩ tới câu bạn đang né, rồi thử viết theo mẫu “Chị thấy… Chị cần… Em thấy sao?”. Ví dụ: “Chị thấy tuần này em vô trễ ba lần. Chị cần em có mặt lúc 9 giờ. Em đang kẹt chuyện gì hả?”" },
        { h3: "Ba: ghi ra giấy, đừng nhớ trong đầu" },
        { p: "Những gì nằm trong đầu bạn thì chỉ mình bạn trả lời được, nên cả tiệm phải hỏi bạn. Ghi ra thì ai cũng trả lời được. Bài tập: trong ba ngày, mỗi lần có người hỏi bạn một câu, viết câu đó xuống. Câu nào lặp lại hai lần thì viết luôn câu trả lời, dán sau quầy. Giá, thời gian mỗi bộ và lịch hẹn thì nên nằm một chỗ khách cũng thấy, ví dụ trang [bảng giá](lesson:bang-gia) và [lịch hẹn](lesson:lich-hen) trên VaraaAi." },
        { h3: "Bốn: lo cho mình nữa" },
        { p: "Nghỉ cũng là việc. Chủ tiệm mệt thì dễ gắt với thợ, dễ gật đại với khách, dễ ký đại giấy tờ. Bài tập: mở lịch ra, khóa một buổi trống trong hai tuần tới, và báo cho thợ biết hôm đó hỏi ai. Nếu bạn mệt kéo dài, mất ngủ hay không còn thấy vui, hãy nói với người thân và gặp bác sĩ. Chuyện đó không nằm trong cuốn sổ nào hết." },
      ],
    },
    {
      id: "tam-chuyen-nen-doc-lai",
      title: "Đang kẹt chuyện gì? Tám bài nên đọc lại trước",
      blocks: [
        { p: "Năm mươi tập thì nhiều. Bạn tìm dòng giống tiệm mình nhất, làm cột giữa trong tuần này, rồi hãy đọc bài." },
        {
          table: {
            head: ["Chuyện đang gặp", "Làm trước tiên", "Bài đọc"],
            rows: [
              ["Khách chỉ đòi chủ làm", "Viết tên và thế mạnh của từng thợ", "[Khách chỉ chọn chủ tiệm](lesson:khach-chi-chon-chu-tiem)"],
              ["Đông khách mà không thấy lời", "Trừ từng khoản của một bộ móng", "[Lợi nhuận một bộ móng](lesson:loi-nhuan-mot-bo-mong)"],
              ["Giá mấy năm chưa đổi", "Tính số khách cần để tiền thu không giảm", "[Tăng giá làm nail](lesson:tang-gia-lam-nail)"],
              ["Nhận lịch qua tin nhắn, hay sót", "Đếm một tuần mất mấy khách", "[Nhận lịch qua tin nhắn](lesson:mat-khach-vi-dat-lich-tin-nhan)"],
              ["Khách mới không quay lại", "Hỏi lịch lần sau ngay lúc tính tiền", "[Khách mới không quay lại](lesson:khach-moi-khong-quay-lai)"],
              ["Thợ giỏi muốn nghỉ", "Hỏi điều gì làm họ mệt nhất", "[Thợ giỏi muốn nghỉ](lesson:tho-gioi-muon-nghi)"],
              ["Tháng vắng là thiếu tiền", "Cộng tiền cố định của một tháng", "[Tháng đông, tháng vắng](lesson:thang-dong-thang-vang)"],
              ["Không biết tiệm đang ra sao", "Ghi năm con số vào sáng Thứ Hai", "[Năm con số mỗi tuần](lesson:nam-con-so-moi-tuan)"],
            ],
          },
        },
        { p: "Đừng sửa cả tám. Một tiệm đổi quá nhiều thứ trong một tháng thì không biết thứ nào có ích, mà thợ cũng mệt. Mỗi tháng một dòng, tám dòng là tám tháng." },
      ],
    },
    {
      id: "de-chi-tinh-da",
      title: "“Để chị tính đã”, và trang đầu cuốn sổ của bạn",
      blocks: [
        { img: { src: img("de-chi-tinh-da"), w: 900, h: 980, alt: "Khung hình video: Linh nói “Năm sau mở tiệm hai nha chị!”, chị Thu trả lời “Để chị tính đã.”", caption: "Một câu trả lời học được sau một năm." } },
        { p: "Linh nâng ly chúc năm sau mở tiệm hai. Chị Thu cười: “Để chị tính đã.” Một năm trước, có thể chị đã gật vì vui, hoặc lắc vì sợ. Nay chị có [bốn câu hỏi cho tiệm thứ hai](lesson:mo-tiem-thu-hai) và một kế hoạch, nên câu “để chị tính” là nói thật." },
        { p: "Còn cuốn sổ của bạn? Cuốn nào cũng được, kể cả tập học trò. Trang đầu tiên viết ngắn thôi, ví dụ như vầy:" },
        { ul: ["Ngày … tháng …", "Tiệm tôi đang ổn ở chỗ: …", "Chuyện làm tôi mất ngủ nhất: …", "Một con số tôi chưa biết: …", "Việc đầu tiên tôi làm tuần này: …", "Ngày tôi nghỉ sắp tới: …"] },
        { p: "Một năm sau mở lại trang này, bạn sẽ thấy mình đã đi tới đâu. Có chỗ khá hơn, có chỗ vẫn y vậy, và chuyện mất ngủ nhất có khi đã quên mất. Cảm ơn bạn đã đi cùng chị Thu năm mươi tập." },
      ],
    },
  ],
  howTo: {
    title: "Nhìn lại một năm của tiệm bạn trong một buổi tối",
    id: "nhin-lai-mot-nam",
    after: "de-chi-tinh-da",
    lead: "Làm một mình trước, rồi ngồi với thợ. Có đồ ăn thì càng tốt.",
    steps: [
      { name: "Viết ba nỗi sợ của năm trước", text: "Cái nào còn, cái nào hết? Bên cạnh ghi điều đã giúp." },
      { name: "Nhìn năm con số", text: "Khách tới, tiền thu, khách hẹn lại, giờ trống, khách hủy. Thiếu số nào thì tuần sau bắt đầu đếm." },
      { name: "Hỏi thợ hai câu", text: "Năm qua điều gì làm em mệt nhất? Năm tới em muốn học gì? Nghe và ghi lại, chưa cần trả lời ngay." },
      { name: "Chọn một việc cho tháng tới", text: "Chỉ một. Viết ai làm, làm tới ngày nào, biết xong nhờ dấu hiệu gì." },
      { name: "Khóa ngày nghỉ của bạn", text: "Ghi vào lịch trước khi lịch kín. Ghi luôn tên người lo tiệm hôm đó." },
    ],
  },
  faq: [
    { q: "Mới mở tiệm nail thì nên học gì trước?", a: "Học tính một bộ móng còn lại bao nhiêu sau mọi chi phí. Giá, lương và khuyến mãi đều dựa vào con số đó. Sau đó tới việc đưa lịch hẹn về một chỗ." },
    { q: "Chủ tiệm nail làm sao cho bớt mệt?", a: "Viết hết việc trong ngày ra, giao những việc lặp lại và sai thì sửa được. Trong câu chuyện, chị Thu bớt một tiếng rưỡi mỗi ngày. Khóa trước ngày nghỉ trong lịch cũng giúp nhiều." },
    { q: "Khóa Sổ tay chủ tiệm nên xem từ tập nào?", a: "Xem từ tập một nếu bạn có thời gian. Đang gấp thì dùng bảng trong bài, chọn dòng giống chuyện của tiệm mình nhất." },
    { q: "Chị Thu có phải người thật không?", a: "Không. Chị Thu, Linh, Vy và Hân là nhân vật minh họa, số tiền là ví dụ. Bạn thay bằng con số của tiệm mình trước khi quyết định." },
    { q: "Nên ghi sổ tay tiệm bằng giấy hay điện thoại?", a: "Cái nào bạn mở ra mỗi ngày thì dùng cái đó. Lịch hẹn, giá và thông tin khách nên để trong phần mềm cho cả tiệm cùng xem. Suy nghĩ riêng thì giấy là đủ." },
  ],
  related: ["nam-con-so-moi-tuan", "chu-tiem-giao-viec", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha"],
};

export default article;
