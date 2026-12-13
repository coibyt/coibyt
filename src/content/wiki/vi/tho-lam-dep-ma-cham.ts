import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-lam-dep-ma-cham/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tho-nail-lam-cham-cach-nhanh-hon",
  lesson: "tho-lam-dep-ma-cham",
  category: "salon",
  title: "Thợ nail làm chậm mà đẹp: bấm giờ từng bước, sửa ba chỗ, không đụng tới lớp nền",
  metaTitle: "Thợ nail làm chậm mà đẹp: 3 chỗ sửa để nhanh hơn",
  metaDescription:
    "Thợ nail làm chậm, một bộ hai tiếng? Bấm giờ từng bước, soạn khay trước, ủ tháo mười ngón cùng lúc, chốt mẫu trước. Và hai việc không được cắt bớt.",
  keyword: "thợ nail làm chậm",
  keywords: ["cách làm móng nhanh hơn", "một bộ móng làm bao lâu", "bấm giờ làm móng", "thợ mới làm chậm", "tiết kiệm thời gian làm nail", "soạn khay làm móng"],
  excerpt: "Câu “làm nhanh lên” chỉ làm thợ run thêm. Bấm giờ từng bước thì thấy phút chạy đi đâu, và phần lớn không nằm ở đôi tay.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tho-lam-dep-ma-cham"),
    alt: "Tranh minh họa: bên trái là cô thợ mới đeo băng đô vàng đang tỉ mỉ sơn móng, bên phải là một người khách ngồi chờ",
  },
  takeaways: [
    "Đừng giục. **Bấm giờ từng bước** của một bộ trước đã.",
    "Soạn khay đủ đồ cho một bộ, để thợ khỏi đứng lên.",
    "Ủ tháo gel **cả mười ngón cùng lúc**, khỏi chờ từng ngón.",
    "Chốt mẫu trước khi làm. Đổi ý giữa chừng là thêm 10 phút.",
    "Không bao giờ bớt **phần da, lớp nền và giờ hơ đèn**.",
  ],
  intro: [
    "Một thợ nail làm chậm mà đẹp đặt chủ tiệm vào thế khó. Khen thì khách sau đang ngồi nhìn đồng hồ, chê thì bộ móng trước mặt đâu có lỗi gì. Thế là câu “em làm nhanh lên” cứ nằm sẵn ngay đầu lưỡi.",
    "Bài này đi cùng bài học video “Thợ làm đẹp mà chậm: 3 chỗ sửa để nhanh hơn” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Hân là nhân vật minh họa, số phút là ví dụ, thợ tiệm bạn sẽ ra số khác. Mẫu bấm giờ và phần tính thêm là để bạn đem về thử.",
  ],
  sections: [
    {
      id: "bam-gio-tung-buoc",
      title: "Bấm giờ từng bước, coi giờ chạy đi đâu",
      blocks: [
        { p: "Hân làm móng rất đẹp, nhưng một bộ mất hai tiếng. Chị Thu định nói “em làm nhanh lên”, rồi thôi, vì nói vậy Hân chỉ càng run. Tay run thì lem, lem thì sửa, sửa thì lại chậm. Chị đổi cách: cầm điện thoại bấm giờ từng bước." },
        { img: { src: img("thoi-gian-tung-buoc"), w: 900, h: 980, alt: "Khung hình video bảng giờ: tháo gel cũ 35 phút, làm da và nền 35 phút, sơn màu 30 phút, trang trí 20 phút, ghi chú ví dụ minh họa", caption: "Hai tiếng của Hân, chia ra bốn bước." } },
        {
          table: {
            head: ["Bước", "Phút", "Chị Thu thấy gì", "Được sửa không"],
            rows: [
              ["Tháo gel cũ", "35", "Làm từng ngón một", "Được"],
              ["Làm da và nền", "35", "Phần quan trọng nhất", "Không bớt"],
              ["Sơn màu", "30", "Hơ đèn từng lớp", "Không bớt giờ đèn"],
              ["Trang trí", "20", "Khách đổi ý giữa chừng", "Được"],
              ["Cộng", "120", "Đứng lên lấy đồ 8 lần", "Được"],
            ],
          },
        },
        { p: "Nhìn bảng này thì thấy Hân không lề mề. Phút rơi vào chỗ chờ, chỗ đi lấy đồ và chỗ làm lại. Nếu chỉ giục, thứ đầu tiên Hân cắt sẽ là phần da và nền, vì đó là phần khách không nhìn thấy. Đúng phần không được cắt." },
        { note: "“Chị bấm giờ một bộ để tìm chỗ tiệm mình sắp xếp chưa tiện, không phải để chấm điểm em.” Nói trước khi bấm. Và bấm luôn cho mình hoặc Linh một bộ, để Hân không thấy mình bị soi.", kind: "tip", title: "Câu nói trước khi bấm giờ" },
      ],
    },
    {
      id: "ba-cho-sua",
      title: "Ba chỗ sửa để làm nhanh hơn",
      blocks: [
        { h3: "Sửa một: soạn khay trước" },
        { p: "Mỗi bộ, Hân đứng lên lấy đồ tám lần. Giả sử mỗi lần một phút thì đã tám phút, chưa kể khách bị bỏ ngồi một mình và tay phải rửa lại. Soạn đủ đồ cho một bộ lên khay trước khi khách ngồi:" },
        { ul: [
          "Dũa, đẩy da, kềm đã khử trùng, bông, khăn giấy.",
          "Đồ tháo gel đủ cho mười ngón, cắt sẵn.",
          "Nền, top và hai ba màu khách đã chọn.",
          "Cọ vẽ, đá hoặc decal nếu mẫu cần tới.",
          "Dầu dưỡng và găng tay.",
        ] },
        { p: "Bộ nào cũng có lúc thiếu một món. Ghi món đó lên giấy dán cạnh khay. Sau một tuần, danh sách của tiệm bạn sẽ đúng hơn danh sách này." },
        { h3: "Sửa hai: ủ tháo cả mười ngón cùng lúc" },
        { p: "Hân đang tháo từng ngón: quấn một ngón, chờ, gỡ, rồi tới ngón kế. Ủ cả mười ngón cùng lúc thì chỉ chờ một lần. Vẫn chờ đủ giờ hãng ghi, gel chưa mềm thì ủ thêm chứ đừng cạy. Các bước chi tiết nằm trong bài [tháo sơn gel đúng cách](lesson:thao-gel)." },
        { h3: "Sửa ba: chốt mẫu trước khi làm" },
        { p: "Khách đổi ý giữa chừng là mất thêm 10 phút. Cho khách xem hai ba mẫu, chọn xong rồi mới mở nắp sơn. Hân có thể nói: “Em chốt lại nha chị: màu sữa, hai ngón áp út gắn đá, dáng tròn. Vậy được chưa chị, để em bắt đầu?” Khách gật thì làm. Khách vẫn đổi thì nói nhẹ là sẽ thêm chừng 10 phút, để họ tự cân." },
      ],
    },
    {
      id: "hai-thu-khong-cat",
      title: "Hai thứ không được cắt bớt",
      blocks: [
        { p: "Phần da và nền, và giờ hơ đèn. Chị Thu nói với Hân điều này trước khi nói tới ba chỗ sửa." },
        { img: { src: img("hai-thu-khong-cat-bot"), w: 900, h: 980, alt: "Khung hình video: phần da và nền, giờ hơ đèn, với dòng chữ lớn “Không cắt bớt”", caption: "Nhanh ở đâu cũng được, trừ hai chỗ này." } },
        { p: "Nền làm vội thì vài hôm sau móng bong, khách quay lại, và bạn làm lại không công. 10 phút tiết kiệm đổi lấy hai tiếng sửa." },
        { note: "Gel hơ chưa đủ vẫn có thể trông khô ở mặt ngoài. Phần chưa chín bên trong chạm vào da có thể gây dị ứng, cho cả khách lẫn thợ. Hơ đủ số giây hãng gel và hãng đèn ghi, dùng đúng loại đèn, sơn lớp mỏng và lau gel dính trên da trước khi hơ. Xem thêm bài [dị ứng sơn gel và hóa chất](lesson:di-ung-hoa-chat).", kind: "warn", title: "Giờ hơ đèn là chuyện an toàn" },
        { p: "Trong lúc khách hơ một tay, Hân có thể làm tay kia, miễn là tay trong đèn để đúng vị trí và đủ giờ. Đó là cách dùng giờ chờ mà không ăn gian giờ chờ." },
      ],
    },
    {
      id: "bon-tuan-sau",
      title: "Bốn tuần sau: từ 120 phút còn 90",
      blocks: [
        { img: { src: img("bieu-do-bon-tuan"), w: 900, h: 980, alt: "Khung hình video biểu đồ 4 tuần sau: tuần 1 là 120 phút, 2 tiếng; tuần 4 là 90 phút, 1,5 tiếng; ghi chú ví dụ minh họa", caption: "Bốn tuần, bớt được 30 phút." } },
        { p: "Trong câu chuyện, bốn tuần sau một bộ còn một tiếng rưỡi. Video không nói 30 phút đó đến từ đâu, nên đây là một cách chia ví dụ để bạn đặt mục tiêu:" },
        {
          table: {
            head: ["Bước", "Tuần 1", "Tuần 4 (ví dụ)", "Nhờ đâu"],
            rows: [
              ["Tháo gel cũ", "35", "20", "Ủ mười ngón cùng lúc"],
              ["Làm da và nền", "35", "35", "Giữ nguyên"],
              ["Sơn màu", "30", "25", "Đồ có sẵn trên khay, giờ đèn giữ nguyên"],
              ["Trang trí", "20", "10", "Mẫu chốt trước"],
              ["Cộng", "120", "90", "Bớt 30 phút"],
            ],
          },
        },
        { p: "Mỗi tuần chỉ sửa một chỗ: tuần một soạn khay, tuần hai tháo gel, tuần ba chốt mẫu, tuần bốn bấm giờ lại. Sửa cả ba trong một ngày thì Hân lại rối, mà bạn cũng không biết chỗ nào có tác dụng." },
      ],
    },
    {
      id: "bon-khach-thanh-nam",
      title: "Tám tiếng: bốn khách thành năm",
      blocks: [
        { img: { src: img("bon-khach-thanh-nam"), w: 900, h: 980, alt: "Khung hình video: 8 tiếng, 4 khách, bây giờ 5 khách, ghi chú ví dụ minh họa", caption: "Cùng tám tiếng làm việc." } },
        { p: "Tám tiếng là 480 phút. Chia 120 được 4 khách. Chia 90 được 5 khách, dư 30 phút. Chia 30 phút đó cho năm lần dọn bàn thì mỗi lần 6 phút, và giờ ăn trưa phải nằm ngoài tám tiếng này. Cho nên năm khách là mức tối đa, đừng ép lên sáu." },
        { p: "Thêm một khách mỗi ngày, tuần làm năm ngày là thêm năm khách. Nếu một bộ giá 400K như ví dụ trong bài [khách trả 400K, chủ tiệm còn bao nhiêu](lesson:loi-nhuan-mot-bo-mong) thì doanh thu thêm 5 × 400K = 2 triệu một tuần. Đó là doanh thu, chưa trừ vật liệu và tiền công." },
        { p: "Khi Hân nhanh hơn, nhớ sửa lại giờ trên lịch. VaraaAi cho bạn đặt [thời lượng từng dịch vụ và thời gian dọn dẹp](lesson:dich-vu) sau mỗi khách. Đặt theo giờ thật đã bấm, vì để 90 phút trong khi Hân vẫn làm 110 thì khách sau lại ngồi nhìn đồng hồ." },
      ],
    },
  ],
  howTo: {
    title: "Bấm giờ một bộ móng",
    id: "bam-gio-mot-bo",
    after: "ba-cho-sua",
    lead: "Cần điện thoại, một tờ giấy và một người ngồi ghi.",
    steps: [
      { name: "Báo cho thợ và khách", text: "Nói rõ mục đích. Chọn một bộ bình thường, đừng chọn ngày đông nhất." },
      { name: "Ghi giờ ở bốn mốc", text: "Xong tháo gel, xong nền, xong màu, xong trang trí. Ghi phút, không cần giây." },
      { name: "Gạch mỗi lần đứng lên", text: "Ghi luôn lấy món gì. Đó là danh sách cho khay." },
      { name: "Đo ba bộ rồi lấy trung bình", text: "Một bộ chưa nói lên gì. Ví dụ 125, 115 và 120 phút thì trung bình là 120." },
      { name: "Chọn một chỗ sửa", text: "Để thợ tự chọn chỗ muốn sửa trước. Tuần sau đo lại đúng bước đó." },
    ],
  },
  faq: [
    { q: "Một bộ móng gel làm bao lâu là bình thường?", a: "Tùy có tháo gel cũ, có trang trí hay không. Trong ví dụ, Hân làm 120 phút rồi còn 90. Lấy giờ trung bình của thợ lâu năm trong tiệm bạn làm mốc sẽ sát hơn con số của tiệm khác." },
    { q: "Thợ làm chậm vì kỹ quá, có nên bắt làm ẩu bớt không?", a: "Không. Giữ phần da, nền và giờ hơ đèn. Tìm phút ở chỗ lấy đồ, chỗ chờ và chỗ đổi mẫu trước." },
    { q: "Dùng đèn mạnh hơn để hơ nhanh hơn được không?", a: "Chỉ khi hãng gel nói đèn đó dùng được và ghi số giây cụ thể. Đèn và gel không hợp nhau thì mặt ngoài khô mà bên trong có thể chưa chín." },
    { q: "Khách ngồi chờ thì nói gì?", a: "Ra chào, nói đúng số phút: “Còn 15 phút nữa tới chị, chị uống nước giùm em.” Rồi hỏi khách có muốn xem mẫu trước không, vậy là mẫu được chốt luôn trong lúc chờ." },
    { q: "Sau bốn tuần mà thợ vẫn chậm thì sao?", a: "Đo lại xem bước nào không đổi rồi nhờ thợ lâu năm ngồi cạnh đúng bước đó. Có người hợp với bộ khó, giá cao và nhiều giờ hơn là chạy số khách." },
  ],
  related: ["phong-van-tho-nail", "tuan-dau-cua-tho-moi", "thao-gel", "dich-vu"],
};

export default article;
