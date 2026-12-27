import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-toc-va-mong-cung-buoi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-toc-va-lam-mong-cung-luc-xep-lich",
  lesson: "lam-toc-va-mong-cung-buoi",
  category: "salon",
  title: "Làm tóc và làm móng cùng lúc: cách xếp lịch hai thợ để khách về đúng giờ",
  metaTitle: "Làm tóc và làm móng cùng lúc: cách xếp lịch hai thợ",
  metaDescription:
    "Làm tóc và làm móng cùng lúc: tìm khúc khách ngồi chờ màu, đặt hai lịch cho một khách, tóc được ưu tiên. Ví dụ hai giờ tới, bốn giờ về, nhanh hơn 40 phút.",
  keyword: "làm tóc và làm móng cùng lúc",
  keywords: ["xếp lịch hai thợ một khách", "nhuộm tóc và sơn gel cùng buổi", "lịch hẹn tiệm tóc và nail", "rút ngắn thời gian chờ ở salon", "đặt lịch nhiều dịch vụ"],
  excerpt: "Khách tới hai giờ, bốn giờ phải về. Làm lần lượt thì bốn giờ bốn mươi mới xong. Chị Thu tìm ra bốn mươi phút khách chỉ ngồi chờ màu.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lam-toc-va-mong-cung-buoi"),
    alt: "Tranh minh họa: bên trái khách ngồi ghế làm tóc, thợ tóc bôi màu trong khi thợ nail làm móng cho khách, bên phải chủ tiệm cầm điện thoại",
  },
  takeaways: [
    "Tìm **khúc khách chỉ ngồi chờ**. Trong ví dụ là bốn mươi phút ủ màu.",
    "Đặt **hai lịch cho một khách**, mỗi thợ một lịch, đúng phần giờ của mình.",
    "**Tóc được ưu tiên.** Hết giờ ủ là đi gội, móng dừng lại chờ.",
    "Một người lo cả buổi: canh đồng hồ và báo cho người kia.",
    "Thời gian ủ màu theo hướng dẫn của hãng thuốc. Đừng kéo dài hay rút ngắn để kịp bộ móng.",
  ],
  intro: [
    "Làm tóc và làm móng cùng lúc là điều khách bận rộn rất thích. Khách nhắn cho chị Thu: “Em nhuộm tóc, làm móng luôn. Bốn giờ em phải về.” Hai giờ khách tới. Tuấn làm tóc xong mới tới lượt móng, và bốn giờ bốn mươi khách mới ra khỏi cửa, trễ bốn mươi phút.",
    "Bài viết này đi cùng bài học video “Nhuộm tóc và làm móng cùng buổi: xếp lịch sao?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, giờ giấc là ví dụ. Bảng các cặp dịch vụ, phần chuẩn bị chỗ ngồi và tin nhắn mẫu là phần viết thêm.",
  ],
  sections: [
    {
      id: "lam-lan-luot",
      title: "Làm lần lượt thì mất bao lâu?",
      blocks: [
        { img: { src: img("lam-lan-luot-4-gio-40"), w: 900, h: 980, alt: "Khung hình video “Làm lần lượt”: nhuộm tóc bắt đầu 2 giờ mất 2 tiếng, sơn gel sau khi xong tóc 40 phút, khách ra về 4 giờ 40 trong khi cần về lúc 4 giờ; ghi chú ví dụ minh họa", caption: "Hai tiếng cộng bốn mươi phút, khách trễ việc." } },
        { p: "Nhuộm tóc hai tiếng, sơn gel bốn mươi phút, cộng lại là hai tiếng bốn mươi. Tới lúc hai giờ thì bốn giờ bốn mươi mới xong. Không ai làm chậm cả. Chỉ là hai việc nối đuôi nhau." },
        { p: "Chị Thu nhìn lại buổi nhuộm và chia nó ra ba khúc: bôi màu bốn mươi phút, ủ màu bốn mươi phút, gội và sấy bốn mươi phút. Ở khúc giữa, khách chỉ ngồi lướt điện thoại. Hai tay rảnh, đầu thì không được đụng tới." },
        { p: "Bạn thử làm vậy với từng món của tiệm mình. Viết tên món, chia thành khúc, rồi đánh dấu khúc nào khách ngồi yên mà thợ không đụng vào." },
      ],
    },
    {
      id: "dat-hai-tho",
      title: "Hai lịch cho một người khách",
      blocks: [
        { img: { src: img("dat-hai-tho-mot-khach"), w: 900, h: 980, alt: "Khung hình video việc thứ hai: “Đặt hai thợ. 2 lịch, 1 khách”", caption: "Mỗi thợ thấy đúng phần giờ của mình." } },
        { p: "Nếu chỉ ghi “nhuộm tóc” vào lịch của Tuấn rồi dặn miệng Hân, thì tới hai giờ bốn mươi Hân đang bận khách khác. Vì vậy cần hai lịch: một cho Tuấn từ hai giờ tới bốn giờ, một cho Hân từ hai giờ bốn mươi tới ba giờ hai mươi. Cùng tên khách, cùng số điện thoại." },
        { p: "Trên VaraaAi, [trang lịch hẹn](lesson:lich-hen) cho mỗi nhân viên một cột. Bạn nhấn giữ ô trống ở cột của từng người để thêm lịch, nhìn hai ô nằm lệch nhau là thấy ngay có khớp không. Phần ghi chú của mỗi lịch nên viết một dòng, ví dụ “làm móng trong lúc ủ màu, cùng khách với Tuấn”." },
        { p: "Khách đặt online cho hai món thì tiệm nên gọi hoặc nhắn lại để tự xếp hai lịch. Khách không biết khúc nào là khúc chờ, bạn thì biết." },
      ],
    },
    {
      id: "toc-duoc-uu-tien",
      title: "Tóc được ưu tiên, và một người canh giờ",
      blocks: [
        { img: { src: img("bon-muoi-phut-cho-mau"), w: 900, h: 980, alt: "Khung hình video: “40 phút chỉ ngồi chờ màu”, ghi chú ví dụ minh họa", caption: "Khúc này là chỗ để làm móng." } },
        { p: "Màu tóc không chờ ai. Hết giờ ủ theo hướng dẫn của hãng là đi gội, dù móng còn hai ngón chưa sơn. Móng dừng được vài phút, còn thuốc trên tóc thì không nên để thêm. Nói trước với khách điều này để khách khỏi ngạc nhiên." },
        { p: "Trong video, Hân là người lo cả buổi. Hân canh đồng hồ và báo cho Tuấn khi gần tới giờ. Tuấn vẫn là người quyết định lúc nào gội, vì anh nhìn được màu. Người canh giờ chỉ lo để không ai quên." },
        { note: "Thời gian ủ ghi trên hộp thuốc và do thợ tóc theo dõi. Đừng kéo dài cho kịp xong móng, cũng đừng gội sớm vì khách vội. Ví dụ bốn mươi phút ở đây không dùng được cho mọi loại thuốc.", kind: "warn", title: "Giờ ủ màu theo hãng thuốc" },
        { p: "Nếu móng chưa xong khi tới giờ gội, có hai cách: làm nốt trong lúc sấy nếu khách ngồi yên được, hoặc hẹn khách ngồi thêm vài phút. Đừng vội mà bớt thời gian hong đèn của gel, vì hong chưa đủ dễ làm bong móng và gây kích ứng da." },
      ],
    },
    {
      id: "lich-moi",
      title: "Lịch mới: tới hai giờ, về đúng bốn giờ",
      blocks: [
        { img: { src: img("lich-moi-ve-dung-4-gio"), w: 900, h: 980, alt: "Khung hình video “Lịch mới, 1 buổi”: 2 giờ Tuấn bôi màu 40 phút, 2 giờ 40 ủ màu và sơn gel 40 phút, 3 giờ 20 Tuấn gội và sấy 40 phút, 4 giờ khách ra về đúng giờ; ghi chú ví dụ minh họa", caption: "Ba khúc bốn mươi phút, vừa đúng hai tiếng." } },
        {
          table: {
            head: ["Giờ", "Tuấn", "Hân", "Khách"],
            rows: [
              ["2 giờ", "Bôi màu", "Làm khách khác", "Ngồi ghế tóc"],
              ["2 giờ 40", "Dọn dẹp, xem màu", "Sơn gel", "Ủ màu, làm móng"],
              ["3 giờ 20", "Gội và sấy", "Làm khách khác", "Gội, sấy"],
              ["4 giờ", "Ghế trống", "Làm khách khác", "Ra về"],
            ],
          },
        },
        { p: "Khách về sớm hơn bốn mươi phút. Hân vẫn làm đúng bốn mươi phút, Tuấn vẫn đúng hai tiếng, nên tiền công không đổi. Cái được là khách không phải ngồi thêm. Nếu mỗi tuần có năm khách như vậy thì các khách đó bớt tổng cộng 5 nhân 40, tức 200 phút ngồi ở tiệm." },
        { p: "Lịch này khít quá thì cũng dễ bể. Khách tới trễ mười phút là lệch hết. Nên chừa cho Hân năm tới mười phút trước khi nhận khách kế. Khách hay trễ thì xem bài [khách trễ hẹn](lesson:khach-tre-hen)." },
      ],
    },
    {
      id: "cap-nao-ghep-duoc",
      title: "Món nào ghép được, món nào không?",
      blocks: [
        { p: "Quy tắc: ghép khi một bên để tay khách rảnh và khách ngồi yên. Bảng này là gợi ý, bạn hỏi thợ của mình trước:" },
        {
          table: {
            head: ["Cặp dịch vụ", "Ghép được không", "Lưu ý"],
            rows: [
              ["Ủ màu và sơn gel tay", "Được", "Khúc ủ phải dài hơn thời gian làm móng"],
              ["Ủ màu và làm móng chân", "Tùy chỗ ngồi", "Khách phải với tới bồn gội kịp lúc"],
              ["Cắt tóc và sơn tay", "Khó", "Khách phải ngồi thẳng, tóc rơi vào sơn"],
              ["Nối mi và làm móng tay", "Hỏi thợ mi trước", "Khách phải nằm yên, bàn đừng bị rung"],
              ["Gội đầu và làm móng", "Không", "Khách ngả người, tay ướt"],
            ],
          },
        },
        { p: "Khúc chờ ngắn hơn bộ móng thì tính lại. Ví dụ ủ màu ba mươi phút mà sơn gel bốn mươi thì thiếu mười phút. Lúc đó chọn món tay nhanh hơn, hoặc làm phần dũa và da trước khi bôi màu." },
        { p: "Chỗ ngồi cũng phải chuẩn bị. Cần một bàn nhỏ có bánh xe, đèn gel để gần ổ cắm, khăn che tay cho khách, và dây điện không vắt ngang lối đi. Thuốc nhuộm, sơn gel và bụi dũa cùng một góc thì phải thoáng khí, làm theo tờ an toàn của từng sản phẩm. Cách sắp ghế có ở bài [xếp chỗ làm trong tiệm](lesson:xep-cho-lam-trong-tiem)." },
      ],
    },
    {
      id: "tin-nhan-mau",
      title: "Câu trả lời khi khách hỏi làm hai món",
      blocks: [
        { p: "Khách hỏi giờ về, nên trả lời bằng giờ về. Nói luôn là có hai người làm để khách không bất ngờ:" },
        { note: "“Dạ được chị. Chị tới 2 giờ nha, anh Tuấn nhuộm tóc, lúc chờ màu thì Hân sơn gel cho chị luôn. Khoảng 4 giờ là xong. Tới giờ gội thì mình gội trước, móng làm tiếp sau chị nhé.”", kind: "tip", title: "Tin nhắn chép được" },
        { p: "Lần đầu khách làm màu ở tiệm thì hỏi thêm: đã từng bị ngứa hay nổi mẩn vì thuốc nhuộm chưa? Câu này hỏi trước ngày hẹn, đừng để khách ngồi xuống ghế rồi mới hỏi." },
      ],
    },
  ],
  howTo: {
    title: "Xếp một buổi hai dịch vụ",
    id: "xep-buoi-hai-dich-vu",
    after: "tin-nhan-mau",
    lead: "Làm trên giấy trước, rồi mới bấm vào lịch.",
    steps: [
      { name: "Hỏi giờ khách phải về", text: "Tính ngược từ giờ đó. Không kịp thì nói ngay và đề nghị ngày khác." },
      { name: "Chia món chính thành khúc", text: "Ghi từng khúc mất bao nhiêu phút, đánh dấu khúc khách ngồi chờ." },
      { name: "Đặt món thứ hai vào khúc chờ", text: "Món thứ hai phải ngắn hơn hoặc bằng khúc đó. Dài hơn thì đổi món." },
      { name: "Thêm hai lịch", text: "Mỗi thợ một lịch, cùng tên khách, ghi chú rõ ai làm cùng ai." },
      { name: "Chọn người canh giờ", text: "Người đó đặt chuông, báo trước năm phút và nói chuyện với khách nếu có gì đổi." },
    ],
  },
  faq: [
    { q: "Vừa nhuộm tóc vừa làm móng có được không?", a: "Được, nếu làm móng đúng lúc khách ngồi ủ màu và tiệm thoáng khí. Hết giờ ủ theo hướng dẫn của hãng thì phải đi gội, kể cả khi móng chưa xong." },
    { q: "Nhuộm tóc và sơn gel mất bao lâu?", a: "Trong ví dụ, làm lần lượt là hai tiếng bốn mươi, ghép lại là hai tiếng. Tóc dài, tóc cần tẩy hay mẫu móng khó thì lâu hơn, nên hỏi thợ trước khi hứa với khách." },
    { q: "Làm hai dịch vụ cùng lúc có nên bớt giá không?", a: "Không bắt buộc. Hai thợ vẫn làm đủ thời gian của mình, nên tiền công không giảm. Nếu muốn có giá combo, hãy cộng chi phí từng món trước." },
    { q: "Hai thợ cùng làm một khách thì chia tiền thế nào?", a: "Đơn giản nhất là ai làm món nào tính món đó, vì mỗi người có lịch riêng. Nên thống nhất cả chuyện tiền tip trước để khỏi hiểu lầm." },
    { q: "Khách tới trễ thì làm sao?", a: "Giữ phần tóc trước, vì phần này dài và cần đúng giờ. Móng thì rút gọn món hoặc hẹn hôm khác. Nói với khách ngay lúc khách tới, đừng để tới cuối buổi." },
  ],
  related: ["lich-hen", "xep-cho-lam-trong-tiem", "khach-tre-hen", "combo-van-co-loi"],
};

export default article;
