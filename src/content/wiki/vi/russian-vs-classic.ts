import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/russian-vs-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "russian-manicure-va-classic-manicure",
  lesson: "russian-vs-classic",
  category: "tips",
  title: "Russian manicure và Classic manicure: khác nhau thế nào, kiểu nào hợp với bạn",
  metaTitle: "Russian manicure và Classic manicure khác nhau thế nào?",
  metaDescription:
    "Russian manicure và Classic manicure khác nhau ở cách làm da, viền da và thời gian. Cả hai đều sạch khi dụng cụ được tiệt trùng. Kiểu nào hợp với bạn?",
  keyword: "russian manicure và classic manicure",
  keywords: ["russian manicure là gì", "làm móng kiểu Nga", "làm da bằng máy hay kìm", "manicure khô", "classic manicure là gì", "russian manicure có đau không"],
  excerpt: "Classic ngâm tay và cắt da bằng kìm, Russian làm khô bằng máy với đầu mài nhỏ. So sánh cách làm, viền da, thời gian và độ sạch, và gợi ý chọn kiểu hợp với bạn.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("lam-da-kieu-russian-bang-may-mai-dau-nho"),
    alt: "Thợ nail đeo găng tay đen cầm tay máy mài màu trắng với đầu mài nhỏ hình ngọn lửa, làm sạch da ở chân móng khô của khách",
  },
  takeaways: [
    "**Classic** ngâm tay cho da mềm, rồi đẩy da và cắt da thừa bằng kìm. Viền da gọn gàng, tự nhiên, và làm nhanh hơn.",
    "**Russian** làm khô, không ngâm, dùng máy với đầu mài nhỏ để làm sạch da chết sát viền móng. Làm tỉ mỉ nên lâu hơn.",
    "Với Russian, màu sơn được đưa **rất sát viền da**, nên móng mọc ra vẫn trông gọn lâu hơn.",
    "Về độ sạch: **cả hai đều sạch** khi dụng cụ được tiệt trùng đúng cách sau mỗi khách.",
    "Lần đầu làm móng hay thích nhẹ nhàng thì chọn Classic; làm gel thường xuyên và muốn viền thật gọn thì chọn Russian.",
  ],
  intro: [
    "Russian manicure và Classic manicure là hai cách làm sạch phần da quanh móng trước khi sơn. Kết quả cuối cùng đều là một bộ móng gọn gàng, nhưng đường đi khác nhau: một bên ngâm nước và dùng kìm, một bên làm khô và dùng máy. Sự khác nhau đó ảnh hưởng tới viền da sau khi làm, thời gian bạn ngồi ở salon và bộ móng trông thế nào sau vài tuần.",
    "Bài viết đi theo bài học “Russian Manicure vs Classic Manicure: khác nhau thế nào?” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách của salon Moja Beauty ở Helsinki. Không có kiểu nào đúng cho tất cả mọi người; đọc xong, bạn sẽ biết kiểu nào hợp với móng và thói quen của mình.",
  ],
  sections: [
    {
      id: "so-sanh-nhanh",
      title: "So sánh nhanh Russian manicure và Classic manicure",
      blocks: [
        {
          table: {
            head: ["", "Classic", "Russian"],
            rows: [
              ["Cách làm", "Ngâm nước, đẩy da, cắt da thừa bằng kìm", "Không ngâm, dùng máy với đầu mài nhỏ"],
              ["Viền da sau khi làm", "Gọn gàng, tự nhiên", "Rất sát, rất gọn"],
              ["Thời gian", "Nhanh hơn", "Lâu hơn, tỉ mỉ hơn"],
              ["Độ sạch", "Sạch khi dụng cụ được tiệt trùng", "Sạch khi dụng cụ được tiệt trùng"],
              ["Hợp với ai", "Lần đầu làm móng, thích nhẹ nhàng", "Làm gel thường xuyên, muốn viền thật gọn"],
            ],
          },
        },
        { p: "Phần “làm da” chỉ là một bước trong buổi làm móng. Sau đó, cả hai kiểu đều có thể dũa dáng, sơn thường hoặc sơn gel." },
      ],
    },
    {
      id: "classic-manicure",
      title: "Classic manicure: ngâm nước và kìm cắt da",
      blocks: [
        { p: "Classic là kiểu làm móng quen thuộc nhất. Thợ ngâm đầu ngón tay của bạn trong nước ấm vài phút cho da mềm. Sau đó thợ dùng que gỗ hoặc cây đẩy da đẩy viền da lùi về, rồi dùng kìm cắt phần da chết và măng rô thừa ra." },
        { img: { src: img("lam-da-kieu-classic-ngam-nuoc-va-kim-cat-da"), alt: "Đầu ngón tay của khách đặt trên bát nước ấm có cánh hoa hồng, thợ nail đeo găng tay đen cầm que gỗ và kìm cắt da sát móng", caption: "Classic: ngâm cho da mềm, đẩy da rồi cắt phần da thừa." } },
        { p: "Kết quả là viền da gọn gàng và tự nhiên. Vì không cần đi tỉ mỉ quanh từng móng bằng máy, Classic thường nhanh hơn. Cảm giác ngâm tay trong nước ấm cũng là phần nhiều người thích." },
        { note: "Móng ngấm nước sẽ hơi nở ra. Nếu sơn gel sau khi ngâm, thợ để móng khô hẳn rồi mới sơn, để gel bám tốt. Bài [cách sơn gel](lesson:son-gel) giải thích lý do.", kind: "info", title: "Ngâm nước và sơn gel" },
      ],
    },
    {
      id: "russian-manicure",
      title: "Russian manicure: làm khô bằng máy với đầu mài nhỏ",
      blocks: [
        { p: "Russian manicure được làm khô hoàn toàn, không ngâm tay. Thợ dùng máy mài cầm tay với những đầu mài rất nhỏ, thường có hình ngọn lửa hoặc hình cầu, để nâng và làm sạch lớp da chết bám sát viền móng. Nhiều thợ dùng thêm kìm nhỏ để lấy đi phần da đã được nâng lên." },
        { p: "Vì da được làm sạch tới tận viền móng, thợ có thể sơn màu rất sát viền da. Đây là kỹ thuật cần tay nghề và sự tỉ mỉ, nên một buổi Russian thường lâu hơn Classic." },
        { note: "Khi máy chạy, bạn có thể cảm thấy hơi rung hoặc hơi ấm ở đầu ngón. Nếu thấy rát hay khó chịu, hãy nói ngay để thợ điều chỉnh tốc độ hoặc lực tay.", kind: "tip", title: "Cảm giác khi làm" },
      ],
    },
    {
      id: "vien-da-sau-khi-lam",
      title: "Viền da sau khi làm và sau vài tuần",
      blocks: [
        { p: "Classic cho viền da gọn gàng, tự nhiên. Màu sơn dừng ở một khoảng nhỏ trước viền da, trông mềm mại và hợp với móng ngắn, màu nhạt hay sơn trong." },
        { img: { src: img("mong-tu-nhien-vien-da-gon-sau-manicure-classic"), alt: "Bàn tay đặt trên khăn trắng với móng ngắn bo tròn sơn màu hồng sữa trong, viền da gọn gàng và tự nhiên", caption: "Classic: viền da gọn gàng, tự nhiên." } },
        { p: "Với Russian, màu được đưa sát tới viền da. Khi móng mọc ra, khoảng hở ở chân móng lộ ra chậm hơn, nên bộ móng trông gọn lâu hơn. Đó là lý do nhiều người làm gel đều đặn, nhất là với màu đậm, thích kiểu này." },
        { img: { src: img("mong-gel-do-son-sat-vien-da-sau-russian-manicure"), alt: "Cận cảnh các móng gel màu đỏ anh đào bóng loáng, màu sơn sát viền da sạch, bàn tay đặt trên khăn trắng", caption: "Russian: màu sơn sát viền da, móng mọc ra vẫn gọn." } },
      ],
    },
    {
      id: "kieu-nao-sach-hon",
      title: "Kiểu nào sạch hơn?",
      blocks: [
        { p: "Câu trả lời ngắn: cả hai đều sạch khi dụng cụ được tiệt trùng đúng cách sau mỗi khách. Dù dùng kìm hay dùng máy, điều quyết định là cách salon xử lý dụng cụ giữa hai khách." },
        {
          ul: [
            "Kìm, cây đẩy da và đầu mài kim loại được làm sạch, khử khuẩn và tiệt trùng sau mỗi khách.",
            "Dũa giấy, khối nhám và các đầu mài dùng một lần được thay mới cho mỗi khách.",
            "Bạn có thể hỏi salon cách họ làm sạch dụng cụ; một salon làm đúng sẽ vui vẻ trả lời.",
          ],
        },
        { p: "Quy trình làm sạch dụng cụ được viết kỹ trong bài [khử khuẩn và tiệt trùng dụng cụ](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "chon-kieu-nao",
      title: "Kiểu nào hợp với bạn",
      blocks: [
        {
          ul: [
            "**Chọn Classic** nếu đây là lần đầu bạn làm móng, bạn thích cảm giác nhẹ nhàng, hay muốn buổi làm móng nhanh gọn.",
            "**Chọn Russian** nếu bạn làm gel thường xuyên, thích màu đậm và muốn viền da thật gọn, giữ đẹp lâu giữa hai lần làm.",
          ],
        },
        { p: "Nếu da quanh móng đang trầy, sưng hay đau, hãy báo thợ trước khi bắt đầu, dù bạn chọn kiểu nào. Còn nếu muốn hiểu kỹ hơn những gì diễn ra sau bước làm da, bài [các lớp sơn gel](lesson:giai-phau-mong-gel) đi qua từng lớp." },
        { p: "Chưa biết chọn kiểu nào? Moja Beauty tư vấn khi bạn đến, sau khi xem móng và da tay của bạn. Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  faq: [
    {
      q: "Russian manicure là gì?",
      a: "Russian manicure là kiểu làm móng khô, không ngâm tay. Thợ dùng máy mài với đầu mài nhỏ để làm sạch da chết sát viền móng, nhờ đó màu sơn được đưa rất sát viền da.",
    },
    {
      q: "Russian manicure và Classic manicure khác nhau thế nào?",
      a: "Classic ngâm tay rồi đẩy và cắt da thừa bằng kìm, cho viền da gọn gàng, tự nhiên và làm nhanh hơn. Russian làm khô bằng máy, viền da rất sát và gọn, nhưng tỉ mỉ nên lâu hơn.",
    },
    {
      q: "Kiểu nào sạch hơn, kìm hay máy?",
      a: "Cả hai đều sạch khi dụng cụ được tiệt trùng đúng cách sau mỗi khách. Điều quyết định là cách salon xử lý dụng cụ giữa hai khách.",
    },
    {
      q: "Russian manicure có đau không?",
      a: "Bạn có thể thấy hơi rung hoặc hơi ấm ở đầu ngón khi máy chạy. Nếu thấy rát hay khó chịu, hãy nói ngay để thợ điều chỉnh.",
    },
    {
      q: "Lần đầu làm móng nên chọn kiểu nào?",
      a: "Lần đầu làm móng hay thích nhẹ nhàng thì Classic là lựa chọn dễ chịu. Khi đã làm gel thường xuyên và muốn viền thật gọn, bạn có thể thử Russian.",
    },
    {
      q: "Vì sao móng làm kiểu Russian trông gọn lâu hơn?",
      a: "Vì màu sơn được đưa rất sát viền da. Khi móng mọc ra, khoảng hở ở chân móng lộ ra chậm hơn, nên bộ móng trông gọn lâu hơn giữa hai lần làm.",
    },
  ],
  related: ["giai-phau-mong-gel", "cham-soc-mong-co-ban", "son-gel", "ve-sinh-dung-cu", "den-uv-da-tay"],
};

export default article;
