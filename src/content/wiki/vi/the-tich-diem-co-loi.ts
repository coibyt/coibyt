import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem-co-loi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "lam-5-tang-1-tiem-nail-loi-hay-lo",
  lesson: "the-tich-diem-co-loi",
  category: "salon",
  title: "Làm 5 tặng 1 ở tiệm nail: lời hay lỗ, và ba chỗ nên sửa trên thẻ tích điểm",
  metaTitle: "Làm 5 tặng 1 ở tiệm nail: lời hay lỗ?",
  metaDescription:
    "Làm 5 tặng 1 nghĩa là giảm gần 17% cho mọi khách quen. Cách tính cho tiệm của bạn, ba chỗ nên sửa trên thẻ tích điểm và câu trả lời khi khách hỏi thẻ cũ.",
  keyword: "làm 5 tặng 1",
  keywords: ["thẻ tích điểm tiệm nail có lời không", "chương trình khách quen tiệm nail", "tặng gì cho khách quen", "quà tặng khách làm nail", "tính phần trăm làm 5 tặng 1", "giữ khách quen tiệm nail"],
  excerpt: "Tiệm đông hơn mà tiền không thêm? Tính thử tấm thẻ làm 5 tặng 1, rồi đổi món quà để khách vẫn vui mà tiệm đỡ hụt.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-the-tich-diem-co-loi"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô chủ tiệm cầm tấm bảng trống, bên phải cô ngồi bấm máy tính",
  },
  takeaways: [
    "Làm 5 tặng 1 là thu 5 bộ cho 6 bộ, tức **giảm gần 17%** cho khách quen.",
    "Đổi bộ móng miễn phí thành **món nhỏ khách thích**: dưỡng tay hoặc vẽ một ngón.",
    "Ghi **hạn rõ ràng**, ví dụ 6 lần trong 6 tháng.",
    "**Ghi trên máy** thay cho thẻ giấy để khách khỏi lo mất thẻ.",
    "Ví dụ trong video: tiền quà mỗi khách giảm từ 400 nghìn xuống 60 nghìn.",
  ],
  intro: [
    "“Làm 5 tặng 1” là tấm thẻ tích điểm quen thuộc nhất ở tiệm nail. Dễ hiểu, dễ in, khách nghe là thích. Chị Thu cũng in một xấp như vậy. Ba tháng sau tiệm đông hơn thật, nhưng cuối tháng đếm lại thì tiền không thấy thêm.",
    "Bài viết này đi cùng bài học video “Thẻ làm 5 tặng 1: giữ khách hay mất lời?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Bảng so sánh, câu nói mẫu và cách chuyển từ thẻ cũ sang thẻ mới được viết thêm để bạn dùng.",
  ],
  sections: [
    {
      id: "lam-5-tang-1-la-giam-bao-nhieu",
      title: "Làm 5 tặng 1 thật ra là giảm bao nhiêu phần trăm",
      blocks: [
        { p: "Chị Thu bấm máy. Một bộ 400 nghìn, năm bộ thu hai triệu. Bộ thứ sáu tặng, trị giá 400 nghìn." },
        { img: { src: img("thu-2-trieu-tang-400k"), w: 900, h: 980, alt: "Khung hình video: thu 2 triệu, tặng 400K, ghi chú ví dụ minh họa", caption: "Năm bộ có tiền, bộ thứ sáu không." } },
        { p: "Sáu bộ móng theo bảng giá là 2,4 triệu, tiệm thu hai triệu. Lấy 400 nghìn chia 2,4 triệu ra gần 17%. Nhiều người tưởng là 20% vì lấy 1 chia 5, nhưng phải chia cho tổng số lần thợ ngồi làm, tức là 6." },
        { img: { src: img("giam-gan-17-phan-tram"), w: 900, h: 980, alt: "Khung hình video “Giảm cho khách quen”: con số lớn gần 17%", caption: "Một đợt giảm giá kéo dài quanh năm, cho đúng nhóm khách trả đều nhất." } },
        { p: "Con số này chưa hẳn là lỗ. Nó tùy mỗi bộ bạn còn lời bao nhiêu. Trong bài [lời của một bộ móng](lesson:loi-nhuan-mot-bo-mong), ví dụ một bộ 400 nghìn chỉ còn 60 nghìn cho chủ. Năm bộ như vậy là 300 nghìn tiền lời. Bộ thứ sáu vẫn tốn vật liệu, tốn công thợ, chiếm chỗ ngồi mà không thu đồng nào, và nó nuốt gần hết hoặc hơn cả phần lời đó." },
        { p: "Tính nhanh cho vài kiểu thẻ hay gặp:" },
        {
          table: {
            head: ["Kiểu thẻ", "Số lần trả tiền", "Tổng số lần làm", "Tương đương giảm"],
            rows: [
              ["Làm 4 tặng 1", "4", "5", "20%"],
              ["Làm 5 tặng 1", "5", "6", "gần 17%"],
              ["Làm 9 tặng 1", "9", "10", "10%"],
              ["Làm 10 tặng 1", "10", "11", "khoảng 9%"],
            ],
          },
        },
      ],
    },
    {
      id: "vi-sao-dong-ma-khong-them-tien",
      title: "Vì sao tiệm đông hơn mà tiền không thêm",
      blocks: [
        { p: "Có ba lý do thường đi chung với nhau. Bạn thử đối chiếu với tiệm mình:" },
        {
          ul: [
            "**Người có thẻ phần lớn là khách vốn đã đến đều.** Họ vẫn đến như cũ, chỉ khác là bộ thứ sáu không trả tiền.",
            "**Bộ miễn phí chiếm giờ đẹp.** Khách hay để dành bộ tặng cho chiều thứ Bảy, đúng lúc có khách trả đủ giá phải đi chỗ khác.",
            "**Thợ vẫn phải được trả công.** Bộ tặng không có tiền thu nhưng thợ vẫn ngồi làm. Nếu tiệm ăn chia phần trăm, hãy nói rõ với thợ từ đầu ai chịu bộ đó.",
          ],
        },
        { p: "Muốn biết chắc, tuần này bạn đếm một số: bao nhiêu bộ đã làm miễn phí trong tháng qua, và bao nhiêu bộ rơi vào giờ đông. Mười bộ tặng là 4 triệu theo bảng giá. Nếu các giờ đó vốn trống thì bạn mất ít hơn, chủ yếu là vật liệu và công thợ." },
      ],
    },
    {
      id: "ba-cho-nen-sua",
      title: "Ba chỗ chị Thu sửa trên thẻ",
      blocks: [
        { h3: "Một: tặng thứ nhỏ mà khách thích" },
        { p: "Dưỡng tay, hay vẽ một ngón. Món nhỏ làm nhanh, tốn ít, mà khách thấy được ngay trên tay mình. Hình vẽ một ngón còn được khách khoe, điều mà một bộ móng bình thường ít khi có." },
        { h3: "Hai: có hạn rõ ràng" },
        { img: { src: img("sau-lan-trong-sau-thang"), w: 900, h: 980, alt: "Khung hình video “Có hạn rõ ràng”: 6 lần trong 6 tháng", caption: "Khách làm mỗi tháng một lần là vừa kịp." } },
        { p: "Sáu lần trong sáu tháng hợp với khách đi đều mỗi tháng. Trước khi chọn số này, mở lịch ra xem khách quen của bạn bao lâu quay lại một lần. Khách năm tuần mới tới thì sáu lần mất khoảng bảy tháng, và hạn sáu tháng sẽ làm họ hụt hẫng. Hạn phải nói ngay lúc phát thẻ, đừng để khách biết lúc tới lấy quà. Quy định về hạn dùng thẻ và quà tặng khác nhau giữa các nước, bạn kiểm tra nơi mình ở trước khi in." },
        { h3: "Ba: ghi trên máy" },
        { p: "Chị Thu ghi theo số điện thoại. Khách khỏi lo mất thẻ, tiệm khỏi cãi nhau về con dấu. Làm bằng một bảng tính cũng được: tên, số điện thoại, ngày từng lần làm, ngày hết hạn, đã nhận quà chưa." },
      ],
    },
    {
      id: "mon-qua-cu-va-moi",
      title: "Món quà cũ và món quà mới: 400 nghìn và 60 nghìn",
      blocks: [
        { img: { src: img("tien-qua-truoc-va-bay-gio"), w: 900, h: 980, alt: "Khung hình video “Tiền quà mỗi khách”: trước là 400K, bây giờ là 60K, ghi chú ví dụ minh họa", caption: "Cùng một lời cảm ơn, tốn ít hơn nhiều." } },
        { p: "Chuyện gì xảy ra khi hai mươi khách quen cùng đầy thẻ?" },
        {
          table: {
            head: ["Cho 20 khách đầy thẻ", "Tặng một bộ móng", "Tặng món nhỏ"],
            rows: [
              ["Giá trị quà mỗi khách", "400 nghìn", "60 nghìn"],
              ["Tổng tiền quà", "8 triệu", "1,2 triệu"],
              ["Số lần khách trả đủ tiền", "5 lần, 2 triệu", "6 lần, 2,4 triệu"],
              ["Quà so với tổng trị giá khách nhận", "gần 17%", "khoảng 2,4%"],
            ],
          },
        },
        { p: "Dòng cuối tính như sau: 60 nghìn chia cho 2,46 triệu, là sáu bộ cộng món quà. Chênh lệch tiền quà là 6,8 triệu cho 20 khách. Nhưng đừng vội tính số đó là tiền lời: có khách sẽ thấy quà mới nhỏ hơn và ít háo hức hơn. Bạn theo dõi vài tháng rồi hãy kết luận." },
        { p: "Khách của chị Thu vẫn vui: “Lần sau chị được vẽ một ngón hả?” Câu nói đó cho thấy khách nhớ món quà, và có lý do để hẹn lần sau." },
      ],
    },
    {
      id: "doi-the-cu-sang-the-moi",
      title: "Đổi từ thẻ cũ sang thẻ mới mà khách không giận",
      blocks: [
        { p: "Thẻ đã phát là lời hứa. Khách đang có bốn dấu trên thẻ cũ thì cứ để họ làm xong và nhận đúng món ghi trên thẻ. Chỉ phát thẻ mới cho người bắt đầu từ hôm nay." },
        {
          table: {
            head: ["Khách nói", "Bạn có thể trả lời"],
            rows: [
              ["“Thẻ cũ chị còn dùng được không?”", "“Dạ được, thẻ cũ em giữ đúng như đã ghi. Xong thẻ này mình qua thẻ mới nha.”"],
              ["“Sao giờ không tặng nguyên bộ nữa?”", "“Em đổi qua món nhỏ để giữ giá cho chị. Lần thứ sáu chị chọn dưỡng tay hoặc vẽ một ngón.”"],
              ["“Chị quá hạn mất một tuần rồi.”", "“Lần này em vẫn tặng chị. Lần sau em nhắn trước khi gần hết hạn nha.”"],
              ["“Chị làm mất thẻ rồi.”", "“Chị đọc em số điện thoại, trong máy còn ghi đủ.”"],
            ],
          },
        },
        { p: "VaraaAi có [thẻ tích điểm miễn phí bằng mã QR](lesson:the-khach-quen): bạn chọn số dấu và tự viết phần thưởng, ví dụ “Vẽ một ngón”. Khách không cần cài ứng dụng, cũng không có thẻ giấy để mất. Nếu bạn thích giảm giá theo phần trăm, xem [thẻ tích điểm trong trang quản trị](lesson:the-tich-diem)." },
        { note: "Thẻ tích điểm chỉ giúp khi khách đã thích tiệm. Khách mới đến một lần rồi thôi thì nên xem trước bài [khách mới không quay lại](lesson:khach-moi-khong-quay-lai).", kind: "info", title: "Thẻ không thay được tay nghề" },
      ],
    },
  ],
  howTo: {
    title: "Sửa thẻ tích điểm của tiệm trong năm bước",
    id: "sua-the-tich-diem",
    after: "doi-the-cu-sang-the-moi",
    lead: "Mất khoảng một buổi tối, cần bảng giá và lịch hẹn vài tháng gần đây.",
    steps: [
      { name: "Tính thẻ đang dùng", text: "Lấy 1 chia cho tổng số lần làm, kể cả lần tặng. Đặt con số đó cạnh tiền lời thật của một bộ." },
      { name: "Chọn món quà nhỏ", text: "Hỏi vài khách quen thích gì. Cộng tiền vật liệu và thời gian của món đó." },
      { name: "Chọn hạn", text: "Xem khách quen bao lâu quay lại một lần, nhân với số lần cần tích, rồi chừa thêm vài tuần." },
      { name: "Chuyển sang ghi trên máy", text: "Nhập số dấu khách đang có, để không ai bị mất lần nào." },
      { name: "Báo cả tiệm", text: "Mọi thợ nói cùng một câu về quà và hạn. Sau ba tháng, đếm số khách đầy thẻ và tiền quà đã tặng." },
    ],
  },
  faq: [
    { q: "Làm 5 tặng 1 là giảm bao nhiêu phần trăm?", a: "Gần 17%. Khách nhận sáu bộ mà trả năm, nên lấy 1 chia 6. Nếu chia cho 5 sẽ ra 20% và sai." },
    { q: "Vậy có nên bỏ hẳn thẻ làm 5 tặng 1 không?", a: "Không nhất thiết. Nếu một bộ của bạn còn lời nhiều và tiệm có nhiều giờ trống, thẻ này vẫn có thể hợp. Bạn tính trước, và thử giới hạn bộ tặng vào ngày vắng." },
    { q: "Nên tặng gì cho khách quen tiệm nail?", a: "Món làm nhanh, tốn ít và khách nhìn thấy được. Trong video là dưỡng tay hoặc vẽ một ngón, tốn khoảng 60 nghìn theo ví dụ." },
    { q: "Hạn của thẻ tích điểm để bao lâu?", a: "Đủ cho một khách đi đều. Ví dụ trong video là 6 lần trong 6 tháng. Hạn ngắn quá thì khách bỏ cuộc. Nhớ kiểm tra quy định nơi bạn mở tiệm." },
    { q: "Thẻ giấy hay thẻ trên máy tốt hơn?", a: "Thẻ giấy rẻ và dễ bắt đầu, nhưng hay mất. Ghi trên máy thì khách không cần mang gì theo, và bạn đếm được có bao nhiêu người sắp được nhận quà." },
  ],
  related: ["the-tich-diem", "the-khach-quen", "loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai"],
};

export default article;
