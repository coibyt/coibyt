import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-son-theo-tong-da/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mau-son-mong-theo-tong-da",
  lesson: "mau-son-theo-tong-da",
  category: "tips",
  title: "Màu sơn móng theo tông da: da sáng, trung bình, ngăm hợp màu nào",
  metaTitle: "Màu sơn móng theo tông da: sáng, trung bình, ngăm",
  metaDescription:
    "Chọn màu sơn móng theo tông da: da sáng hợp nude hồng, đỏ cherry; da trung bình hợp caramel, đỏ gạch; da ngăm hợp mocha, đỏ rượu vang. Cách đoán tông da.",
  keyword: "màu sơn móng theo tông da",
  keywords: ["màu sơn móng cho da ngăm", "màu nail hợp da sáng", "màu sơn gel cho da trung bình", "tông da lạnh hay ấm", "màu nude hợp da tay", "màu móng làm tay thon"],
  excerpt: "Cùng một lọ sơn, tay người này sáng lên, tay người kia xỉn đi. Bài viết gợi ý ba màu hợp cho mỗi tông da, màu nên tránh và cách tự đoán tông da của mình.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-ban-tay-ba-tong-da-son-mau-hop"),
    alt: "Ba bàn tay da sáng, da trung bình và da ngăm đặt trên nền giấy màu kem, móng sơn nude hồng, đỏ cam đất và đỏ rượu vang, xung quanh là lọ sơn và mẫu màu",
  },
  takeaways: [
    "**Da sáng** hợp nude hồng, đỏ cherry và xanh navy; hạn chế nude ngả vàng vì dễ làm tay trông nhợt.",
    "**Da trung bình** hợp nude caramel, đỏ gạch và xanh olive; các tông ấm làm da tay sáng và khỏe hơn.",
    "**Da ngăm** hợp nude mocha, đỏ rượu vang và ánh vàng gold; màu đậm, bóng làm bàn tay trông thon hơn.",
    "Chưa biết tông da? Nhìn mạch máu ở cổ tay: hơi xanh dương là tông lạnh, hơi xanh lá là tông ấm.",
    "Đây là gợi ý để bắt đầu, không phải luật. Thử mẫu màu sát móng dưới ánh sáng ban ngày rồi hãy quyết định.",
  ],
  intro: [
    "Chọn màu sơn móng theo tông da là cách nhanh nhất để bàn tay trông sáng và thon hơn mà không cần đổi kiểu móng. Cùng một màu nude, trên tay người này trông sang, trên tay người kia lại làm da xỉn và nhợt. Lý do nằm ở độ sáng tối và sắc nền của làn da, chứ không phải ở lọ sơn.",
    "Bài viết đi theo bài học “Màu sơn móng theo tông da: da sáng, trung bình, ngăm” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách từ salon Moja Beauty ở Helsinki. Đọc xong, bạn sẽ biết mình thuộc nhóm nào, ba màu nên thử trước và màu nào nên cân nhắc.",
  ],
  sections: [
    {
      id: "tong-da-va-sac-nen",
      title: "Tông da và sắc nền: hai thứ khác nhau",
      blocks: [
        { p: "Khi nói “tông da”, người ta thường gộp hai chuyện làm một. Thứ nhất là độ sáng tối: da sáng, da trung bình hay da ngăm. Thứ hai là sắc nền, lớp màu nằm bên dưới: ngả hồng, xanh (tông lạnh) hay ngả vàng, đào (tông ấm). Có cả người ở giữa, gọi là tông trung tính." },
        { p: "Bài học chia theo độ sáng tối vì đó là thứ ai cũng tự nhìn ra được. Sắc nền giúp bạn tinh chỉnh thêm: hai người cùng da sáng, người tông lạnh thường hợp nude hồng hơn, người tông ấm có thể mặc nude be đẹp hơn." },
        { note: "Màu sơn trong lọ thường trông khác khi đã lên móng, và ánh đèn trong tiệm khác ánh sáng ngoài trời. Muốn biết màu thật trên tay mình, hãy xem mẫu màu sát móng gần cửa sổ.", kind: "info", title: "Màu trong lọ, màu trên tay" },
      ],
    },
    {
      id: "cach-doan-tong-da",
      title: "Cách đoán tông da qua mạch máu ở cổ tay",
      blocks: [
        { p: "Mẹo trong bài học rất đơn giản: lật cổ tay lên, nhìn mạch máu dưới ánh sáng ban ngày." },
        {
          ul: [
            "**Mạch hơi xanh dương hoặc tím:** bạn nhiều khả năng thuộc tông lạnh.",
            "**Mạch hơi xanh lá:** bạn nhiều khả năng thuộc tông ấm.",
            "**Khó nói là màu nào, thấy cả hai:** có thể bạn thuộc tông trung tính, và phần lớn các màu đều ổn.",
          ],
        },
        { p: "Đây là cách ước lượng, không chính xác tuyệt đối. Bạn có thể kiểm tra thêm bằng trang sức: nếu bạc trông hợp hơn trên da, nghiêng về tông lạnh; nếu vàng trông hợp hơn, nghiêng về tông ấm. Khi vẫn còn phân vân, thợ có thể đặt vài mẫu màu cạnh tay bạn để so trực tiếp." },
      ],
    },
    {
      id: "mau-hop-tung-tong-da",
      title: "Màu sơn móng hợp từng tông da",
      blocks: [
        {
          table: {
            head: ["Tông da", "Ba màu nên thử", "Nên cân nhắc"],
            rows: [
              ["Da sáng", "Nude hồng, đỏ cherry, xanh navy", "Nude quá vàng, dễ làm tay nhợt"],
              ["Da trung bình", "Nude caramel, đỏ gạch, xanh olive", "Màu quá lạnh, quá nhạt có thể làm da xám đi"],
              ["Da ngăm", "Nude mocha, đỏ rượu vang, ánh vàng gold", "Nude quá sáng, trông như lớp phấn trên móng"],
            ],
          },
        },
        { h3: "Da sáng: nude hồng, đỏ cherry, xanh navy" },
        { p: "Da sáng, nhất là da có sắc nền hồng, hợp những màu có chút hồng hoặc chút xanh. Nude hồng cho vẻ sạch sẽ, nhẹ nhàng hằng ngày. Đỏ cherry là màu đỏ cổ điển, rõ nét mà không gắt. Xanh navy là lựa chọn tối màu thay cho đen, mềm hơn trên làn da sáng." },
        { p: "Bài học khuyên hạn chế nude quá vàng. Trên da sáng, màu be ngả vàng dễ hòa vào da theo kiểu xấu, làm ngón tay trông nhợt nhạt và thiếu sức sống." },
        { img: { src: img("da-sang-son-nude-hong"), alt: "Bàn tay da sáng cầm cốc sứ màu kem, móng hạnh nhân sơn gel nude hồng bóng, tay áo len trắng ngà", caption: "Nude hồng trên da sáng: sạch, nhẹ và không làm tay nhợt." } },
        { h3: "Da trung bình: nude caramel, đỏ gạch, xanh olive" },
        { p: "Da trung bình hay da ô liu thường có sắc nền ấm. Các màu ấm như nude caramel, đỏ gạch hay xanh olive đi cùng sắc nền ấy, làm da tay trông sáng và khỏe hơn. Đỏ gạch là kiểu đỏ ngả cam đất, ít chói hơn đỏ tươi và rất hợp mùa thu đông." },
        { img: { src: img("da-trung-binh-son-do-gach"), alt: "Bàn tay da trung bình ngả ấm đặt trên khăn trắng, móng hạnh nhân sơn gel đỏ gạch bóng, tay áo len màu lạc đà", caption: "Đỏ gạch là kiểu đỏ ấm, làm da trung bình sáng lên." } },
        { h3: "Da ngăm: nude mocha, đỏ rượu vang, ánh vàng gold" },
        { p: "Da ngăm cực hợp các màu sâu và có độ bóng. Nude mocha là màu nude đúng nghĩa cho da ngăm, gần với màu da thay vì sáng hơn hẳn. Đỏ rượu vang cho vẻ sang trọng, còn ánh vàng gold nổi bật đẹp trên nền da tối, nhất là vào mùa lễ." },
        { p: "Theo bài học, màu đậm và bóng làm bàn tay trông thon hơn. Màu tối làm dáng móng nổi rõ, còn lớp bóng bắt sáng, nên ngón tay trông gọn hơn." },
        { img: { src: img("da-ngam-son-do-ruou-vang"), alt: "Bàn tay da ngăm đeo nhẫn vàng mảnh giơ lên cạnh rèm cửa sáng, móng sơn gel đỏ rượu vang có độ bóng cao", caption: "Đỏ rượu vang bóng trên da ngăm." } },
      ],
    },
    {
      id: "thu-mau-truoc-khi-son",
      title: "Thử màu trước khi sơn: vài mẹo nhỏ",
      blocks: [
        { p: "Bảng ở trên là điểm khởi đầu. Màu bạn thích và hợp với tủ đồ cũng quan trọng không kém. Vài cách để chọn chắc tay hơn:" },
        {
          ol: [
            "Đặt mẫu màu sát lên móng, đừng chỉ nhìn trên bảng màu. Màu cạnh da tay mới là màu bạn sẽ thấy mỗi ngày.",
            "Xem dưới ánh sáng ban ngày nếu được, vì đèn trắng hay đèn vàng trong nhà đều làm màu lệch đi.",
            "Nghĩ đến dịp và thời gian: màu đậm bóng đẹp cho tiệc cuối năm, nude hợp đi làm và dễ nhìn hơn khi móng mọc dài ra.",
            "Để ý dáng móng: màu đậm trên móng dài, thon càng làm tay thon; trên móng rất ngắn, màu đậm cho vẻ gọn và hiện đại.",
          ],
        },
        { note: "Màu nude và màu sáng che chỗ móng mọc ra kín đáo hơn màu đậm. Nếu bạn muốn bộ móng trông gọn đến lần dặm sau, đây là điểm đáng tính.", kind: "tip", title: "Móng mọc dài" },
        { p: "Màu chỉ là một nửa. Dáng móng cũng thay đổi cách bàn tay trông, xem bài [5 dáng móng phổ biến](lesson:5-dang-mong). Nếu bạn đang chuẩn bị cho một dịp cụ thể, bài [combo mi và móng cho 4 dịp](lesson:combo-4-dip) có gợi ý màu đi kèm kiểu mi." },
      ],
    },
    {
      id: "giu-mau-dep",
      title: "Giữ màu đẹp sau khi sơn",
      blocks: [
        { p: "Màu đẹp đến đâu cũng kém đi nếu viền da quanh móng khô và xước. Một giọt dầu dưỡng mỗi tối giúp viền da mềm, bộ móng trông mới lâu hơn; chuyện này có trong bài [dầu dưỡng viền móng](lesson:dau-duong-vien-mong). Muốn sơn gel không bong sớm, xem thêm [5 thói quen làm móng gel nhanh bong](lesson:5-thoi-quen-gel-bong)." },
        { p: "Chưa chắc màu nào hợp? Ở Moja Beauty, thợ sẽ đặt mẫu màu cạnh tay bạn và cùng chọn. Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  faq: [
    {
      q: "Da ngăm nên sơn móng màu gì?",
      a: "Da ngăm rất hợp nude mocha, đỏ rượu vang và ánh vàng gold. Các màu đậm, có độ bóng làm bàn tay trông thon hơn, còn nude quá sáng dễ trông như một lớp phấn trên móng.",
    },
    {
      q: "Da sáng sơn màu nude nào đẹp?",
      a: "Da sáng thường hợp nude hồng hơn nude be. Nude ngả vàng dễ làm tay trông nhợt, trong khi chút hồng trong màu giúp ngón tay trông tươi hơn.",
    },
    {
      q: "Làm sao biết da mình tông lạnh hay tông ấm?",
      a: "Nhìn mạch máu ở cổ tay dưới ánh sáng ban ngày: hơi xanh dương là tông lạnh, hơi xanh lá là tông ấm, khó phân biệt thì có thể là tông trung tính. Đây chỉ là cách ước lượng; thợ có thể so mẫu màu cạnh tay bạn để chắc hơn.",
    },
    {
      q: "Màu móng nào làm tay trông thon hơn?",
      a: "Theo bài học, màu đậm và bóng làm bàn tay trông thon hơn, nhất là trên da ngăm. Dáng móng thon và dài vừa phải cũng giúp ngón tay trông dài ra.",
    },
    {
      q: "Không hợp tông da thì có được sơn màu mình thích không?",
      a: "Được. Gợi ý theo tông da chỉ giúp bạn chọn nhanh hơn. Nếu bạn thích một màu ngoài bảng, thợ có thể tìm một sắc gần đó, ấm hơn hay lạnh hơn một chút, để hợp da hơn.",
    },
  ],
  related: ["5-dang-mong", "combo-4-dip", "dau-duong-vien-mong", "5-thoi-quen-gel-bong"],
};

export default article;
