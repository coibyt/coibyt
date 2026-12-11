import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cay-mat-hay-di-ung/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cay-mat-sau-khi-noi-mi",
  lesson: "cay-mat-hay-di-ung",
  category: "tips",
  title: "Cay mắt sau khi nối mi: do hơi keo hay dị ứng keo, phân biệt thế nào",
  metaTitle: "Cay mắt sau khi nối mi: do hơi keo hay dị ứng keo?",
  metaDescription:
    "Cay mắt sau khi nối mi thường do hơi keo và dịu trong ngày; dị ứng keo hay đến sau 1–2 ngày với mí ngứa, sưng, đỏ. Cách phân biệt, nên làm gì, phòng ra sao.",
  keyword: "cay mắt sau khi nối mi",
  keywords: ["dị ứng keo nối mi", "nối mi bị cay mắt", "nối mi bị sưng mí", "hơi keo nối mi", "thử keo trước khi nối mi", "nối mi bị ngứa mắt"],
  excerpt: "Mắt cay, chảy nước ngay sau khi nối mi thường là do hơi keo. Mí ngứa, sưng, đỏ một hai ngày sau thì nhiều khả năng là dị ứng. Cách phân biệt và việc nên làm.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"),
    alt: "Cô gái vừa nối mi xong, mắt hơi đỏ và ngấn nước, đang mỉm cười và chấm nhẹ khăn giấy vào khóe mắt trong tiệm sáng màu",
  },
  takeaways: [
    "**Hơi keo** thường gây cay và chảy nước mắt trong lúc làm hoặc ngay sau đó, rồi dịu dần trong ngày.",
    "**Dị ứng keo** thường đến muộn hơn, khoảng 1–2 ngày sau: mí mắt ngứa, sưng, đỏ, và không tự hết.",
    "Đang nằm nối mà thấy cay: giữ mắt nhắm và báo thợ ngay, đừng hé mắt hay dụi mắt.",
    "Nghi dị ứng: báo tiệm để tháo mi và hỏi bác sĩ. Mắt sưng đau hoặc nhìn mờ thì đi khám ngay.",
    "Lần đầu nối mi, thử keo trên vài sợi rồi chờ 24–48 giờ trước khi làm cả bộ.",
  ],
  intro: [
    "Cay mắt sau khi nối mi là chuyện khá nhiều người gặp ít nhất một lần, và phần lớn là vô hại: hơi keo bay lên khi keo khô làm mắt cay, chảy nước một lúc rồi thôi. Dị ứng keo nối mi thì khác. Nó đến muộn hơn, trông khác và cần xử lý khác. Biết phân biệt hai chuyện này giúp bạn không lo thừa, cũng không bỏ qua một dấu hiệu cần để ý.",
    "Bài viết đi theo bài học “Cay mắt do hơi keo hay dị ứng keo nối mi? Cách phân biệt” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách từ salon Moja Beauty ở Helsinki. Bài viết không thay cho lời khuyên của bác sĩ; nó giúp bạn biết lúc nào chỉ cần chờ, lúc nào nên gọi tiệm và lúc nào nên đi khám.",
  ],
  sections: [
    {
      id: "vi-sao-cay-mat",
      title: "Vì sao nối mi có thể làm cay mắt",
      blocks: [
        { p: "Keo nối mi khô rất nhanh nhờ phản ứng với hơi ẩm trong không khí. Trong lúc khô, keo tỏa ra một chút hơi. Bạn nằm nhắm mắt, nhưng chỉ cần mí hé ra một khe nhỏ là hơi lọt vào, mắt cay và chảy nước. Đó là kích ứng: mắt phản ứng với hơi keo ngay tại chỗ, không liên quan đến hệ miễn dịch." },
        { p: "Dị ứng là chuyện của cơ thể. Hệ miễn dịch “ghi nhớ” một thành phần trong keo và phản ứng với nó, thường sau một khoảng thời gian chứ không phải ngay lập tức. Có người nối mi nhiều lần không sao rồi một ngày bắt đầu bị, nên lần trước ổn không có nghĩa lần sau chắc chắn ổn." },
        { note: "Trong lúc nối, thợ thường đặt miếng che dưới mắt và giữ khoảng cách giữa keo với da. Dù vậy, mắt mỗi người nhạy cảm khác nhau, nên cay nhẹ vẫn có thể xảy ra ở một tiệm cẩn thận.", kind: "info", title: "Cay nhẹ không có nghĩa là làm ẩu" },
      ],
    },
    {
      id: "phan-biet-cay-mat-va-di-ung",
      title: "Phân biệt cay do hơi keo và dị ứng keo",
      blocks: [
        { p: "Bốn câu hỏi giúp bạn nhận ra mình đang gặp chuyện nào: khi nào bắt đầu, trông như thế nào, kéo dài bao lâu và nên làm gì." },
        {
          table: {
            head: ["", "Cay do hơi keo", "Dị ứng keo"],
            rows: [
              ["Khi nào", "Trong lúc làm hoặc ngay sau khi làm", "Thường 1–2 ngày sau"],
              ["Biểu hiện", "Cay, chảy nước mắt, mắt có thể hơi đỏ", "Mí mắt ngứa, sưng, đỏ"],
              ["Kéo dài", "Thường dịu dần trong ngày", "Không tự hết, lần nối sau có thể nặng hơn"],
              ["Nên làm gì", "Nhắm mắt khi làm, báo thợ ngay", "Báo tiệm để tháo mi, hỏi bác sĩ"],
            ],
          },
        },
        { h3: "Cay do hơi keo: đến sớm, đi nhanh" },
        { p: "Bạn thấy cay khi đang nằm, hoặc lúc vừa ngồi dậy mở mắt. Nước mắt chảy ra, lòng trắng có thể hơi hồng. Thường thì vài giờ sau mắt đã dễ chịu hơn, và đến tối gần như hết." },
        { img: { src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"), alt: "Cận cảnh cô gái mới nối mi, mắt ngấn nước và hơi hồng, tay cầm khăn giấy trắng chấm vào khóe mắt", caption: "Cay và chảy nước mắt ngay sau buổi nối thường do hơi keo." } },
        { h3: "Dị ứng keo: đến muộn, không tự hết" },
        { p: "Buổi nối mi diễn ra bình thường, nhưng sáng hôm sau hoặc ngày kế tiếp, mí mắt bắt đầu ngứa, sưng và đỏ. Chỗ bị thường là mí mắt, quanh chân mi, chứ không chỉ là mắt chảy nước. Phản ứng này không dịu dần như cay do hơi keo, và nếu vẫn nối tiếp bằng cùng loại keo thì lần sau có thể nặng hơn." },
        { img: { src: img("mi-mat-sung-do-mot-hai-ngay-sau-khi-noi-mi"), alt: "Người phụ nữ đeo mi nối, hai mí mắt trên sưng nhẹ và ửng hồng, nhìn thẳng với vẻ lo lắng, tay áp miếng vải lên má cạnh cửa sổ", caption: "Mí ngứa, sưng, đỏ một hai ngày sau buổi nối: nhiều khả năng là dị ứng." } },
      ],
    },
    {
      id: "trong-luc-noi-mi",
      title: "Đang nằm nối mi mà thấy cay: làm gì",
      blocks: [
        { ol: [
          "Giữ mắt nhắm. Đừng hé mắt ra xem, vì hé mắt là hơi keo lọt vào nhiều hơn.",
          "Báo thợ ngay, bằng lời hoặc giơ tay. Thợ có thể tạm dừng một chút cho hơi keo bay đi rồi mới làm tiếp.",
          "Đừng dụi mắt, kể cả sau khi đã xong. Dụi mắt làm mắt khó chịu hơn và kéo vào mi vừa gắn.",
        ] },
        { p: "Bạn không làm phiền ai khi lên tiếng. Thợ cần biết để điều chỉnh, và một buổi nối mi thoải mái thì kết quả cũng đẹp hơn, vì bạn nằm yên hơn. Những việc nên tránh trước giờ hẹn để buổi làm dễ chịu có trong bài [trước khi đi nối mi không nên làm gì](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "nghi-di-ung-keo",
      title: "Nghi dị ứng keo nối mi: nên làm gì",
      blocks: [
        { p: "Nếu một hai ngày sau buổi nối mà mí mắt ngứa, sưng hay đỏ, hãy liên hệ tiệm. Tiệm sẽ tháo mi nối bằng dung dịch tháo chuyên dụng, nhẹ nhàng hơn nhiều so với tự giật mi ra ở nhà. Song song đó, hãy hỏi bác sĩ về tình trạng của mắt." },
        { p: "Sau đó, đừng đặt lịch nối lại như chưa có gì. Kể cho tiệm nghe chuyện đã xảy ra và hỏi bác sĩ trước khi nối tiếp. Đây là lúc nên chậm lại một chút." },
        { note: "Mắt sưng nhiều, đau, hoặc nhìn mờ: đừng chờ, hãy đi khám bác sĩ ngay.", kind: "warn", title: "Khi nào cần đi khám ngay" },
        { p: "Muốn hiểu thêm về dị ứng trong nghề làm đẹp nói chung, từ sơn gel đến thuốc nhuộm, đọc bài [dị ứng sơn gel, keo nối mi, thuốc nhuộm](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "thu-keo-truoc-lan-dau",
      title: "Phòng trước: thử keo trước lần nối đầu tiên",
      blocks: [
        { p: "Lần đầu nối mi, cách an toàn là thử keo trước. Thợ gắn vài sợi mi nối ở đuôi mắt, bạn về nhà và chờ 24 đến 48 giờ. Nếu mí mắt không ngứa, không sưng, không đỏ, bạn quay lại làm cả bộ." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Bàn tay đeo găng xanh dùng hai nhíp gắn vài sợi mi nối ở đuôi mắt đang nhắm của khách, miếng che trắng dưới mắt", caption: "Thử keo: chỉ vài sợi ở đuôi mắt, chờ 24–48 giờ rồi mới làm cả bộ." } },
        { ul: [
          "Thử keo tốn thêm một lần hẹn ngắn, nhưng nếu có phản ứng thì chỉ là vài sợi chứ không phải cả bộ mi.",
          "Kết quả thử tốt là dấu hiệu tốt, nhưng không phải lời hứa cho mãi mãi, vì dị ứng có thể xuất hiện về sau.",
          "Nếu từng bị dị ứng với keo, mỹ phẩm hay thuốc nhuộm, hãy kể với thợ lúc tư vấn.",
        ] },
        { p: "Buổi nối đầu tiên thường kéo dài khá lâu, và bài [nối mi lần đầu mất bao lâu](lesson:noi-mi-lan-dau-2-tieng) giải thích thời gian đi đâu. Muốn thử keo trước khi làm cả bộ, bạn có thể nhắn hỏi hoặc [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Nối mi xong bị cay mắt có sao không?",
      a: "Cay và chảy nước mắt trong lúc làm hoặc ngay sau đó thường do hơi keo, và thường dịu dần trong ngày. Nếu mắt sưng, đau hay nhìn mờ thì hãy đi khám bác sĩ ngay.",
    },
    {
      q: "Làm sao biết mình bị dị ứng keo nối mi?",
      a: "Dị ứng thường đến muộn hơn, khoảng một đến hai ngày sau buổi nối. Mí mắt ngứa, sưng, đỏ và không tự hết. Khi nghi ngờ, hãy báo tiệm để tháo mi và hỏi bác sĩ.",
    },
    {
      q: "Cay mắt do hơi keo kéo dài bao lâu?",
      a: "Thường chỉ trong ngày. Nếu sang hôm sau mắt vẫn khó chịu, hoặc mí bắt đầu ngứa và sưng, đó không còn giống cay do hơi keo nữa và bạn nên liên hệ tiệm.",
    },
    {
      q: "Bị dị ứng keo thì có tự tháo mi ở nhà được không?",
      a: "Không nên tự giật hay kéo mi ra, vì dễ kéo theo mi thật. Hãy liên hệ tiệm để thợ tháo mi bằng dung dịch chuyên dụng, và hỏi bác sĩ về mắt của bạn.",
    },
    {
      q: "Thử keo trước khi nối mi là gì?",
      a: "Thợ gắn vài sợi mi nối ở đuôi mắt, rồi bạn chờ 24 đến 48 giờ. Không ngứa, không sưng, không đỏ thì mới làm cả bộ. Cách này nên làm trước lần nối mi đầu tiên.",
    },
    {
      q: "Lần trước nối mi không sao, lần này có thể bị dị ứng không?",
      a: "Có thể. Dị ứng có khi xuất hiện sau nhiều lần tiếp xúc, nên hãy để ý mí mắt sau mỗi lần nối và báo tiệm nếu thấy ngứa, sưng hay đỏ.",
    },
  ],
  related: ["di-ung-hoa-chat", "truoc-khi-noi-mi", "noi-mi-lan-dau-2-tieng", "cham-soc-sau-lam-mi"],
};

export default article;
