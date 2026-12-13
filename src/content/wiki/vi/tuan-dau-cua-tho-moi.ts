import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tuan-dau-cua-tho-moi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "dao-tao-tho-nail-moi-tuan-dau",
  lesson: "tuan-dau-cua-tho-moi",
  category: "salon",
  title: "Đào tạo thợ nail mới: lịch năm ngày cho tuần đầu, mỗi ngày một việc chính",
  metaTitle: "Đào tạo thợ nail mới: lịch 5 ngày cho tuần đầu",
  metaDescription:
    "Đào tạo thợ nail mới không cần giáo án dài. Lịch năm ngày, mỗi ngày một việc chính, kèm giờ giấc mẫu, danh sách chỉ việc và câu hỏi cho buổi ngồi lại.",
  keyword: "đào tạo thợ nail mới",
  keywords: ["tuần đầu của thợ nail mới", "kèm thợ nail mới", "lịch tập việc cho thợ mới", "thợ mới nghỉ ngang", "checklist cho thợ nail mới", "hướng dẫn thợ mới trong tiệm nail"],
  excerpt: "Ngày đầu mà chỉ được bảo “ngồi đó nhìn”, thợ mới dễ nản. Một tờ lịch năm ngày, mỗi ngày một việc, giúp họ sáng nào cũng biết mình phải làm gì.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tuan-dau-cua-tho-moi"),
    alt: "Tranh minh họa: bên trái là cô thợ mới đeo băng đô vàng ôm tập hồ sơ, bên phải là chủ tiệm áo đỏ mận đang giới thiệu một người thợ",
  },
  takeaways: [
    "Viết lịch **trước khi** thợ mới tới, mỗi ngày một việc chính.",
    "Ngày một chỉ cần biết chỗ: khăn ở đâu, rửa dụng cụ ở đâu, mấy giờ ăn trưa.",
    "Chọn **một người kèm** cụ thể, đừng nói chung chung “hỏi ai cũng được”.",
    "Khi thợ mới tự làm khách, chừa thêm **30 phút** cho mỗi khách.",
    "Cuối tuần ngồi lại 15 phút: cái gì dễ, cái gì khó, tuần sau làm gì.",
  ],
  intro: [
    "Đào tạo thợ nail mới hay bị dời lại với cùng một lý do: hôm nay đông quá, để mai rảnh rồi chỉ. Mà tiệm đang thiếu người thì có ngày nào rảnh đâu, nên người mới cứ ngồi đó, tay để trên đùi, cố trông cho có vẻ bận.",
    "Bài này đi cùng bài học video “Tuần đầu của thợ nail mới: lịch 5 ngày, mỗi ngày một việc” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và Hân là nhân vật minh họa, giờ giấc trong bài là ví dụ. Danh sách chỉ việc và bảng giờ ngày bốn là phần viết thêm.",
  ],
  sections: [
    {
      id: "buoi-sang-bi-bo-quen",
      title: "Một buổi sáng bị bỏ quên",
      blocks: [
        { p: "Sáng Thứ Ba, Hân đi làm buổi đầu tiên. Tiệm đông, chị Thu chỉ kịp nói: “Em ngồi đó, nhìn mọi người làm nha.” Tới trưa, Hân còn chưa biết khăn sạch để ở đâu. Không ai ghét Hân cả, chỉ là không ai được giao việc chỉ cho Hân." },
        { p: "Linh kể với chị Thu: “Hồi mới vô, em cũng suýt nghỉ vì tuần đầu đó chị.” Chị Thu chưa từng nghe chuyện này. Thợ mới ít khi than. Họ chỉ về nhà, nghĩ lại một ngày thấy mình thừa, rồi tuần sau nhắn một câu xin nghỉ." },
        { p: "Thử tính công bạn đã bỏ ra để có người này: viết tin, trả lời tin nhắn, [phỏng vấn và cho làm thử](lesson:phong-van-tho-nail). Mất họ ở tuần đầu là làm lại từ đầu. So với vậy, một tờ giấy viết buổi tối thì rẻ." },
      ],
    },
    {
      id: "lich-nam-ngay",
      title: "Lịch năm ngày, mỗi ngày một việc chính",
      blocks: [
        { p: "Tối đó chị Thu ngồi viết. Tiệm nghỉ Chủ Nhật và Thứ Hai, nên năm ngày là từ Thứ Ba tới Thứ Bảy." },
        { img: { src: img("lich-nam-ngay"), w: 900, h: 980, alt: "Khung hình video lịch năm ngày: ngày 1 làm quen, ngày 2 ngồi cạnh Linh, ngày 3 bộ đơn giản, ngày 4 tự làm 3 khách, ngày 5 ngồi lại 15 phút", caption: "Cả tuần nằm gọn trong năm dòng." } },
        {
          table: {
            head: ["Ngày", "Việc chính", "Ai kèm", "Hết ngày, thợ mới phải"],
            rows: [
              ["1, Thứ Ba", "Làm quen tiệm", "Chủ tiệm, 20 phút đầu giờ", "Tự lấy được đồ, rửa được dụng cụ"],
              ["2, Thứ Tư", "Ngồi cạnh Linh", "Linh", "Chào và hỏi khách theo cách của tiệm"],
              ["3, Thứ Năm", "Làm bộ đơn giản", "Linh xem lại", "Xong một bộ, biết chỗ cần sửa"],
              ["4, Thứ Sáu", "Tự làm 3 khách", "Linh ở gần, không canh", "Làm trọn mà không cuống"],
              ["5, Thứ Bảy", "Ngồi lại 15 phút", "Chủ tiệm", "Biết tuần sau làm gì"],
            ],
          },
        },
        { p: "Cột cuối là phần thêm vào. Nó giúp bạn biết ngày hôm đó đã đủ chưa. Nếu ngày ba chưa xong một bộ cho ổn thì ngày bốn đừng vội giao ba khách, cứ lặp lại ngày ba." },
        { note: "Nếu Thứ Bảy là ngày đông nhất của tiệm, dời buổi ngồi lại sang lúc vừa đóng cửa hoặc sáng Thứ Ba. Dời thì được, bỏ luôn thì đừng.", kind: "tip", title: "Khi ngày năm quá đông" },
      ],
    },
    {
      id: "ngay-mot-va-hai",
      title: "Ngày một và ngày hai: biết chỗ, rồi biết người",
      blocks: [
        { h3: "Ngày một: làm quen" },
        { p: "Chỗ để đồ, cách rửa dụng cụ, giờ ăn trưa. Nghe nhỏ, nhưng đây là những câu người mới ngại hỏi nhất khi ai cũng đang có khách." },
        { img: { src: img("ngay-mot-lam-quen"), w: 900, h: 980, alt: "Khung hình video ngày một, Làm quen: chỗ để đồ, rửa dụng cụ, giờ ăn trưa", caption: "Ngày một không cần làm móng, cần biết chỗ." } },
        { p: "Đi một vòng với danh sách này, chừng 20 phút:" },
        { ul: [
          "Khăn sạch, khăn dơ, găng tay, bông, giấy để ở đâu.",
          "Dụng cụ dùng xong bỏ vào đâu, rửa và khử trùng mấy bước, ai lấy ra.",
          "Nhà vệ sinh, chỗ để túi xách, chỗ ăn trưa, giờ nghỉ.",
          "Mật khẩu wifi, cách xem lịch, điện thoại tiệm reo thì ai nghe.",
          "Cắt trúng da hoặc khách khó chịu thì gọi ai, hộp y tế ở đâu.",
          "Tên từng người trong tiệm, và tên người kèm mình tuần này.",
        ] },
        { h3: "Ngày hai: ngồi cạnh Linh" },
        { p: "Lần này cũng là ngồi nhìn, nhưng có chủ đích: xem cách chào khách, cách hỏi khách. Giao cho Hân một việc nhỏ là ghi lại ba câu Linh hay hỏi trước khi làm. Cuối ngày hai chị em đọc lại với nhau năm phút. Khách thì được giới thiệu: “Đây là Hân, thợ mới của tiệm em.”" },
      ],
    },
    {
      id: "ngay-ba-va-bon",
      title: "Ngày ba và ngày bốn: bộ đầu tiên, rồi ba khách",
      blocks: [
        { p: "Ngày ba, Hân làm một bộ đơn giản, Linh xem lại trước khi khách về. Khách yên tâm, còn Hân được góp ý lúc bộ móng vẫn nằm trước mắt. Chọn một khách dễ tính và nói trước với họ là sẽ có người xem lại." },
        { p: "Ngày bốn, Hân tự làm ba khách. Chị Thu chừa thêm 30 phút cho mỗi khách, để khỏi cuống. Ba khách là thêm 90 phút trong ngày. Nếu bộ đó bình thường tiệm làm 90 phút thì xếp cho Hân 120 phút:" },
        { img: { src: img("ngay-bon-ba-khach"), w: 900, h: 980, alt: "Khung hình video ngày bốn: tự làm 3 khách, mỗi khách thêm 30 phút", caption: "Ba khách thôi, và khách nào cũng có giờ dư." } },
        {
          table: {
            head: ["Giờ (ví dụ)", "Việc"],
            rows: [
              ["9h00 đến 11h00", "Khách 1"],
              ["11h00 đến 12h00", "Dọn bàn, ăn trưa"],
              ["12h00 đến 14h00", "Khách 2"],
              ["14h00 đến 14h30", "Nghỉ, soạn đồ"],
              ["14h30 đến 16h30", "Khách 3"],
              ["16h30 đến 18h00", "Dọn dẹp, xem Linh làm, hỏi những chỗ còn kẹt"],
            ],
          },
        },
        { p: "Bạn mất chỗ cho khoảng một khách so với xếp kín. Đổi lại, Hân không phải chạy, khách sau không phải chờ. Trên VaraaAi mỗi thợ có một cột riêng trong [lịch hẹn của tiệm](lesson:lich-hen), nên bạn tự thêm lịch cho Hân theo giờ rộng như trên mà không đụng tới lịch của người khác." },
        { note: "Tuần tập việc vẫn là đi làm. Lương trong thời gian tập, thử việc và hợp đồng mỗi nước quy định khác nhau, nên thống nhất và ghi ra giấy trước ngày đầu. Chưa chắc thì hỏi kế toán hoặc cơ quan lao động.", kind: "info", title: "Lương tuần đầu" },
      ],
    },
    {
      id: "ngay-nam-ngoi-lai",
      title: "Ngày năm: ngồi lại 15 phút",
      blocks: [
        { p: "Ba câu hỏi: cái gì dễ, cái gì khó, tuần sau làm gì. Bạn hỏi rồi im lặng chờ. Người mới thường nói “dạ ổn hết” trước, rồi mới tới chuyện thật." },
        { img: { src: img("ngay-nam-ngoi-lai"), w: 900, h: 980, alt: "Khung hình video ngày năm, Ngồi lại 15 phút: cái gì dễ, cái gì khó? Tuần sau làm gì?", caption: "Ba câu hỏi, mười lăm phút, hai ly nước." } },
        { p: "Nếu họ vẫn ngại, đổi câu hỏi cho cụ thể: “Hôm qua khách thứ hai, lúc nào em thấy run nhất?” Rồi nói một điều bạn thấy họ làm tốt, có chi tiết: “Chị thấy em hỏi khách dài ngắn trước khi dũa, chị thích vậy.”" },
        { p: "Cuối tuần đó Hân hỏi: “Tuần sau, em làm bốn khách được không chị?” Trong câu chuyện thì đó là lúc chị Thu biết tờ lịch có ích. Ở tiệm bạn có thể là tuần sau vẫn ba khách. Không sao, miễn hai bên cùng biết con số đó và biết khi nào tăng. Khi tăng, nhớ [chia khách theo luật chung](lesson:chia-khach-cho-tho) để người mới không phải ngồi chờ." },
      ],
    },
  ],
  howTo: {
    title: "Chuẩn bị trong một buổi tối",
    id: "chuan-bi-tuan-dau",
    after: "ngay-nam-ngoi-lai",
    lead: "Làm năm việc này trước khi thợ mới bước vào cửa.",
    steps: [
      { name: "Kẻ năm dòng", text: "Mỗi ngày một việc chính, dùng bảng ở trên rồi sửa theo ngày mở cửa của tiệm." },
      { name: "Nhờ người kèm", text: "Hỏi trước chứ đừng giao ngang. Bớt cho họ một khách ngày hai và ngày ba, có phụ cấp thì nói rõ." },
      { name: "Giữ chỗ trên lịch", text: "Xếp sẵn bộ đơn giản cho ngày ba và ba khách giờ rộng cho ngày bốn." },
      { name: "Báo cho cả tiệm", text: "“Thứ Ba có Hân vô làm. Tuần này Linh kèm, ai rảnh thì chỉ thêm giùm chị.”" },
      { name: "In cho thợ mới một tờ", text: "Đưa lịch cho họ ngay sáng đầu tiên, kèm số điện thoại của bạn và của người kèm." },
    ],
  },
  faq: [
    { q: "Tuần đầu nên cho thợ nail mới làm gì?", a: "Ngày một làm quen chỗ để đồ và cách rửa dụng cụ. Ngày hai ngồi cạnh thợ lâu năm. Ngày ba làm bộ đơn giản có người xem lại. Ngày bốn tự làm ba khách, mỗi khách thêm 30 phút. Ngày năm ngồi lại 15 phút." },
    { q: "Thợ mới đã có kinh nghiệm thì có cần lịch này không?", a: "Vẫn cần, nhưng đi nhanh hơn. Ngày một và ngày năm giữ nguyên vì tiệm nào cũng có cách riêng. Ngày hai có thể rút còn một buổi." },
    { q: "Tiệm chỉ có hai người, lấy ai kèm?", a: "Chủ tiệm tự kèm, và nhận ít khách hơn trong ngày hai, ngày ba. Nếu không bớt được khách nào, hãy dời ngày bắt đầu sang một tuần vắng hơn." },
    { q: "Có nên để thợ mới nhận khách đặt online ngay không?", a: "Tuần đầu nên tự xếp khách cho họ. Khi họ vững, bạn mở từng dịch vụ một trong phần [nhân viên](lesson:nhan-vien), bắt đầu từ bộ đơn giản." },
    { q: "Thợ mới làm khách không ưng trong tuần đầu thì xử lý sao?", a: "Người kèm ra xem và sửa ngay, chủ tiệm xin lỗi khách. Góp ý với thợ mới sau khi khách về, ở chỗ riêng, nói về bộ móng chứ đừng nói về con người." },
  ],
  related: ["phong-van-tho-nail", "tho-lam-dep-ma-cham", "chia-khach-cho-tho", "nhan-vien"],
};

export default article;
