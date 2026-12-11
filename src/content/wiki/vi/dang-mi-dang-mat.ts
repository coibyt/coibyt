import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-mi-dang-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "kieu-noi-mi-theo-dang-mat",
  lesson: "dang-mi-dang-mat",
  category: "tips",
  title: "Kiểu nối mi theo dáng mắt: Doll Eye, Squirrel, Cat Eye và Wispy hợp với ai",
  metaTitle: "Kiểu nối mi theo dáng mắt: Doll Eye, Squirrel, Cat Eye",
  metaDescription:
    "Kiểu nối mi theo dáng mắt: mắt xếch hợp Doll Eye, mắt cụp hợp Squirrel, mắt gần nhau hợp Cat Eye, mắt xa nhau hợp Wispy. Cách tự nhận ra dáng mắt của bạn.",
  keyword: "kiểu nối mi theo dáng mắt",
  keywords: ["mắt cụp nối mi kiểu gì", "mắt xếch nối mi kiểu gì", "nối mi Doll Eye", "nối mi Squirrel", "nối mi Cat Eye", "nối mi Wispy"],
  excerpt: "Mắt xếch, mắt cụp, mắt gần nhau hay xa nhau: mỗi dáng mắt hợp một kiểu nối mi. Bài viết chỉ cách nhận ra dáng mắt và giải thích vì sao từng kiểu hợp.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bon-dang-mat-xech-cup-gan-xa"),
    alt: "Bốn phụ nữ châu Âu nhìn thẳng trên nền tím xám nhạt: mắt xếch, mắt cụp, hai mắt gần nhau và hai mắt xa nhau, mỗi người đeo một kiểu mi nối khác nhau",
  },
  takeaways: [
    "**Mắt xếch** hợp **Doll Eye**: mi dài nhất ở giữa mắt, mắt tròn và mở hơn, đuôi mắt bớt sắc.",
    "**Mắt cụp** hợp **Squirrel**: mi dài nhất ở khoảng hai phần ba mắt, nâng đuôi mắt lên mà không kéo xệ.",
    "**Mắt gần nhau** hợp **Cat Eye**: mi dài dần về đuôi, hai mắt trông cách nhau hơn.",
    "**Mắt xa nhau** hợp **Wispy** nhấn ở giữa và đầu mắt, hai mắt trông gần lại.",
    "Điểm dài nhất của hàng mi là thứ quyết định đôi mắt trông ra sao; thợ còn xem mi thật trước khi chốt kiểu.",
  ],
  intro: [
    "Kiểu nối mi theo dáng mắt là cách chọn chỗ đặt sợi mi dài nhất sao cho đôi mắt trông cân đối hơn. Cùng một độ dày và độ cong, nhưng đặt điểm dài nhất ở giữa mắt, ở hai phần ba hay ở đuôi mắt sẽ cho ba gương mặt khác nhau. Mắt xếch, mắt cụp, mắt gần nhau và mắt xa nhau, mỗi dáng hợp một kiểu riêng.",
    "Bài viết đi theo bài học “Dáng mi nào hợp dáng mắt: Doll Eye, Squirrel, Cat Eye, Wispy” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa video ngắn cho khách của salon Moja Beauty ở Helsinki. Đọc xong, bạn tự nhận ra dáng mắt của mình và hiểu vì sao thợ gợi ý kiểu này mà không phải kiểu kia.",
  ],
  sections: [
    {
      id: "nhan-ra-dang-mat",
      title: "Nhận ra dáng mắt của bạn",
      blocks: [
        { p: "Bài học nói về hai cặp dáng mắt. Cặp thứ nhất là hướng của đuôi mắt, cặp thứ hai là khoảng cách giữa hai mắt. Một người có thể thuộc cả hai cặp, ví dụ mắt vừa xếch vừa xa nhau." },
        {
          ul: [
            "**Mắt xếch:** đuôi mắt nằm cao hơn đầu mắt, nhìn sắc và hơi giống mắt mèo.",
            "**Mắt cụp:** đuôi mắt nằm thấp hơn đầu mắt, nhìn hiền và đôi khi trông hơi buồn ngủ.",
            "**Mắt gần nhau:** khoảng trống giữa hai mắt hẹp hơn chiều ngang của một mắt.",
            "**Mắt xa nhau:** khoảng trống giữa hai mắt rộng hơn chiều ngang của một mắt.",
          ],
        },
        { p: "Nếu đuôi mắt và đầu mắt nằm gần như trên một đường thẳng, khoảng cách hai mắt vừa bằng một mắt, thì đôi mắt của bạn khá cân đối và hợp với nhiều kiểu. Khi đó bạn chọn theo gu, tự nhiên hay nổi bật." },
      ],
    },
    {
      id: "ban-do-do-dai",
      title: "Bản đồ độ dài: điểm dài nhất quyết định tất cả",
      blocks: [
        { p: "Thợ mi chia hàng mi thành nhiều vùng từ đầu mắt đến đuôi mắt và chọn độ dài cho từng vùng. Cách làm này gọi là lash mapping. Chỗ đặt sợi dài nhất kéo ánh nhìn về đó: dài nhất ở giữa thì mắt trông tròn, dài nhất ở đuôi thì mắt trông dài ra." },
        {
          table: {
            head: ["Kiểu mi", "Độ dài ví dụ, đầu mắt → đuôi mắt (mm)", "Điểm dài nhất"],
            rows: [
              ["Doll Eye", "8 · 9 · 11 · 12 · 11 · 9 · 8", "Giữa mắt, ngay trên con ngươi"],
              ["Squirrel", "7 · 8 · 9 · 10 · 12 · 11 · 9", "Khoảng hai phần ba về phía đuôi"],
              ["Cat Eye", "7 · 8 · 9 · 10 · 11 · 12 · 13", "Đuôi mắt"],
              ["Wispy", "9 · 12 · 10 · 12 · 9 · 10 · 8", "Các sợi nhọn dài ở đầu và giữa mắt"],
            ],
          },
        },
        { note: "Các con số là bản đồ minh họa trong video. Độ dài thật trên mắt bạn phụ thuộc vào độ dài và sức khỏe của mi thật, nên thợ có thể dùng ngắn hơn. Phần kỹ thuật được viết kỹ trong bài [lash mapping là gì](lesson:mi-mapping-hieu-dung).", kind: "info", title: "Chỉ là ví dụ" },
      ],
    },
    {
      id: "kieu-mi-hop-dang-mat",
      title: "Bốn dáng mắt và bốn kiểu nối mi",
      blocks: [
        { h3: "Mắt xếch: Doll Eye" },
        { p: "Doll Eye đặt sợi dài nhất ở giữa mắt, ngắn dần về hai đầu. Với mắt xếch, kiểu này kéo ánh nhìn vào giữa, làm mắt tròn và mở hơn. Đuôi mắt vốn đã sắc nên không cần kéo dài thêm; nhờ vậy đuôi mắt bớt sắc và gương mặt trông dịu dàng hơn." },
        { img: { src: img("mat-xech-noi-mi-doll-eye"), alt: "Cận cảnh đôi mắt xanh xám có đuôi mắt hơi xếch lên, mi nối kiểu Doll Eye dài nhất ở giữa mắt và ngắn ở hai khóe", caption: "Doll Eye: dài nhất ở giữa, mắt trông tròn và mở hơn." } },
        { h3: "Mắt cụp: Squirrel" },
        { p: "Squirrel có điểm dài nhất ở khoảng hai phần ba mắt tính từ đầu mắt, rồi ngắn lại một chút ở đúng đuôi. Sợi dài đặt ở đó nâng phần ngoài của mắt lên. Vì đuôi cùng ngắn hơn, mi không đè xuống khóe mắt, nên mắt cụp được nâng lên mà không bị kéo xệ thêm." },
        { img: { src: img("mat-cup-noi-mi-squirrel"), alt: "Cận cảnh đôi mắt nâu có đuôi mắt hơi cụp xuống, mi nối kiểu Squirrel dài nhất ở phía ngoài mắt rồi ngắn lại ở đuôi", caption: "Squirrel: nâng phần ngoài mà không đè lên đuôi mắt." } },
        { note: "Mắt cụp thường không hợp Cat Eye. Sợi dài và nặng nhất dồn về đuôi có thể kéo đuôi mắt xuống thêm, làm mắt trông mệt.", kind: "warn" },
        { h3: "Mắt gần nhau: Cat Eye" },
        { p: "Cat Eye ngắn ở đầu mắt và dài dần, dài nhất ở đuôi mắt. Điểm nhấn dời ra hai bên gương mặt, nên hai mắt trông cách nhau hơn và hài hòa hơn. Đầu mắt để ngắn cũng giúp khoảng giữa hai mắt trông thoáng." },
        { img: { src: img("mat-gan-nhau-noi-mi-cat-eye"), alt: "Cận cảnh đôi mắt xanh lục xám nằm khá gần nhau, mi nối kiểu Cat Eye ngắn ở đầu mắt và dài nhất ở đuôi mắt", caption: "Cat Eye: dài dần về đuôi, kéo mắt ra hai bên." } },
        { h3: "Mắt xa nhau: Wispy nhấn ở giữa và đầu mắt" },
        { p: "Wispy trộn những sợi nhọn dài hơn giữa các sợi ngắn, tạo hàng mi có kết cấu, hơi “lởm chởm” một cách tự nhiên. Với mắt xa nhau, các sợi nhọn dài được đặt ở giữa và về phía đầu mắt, còn đuôi giữ ngắn. Điểm nhấn dời vào trong nên hai mắt trông gần lại và gương mặt cân đối hơn." },
        { img: { src: img("mat-xa-nhau-noi-mi-wispy"), alt: "Cận cảnh đôi mắt xanh lục của một phụ nữ có tàn nhang, hai mắt cách khá xa, mi nối kiểu Wispy có các sợi nhọn dài ở giữa và đầu mắt", caption: "Wispy: sợi nhọn dài ở giữa và đầu mắt, đuôi giữ ngắn." } },
      ],
    },
    {
      id: "khi-nao-chon-khac",
      title: "Khi nào thợ chọn khác đi",
      blocks: [
        { p: "Bảng gợi ý ở trên là xu hướng chung theo kinh nghiệm nghề. Thợ có thể đổi kiểu hoặc pha hai kiểu với nhau khi:" },
        {
          ul: [
            "Mi thật ngắn hoặc mảnh: sợi nối không thể dài quá nhiều so với mi thật, nên bản đồ sẽ ngắn hơn ví dụ. Bài [nối mi có làm rụng mi thật](lesson:noi-mi-co-hai-mi-that) giải thích vì sao.",
            "Mắt sụp mí hoặc một mí: độ cong quan trọng không kém độ dài. Xem [độ cong mi nối theo dáng mắt](lesson:do-cong-theo-mat).",
            "Bạn đeo kính: mi dài nhất phải đủ ngắn để không chạm tròng, như trong bài [đeo kính có nối mi được không](lesson:mi-cho-nguoi-deo-kinh).",
            "Bạn có hai đặc điểm cùng lúc, ví dụ mắt cụp và gần nhau. Khi đó thợ cân xem nên nâng đuôi hay kéo mắt ra trước.",
          ],
        },
        { p: "Hai mắt cũng hiếm khi giống hệt nhau, nên đôi khi bản đồ bên trái và bên phải lệch nhau một chút để kết quả nhìn cân đối." },
      ],
    },
    {
      id: "tu-van-tai-moja",
      title: "Chưa chắc dáng mắt của mình?",
      blocks: [
        { p: "Bạn không cần tự quyết định trước. Ở Moja Beauty, thợ xem mắt bạn khi bạn còn ngồi và nhìn thẳng, hỏi bạn muốn tự nhiên hay nổi bật, rồi gợi ý kiểu mi. Nếu bạn còn phân vân giữa Classic, Hybrid hay Volume, đọc bài [các loại nối mi](lesson:4-kieu-noi-mi) trước." },
        { p: "Khi đã sẵn sàng, [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  howTo: {
    title: "Tự xem dáng mắt trước gương",
    after: "nhan-ra-dang-mat",
    lead: "Bốn bước nhanh, chỉ cần một tấm gương và một cây bút.",
    supplies: ["Gương đặt ngang tầm mắt", "Ánh sáng ban ngày", "Một cây bút hoặc thước thẳng"],
    steps: [
      { name: "Nhìn thẳng vào gương", text: "Đứng hoặc ngồi thẳng, mắt mở tự nhiên, không trang điểm mắt đậm để thấy rõ đường viền mắt." },
      { name: "So đầu mắt và đuôi mắt", text: "Đặt cây bút nằm ngang chạm hai đầu mắt. Đuôi mắt nằm trên đường bút là mắt xếch, nằm dưới là mắt cụp." },
      { name: "So khoảng cách giữa hai mắt", text: "Ước lượng khoảng trống giữa hai đầu mắt. Hẹp hơn chiều ngang một mắt là mắt gần nhau, rộng hơn là mắt xa nhau." },
      { name: "Chụp một tấm ảnh", text: "Chụp ảnh chính diện khi nhìn thẳng vào máy và mang theo khi đi tư vấn. Thợ sẽ xác nhận lại khi gặp bạn." },
    ],
  },
  faq: [
    {
      q: "Mắt cụp nối mi kiểu gì?",
      a: "Mắt cụp thường hợp kiểu Squirrel: sợi dài nhất đặt ở khoảng hai phần ba mắt, rồi ngắn lại ở đúng đuôi. Phần ngoài mắt được nâng lên mà đuôi mắt không bị kéo xệ thêm.",
    },
    {
      q: "Mắt xếch nối mi kiểu gì?",
      a: "Mắt xếch hợp Doll Eye, với sợi dài nhất ở giữa mắt. Mắt trông tròn và mở hơn, còn đuôi mắt bớt sắc nên gương mặt trông dịu dàng.",
    },
    {
      q: "Doll Eye và Cat Eye khác nhau thế nào?",
      a: "Doll Eye dài nhất ở giữa mắt nên mắt trông tròn và to. Cat Eye ngắn ở đầu mắt và dài nhất ở đuôi nên mắt trông dài ra và hai mắt trông xa nhau hơn.",
    },
    {
      q: "Mi Wispy là gì?",
      a: "Wispy là kiểu mi có những sợi nhọn dài xen giữa các sợi ngắn hơn, tạo hàng mi có kết cấu. Với mắt xa nhau, các sợi nhọn được đặt ở giữa và đầu mắt để hai mắt trông gần lại.",
    },
    {
      q: "Hai mắt gần nhau nên nối mi kiểu gì?",
      a: "Cat Eye thường hợp nhất: mi ngắn ở đầu mắt và dài dần ra đuôi, nên điểm nhấn dời ra hai bên và hai mắt trông cách nhau hơn.",
    },
    {
      q: "Không biết mình thuộc dáng mắt nào thì sao?",
      a: "Bạn có thể tự xem bằng gương và một cây bút, hoặc để thợ xem khi bạn đến. Ở Moja Beauty, thợ tư vấn dáng mắt và kiểu mi trước khi bắt đầu nối.",
    },
  ],
  related: ["do-cong-theo-mat", "4-kieu-noi-mi", "mi-mapping-hieu-dung", "mi-cho-nguoi-deo-kinh"],
};

export default article;
