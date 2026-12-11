import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/pedicure-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cham-soc-chan-mua-dong",
  lesson: "pedicure-mua-dong",
  category: "tips",
  title: "Chăm sóc chân mùa đông: một buổi pedicure 60 phút gồm những gì",
  metaTitle: "Chăm sóc chân mùa đông: pedicure 60 phút gồm 5 bước",
  metaDescription:
    "Chăm sóc chân mùa đông: vì sao gót chân khô ráp khi trời lạnh, một buổi pedicure 60 phút gồm 5 bước nào, vì sao không cạo gót sâu và chăm chân ở nhà ra sao.",
  keyword: "chăm sóc chân mùa đông",
  keywords: ["pedicure mùa đông", "gót chân khô mùa đông", "pedicure gồm những bước nào", "spa chân 60 phút", "tẩy da chết chân", "dưỡng ẩm gót chân buổi tối"],
  excerpt: "Giày kín cả ngày, hơi sưởi khô trong nhà: mùa đông là lúc gót chân khô ráp nhất. Đây là năm bước của một buổi pedicure 60 phút và việc nhỏ nên làm ở nhà mỗi tối.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("doi-chan-son-mong-do-ben-tat-len-mua-dong"),
    alt: "Đôi bàn chân sơn móng đỏ mận đặt trên khăn bông trắng, bên cạnh là đôi tất len đan và một ngọn nến trên ghế gỗ",
  },
  takeaways: [
    "Mùa đông chân ở trong giày kín cả ngày, trong nhà lại có sưởi khô, nên **gót chân dễ khô và thô ráp hơn mùa hè**.",
    "Một buổi pedicure khoảng **60 phút** gồm năm bước: ngâm chân, tẩy da chết, làm mịn gót, cắt dũa móng và dưỡng ẩm.",
    "Bước quan trọng nhất mùa đông là **làm mịn gót**: chỉ dũa nhẹ lớp da khô, không cạo sâu.",
    "Ở nhà, **thoa kem dưỡng mỗi tối rồi đi tất** để giữ gót mềm đến lần làm sau.",
  ],
  intro: [
    "Chăm sóc chân mùa đông thường bị gác lại, vì đôi chân nằm trong tất và giày cả mùa, không ai nhìn thấy. Nhưng chính lúc này gót chân khô nhanh nhất: giày kín cả ngày, ra đường thì lạnh, vào nhà thì hơi sưởi làm không khí khô. Gót chân thô ráp, móc vào tất, và có khi bắt đầu nứt ở mép.",
    "Bài viết đi theo bài học “Pedicure mùa đông: vì sao đôi chân cần chăm khi trời lạnh?” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, từ tiệm Moja Beauty ở Helsinki. Đọc xong, bạn sẽ biết một buổi pedicure một tiếng gồm những bước nào, vì sao từng bước lại có ích, và nên làm gì ở nhà giữa hai lần ra tiệm.",
  ],
  sections: [
    {
      id: "vi-sao-chan-kho-mua-dong",
      title: "Vì sao chân khô và thô ráp hơn vào mùa đông",
      blocks: [
        { p: "Da lòng bàn chân dày, chịu cả sức nặng cơ thể mỗi bước đi, và gần như không có tuyến dầu như da mặt. Độ ẩm của nó phụ thuộc nhiều vào môi trường xung quanh. Mùa đông, môi trường ấy khô hơn hẳn." },
        {
          ul: [
            "**Giày kín cả ngày:** chân bí trong giày rồi lại khô đi khi bạn cởi giày ở nơi có sưởi.",
            "**Hơi sưởi trong nhà:** không khí ấm lên nhưng không có thêm hơi nước, da mất ẩm nhanh hơn.",
            "**Ít để ý:** chân giấu trong tất cả mùa nên lớp da khô ở gót cứ dày dần mà không ai thấy.",
          ],
        },
        { p: "Lớp da khô ở gót không mềm như da thường. Nó cứng, kém đàn hồi, nên khi dày lên thì dễ nứt ở mép. Một buổi pedicure vào mùa lạnh giúp gỡ lớp da khô ấy trước khi nó thành vết nứt." },
      ],
    },
    {
      id: "pedicure-60-phut-gom-gi",
      title: "Một buổi pedicure 60 phút gồm những bước nào",
      blocks: [
        { p: "Bài học chia một buổi pedicure khoảng một tiếng thành năm bước. Thời gian dưới đây là con số gần đúng; thợ có thể làm lâu hơn ở bước gót nếu da của bạn khô nhiều." },
        {
          table: {
            head: ["Bước", "Việc làm", "Khoảng"],
            rows: [
              ["1. Ngâm chân", "Nước ấm làm da mềm, chân ấm lên", "10 phút"],
              ["2. Tẩy da chết", "Mu bàn chân và cổ chân", "10 phút"],
              ["3. Làm mịn gót", "Dũa nhẹ lớp da khô, không cạo sâu", "15 phút"],
              ["4. Cắt dũa móng", "Dáng móng gọn, viền da sạch", "15 phút"],
              ["5. Dưỡng ẩm", "Kem dưỡng đặc và massage", "10 phút"],
            ],
          },
        },
        { h3: "Bước 1: ngâm chân nước ấm" },
        { p: "Ngâm chân trong nước ấm để da mềm ra, nhất là lớp da khô ở gót, nhờ vậy các bước sau nhẹ nhàng hơn. Sau một ngày lạnh, đây cũng là lúc đôi chân ấm lên và bạn bắt đầu thả lỏng. Nước chỉ cần ấm dễ chịu, không nóng." },
        { img: { src: img("ngam-chan-nuoc-am-trong-bon-pedicure"), alt: "Đôi bàn chân ngâm trong bồn pedicure trắng đầy nước ấm có bọt và vài lát cam, bên cạnh là khăn bông trắng gấp gọn", caption: "Bước một: nước ấm làm mềm da trước khi làm gót." } },
        { h3: "Bước 2: tẩy da chết mu bàn chân và cổ chân" },
        { p: "Thợ xoa hạt tẩy da chết nhẹ nhàng lên mu bàn chân và cổ chân. Vùng da này mỏng hơn gót nhiều, nên chỉ cần xoa nhẹ để làm bong lớp da khô bên ngoài, giúp kem dưỡng ở bước cuối thấm đều hơn." },
        { h3: "Bước 3: làm mịn gót, bước quan trọng nhất mùa đông" },
        { p: "Đây là bước bài học nhấn mạnh nhất. Thợ dùng dũa chân dũa nhẹ lớp da khô ở gót cho đến khi mặt gót mịn, rồi dừng. Gót chân không cần trắng hồng như da em bé. Một lớp da dày vừa phải là lớp đệm tự nhiên giúp bạn đi lại thoải mái." },
        { img: { src: img("dua-nhe-da-kho-o-got-chan"), alt: "Hai bàn tay đeo găng nitrile đen cầm dũa chân kim loại dũa nhẹ phần gót chân khô của khách đang gác chân trên khăn trắng", caption: "Dũa nhẹ lớp da khô, dừng khi mặt gót đã mịn." } },
        { p: "Vì sao không cạo thật sâu? Cạo quá tay dễ làm trầy da, đau khi đi, và lớp da mới lộ ra mỏng, dễ khô nứt lại. Cách nhẹ tay và đều đặn cho kết quả êm hơn qua cả mùa đông." },
        { h3: "Bước 4: cắt dũa móng chân" },
        { p: "Móng chân được cắt gọn và dũa dáng, viền da quanh móng được làm sạch. Móng chân gọn thì không cấn vào giày và không làm thủng tất, điều bạn sẽ thấy ngay khi đi giày đông cả ngày." },
        { img: { src: img("dua-mong-chan-gon-gang"), alt: "Thợ đeo găng đen giữ ngón chân cái của khách và dũa đầu móng chân bằng dũa giấy trên nền khăn bông trắng" } },
        { h3: "Bước 5: dưỡng ẩm và massage" },
        { p: "Buổi pedicure kết thúc bằng một lớp kem dưỡng đặc, thoa lên gót và lòng bàn chân kèm massage. Kem giữ ẩm cho lớp da vừa được làm mịn, còn massage giúp đôi chân thư giãn trước khi bạn lại xỏ chân vào giày đông." },
        { img: { src: img("thoa-kem-duong-dac-va-massage-gan-ban-chan"), alt: "Thợ đeo găng đen thoa kem dưỡng trắng lên gót và lòng bàn chân của khách, bên cạnh là đôi tất len xám đặt trên bàn gỗ", caption: "Kem dưỡng đặc giữ ẩm cho lớp da vừa được làm mịn." } },
      ],
    },
    {
      id: "o-nha-giua-hai-lan",
      title: "Ở nhà giữa hai lần pedicure",
      blocks: [
        { p: "Một buổi pedicure làm gót mềm ngay, nhưng giữ được bao lâu là nhờ việc bạn làm ở nhà. Lời dặn cuối của bài học rất ngắn: thoa kem mỗi tối rồi đi tất." },
        {
          ol: [
            "Buổi tối, sau khi tắm, lau khô chân, cả kẽ ngón.",
            "Thoa một lớp kem dưỡng chân loại đặc lên gót và lòng bàn chân, xoa cho thấm.",
            "Đi một đôi tất sạch để kem không dính ra chăn và giữ ẩm cho gót qua đêm.",
          ],
        },
        { note: "Để tuýp kem dưỡng chân ngay cạnh giường. Thấy nó mỗi tối thì dễ thành thói quen hơn nhiều.", kind: "tip", title: "Mẹo nhỏ" },
        { p: "Nếu gót chân của bạn đã bắt đầu nứt, cách kết hợp chăm ở nhà với spa chân ở tiệm, và khi nào cần gặp chuyên gia, có trong bài [gót chân nứt nẻ](lesson:got-chan-nut-ne). Tay và móng cũng khô vào mùa lạnh; bài [chăm sóc móng tay mùa đông](lesson:mi-mong-mua-dong) và [dầu dưỡng viền móng](lesson:dau-duong-vien-mong) nói về phần đó." },
      ],
    },
    {
      id: "an-toan",
      title: "Khi nào nên hỏi chuyên gia trước",
      blocks: [
        { note: "Nếu bạn bị tiểu đường hoặc tuần hoàn máu ở chân kém, hãy hỏi chuyên gia chăm sóc chân (ở Phần Lan là jalkahoitaja) hoặc bác sĩ trước khi tự chăm chân ở nhà, và báo cho tiệm khi đặt lịch. Vết nứt sâu, đau, chảy máu, sưng hay đỏ cũng là việc của chuyên gia hoặc bác sĩ, không phải của buổi pedicure làm đẹp.", kind: "warn", title: "An toàn trước hết" },
        { p: "Pedicure ở tiệm làm đẹp là chăm sóc da và móng khỏe. Trong một buổi làm sạch sẽ, dụng cụ kim loại được tiệt trùng và bồn ngâm được làm sạch sau mỗi khách; bạn có thể hỏi tiệm về điều này. Phía người làm nghề được viết trong bài [chăm sóc tay chân tại spa](lesson:spa-tay-chan-hieu-dung)." },
        { p: "Moja Beauty có dịch vụ spa chân 60 phút (Spa-jalkahoito) ở Helsinki. Bạn có thể [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ, xong." },
      ],
    },
  ],
  faq: [
    {
      q: "Mùa đông chân luôn đi tất, có cần pedicure không?",
      a: "Có. Chính vì chân ở trong giày kín và nhà có sưởi khô nên gót chân khô và thô ráp hơn mùa hè. Lớp da khô dày dần mà bạn không để ý, đến khi gót đã nứt ở mép.",
    },
    {
      q: "Một buổi pedicure gồm những bước nào?",
      a: "Một buổi khoảng 60 phút gồm năm bước: ngâm chân nước ấm, tẩy da chết mu bàn chân và cổ chân, làm mịn gót, cắt dũa móng và làm sạch viền da, cuối cùng là kem dưỡng đặc và massage.",
    },
    {
      q: "Có nên cạo sạch hết da ở gót chân không?",
      a: "Không. Chỉ nên dũa nhẹ lớp da khô đến khi mặt gót mịn. Cạo quá sâu dễ làm trầy và đau, và lớp da mỏng lộ ra lại khô nứt nhanh hơn.",
    },
    {
      q: "Bao lâu nên đi pedicure một lần vào mùa đông?",
      a: "Nên làm định kỳ, ví dụ khoảng mỗi tháng một lần, và giữa hai lần thì thoa kem dưỡng cho gót mỗi tối. Thợ có thể gợi ý nhịp phù hợp sau khi xem chân bạn.",
    },
    {
      q: "Sau pedicure nên chăm chân ở nhà thế nào?",
      a: "Mỗi tối lau khô chân, thoa một lớp kem dưỡng đặc lên gót và lòng bàn chân, rồi đi tất sạch qua đêm. Việc nhỏ này giữ cho gót mềm lâu hơn sau buổi làm ở tiệm.",
    },
    {
      q: "Người bị tiểu đường có làm pedicure được không?",
      a: "Hãy hỏi chuyên gia chăm sóc chân hoặc bác sĩ trước, và báo cho tiệm khi đặt lịch. Với bàn chân của người tiểu đường hay tuần hoàn kém, chăm sóc nên do người có chuyên môn hướng dẫn.",
    },
  ],
  related: ["got-chan-nut-ne", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
