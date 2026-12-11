import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-lan-dau-2-tieng/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "noi-mi-lan-dau-mat-bao-lau",
  lesson: "noi-mi-lan-dau-2-tieng",
  category: "tips",
  title: "Nối mi lần đầu mất bao lâu: vì sao cần 1,5–2 tiếng và thời gian đi đâu",
  metaTitle: "Nối mi lần đầu mất bao lâu? Vì sao cần 1,5–2 tiếng",
  metaDescription:
    "Nối mi lần đầu mất bao lâu? Thường 1,5–2 tiếng: tư vấn, chuẩn bị, gắn từng sợi mi nối lên từng sợi mi thật, hoàn thiện, dặn dò. Từng bước và mẹo cho buổi đầu.",
  keyword: "nối mi lần đầu mất bao lâu",
  keywords: ["nối mi bao lâu", "nối mi mất mấy tiếng", "quy trình nối mi", "nối mi lần đầu cần biết", "nối mi từng sợi", "nằm nối mi làm gì"],
  excerpt: "Buổi nối mi đầu tiên thường kéo dài 1,5 đến 2 tiếng. Phần lớn thời gian dành cho việc tách và gắn từng sợi mi. Đây là từng bước, và vì sao không nên làm nhanh hơn.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("khach-nam-thu-gian-trong-buoi-noi-mi-lan-dau"),
    alt: "Nhìn từ trên xuống: cô gái tóc vàng nằm nhắm mắt trên giường nối mi, đắp chăn mềm, miếng che dưới mắt, hai tay đeo găng đen của thợ cầm nhíp bên mi",
  },
  takeaways: [
    "Nối mi lần đầu thường mất **khoảng 1,5 đến 2 tiếng**, vì thợ làm cả bộ từ đầu trên mắt chưa có sợi nối nào.",
    "Có năm bước: tư vấn, chuẩn bị, tách và gắn từng sợi, hoàn thiện, dặn dò chăm sóc.",
    "Bước tách và gắn chiếm phần lớn thời gian: **một sợi mi nối cho một sợi mi thật**, hàng trăm sợi cho hai mắt.",
    "Làm từng sợi để mi không dính chùm, mỗi sợi mi thật mọc ra và rụng theo nhịp riêng mà vẫn thoải mái.",
    "Đặt lịch đủ thời gian, đi vệ sinh trước, đến không trang điểm mắt, rồi cứ nằm ngủ hay nghe nhạc.",
  ],
  intro: [
    "Nối mi lần đầu mất bao lâu là câu hỏi gần như ai cũng hỏi khi đặt lịch, và câu trả lời thường làm người ta bất ngờ: khoảng 1,5 đến 2 tiếng. Thời gian đó không phải vì thợ làm chậm. Phần lớn được dành cho một việc tỉ mỉ: tách riêng từng sợi mi thật rồi gắn lên đó đúng một sợi mi nối, lặp lại hàng trăm lần.",
    "Bài viết đi theo bài học “Vì sao nối mi lần đầu mất 1,5–2 tiếng?” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách từ salon Moja Beauty ở Helsinki. Đọc xong, bạn sẽ biết hai tiếng ấy đi vào đâu và chuẩn bị gì để nằm thoải mái suốt buổi.",
  ],
  sections: [
    {
      id: "vi-sao-lan-dau-lau",
      title: "Vì sao nối mi lần đầu lâu hơn các lần sau",
      blocks: [
        { p: "Lần đầu, mắt bạn chưa có sợi mi nối nào. Thợ làm cả bộ từ con số không: tư vấn kiểu, chuẩn bị mi, rồi gắn sợi nối lên gần như từng sợi mi thật đủ khỏe ở cả hai mắt. Những lần dặm mi sau đó, thợ chỉ thay những sợi đã rụng hay đã mọc dài ra, nên thường nhanh hơn." },
        { p: "Bảng dưới là cách chia thời gian trong bài học, cho một buổi khoảng hai tiếng. Con số thật thay đổi theo số mi thật của bạn, kiểu mi đã chọn và việc bạn nằm yên đến đâu." },
        {
          table: {
            head: ["Bước", "Việc chính", "Khoảng"],
            rows: [
              ["1. Tư vấn", "Dáng mắt, độ dài, độ cong, độ dày", "10 phút"],
              ["2. Chuẩn bị", "Làm sạch mi thật, che mi dưới", "10 phút"],
              ["3. Tách và gắn từng sợi", "Một sợi mi nối cho một sợi mi thật", "80 phút"],
              ["4. Hoàn thiện", "Chải mi, kiểm tra từng sợi", "12 phút"],
              ["5. Hướng dẫn chăm sóc", "Rửa mi, chải mi mỗi ngày", "8 phút"],
            ],
          },
        },
        { note: "Kiểu mi dày hơn, hoặc mi thật nhiều và mảnh, thường cần thêm thời gian. Nếu bạn có lịch gấp sau đó, hãy nói khi đặt lịch để tiệm xếp khung giờ cho thoải mái.", kind: "info", title: "Con số chỉ là ước lượng" },
      ],
    },
    {
      id: "vi-sao-tung-soi",
      title: "Vì sao phải gắn từng sợi một",
      blocks: [
        { p: "Hai mắt có hàng trăm sợi mi thật, và mỗi sợi mọc, dài ra rồi rụng theo nhịp riêng. Nếu hai sợi mi thật bị dính chung một sợi nối, sợi nào mọc nhanh hơn sẽ bị sợi kia kéo theo. Cảm giác vướng, cộm, và lâu dần có thể làm hại mi thật." },
        { p: "Vì vậy thợ dùng một nhíp để tách riêng một sợi mi thật, nhíp còn lại đặt sợi nối lên đúng sợi đó, rồi chuyển sang sợi kế tiếp. Làm như vậy chậm, nhưng mỗi sợi mi thật vẫn tự do: mọc ra thoải mái, rụng đi mà không kéo theo sợi bên cạnh. Nhịp mọc và rụng của mi được giải thích trong bài [chu kỳ rụng mi](lesson:chu-ky-rung-mi), còn chuyện nối mi có hại mi thật không có trong bài [nối mi có làm rụng mi thật](lesson:noi-mi-co-hai-mi-that)." },
        { img: { src: img("tach-tung-soi-mi-that-gan-mot-soi-mi-noi"), alt: "Cận cảnh mắt đang nhắm trên miếng che trắng: một nhíp tách riêng một sợi mi thật, nhíp thứ hai đưa một sợi mi nối đen cong đến gắn", caption: "Một nhíp tách mi thật, một nhíp đặt sợi nối: một sợi cho một sợi." } },
      ],
    },
    {
      id: "nam-hai-tieng",
      title: "Nằm hai tiếng trên giường nối mi: làm gì cho thoải mái",
      blocks: [
        { p: "Bạn nằm ngửa, mắt nhắm suốt buổi. Nhiều người ngủ thiếp đi, người khác nghe nhạc hoặc podcast bằng tai nghe. Nói chuyện nhẹ thì không sao, nhưng cười to hay nhăn mặt làm mí cử động, nên phần lớn khách chọn thả lỏng." },
        {
          ul: [
            "Đi vệ sinh trước khi bắt đầu, để không phải ngồi dậy giữa chừng.",
            "Mặc đồ thoải mái, tóc buộc gọn khỏi mặt.",
            "Đến với mắt không trang điểm, không mascara; những việc nên tránh khác có trong bài [trước khi đi nối mi không nên làm gì](lesson:truoc-khi-noi-mi).",
            "Đeo kính áp tròng thì nên tháo trước khi nằm.",
          ],
        },
        { note: "Giữ mắt nhắm cả khi tò mò. Nếu thấy cay, hãy báo thợ ngay. Bài [cay mắt sau khi nối mi](lesson:cay-mat-hay-di-ung) giúp bạn phân biệt cay do hơi keo với dị ứng.", kind: "tip", title: "Thấy cay thì lên tiếng" },
      ],
    },
    {
      id: "dat-lich-lan-dau",
      title: "Đặt lịch nối mi lần đầu",
      blocks: [
        { p: "Chọn khung giờ thong thả, đừng chen giữa hai cuộc hẹn. Lần đầu nối mi, nên hỏi tiệm về việc thử keo trên vài sợi và chờ 24–48 giờ trước khi làm cả bộ. Nếu chưa biết chọn kiểu nào, đọc bài [các loại nối mi](lesson:4-kieu-noi-mi) và [độ cong mi nối theo dáng mắt](lesson:do-cong-theo-mat) trước khi đến, buổi tư vấn sẽ nhanh hơn." },
        { p: "Sau buổi nối, cách giữ mi đẹp lâu có trong bài [chăm sóc mi sau khi nối](lesson:cham-soc-sau-lam-mi). Sẵn sàng rồi thì [đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  howTo: {
    title: "Năm bước của buổi nối mi đầu tiên",
    id: "nam-buoc",
    lead: "Đây là những gì diễn ra từ lúc bạn ngồi xuống đến lúc cầm bàn chải mi về nhà.",
    after: "vi-sao-lan-dau-lau",
    steps: [
      { name: "Tư vấn", text: "Thợ xem dáng mắt của bạn khi bạn ngồi và mở mắt, hỏi bạn muốn tự nhiên hay nổi bật, rồi cùng bạn chọn độ dài, độ cong và độ dày.", image: { src: img("tu-van-chon-kieu-mi-truoc-khi-noi"), alt: "Tay thợ chỉ vào bảng in các kiểu mi nối trên bàn gỗ, tay khách cầm cốc trà nóng, đèn bàn sáng ấm phía sau" } },
      { name: "Chuẩn bị", text: "Thợ làm sạch mi thật để keo bám tốt và dán miếng che lên mi dưới để keo không dính vào.", image: { src: img("lam-sach-mi-that-va-che-mi-duoi"), alt: "Mắt khách đang nhắm với miếng che trắng hình lưỡi liềm dưới mi, tay đeo găng dùng đầu mút nhỏ làm sạch mi thật" } },
      { name: "Tách và gắn từng sợi", text: "Bước lâu nhất. Thợ tách riêng một sợi mi thật, gắn một sợi mi nối lên đúng sợi đó, rồi lặp lại cho đến hết hai mắt." },
      { name: "Hoàn thiện", text: "Thợ chải mi, kiểm tra từng sợi và tách những sợi còn dính nhau, để bộ mi đều và không sợi nào bị chùm.", image: { src: img("chai-mi-kiem-tra-tung-soi-sau-khi-noi"), alt: "Bàn tay đeo găng xanh dùng chổi chải mi màu hồng chải bộ mi nối đen dày trên mắt đang nhắm, bên cạnh là quạt cầm tay nhỏ" } },
      { name: "Hướng dẫn chăm sóc", text: "Bạn được dặn cách rửa và chải mi mỗi ngày ở nhà, để bộ mi giữ đẹp lâu hơn." },
    ],
  },
  faq: [
    {
      q: "Nối mi lần đầu mất bao lâu?",
      a: "Thường khoảng 1,5 đến 2 tiếng. Thời gian thật phụ thuộc vào số mi thật, kiểu mi bạn chọn và việc bạn nằm yên đến đâu.",
    },
    {
      q: "Vì sao nối mi lâu như vậy?",
      a: "Vì thợ tách riêng từng sợi mi thật và gắn đúng một sợi mi nối lên đó, hàng trăm lần cho hai mắt. Làm từng sợi giúp mi không dính chùm và mọc ra thoải mái.",
    },
    {
      q: "Dặm mi có lâu bằng lần đầu không?",
      a: "Thường ngắn hơn, vì thợ chỉ thay những sợi đã rụng hoặc đã mọc dài ra chứ không làm lại cả bộ từ đầu.",
    },
    {
      q: "Trong lúc nối mi có ngủ được không?",
      a: "Được, nhiều người ngủ thiếp đi. Bạn cũng có thể nghe nhạc bằng tai nghe. Chỉ cần giữ mắt nhắm và hạn chế cười to hay nhăn mặt.",
    },
    {
      q: "Nối mi có đau không?",
      a: "Thông thường không đau, vì keo không chạm vào da. Nếu thấy cay hay khó chịu, hãy giữ mắt nhắm và báo thợ ngay.",
    },
  ],
  related: ["truoc-khi-noi-mi", "cay-mat-hay-di-ung", "cham-soc-sau-lam-mi", "4-kieu-noi-mi"],
};

export default article;
