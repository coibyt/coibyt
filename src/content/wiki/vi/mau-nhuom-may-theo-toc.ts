import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-nhuom-may-theo-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mau-nhuom-chan-may-theo-mau-toc",
  lesson: "mau-nhuom-may-theo-toc",
  category: "tips",
  title: "Màu nhuộm chân mày theo màu tóc: tóc đen, nâu, tẩy sáng hợp màu nào",
  metaTitle: "Màu nhuộm chân mày theo màu tóc: đen, nâu, tẩy sáng",
  metaDescription:
    "Chọn màu nhuộm chân mày theo màu tóc: tóc đen hợp nâu đậm, tóc nâu hợp nâu trung tính hoặc nâu tro, tóc tẩy hợp nâu taupe. Màu nên tránh và quy tắc nhanh.",
  keyword: "màu nhuộm chân mày",
  keywords: ["nhuộm mày màu gì hợp tóc đen", "màu chân mày cho tóc nâu", "màu mày cho tóc tẩy sáng", "nhuộm mày nâu tro", "nhuộm mày đen có dữ không", "brow tint màu nào đẹp"],
  excerpt: "Nhuộm mày sai màu là gương mặt trông dữ hoặc nhạt hẳn đi. Bài viết gợi ý màu mày cho tóc đen, tóc nâu và tóc tẩy sáng, cùng một quy tắc nhanh dễ nhớ.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-co-gai-toc-den-nau-tay-sang-voi-may-hop-mau"),
    alt: "Ba cô gái đứng sát nhau trên nền xám: tóc đen, tóc nâu hạt dẻ và tóc bạch kim, mỗi người có hàng mày được tạo dáng và nhuộm màu hài hòa với tóc",
  },
  takeaways: [
    "**Tóc đen:** mày nâu đậm hoặc nâu tro đậm, nhạt hơn tóc một chút. Tránh đen tuyền vì gương mặt dễ trông dữ.",
    "**Tóc nâu:** nâu trung tính hoặc nâu tro, gần màu tóc. Tránh nâu đỏ nếu tóc không có ánh đỏ.",
    "**Tóc tẩy sáng:** nâu taupe hoặc xám tro sáng, đậm hơn tóc một đến hai tông. Tránh màu quá đậm, quá ấm.",
    "Quy tắc nhanh: tóc tối thì mày nhạt hơn tóc một chút, tóc sáng thì mày đậm hơn tóc một chút.",
    "Thuốc nhuộm là hóa chất dùng sát mắt: thử phản ứng theo hướng dẫn của hãng trước lần đầu.",
  ],
  intro: [
    "Màu nhuộm chân mày đẹp là màu mà người khác không để ý tới, chỉ thấy gương mặt bạn hài hòa và rõ nét hơn. Nhuộm sai màu thì ngược lại: mày quá đậm làm gương mặt trông dữ, mày quá nhạt làm cả khuôn mặt nhạt nhòa. Cách chọn dễ nhất là nhìn vào màu tóc.",
    "Bài viết đi theo bài học “Màu nhuộm mày theo màu tóc: đen, nâu, tẩy sáng” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách từ salon Moja Beauty ở Helsinki. Đọc xong, bạn sẽ biết nên hỏi thợ màu nào, màu nào nên tránh và vì sao.",
  ],
  sections: [
    {
      id: "vi-sao-mau-may-quan-trong",
      title: "Vì sao màu mày phải đi theo màu tóc",
      blocks: [
        { p: "Chân mày đóng khung cho đôi mắt và là một trong những thứ người ta nhìn đầu tiên trên gương mặt. Khi màu mày và màu tóc lệch nhau quá xa, mắt người nhìn bị kéo về hàng mày, và gương mặt trông gắt hoặc thiếu sức sống." },
        { p: "Thuốc nhuộm mày tô màu lên từng sợi mày có sẵn, nên kết quả còn tùy độ dày và màu gốc của sợi mày. Đó là lý do thợ nhìn cả mày, tóc và làn da của bạn chứ không chỉ chọn theo bảng màu." },
        { note: "Ngay sau khi nhuộm, màu thường trông đậm hơn một chút vì thuốc còn bám nhẹ trên da quanh mày. Phần ấy phai đi trong vài ngày, còn màu trên sợi mày giữ lâu hơn. Đừng vội đánh giá màu trong ngày đầu.", kind: "info", title: "Ngày đầu trông đậm hơn" },
      ],
    },
    {
      id: "mau-may-theo-mau-toc",
      title: "Màu nhuộm chân mày theo từng màu tóc",
      blocks: [
        {
          table: {
            head: ["Màu tóc", "Màu mày hợp", "Nên tránh"],
            rows: [
              ["Tóc đen", "Nâu đậm, nâu tro đậm, nhạt hơn tóc một chút", "Đen tuyền: gương mặt dễ trông dữ"],
              ["Tóc nâu", "Nâu trung tính hoặc nâu tro, gần màu tóc", "Nâu đỏ, nếu tóc không có ánh đỏ"],
              ["Tóc tẩy sáng", "Nâu taupe hoặc xám tro sáng, đậm hơn tóc 1–2 tông", "Màu quá đậm, quá ấm: mày tách khỏi gương mặt"],
            ],
          },
        },
        { h3: "Tóc đen: nâu đậm, không phải đen tuyền" },
        { p: "Tóc đen hợp mày nâu đậm, nhạt hơn tóc một chút. Nghe có vẻ ngược, vì ai cũng nghĩ tóc đen thì mày đen. Nhưng mày đen tuyền là một khối màu rất nặng ngay trên mắt, dễ làm gương mặt trông dữ và cứng. Nâu đậm hay nâu tro đậm vẫn rõ nét, chỉ mềm hơn." },
        { img: { src: img("toc-den-may-nhuom-nau-dam"), alt: "Phụ nữ khoảng ba mươi tuổi tóc đen thẳng, da sáng, hàng mày được nhuộm nâu đậm, mềm hơn màu tóc, trên nền xám", caption: "Tóc đen, mày nâu đậm: rõ nét mà không gắt." } },
        { h3: "Tóc nâu: nâu trung tính hoặc nâu tro" },
        { p: "Với tóc nâu, màu mày gần màu tóc là đẹp nhất: nâu trung tính hoặc nâu tro. Bài học lưu ý tránh nâu đỏ nếu tóc bạn không có ánh đỏ. Ánh đỏ ở mày mà không có ở tóc sẽ trông lạc tông, nhất là dưới ánh sáng ban ngày." },
        { img: { src: img("toc-nau-may-nau-trung-tinh"), alt: "Phụ nữ trẻ tóc nâu hạt dẻ gợn sóng, hàng mày được nhuộm nâu trung tính gần với màu tóc, trên nền xám", caption: "Tóc nâu, mày nâu trung tính gần màu tóc." } },
        { h3: "Tóc tẩy sáng: nâu taupe hoặc xám tro sáng" },
        { p: "Tóc tẩy sáng hay tóc vàng bạch kim hợp nâu taupe hoặc xám tro sáng, đậm hơn tóc một đến hai tông. Mày nhạt hẳn như tóc thì gần như biến mất trên gương mặt. Nhưng mày quá đậm, quá ấm thì tách khỏi gương mặt, trông như được vẽ thêm vào." },
        { img: { src: img("toc-tay-sang-may-nau-taupe"), alt: "Cô gái tóc bạch kim da rất sáng, hàng mày được nhuộm nâu taupe nhạt, đậm hơn tóc một chút, trên nền xám", caption: "Tóc tẩy sáng, mày nâu taupe nhạt, đậm hơn tóc một đến hai tông." } },
      ],
    },
    {
      id: "quy-tac-nhanh",
      title: "Quy tắc nhanh và vài trường hợp đặc biệt",
      blocks: [
        { p: "Quy tắc trong bài học dễ nhớ: **tóc tối thì mày nhạt hơn tóc một chút, tóc sáng thì mày đậm hơn tóc một chút.** Với những trường hợp không nằm gọn trong ba nhóm, vài điều nên nói với thợ:" },
        {
          ul: [
            "**Tóc nhuộm, chân tóc mọc ra khác màu:** nói rõ bạn định giữ màu tóc hiện tại hay để về màu tự nhiên, vì màu mày nên hợp với màu tóc bạn sẽ có trong vài tuần tới.",
            "**Mày có sợi bạc:** thuốc nhuộm giúp sợi bạc hòa vào hàng mày; thợ có thể chọn màu sáng hơn một chút cho kết quả mềm.",
            "**Tóc đỏ hoặc nâu đỏ tự nhiên:** đây là lúc nâu ấm, nâu đỏ nhẹ có thể hợp, vì nó đi theo ánh đỏ của tóc.",
            "**Bạn muốn mày nổi hơn hay tự nhiên hơn:** thợ có thể chỉnh lên xuống nửa tông trong cùng một nhóm màu.",
          ],
        },
        { p: "Nhuộm mày thường đi cùng tạo dáng mày, và nhiều người làm cùng brow lamination. Bài [brow lamination, nhuộm mày hay phun xăm](lesson:brow-lami-tint-phun) so sánh ba cách, còn bài [giữ nếp mày lamination](lesson:giu-nep-brow-lamination) nói về chăm sóc sau đó." },
      ],
    },
    {
      id: "an-toan-khi-nhuom-may",
      title: "An toàn khi nhuộm mày",
      blocks: [
        { p: "Thuốc nhuộm mày là hóa chất dùng rất gần mắt, nên vài nguyên tắc không thể bỏ qua:" },
        {
          ol: [
            "Thử phản ứng trước lần nhuộm đầu tiên, hoặc khi đổi loại thuốc, theo hướng dẫn của hãng. Nếu chỗ thử đỏ, ngứa, sưng hay rát thì không nhuộm.",
            "Chỉ dùng thuốc nhuộm dành riêng cho mi và mày. Thuốc nhuộm tóc không dùng cho vùng quanh mắt.",
            "Báo thợ nếu da quanh mày đang kích ứng, có vết thương, hoặc bạn từng phản ứng với thuốc nhuộm.",
          ],
        },
        { note: "Nếu sau khi nhuộm da quanh mày hay quanh mắt đỏ, sưng, ngứa nhiều hoặc rát, hãy rửa sạch bằng nước và đi khám bác sĩ. Đọc thêm về dấu hiệu dị ứng trong bài [dị ứng sơn gel, keo nối mi, thuốc nhuộm](lesson:di-ung-hoa-chat).", kind: "warn", title: "Khi có phản ứng" },
        { p: "Chưa chắc màu nào hợp với bạn? Ở Moja Beauty, thợ xem màu tóc, màu mày và làn da rồi gợi ý màu nhuộm, cùng với tạo dáng mày. Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  faq: [
    {
      q: "Tóc đen nên nhuộm mày màu gì?",
      a: "Tóc đen hợp mày nâu đậm hoặc nâu tro đậm, nhạt hơn tóc một chút. Mày đen tuyền dễ làm gương mặt trông dữ và cứng.",
    },
    {
      q: "Tóc nâu nhuộm mày màu nào đẹp?",
      a: "Nâu trung tính hoặc nâu tro, gần với màu tóc. Nên tránh nâu đỏ nếu tóc bạn không có ánh đỏ, vì mày sẽ trông lạc tông.",
    },
    {
      q: "Tóc tẩy sáng, tóc bạch kim nên nhuộm mày màu gì?",
      a: "Nâu taupe hoặc xám tro sáng, đậm hơn tóc một đến hai tông. Màu quá đậm hoặc quá ấm làm hàng mày tách khỏi gương mặt.",
    },
    {
      q: "Có quy tắc nào dễ nhớ để chọn màu mày không?",
      a: "Có: tóc tối thì mày nhạt hơn tóc một chút, tóc sáng thì mày đậm hơn tóc một chút.",
    },
    {
      q: "Có cần thử dị ứng trước khi nhuộm mày không?",
      a: "Có, trước lần nhuộm đầu tiên hoặc khi đổi loại thuốc, theo hướng dẫn của hãng thuốc nhuộm. Nếu chỗ thử đỏ, ngứa, sưng hay rát thì không nên nhuộm, và hỏi bác sĩ nếu bạn lo lắng.",
    },
  ],
  related: ["brow-lami-tint-phun", "giu-nep-brow-lamination", "di-ung-hoa-chat", "combo-4-dip"],
};

export default article;
