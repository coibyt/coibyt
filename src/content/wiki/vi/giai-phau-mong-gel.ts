import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giai-phau-mong-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cac-lop-son-gel",
  lesson: "giai-phau-mong-gel",
  category: "tips",
  title: "Các lớp sơn gel: 6 lớp của một bộ móng gel và việc của từng lớp",
  metaTitle: "Các lớp sơn gel: 6 lớp của một bộ móng gel bền đẹp",
  metaDescription:
    "Các lớp sơn gel gồm prep, primer, base, builder, màu và top. Bài viết giải thích việc của từng lớp, vì sao phải hơ đèn từng lớp mỏng và cách giữ gel bền lâu.",
  keyword: "các lớp sơn gel",
  keywords: ["cấu tạo móng gel", "primer là gì", "lớp base gel để làm gì", "builder gel có cần không", "lớp top gel", "vì sao sơn gel hai lớp màu"],
  excerpt: "Một bộ móng gel bền vài tuần có tới 6 lớp, và lớp đầu tiên còn chưa phải là sơn. Đây là việc của từng lớp, từ prep đến top, và vì sao thiếu một lớp là gel dễ bong.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bo-mong-gel-hong-nude-ben-lo-dau-duong"),
    alt: "Bàn tay đặt trên khăn vải xanh xám với bộ móng gel màu hồng nude bóng, dáng vuông bo tròn, bên cạnh là lọ dầu dưỡng nắp vàng",
  },
  takeaways: [
    "Một bộ móng gel đầy đủ có 6 lớp: **prep, primer, base, builder, màu và top**. Mỗi lớp làm một việc riêng.",
    "Lớp đầu tiên là **prep**, chưa có giọt sơn nào: đẩy da, làm sạch và nhám nhẹ. Gel bám lâu hay bong sớm phần lớn quyết định ở đây.",
    "**Builder** tạo độ dày và dáng cong cho móng cứng cáp; thợ thêm lớp này khi móng mỏng, yếu hoặc bạn muốn móng chắc hơn.",
    "Màu được sơn **hai lớp mỏng** và hơ đèn từng lớp, vì một lớp dày dễ nhăn và khô không đều.",
    "Lớp **top** khóa màu, cho độ bóng và giúp bề mặt ít trầy; sau đó chỉ cần dầu dưỡng viền móng mỗi ngày.",
  ],
  intro: [
    "Các lớp sơn gel nhìn từ ngoài vào chỉ là một màu bóng loáng, nhưng bên dưới là cả một chồng lớp mỏng, mỗi lớp được hơ đèn riêng. Khi một bộ gel bong ở chân móng sau vài ngày, nguyên nhân thường nằm ở một lớp bên dưới chứ không phải ở chai màu. Biết mỗi lớp làm gì, bạn sẽ hiểu vì sao thợ không bỏ bước và vì sao một bộ móng gel đẹp cần thời gian.",
    "Bài viết đi theo bài học “Giải phẫu một bộ móng gel: 6 lớp và vai trò từng lớp” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách của salon Moja Beauty ở Helsinki. Đọc xong, bạn sẽ biết thợ đang làm gì ở từng bước khi bạn ngồi trên ghế, và nên hỏi gì nếu gel của bạn hay bong.",
  ],
  sections: [
    {
      id: "sau-lop-cua-mot-bo-gel",
      title: "Một bộ móng gel gồm những lớp nào",
      blocks: [
        { p: "Từ móng thật đi lên, một bộ gel đầy đủ có sáu lớp. Hai lớp đầu chuẩn bị cho gel bám, bốn lớp sau là gel thật sự, mỗi lớp được hơ đèn cho cứng lại trước khi sang lớp tiếp theo." },
        {
          table: {
            head: ["Lớp", "Việc của lớp", "Hơ đèn"],
            rows: [
              ["1. Prep", "Đẩy da, làm sạch, nhám nhẹ mặt móng", "Không"],
              ["2. Primer", "Giúp gel bám chặt vào móng thật, hạn chế bong mép", "Tùy hãng, đa số để tự khô"],
              ["3. Base", "Lớp nền mỏng, bảo vệ móng và giữ màu không ngấm vào móng", "Có"],
              ["4. Builder", "Tạo độ dày và dáng cong, móng cứng cáp, ít gãy", "Có"],
              ["5. Màu", "Hai lớp màu mỏng cho màu đều và bền", "Có, từng lớp"],
              ["6. Top", "Khóa màu, cho độ bóng, bề mặt ít trầy", "Có"],
            ],
          },
        },
        { note: "Không phải bộ gel nào cũng đủ cả sáu lớp. Móng khỏe, ngắn và bạn chỉ muốn sơn màu thì thợ có thể bỏ builder. Một số hệ gel có base đủ bám nên không cần primer. Thợ chọn theo móng của bạn và theo hướng dẫn của hãng gel.", kind: "info", title: "Sáu lớp là bộ đầy đủ" },
      ],
    },
    {
      id: "lop-1-prep",
      title: "Lớp 1, Prep: bước quyết định gel bám lâu hay nhanh bong",
      blocks: [
        { p: "Lớp đầu tiên chưa phải là sơn. Thợ đẩy phần da ở chân móng lùi về, lấy đi lớp da mỏng trong suốt bám trên mặt móng, rồi nhám nhẹ cho mặt móng hết bóng. Cuối cùng là lau sạch bụi và dầu tự nhiên trên móng." },
        { img: { src: img("day-da-va-lam-sach-mat-mong-truoc-khi-son-gel"), alt: "Thợ nail đeo găng tay đen dùng cây đẩy da bằng kim loại đẩy nhẹ da ở chân móng của khách, bên cạnh là dũa và khối nhám trên khăn xanh", caption: "Prep: đẩy da, làm sạch và nhám nhẹ trước khi có lớp gel nào." } },
        { p: "Gel bám lên mặt móng sạch, khô và hơi nhám. Nó không bám lên da, cũng không bám lên dầu. Chỉ cần một dải da mỏng sót lại ở chân móng là sau vài ngày mép gel đã hở ra ở đúng chỗ đó." },
        { p: "Cách làm sạch da quanh móng có hai kiểu chính: ngâm nước rồi cắt da thừa bằng kìm, hoặc làm khô bằng máy với đầu mài nhỏ. Hai kiểu được so sánh trong bài [Russian manicure và Classic manicure](lesson:russian-vs-classic)." },
      ],
    },
    {
      id: "lop-2-3-primer-base",
      title: "Lớp 2 và 3, Primer và Base: bám chặt và bảo vệ móng",
      blocks: [
        { h3: "Primer: cầu nối giữa móng thật và gel" },
        { p: "Primer là một lớp chất lỏng rất mỏng, chỉ chấm lên mặt móng, không chạm da. Nó giúp gel bám chặt vào móng thật, nhất là ở hai bên mép và đầu móng, nơi gel hay bong trước tiên. Với móng dầu hoặc móng hay bong, primer tạo khác biệt rõ." },
        { h3: "Base: lớp nền mỏng" },
        { p: "Base là lớp gel đầu tiên. Nó mỏng, trong, ôm sát mặt móng và là nền cho các lớp phía trên. Base còn ngăn màu ngấm vào móng thật, nên khi tháo gel, móng không bị ố vàng như khi sơn màu đậm trực tiếp lên móng." },
        { note: "Thợ cẩn thận sẽ quét base cả lên mép đầu móng để bịt kín cạnh móng. Bước nhỏ này giúp nước và xà phòng khó len vào dưới lớp gel.", kind: "tip", title: "Bịt mép đầu móng" },
      ],
    },
    {
      id: "lop-4-builder",
      title: "Lớp 4, Builder: độ dày và dáng cong",
      blocks: [
        { p: "Builder là gel đặc hơn, được đặt thành một giọt lên móng rồi để tự chảy thành dáng. Thợ tạo một điểm cao nhẹ ở khoảng giữa móng, gọi là apex. Dáng cong này giúp móng chịu lực tốt hơn, ít gãy khi bạn gõ phím, mở lon hay va vào đồ." },
        { img: { src: img("dap-builder-gel-tao-do-cong-cho-mong"), alt: "Thợ nail đeo găng tay đen dùng cọ đặt lớp builder gel hồng sữa lên móng của khách, bên cạnh là chiếc kìm cắt da trên bàn trắng", caption: "Builder tạo độ dày và dáng cong cho móng chắc hơn." } },
        { p: "Builder không bắt buộc. Thợ thường thêm lớp này khi móng thật mỏng, mềm, hay gãy, hoặc khi bạn muốn để móng dài hơn một chút. Nếu bạn đang phân vân giữa sơn gel thường và gel có builder, bài [builder gel là gì](lesson:builder-gel-hieu-dung) và bài [sơn gel và BIAB khác nhau thế nào](lesson:gel-biab-bot-gelx) giải thích kỹ hơn." },
      ],
    },
    {
      id: "lop-5-6-mau-top",
      title: "Lớp 5 và 6, Màu và Top: màu đều, bóng và ít trầy",
      blocks: [
        { h3: "Màu: hai lớp mỏng thay vì một lớp dày" },
        { p: "Màu gel được sơn hai lớp mỏng, hơ đèn sau mỗi lớp. Một lớp dày trông nhanh hơn nhưng dễ nhăn bề mặt, và phần gel sát móng có thể chưa cứng hẳn khi phần trên đã cứng. Hai lớp mỏng cho màu đều, không vệt và bền hơn." },
        { img: { src: img("ho-den-led-tung-lop-mau-gel"), alt: "Bàn tay của khách với móng sơn màu hồng nude đặt trong đèn LED trắng đang sáng, tay thợ đeo găng trong đỡ các ngón tay", caption: "Mỗi lớp màu được hơ đèn riêng." } },
        { p: "Thời gian hơ do hãng gel quy định, theo đúng loại đèn hãng yêu cầu. Hơ đủ là được, hơ lâu hơn không làm gel bền hơn. Chuyện đèn hơ và da tay có trong bài [đèn hơ gel và da tay](lesson:den-uv-da-tay)." },
        { h3: "Top: lớp khóa màu" },
        { p: "Top là lớp ngoài cùng. Nó khóa màu bên dưới, cho độ bóng như kính và giúp bề mặt ít trầy khi bạn dùng tay hằng ngày. Có loại top sau khi hơ để lại một lớp hơi dính, thợ sẽ lau đi; có loại không để lại lớp dính." },
        { img: { src: img("phu-top-coat-bong-khoa-mau-gel"), alt: "Thợ nail đeo găng tay đen quét lớp top trong suốt lên bộ móng gel hồng nude, bề mặt móng phản chiếu ánh sáng", caption: "Top khóa màu và cho bề mặt bóng." } },
      ],
    },
    {
      id: "giu-gel-ben",
      title: "Sau khi làm: giữ sáu lớp ở nguyên chỗ",
      blocks: [
        { p: "Làm đủ lớp là phần của thợ. Phần của bạn là vài thói quen nhỏ:" },
        {
          ul: [
            "Thoa dầu dưỡng viền móng mỗi ngày, nhất là sau khi rửa tay.",
            "Đeo găng khi rửa bát hay lau dọn với hóa chất.",
            "Không dùng móng để cạy nắp hay bóc nhãn.",
            "Thấy mép gel hở thì đừng tự cạy. Bài [tự cạy sơn gel](lesson:tu-cay-son-gel) giải thích móng thật phải chịu gì.",
          ],
        },
        { p: "Một bộ gel làm đủ lớp thường giữ được khoảng 2–3 tuần, tùy móng và tùy công việc hằng ngày của bạn. Nếu gel của bạn hay bong sớm hơn, bài [5 thói quen làm gel nhanh bong](lesson:5-thoi-quen-gel-bong) có thể chỉ ra lý do. Khi móng mọc dài, hãy [tháo gel đúng cách](lesson:thao-gel) hoặc để thợ dặm lại." },
        { p: "Muốn một bộ gel đủ sáu lớp, làm cẩn thận từ bước prep? Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi và nói với thợ nếu móng bạn hay bong hay hay gãy." },
      ],
    },
  ],
  faq: [
    {
      q: "Một bộ móng gel gồm mấy lớp?",
      a: "Một bộ đầy đủ có sáu lớp: prep, primer, base, builder, màu và top. Tùy móng của bạn, thợ có thể bỏ builder, và một số hệ gel không cần primer.",
    },
    {
      q: "Primer là gì, có cần không?",
      a: "Primer là lớp chất lỏng rất mỏng giúp gel bám chặt vào móng thật và hạn chế bong mép. Nó đặc biệt có ích với móng dầu hoặc móng hay bong. Có hệ gel không cần primer, thợ làm theo hướng dẫn của hãng.",
    },
    {
      q: "Lớp base gel để làm gì?",
      a: "Base là lớp nền mỏng đầu tiên. Nó giúp các lớp sau bám đều, bảo vệ móng thật và giữ màu không ngấm vào móng, nên móng không bị ố khi tháo gel.",
    },
    {
      q: "Có cần builder gel không?",
      a: "Không phải lúc nào cũng cần. Builder hữu ích khi móng mỏng, mềm, hay gãy hoặc khi bạn muốn móng dài và chắc hơn. Móng khỏe và ngắn thì sơn gel thường là đủ.",
    },
    {
      q: "Vì sao sơn hai lớp màu mỏng mà không sơn một lớp dày?",
      a: "Một lớp dày dễ nhăn và phần sát móng có thể chưa cứng hẳn. Hai lớp mỏng, hơ đèn từng lớp, cho màu đều và bền hơn.",
    },
    {
      q: "Móng gel giữ được bao lâu?",
      a: "Một bộ gel làm đủ lớp thường giữ khoảng 2–3 tuần. Thời gian thực tế phụ thuộc vào móng của bạn, cách chuẩn bị móng và việc tay bạn làm hằng ngày.",
    },
  ],
  related: ["son-gel", "builder-gel-hieu-dung", "5-thoi-quen-gel-bong", "russian-vs-classic", "den-uv-da-tay"],
};

export default article;
