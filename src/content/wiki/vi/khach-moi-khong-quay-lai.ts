import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-moi-khong-quay-lai/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-giu-khach-tiem-nail-quay-lai",
  lesson: "khach-moi-khong-quay-lai",
  category: "marketing",
  title: "Cách giữ khách tiệm nail: vì sao khách mới khen đẹp rồi không quay lại",
  metaTitle: "Cách giữ khách tiệm nail: 3 thói quen để khách quay lại",
  metaDescription:
    "Cách giữ khách tiệm nail khi khách khen đẹp rồi đi luôn: hẹn lần sau lúc tính tiền, ghi sở thích, ba ngày sau nhắn hỏi thăm. Có câu nói và tin nhắn mẫu.",
  keyword: "cách giữ khách tiệm nail",
  keywords: ["khách mới không quay lại tiệm nail", "tỉ lệ khách quay lại", "hẹn lịch lần sau khi tính tiền", "tin nhắn hỏi thăm khách làm nail", "giữ chân khách làm móng", "làm sao để khách quay lại"],
  excerpt: "Khách không chê gì cả, họ chỉ bận rồi quên. Ba thói quen nhỏ ở quầy và sau buổi làm giúp tiệm nằm lại trong lịch của khách.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-moi-khong-quay-lai"),
    alt: "Tranh minh họa: bên trái là chủ tiệm áo đỏ mận, tạp dề vàng cầm máy tính, bên phải là một người khách",
  },
  takeaways: [
    "Đếm xem tháng trước có bao nhiêu khách mới và bao nhiêu người quay lại. Ví dụ trong video: **40 khách mới, 10 người quay lại**.",
    "Phần nhiều khách không chê. Họ bận, rồi tiện đâu thì làm đó.",
    "Ba thói quen: **hẹn lần sau ngay lúc tính tiền, ghi lại sở thích, ba ngày sau nhắn hỏi thăm**.",
    "Tin hỏi thăm không kèm bán hàng. Khách chưa muốn hẹn thì đừng ép.",
    "Trong ví dụ, 8 khách quay lại thêm × 300 nghìn là **2,4 triệu**.",
  ],
  intro: [
    "Cách giữ khách tiệm nail ít khi nằm ở một chương trình khuyến mãi lớn. Nó nằm ở mấy phút khách đứng trả tiền, và ở vài ngày sau đó. Khách khen đẹp, cười, ra về, rồi bạn không gặp lại nữa. Bạn nghĩ mãi không ra mình làm sai chỗ nào, mà có khi chẳng sai gì cả.",
    "Bài viết đi cùng bài học video “Khách mới khen đẹp mà không quay lại: làm sao giữ?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và khách Mai là nhân vật minh họa, các con số là ví dụ. Câu nói, tin nhắn mẫu và cách tính bên dưới là phần viết thêm.",
  ],
  sections: [
    {
      id: "dem-khach-quay-lai",
      title: "Đếm trước đã: 40 khách mới, mấy người quay lại?",
      blocks: [
        { p: "Chị Thu mở sổ. Tháng trước tiệm có 40 khách mới, quay lại chỉ có 10. Tức là 30 người đi luôn, tỉ lệ quay lại là 10 chia 40, bằng 25%. Trước khi đếm, chị cứ nghĩ tiệm vẫn đông, vì ngày nào cũng có mặt mới." },
        { img: { src: img("khach-moi-quay-lai-truoc"), w: 900, h: 980, alt: "Biểu đồ trong video: 40 khách mới, 10 người quay lại, 30 người đi luôn, ghi chú ví dụ minh họa", caption: "Tháng trước: 10 trên 40 khách mới quay lại." } },
        { p: "Muốn số của bạn có nghĩa, hãy chờ đủ thời gian. Khách làm móng tháng trước có thể ba bốn tuần mới tới kỳ làm lại. Vì vậy đếm nhóm khách mới của một tháng, rồi cuối tháng kế tiếp mới xem ai đã trở lại. Dùng cùng một cách đếm cho mọi tháng." },
        { p: "Nếu tiệm dùng VaraaAi thì khỏi đếm tay: [sổ khách hàng](lesson:khach-hang) tự lập từ lịch hẹn, có số khách mới 30 ngày, tỉ lệ quay lại và nhóm “Lâu chưa quay lại”." },
      ],
    },
    {
      id: "vi-sao-khach-khong-quay-lai",
      title: "Khách không chê, khách quên",
      blocks: [
        { p: "Chị Thu hỏi thăm vài người. Câu trả lời làm chị vừa mừng vừa tiếc: “Tiệm làm đẹp mà, tại em quên mất.” Không ai chê. Họ bận, tới lúc móng cũ xấu thì tiện đâu làm đó." },
        { p: "Bạn cũng nên hỏi thật vài khách cũ, vì tiệm bạn có thể có lý do khác: chờ lâu, khó đặt giờ, giá không rõ. Câu hỏi nên nhẹ, để người ta dễ nói thật:" },
        { note: "“Dạ em Thu ở tiệm móng nè chị. Lâu rồi chưa gặp chị, em hỏi thật để tiệm làm tốt hơn: lần trước có gì chị chưa ưng không ạ?” Nhận được câu trả lời nào cũng cảm ơn, đừng giải thích dài.", kind: "tip", title: "Tin nhắn hỏi khách cũ" },
        { p: "Nếu nhiều người cùng nói một chuyện, sửa chuyện đó trước. Còn nếu họ chỉ quên, ba thói quen sau đây là dành cho bạn." },
      ],
    },
    {
      id: "ba-thoi-quen",
      title: "Ba thói quen để khách quay lại",
      blocks: [
        { h3: "Thói quen 1: hẹn lần sau ngay lúc tính tiền" },
        { p: "Lúc khách đang ngắm tay và vui là lúc dễ hẹn nhất. Chị Thu hỏi: “Ba tuần nữa, chị giữ giờ này cho em nhé?” Câu này có ngày, có giờ, khách chỉ cần gật hoặc đổi. Hỏi “Bữa nào em ghé nữa nha” thì khách cũng gật, rồi quên." },
        { img: { src: img("hen-lan-sau-luc-tinh-tien"), w: 900, h: 980, alt: "Khung hình video “Hẹn ngay lúc tính tiền” với tin của chị Thu: “3 tuần nữa, giữ giờ này nhé?”", caption: "Câu hẹn có sẵn ngày và giờ." } },
        { h3: "Thói quen 2: ghi lại khách thích gì" },
        { p: "Tờ ghi của chị Thu về khách Mai chỉ có một dòng: hồng sữa, móng ngắn, hay đi Thứ Sáu. Lần sau ai làm cho Mai cũng khỏi hỏi lại từ đầu, và biết gợi ý giờ Thứ Sáu." },
        { img: { src: img("ghi-lai-so-thich-khach"), w: 900, h: 980, alt: "Khung hình video “Ghi lại sở thích”: khách Mai, hồng sữa, móng ngắn, hay đi Thứ Sáu", caption: "Một dòng là đủ cho mỗi khách." } },
        { h3: "Thói quen 3: ba ngày sau, nhắn hỏi thăm" },
        { p: "“Móng có sao không em?” Chỉ vậy thôi. Ba ngày là lúc khách đã dùng tay bình thường, nếu có chỗ bong hay cấn thì họ đã biết. Khách có chuyện sẽ nói với bạn trước khi kể với người khác, còn khách hài lòng thì nhớ tên tiệm thêm một lần." },
        { note: "Tin hỏi thăm chỉ để hỏi thăm, đừng kèm ưu đãi hay bảng giá. Và chỉ nhắn cho khách đã đồng ý nhận tin. Quy định về tin nhắn quảng cáo và dữ liệu khách mỗi nước một khác, bạn kiểm tra nơi mình mở tiệm.", kind: "warn", title: "Đừng bán hàng trong tin này" },
      ],
    },
    {
      id: "cau-noi-mau-tai-quay",
      title: "Câu nói mẫu cho từng kiểu khách",
      blocks: [
        {
          table: {
            head: ["Khách trả lời", "Bạn nói"],
            rows: [
              ["“Ừ, giữ giờ đó đi em”", "“Dạ em ghi rồi nha. Cần đổi thì chị báo em trước một ngày giúp em.”"],
              ["“Chưa biết lịch sao nữa”", "“Không sao chị. Em gửi link, chị xem lịch rồi tự chọn giờ lúc nào cũng được.”"],
              ["“Để chị gọi lại”", "“Dạ, cảm ơn chị. Bộ này đẹp khoảng ba tuần, chị canh giúp em nha.”"],
              ["“Chị ở xa, ít ghé lắm”", "“Dạ, khi nào có dịp qua đây chị nhắn em, em giữ giờ cho.”"],
            ],
          },
        },
        { p: "Nói một lần rồi thôi. Khách chưa muốn hẹn mà hỏi tới lần thứ hai thì buổi làm vui vẻ kết thúc bằng cảm giác bị ép. Thay vào đó, đưa họ [đường link đặt lịch của tiệm](lesson:chia-se-link), để mười giờ tối họ chợt nhớ ra thì tự đặt được." },
        { p: "[Thẻ khách quen](lesson:the-khach-quen) cũng là một lý do nhỏ để trở lại, nhất là khi tiệm đã đóng sẵn dấu đầu tiên. Thẻ không thay được ba thói quen trên, nó chỉ giúp khách nhớ tới tiệm khi mở điện thoại." },
      ],
    },
    {
      id: "thang-sau-18-khach",
      title: "Tháng sau: 18 khách quay lại, thêm 2,4 triệu",
      blocks: [
        { p: "Tháng sau tiệm cũng có 40 khách mới, và 18 người quay lại. Từ 25% lên 45%. Chị Thu không tốn thêm tiền quảng cáo, vì số khách mới vẫn y như cũ." },
        { img: { src: img("khach-moi-quay-lai-sau"), w: 900, h: 980, alt: "Biểu đồ trong video: 40 khách mới, 18 người quay lại, 22 người đi luôn, ghi chú ví dụ minh họa", caption: "Tháng sau: 18 trên 40 khách mới quay lại." } },
        { p: "Tính ra tiền: thêm 8 khách, mỗi người 300 nghìn, là 8 × 300.000 = 2,4 triệu. Bảng dưới tính tiền của riêng lần ghé thứ hai, với cùng 40 khách mới và giá 300 nghìn. Dòng cuối là ví dụ mở rộng, không có trong video." },
        {
          table: {
            head: ["Khách quay lại", "Tỉ lệ", "Tiền từ lần ghé thứ hai"],
            rows: [
              ["10 trên 40", "25%", "3 triệu"],
              ["18 trên 40", "45%", "5,4 triệu"],
              ["24 trên 40", "60%", "7,2 triệu"],
            ],
          },
        },
        { p: "Đây là doanh thu, chưa phải lời. Trừ đồ dùng, công thợ và chi phí tiệm rồi mới ra phần còn lại. Và đây là ví dụ, tiệm bạn có thể tăng ít hơn hoặc chậm hơn." },
      ],
    },
  ],
  howTo: {
    title: "Tập ba thói quen trong bốn tuần",
    id: "tap-trong-bon-tuan",
    after: "thang-sau-18-khach",
    lead: "Mỗi tuần thêm một việc, để cả tiệm kịp quen.",
    steps: [
      { name: "Tuần 1: đếm", text: "Ghi số khách mới của tháng trước và bao nhiêu người đã quay lại." },
      { name: "Tuần 2: hẹn ở quầy", text: "Dán câu “Ba tuần nữa, giữ giờ này nhé?” cạnh chỗ tính tiền. Ai thu tiền thì người đó hỏi." },
      { name: "Tuần 3: ghi sở thích", text: "Sau mỗi khách, ghi một dòng: màu, độ dài, ngày hay đi." },
      { name: "Tuần 4: nhắn hỏi thăm", text: "Mỗi sáng xem lại khách mới của ba ngày trước và nhắn từng người một câu ngắn." },
      { name: "Cuối tháng kế tiếp: đếm lại", text: "Dùng đúng cách đếm cũ rồi so hai con số." },
    ],
  },
  faq: [
    { q: "Vì sao khách làm nail một lần rồi không quay lại?", a: "Trong câu chuyện, khách nói tiệm làm đẹp, họ chỉ quên. Tiệm bạn có thể có lý do khác, nên hỏi thẳng vài khách cũ. Nhiều người nói cùng một chuyện thì sửa chuyện đó trước." },
    { q: "Nên hẹn khách làm móng lại sau bao lâu?", a: "Video gợi ý hẹn ba tuần sau. Khoảng cách thật tùy kiểu móng và tay khách, nên thợ vừa làm xong là người đoán đúng nhất. Đề nghị ngày cụ thể rồi để khách đổi nếu cần." },
    { q: "Nhắn tin hỏi thăm có làm phiền khách không?", a: "Một tin ngắn sau ba ngày, chỉ hỏi móng có sao không, thường dễ nhận. Đừng kèm quảng cáo, đừng nhắn nhiều lần, và chỉ nhắn cho khách đã đồng ý nhận tin." },
    { q: "Tỉ lệ khách mới quay lại bao nhiêu là tốt?", a: "Không có một con số chung cho mọi tiệm. Tiệm ở khu du lịch sẽ khác tiệm trong khu dân cư. Hãy so tiệm mình tháng này với tháng trước, cùng một cách đếm." },
    { q: "Có nên giảm giá cho lần thứ hai không?", a: "Nếu khách chỉ quên thì nhắc và hẹn trước đã. Giảm giá làm mất một phần lời ở những người vốn sẽ quay lại. Muốn có quà, thẻ tích điểm dễ kiểm soát hơn vì bạn tự đặt số dấu và phần thưởng." },
  ],
  related: ["khach-noi-lam-tu-nhien", "tra-loi-danh-gia-1-sao", "khach-hang", "the-khach-quen"],
};

export default article;
