import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vi-sao-bo-mong-gia-khac-nhau/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "vi-sao-gia-lam-nail-khac-nhau",
  lesson: "vi-sao-bo-mong-gia-khac-nhau",
  category: "salon",
  title: "Vì sao giá làm nail khác nhau giữa các bộ, và trả lời khách sao cho dễ hiểu",
  metaTitle: "Vì sao giá làm nail khác nhau? Cách giải thích với khách",
  metaDescription:
    "Vì sao giá làm nail khác nhau giữa bộ 300 và bộ 800 nghìn: thời gian, vật liệu, tay nghề, cách tính tiền mỗi giờ và câu nói mẫu khi khách hỏi sao mắc vậy.",
  keyword: "giá làm nail khác nhau",
  keywords: ["khách chê làm nail mắc", "cách báo giá làm nail", "cách tính giá bộ móng", "bảng giá tiệm nail", "giá vẽ móng đính đá", "trả lời khách hỏi sao mắc vậy"],
  excerpt: "Khách hỏi sao bộ này 300, bộ kia 800. Bài này chỉ ba thứ làm nên chênh lệch, phép tính tiền mỗi giờ và những câu nói sẵn để thợ nào cũng trả lời được.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-vi-sao-bo-mong-gia-khac-nhau"),
    alt: "Tranh minh họa: bên trái là khách đang suy nghĩ, bên phải là chủ tiệm áo đỏ đô, tạp dề vàng ngồi làm móng tại bàn",
  },
  takeaways: [
    "Hai bộ móng khác giá vì ba thứ: **thời gian, vật liệu, tay nghề**. Nói đúng ba thứ đó, đừng nói “tại nó đẹp hơn”.",
    "Tính tiền mỗi giờ: **(giá − vật liệu) : số giờ làm**. Trong ví dụ, bộ 300 còn 270 nghìn một giờ, bộ 800 còn 272 nghìn.",
    "Hai con số gần bằng nhau nghĩa là bảng giá công bằng, thợ nói giá cũng đỡ ngại.",
    "Nói xong thì hỏi lại: **“Chị đi tiệc, hay đi làm hằng ngày?”** rồi để khách tự chọn.",
    "Ghi thời gian làm ngay cạnh giá trên bảng giá, khách đỡ phải hỏi.",
  ],
  intro: [
    "Giá làm nail khác nhau giữa hai bộ trong cùng một tiệm là chuyện thợ nào cũng thấy bình thường, còn khách thì không. Khách nhìn bảng giá thấy một bộ 300 nghìn, một bộ 800 nghìn, và hỏi một câu rất thật: “Sao bộ này 300, bộ kia tới 800 vậy em?” Trả lời lúng túng là khách đi về với cảm giác tiệm nói giá theo mặt.",
    "Bài viết đi cùng video “Vì sao bộ móng giá khác nhau? Trả lời khi khách chê mắc” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ để bạn thấy cách tính. Hãy thay bằng số của tiệm mình.",
  ],
  sections: [
    {
      id: "cau-tra-loi-lam-khach-thay-mac",
      title: "Câu “tại nó đẹp hơn” làm khách thấy mắc thêm",
      blocks: [
        { p: "Trong video, Linh bị hỏi bất ngờ nên buột miệng: “Dạ, tại nó đẹp hơn.” Câu này không sai, nhưng khách không kiểm tra được. Đẹp hay không là tùy mắt mỗi người. Khách nghe xong chỉ còn nhớ một điều: chênh nhau tới 500 nghìn." },
        { p: "Khách hỏi giá thường không có ý trả giá. Họ muốn biết phần tiền thêm đó mua được cái gì. Muốn vậy, câu trả lời phải có thứ đếm được: mấy tiếng, dùng những gì, ai làm và làm bằng tay ra sao." },
        { p: "Chị Thu không giảng giải dài. Chị bày hai bộ móng mẫu ra cạnh nhau rồi chỉ từng điểm. Bạn cũng nên để sẵn ở bàn hai ba bộ mẫu đúng với những dòng trên bảng giá, vì nhìn tận mắt thì nói ít vẫn hiểu." },
      ],
    },
    {
      id: "ba-thu-lam-nen-gia",
      title: "Ba thứ làm nên giá một bộ móng",
      blocks: [
        { h3: "1. Thời gian" },
        { p: "Bộ 300 nghìn làm một tiếng. Bộ 800 nghìn làm hai tiếng rưỡi. Trong lúc ngồi làm bộ 800, thợ không nhận được khách nào khác, nên ghế đó phải đủ tiền cho cả hai tiếng rưỡi." },
        { img: { src: img("thoi-gian-lam-hai-bo"), alt: "Hai thanh so sánh thời gian làm: bộ 300K mất 1 tiếng, bộ 800K mất 2,5 tiếng, có ghi chú ví dụ minh họa", w: 900, h: 980, caption: "Thời gian là phần chênh lớn nhất." } },
        { h3: "2. Vật liệu" },
        { p: "Bộ 300 chỉ có sơn gel một màu, hết khoảng 30 nghìn. Bộ 800 có gel đắp, đá và bột nhũ, hết khoảng 120 nghìn. Riêng vật liệu đã chênh 90 nghìn, nhưng phần này vẫn nhỏ hơn nhiều so với tiền công. Vì vậy đừng giải thích mỗi chuyện vật liệu: khách sẽ lấy 120 nghìn so với 800 nghìn rồi thấy càng vô lý." },
        { img: { src: img("vat-lieu-hai-bo"), alt: "Bảng vật liệu: bộ 300K dùng sơn gel một màu hết 30K, bộ 800K dùng gel đắp, đá, bột nhũ hết 120K", w: 900, h: 980 } },
        { h3: "3. Tay nghề" },
        { p: "Bộ 800 vẽ tay từng ngón. Linh học phần đó mất hai năm. Khách không thấy hai năm ấy nếu không ai kể. Một câu ngắn là đủ: “Mẫu này em vẽ tay, em tập hai năm mới làm được đều mười ngón.”" },
      ],
    },
    {
      id: "tinh-tien-moi-gio",
      title: "Phép tính tiền mỗi giờ: bộ 800 có chặt chém không?",
      blocks: [
        { p: "Đây là phần chủ tiệm nên tự làm trước khi dạy thợ nói. Lấy giá trừ vật liệu, rồi chia cho số giờ làm. Bạn sẽ biết mỗi giờ ngồi ghế của bộ đó mang về bao nhiêu." },
        {
          table: {
            head: ["", "Bộ 300K", "Bộ 800K"],
            rows: [
              ["Giá", "300 nghìn", "800 nghìn"],
              ["Vật liệu", "30 nghìn", "120 nghìn"],
              ["Còn lại", "270 nghìn", "680 nghìn"],
              ["Thời gian làm", "1 tiếng", "2,5 tiếng"],
              ["Còn lại mỗi giờ", "**270 nghìn**", "**272 nghìn**"],
            ],
          },
        },
        { img: { src: img("tien-con-lai-moi-gio"), alt: "Bảng mỗi 1 tiếng làm: bộ 300K (300 - 30) : 1 tiếng còn 270K, bộ 800K (800 - 120) : 2,5 tiếng còn 272K", w: 900, h: 980, caption: "Chênh nhau 2 nghìn một giờ, coi như bằng nhau." } },
        { p: "Hai con số gần như bằng nhau. Bộ 800 không hề chặt chém, nó chỉ dài hơn và tốn đồ hơn. Khi thợ hiểu điều này, giọng nói giá tự nhiên khác đi. Nhớ là 270 nghìn này chưa phải tiền lời: còn công thợ, tiền nhà, điện nước. Phần đó có trong bài [một bộ móng lời bao nhiêu](lesson:loi-nhuan-mot-bo-mong)." },
        { h3: "Dùng ngược phép tính để đặt giá mẫu mới" },
        { p: "Giả sử tiệm muốn giữ mức 270 nghìn một giờ, và có một mẫu mới làm hai tiếng, hết 60 nghìn vật liệu. Giá nên là 270 × 2 + 60 = 600 nghìn. Nếu bạn đang để mẫu đó 450 nghìn, mỗi giờ chỉ còn (450 − 60) : 2 = 195 nghìn, thấp hơn hẳn bộ trơn. Lúc đó hoặc nâng giá, hoặc làm gọn mẫu lại." },
        { note: "Bấm giờ thật vài lần, đừng đoán. Thợ hay nhớ lần làm nhanh nhất. Lấy trung bình của ba đến năm lần, tính từ lúc khách ngồi xuống đến lúc khách đứng lên.", kind: "tip", title: "Đo trước, tính sau" },
      ],
    },
    {
      id: "cau-noi-mau",
      title: "Câu nói mẫu khi khách hỏi “sao mắc vậy?”",
      blocks: [
        { p: "Lần sau Linh nói: “Bộ này em vẽ tay, hai tiếng rưỡi, đá gắn từng viên.” Một câu, đủ cả ba thứ, không xin lỗi và cũng không cãi. Ngay sau đó là câu hỏi: “Chị đi tiệc, hay đi làm hằng ngày?”" },
        { img: { src: img("cau-gioi-thieu-bo-mong"), alt: "Hai khung lời thoại của Linh: Bộ này em vẽ tay, 2,5 tiếng, và đá gắn từng viên", w: 900, h: 980 } },
        { p: "Khách đi làm thì bộ 300 là đủ, và Linh nói thẳng như vậy. Nhờ thế khách tin lời tư vấn. Bữa nào có tiệc, khách biết phải hỏi ai. Vài câu bạn có thể chép cho thợ:" },
        {
          ul: [
            "Khách hỏi chênh lệch: “Dạ, bộ này một tiếng, sơn một màu. Bộ kia hai tiếng rưỡi, em đắp gel rồi vẽ tay từng ngón.”",
            "Khách chê mắc: “Dạ em hiểu. Nếu chị dùng hằng ngày, bộ một màu bên này gọn và bền, chị xem thử nha.”",
            "Khách thích mẫu đắt nhưng có hạn: “Mình vẽ hai ngón áp út thôi, còn lại để trơn. Em tính lại giá cho chị trước khi làm.”",
            "Khách so với tiệm khác: “Dạ mỗi tiệm làm mỗi kiểu. Bên em giá này gồm gel đắp, vẽ tay và đá, chị xem mẫu thật ở đây.”",
          ],
        },
        { note: "Đừng chê bộ rẻ để bán bộ đắt. Khách chọn bộ 300 vẫn là khách tốt, và có thể là khách đến đều nhất.", kind: "warn" },
      ],
    },
    {
      id: "ghi-ro-tren-bang-gia",
      title: "Ghi rõ trên bảng giá để khách khỏi phải hỏi",
      blocks: [
        { p: "Nhiều câu “sao mắc vậy” có từ bảng giá chỉ ghi tên và tiền. Thêm một dòng ngắn dưới mỗi tên là khách tự hiểu. Ví dụ: “Sơn gel một màu, 1 tiếng, 300K” và “Đắp gel, vẽ tay, đính đá, 2,5 tiếng, 800K”." },
        { p: "Trên VaraaAi, bạn nhập thời lượng và giá cho từng dòng ở phần [dịch vụ](lesson:dich-vu), khách thấy cả hai khi đặt lịch. Muốn có tờ in để ở quầy thì dùng công cụ [tạo bảng giá](lesson:bang-gia) miễn phí. Mẫu nào giá thay đổi theo độ khó thì ghi “từ”, và báo giá chốt trước khi bắt đầu." },
        { p: "Khi đã ghi rõ, cả tiệm nói cùng một giá, cùng một lý do. Nếu tính ra thấy mình để giá thấp, hãy đọc tiếp bài [tăng giá làm nail](lesson:tang-gia-lam-nail) trước khi sửa bảng." },
      ],
    },
  ],
  howTo: {
    title: "Năm bước để cả tiệm giải thích giá giống nhau",
    id: "nam-buoc-giai-thich-gia",
    after: "cau-noi-mau",
    lead: "Làm một lần trong buổi vắng khách, dùng được cho mọi dòng trên bảng giá.",
    steps: [
      { name: "Chọn hai bộ hay bị hỏi nhất", text: "Thường là bộ rẻ nhất và bộ có vẽ hoặc đính đá. Làm sẵn mẫu thật để trên bàn." },
      { name: "Bấm giờ và cộng vật liệu", text: "Ghi số giờ làm trung bình và tiền vật liệu của từng bộ, kể cả đá, dũa, bông." },
      { name: "Tính tiền còn lại mỗi giờ", text: "Lấy giá trừ vật liệu, chia số giờ. Bộ nào lệch xa các bộ khác thì xem lại giá." },
      { name: "Viết một câu cho mỗi bộ", text: "Câu có thời gian, vật liệu và phần làm bằng tay. Đọc to lên, dài quá một hơi thì cắt bớt." },
      { name: "Tập hỏi và trả lời", text: "Hai thợ thay nhau đóng vai khách. Kết thúc bằng câu hỏi đi tiệc hay đi làm, rồi để khách chọn." },
    ],
  },
  faq: [
    { q: "Khách hỏi sao bộ móng này mắc vậy, trả lời thế nào cho khéo?", a: "Nói ba điều đếm được: làm mấy tiếng, dùng vật liệu gì, phần nào làm bằng tay. Ví dụ: “Bộ này em vẽ tay, hai tiếng rưỡi, đá gắn từng viên.” Sau đó hỏi khách dùng cho dịp gì để gợi ý bộ vừa ý." },
    { q: "Cách tính giá một bộ móng có vẽ và đính đá là gì?", a: "Lấy mức tiền tiệm muốn giữ cho mỗi giờ nhân với số giờ làm, rồi cộng vật liệu. Với mức ví dụ 270 nghìn một giờ, bộ làm hai tiếng hết 60 nghìn vật liệu sẽ là 600 nghìn." },
    { q: "Có nên khuyên khách làm bộ rẻ hơn không?", a: "Nên, khi bộ rẻ hợp với nhu cầu của họ. Trong video, khách đi làm hằng ngày thì bộ 300 nghìn là đủ. Khách được tự chọn nên thấy thoải mái, và lần sau dễ nghe lời tư vấn của thợ hơn." },
    { q: "Bộ 800 nghìn có lời hơn bộ 300 nghìn không?", a: "Tính theo giờ thì gần như nhau trong ví dụ này: 272 nghìn so với 270 nghìn, sau khi trừ vật liệu. Con số đó chưa trừ công thợ và tiền nhà, nên tiệm cần tính tiếp để biết lời thật." },
    { q: "Có nên cho từng thợ một giá khác nhau không?", a: "Có thể, nếu tay nghề chênh rõ và khách được báo trước. Giá phải hiện sẵn khi khách chọn thợ, đừng để tới lúc thanh toán mới nói. Trong tiệm cũng nên thống nhất lý do để thợ không thấy thiệt." },
  ],
  related: ["tang-gia-lam-nail", "loi-nhuan-mot-bo-mong", "bang-gia", "giam-gia-50-co-loi"],
};

export default article;
