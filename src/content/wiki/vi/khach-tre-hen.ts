import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-tre-hen/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "khach-den-tre-hen-tiem-nail",
  lesson: "khach-tre-hen",
  category: "salon",
  title: "Khách đến trễ hẹn ở tiệm nail: hai lựa chọn cho khách và một luật đi trễ dễ chịu",
  metaTitle: "Khách đến trễ hẹn ở tiệm nail: nói gì, làm bộ nào?",
  metaDescription:
    "Khách đến trễ hẹn 20 phút mà bộ móng cần 90 phút: đưa hai lựa chọn để khách tự quyết. Có câu nói mẫu, cách tính mức trễ và luật đi trễ để dán ở tiệm.",
  keyword: "khách đến trễ hẹn",
  keywords: ["khách trễ hẹn tiệm nail", "quy định đi trễ tiệm nail", "khách trễ 20 phút có làm không", "cách nói khi khách đến trễ", "tin nhắn nhắc hẹn khách làm nail", "tiệm nail trễ giờ xin lỗi khách"],
  excerpt: "Khách trễ 20 phút, khách sau thì sắp tới. Thay vì cố làm hết hoặc từ chối, thợ đưa hai lựa chọn rõ ràng. Kèm câu nói mẫu và một luật đi trễ ngắn.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-tre-hen"),
    alt: "Tranh minh họa tiệm nail: bên trái là người khách đang chạy vội vào vì trễ giờ, bên phải là cô thợ buộc tóc đuôi ngựa giơ ngón tay cái",
  },
  takeaways: [
    "Khách vào trễ thì việc đầu tiên là **tính giờ còn lại** tới khách kế tiếp, khoan hứa gì cả.",
    "Đưa **hai lựa chọn**: làm bộ gọn hơn ngay bây giờ, hoặc giữ nguyên bộ đó và dời giờ.",
    "Không trách móc. Khách tự chọn thì dễ vui hơn là bị từ chối.",
    "Luật ví dụ: trễ dưới 10 phút vẫn làm đủ, 10 đến 25 phút làm bộ gọn, hơn nữa thì hẹn lại.",
    "Luật ghi ở chỗ đặt lịch và trong tin nhắc hẹn. Tiệm trễ thì tiệm cũng báo trước và xin lỗi.",
  ],
  intro: [
    "Khách đến trễ hẹn là chuyện tiệm nail nào cũng gặp, nhưng mỗi lần gặp lại lúng túng như lần đầu. Khách thở hổn hển xin “làm giúp chị nhé”, còn thợ thì liếc đồng hồ vì biết khách kế tiếp sắp tới. Gật đầu thì khổ người sau, lắc đầu thì mất lòng người trước mặt.",
    "Bài viết này đi cùng bài học video “Khách trễ hẹn 20 phút: làm tiếp hay hẹn lại?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần cách tính mức trễ, tin nhắn mẫu và bảng tình huống được viết thêm để bạn đem về tiệm dùng.",
  ],
  sections: [
    {
      id: "tinh-gio-con-lai",
      title: "Trước khi trả lời, tính giờ còn lại",
      blocks: [
        { p: "Trong câu chuyện, khách hẹn 2 giờ mà 2 giờ 20 mới tới: “Kẹt xe quá, em làm giúp chị nhé!” Bộ khách đặt cần 90 phút. Linh lại có khách khác lúc 3 giờ rưỡi. Từ 2 giờ 20 tới 3 giờ rưỡi chỉ còn 70 phút, tức là thiếu 20 phút." },
        { img: { src: img("con-70-phut"), w: 900, h: 980, alt: "Khung hình video “Thời gian của Linh”: bộ này cần 90 phút, còn lại 70 phút, ghi chú ví dụ minh họa", caption: "Cần 90 phút mà chỉ còn 70." } },
        { p: "Nếu Linh cứ làm đủ, 3 giờ 50 mới xong. Khách hẹn 3 giờ rưỡi đến đúng giờ lại phải ngồi chờ 20 phút. Khách sau nữa có thể cũng chờ, và cái trễ của một người chạy theo tiệm tới tối. Còn nếu Linh từ chối thẳng, người khách vừa chạy vội tới sẽ buồn, mà giờ đó tiệm cũng bỏ trống." },
        { p: "Phép tính này chỉ mất vài giây, và bạn nên tập cho cả tiệm làm theo một công thức: **giờ hẹn của khách kế tiếp trừ giờ hiện tại, trừ thêm vài phút dọn bàn**. Ra bao nhiêu phút thì chọn bộ vừa với bấy nhiêu phút. Muốn tính được, thợ phải biết mỗi bộ ở tiệm mình thật sự mất bao lâu. Nếu chưa chắc, tuần này bạn bấm giờ thử vài bộ hay làm nhất." },
      ],
    },
    {
      id: "hai-lua-chon",
      title: "Đưa hai lựa chọn, để khách tự quyết",
      blocks: [
        { p: "Chị Thu chỉ Linh một cách gọn: đừng nói “được” hay “không được”, hãy đưa ra hai lựa chọn mà tiệm đều làm nổi. Khách nghe hai cái có, thay vì một cái không." },
        { h3: "Lựa chọn một: làm gọn, ngay bây giờ" },
        { p: "Sơn gel một màu, 60 phút. Từ 2 giờ 20 thì 3 giờ 20 xong, còn 10 phút để lau bàn và thay dụng cụ. Khách vẫn có móng đẹp đi về, khách sau không phải chờ." },
        { img: { src: img("lam-gon-ngay-bay-gio"), w: 900, h: 980, alt: "Khung hình video về lựa chọn một “Làm gọn, ngay bây giờ”: sơn gel một màu, 60 phút, vừa kịp giờ", caption: "Lựa chọn 1: bộ gọn, vừa kịp giờ." } },
        { p: "Làm gọn là **bớt việc trong bộ**, ví dụ bỏ vẽ, bỏ đính đá, chọn một màu. Làm gọn không có nghĩa là rút ngắn bước chuẩn bị móng hay thời gian hơ đèn. Hai bước đó làm vội thì vài hôm sau khách quay lại vì bong, và gel chưa chín còn có thể gây dị ứng khi dính vào da." },
        { h3: "Lựa chọn hai: giữ nguyên bộ đó, dời giờ" },
        { p: "Có khách đã chờ cả tuần để làm đúng bộ đó. Vậy thì dời: 5 giờ chiều nay, hoặc 9 giờ sáng mai, giờ nào cũng đủ 90 phút. Nhớ nói giờ cụ thể. “Khi nào rảnh chị nhắn em” nghe thì dễ chịu nhưng dễ trôi mất." },
        { img: { src: img("giu-bo-doi-gio"), w: 900, h: 980, alt: "Khung hình video về lựa chọn hai “Giữ bộ đó, dời giờ”: chiều nay 17:00 hoặc sáng mai 9:00, đều làm đủ 90 phút", caption: "Lựa chọn 2: đủ 90 phút, vào giờ khác." } },
        { p: "Muốn nói được giờ cụ thể thì phải nhìn thấy chỗ trống ngay lúc đó. Trên VaraaAi, mỗi thợ có một cột riêng trong trang [lịch hẹn](lesson:lich-hen), nên Linh mở ra là biết 5 giờ còn trống, rồi dời lịch luôn trước mặt khách." },
      ],
    },
    {
      id: "cau-noi-mau",
      title: "Câu nói mẫu khi khách đến trễ",
      blocks: [
        { p: "Linh hỏi: “Chị làm gọn bây giờ, hay dời qua 5 giờ cho thong thả?” Câu này không có chữ nào trách khách. Khách chọn làm gọn, và về đúng giờ. Bạn để ý chữ “thong thả”: nó nói giùm rằng dời giờ là để khách được làm kỹ, không phải bị phạt." },
        { p: "Vài câu khác cho những lúc hay gặp:" },
        {
          table: {
            head: ["Tình huống", "Bạn có thể nói"],
            rows: [
              ["Khách vừa chạy vào, đang thở", "“Chị ngồi uống miếng nước đã. Em xem giờ rồi mình tính liền nha.”"],
              ["Khách vẫn đòi làm đủ bộ", "“Làm đủ thì em phải vội, mà bộ này vội là không đẹp. Chị cho em hẹn lại 5 giờ nha.”"],
              ["Khách nhắn báo đang kẹt xe", "“Dạ chị cứ đi từ từ. Chị tới trước 2 giờ 10 thì em vẫn làm đủ, trễ hơn thì mình làm bộ gọn nha.”"],
              ["Trễ quá mức, phải hẹn lại", "“Giờ này em không kịp làm đẹp cho chị. Em còn chỗ 5 giờ chiều nay với 9 giờ sáng mai, chị chọn giờ nào?”"],
              ["Khách quen lần nào cũng trễ", "“Em để chị giờ cuối buổi nha, có lỡ chút cũng không kẹt ai.”"],
            ],
          },
        },
        { note: "Đừng nhắc lại chuyện trễ khi khách đã ngồi vào bàn. Khách biết mình trễ rồi. Nói một lần về giờ, rồi quay qua chuyện màu sơn.", kind: "tip", title: "Nói một lần là đủ" },
      ],
    },
    {
      id: "luat-di-tre",
      title: "Đặt luật đi trễ: 10 phút và 25 phút",
      blocks: [
        { p: "Nếu mỗi thợ tự quyết, khách sẽ thắc mắc vì sao hôm trước trễ 15 phút vẫn làm đủ mà hôm nay thì không. Chị Thu đặt ba mức cho cả tiệm:" },
        { img: { src: img("luat-di-tre"), w: 900, h: 980, alt: "Khung hình video “Luật đi trễ”: dưới 10 phút vẫn làm đủ, 10 đến 25 phút làm bộ gọn hơn, hơn 25 phút hẹn lại ngày khác", caption: "Ba mức rõ ràng, ai trong tiệm cũng trả lời giống nhau." } },
        { p: "Hai con số 10 và 25 là ví dụ của tiệm chị Thu. Tiệm bạn tính ra số của mình như sau, vẫn lấy bộ 90 phút trong câu chuyện:" },
        {
          table: {
            head: ["Khách trễ", "Còn lại tới 3 giờ rưỡi", "Làm được gì"],
            rows: [
              ["10 phút", "80 phút", "Làm đủ thì lố 10 phút, cần có khoảng nghỉ giữa hai khách để bù"],
              ["20 phút", "70 phút", "Bộ gọn 60 phút, dư 10 phút dọn bàn"],
              ["25 phút", "65 phút", "Bộ gọn 60 phút, dư 5 phút dọn bàn"],
              ["30 phút", "60 phút", "Bộ gọn vừa khít, không còn phút nào để dọn, nên hẹn lại"],
            ],
          },
        },
        { p: "Nhìn bảng là thấy mức 25 phút từ đâu ra: 90 phút của bộ đủ, trừ 60 phút của bộ gọn, trừ 5 phút dọn. Còn mức 10 phút chỉ đứng vững khi lịch có chừa khoảng nghỉ giữa hai khách. Nếu tiệm xếp khách sát nhau từng phút, bạn hạ mức này xuống 5, hoặc chừa thêm thời gian dọn dẹp khi [cài dịch vụ](lesson:dich-vu)." },
        { p: "Bộ gọn thì tính tiền theo bộ gọn, đúng bảng giá. Khách làm sơn một màu mà trả tiền bộ có vẽ thì lần sau khó quay lại. Muốn thu phí đi trễ hoặc giữ cọc là chuyện khác: quy định về phí và tiền cọc mỗi nước một khác, bạn kiểm tra trước, và đọc thêm bài [đặt cọc giữ lịch](lesson:dat-coc-giu-lich)." },
      ],
    },
    {
      id: "bao-truoc-cho-khach",
      title: "Cho khách biết trước, và tiệm cũng giữ giờ",
      blocks: [
        { p: "Luật này ghi ngay chỗ đặt lịch và trong tin nhắc hẹn. Khách biết trước thì dễ thông cảm hơn là nghe lần đầu lúc đang thở. Viết ngắn thôi, ví dụ:" },
        { note: "“Tiệm giữ chỗ cho chị tối đa 25 phút. Trễ dưới 10 phút tiệm vẫn làm đủ, trễ 10 đến 25 phút tiệm làm bộ gọn hơn, trễ hơn nữa mình hẹn lại giờ khác. Chị kẹt xe cứ nhắn tiệm một tiếng nha.”", kind: "tip", title: "Đoạn chữ chép về dùng được" },
        { p: "Trên VaraaAi, bạn dán đoạn này vào ô [chính sách hủy đặt chỗ](lesson:thanh-toan-chinh-sach). Khách đọc được ngay sau khi đặt và trong email xác nhận. Nếu tiệm vẫn nhận lịch qua tin nhắn, bạn gửi kèm đoạn này lúc chốt giờ. Bài [nhận lịch qua tin nhắn](lesson:mat-khach-vi-dat-lich-tin-nhan) nói thêm về chuyện nhắc khách trước một ngày." },
        { p: "Chiều ngược lại cũng vậy. Hôm nào tiệm bị trễ, tiệm phải báo trước và xin lỗi. Linh thấy mình sẽ trễ 15 phút thì nhắn cho khách sau ngay, đừng đợi khách ngồi ngóng: “Chị ơi, bộ trước hơi lâu, em xin lỗi chị. Chị qua lúc 3 giờ 45 giúp em, hay chị muốn dời giờ khác?” Cũng là hai lựa chọn, giống như mình đưa cho khách trễ. Tiệm giữ lời phía mình thì nói luật với khách mới nhẹ miệng." },
      ],
    },
  ],
  howTo: {
    title: "Áp dụng luật đi trễ trong một tuần",
    id: "ap-dung-luat-di-tre",
    after: "bao-truoc-cho-khach",
    lead: "Làm lần lượt, mỗi bước chỉ mất ít phút.",
    steps: [
      { name: "Bấm giờ vài bộ", text: "Ghi thời gian thật của bộ khách hay đặt nhất và của bộ gọn nhất mà tiệm vẫn thấy ưng." },
      { name: "Chọn hai mức", text: "Mức làm đủ dựa vào khoảng nghỉ giữa hai khách. Mức làm gọn bằng bộ đủ trừ bộ gọn trừ thời gian dọn." },
      { name: "Viết câu hai lựa chọn", text: "Viết ra giấy, dán sau quầy, cho thợ đọc thử thành tiếng vài lần cho quen miệng." },
      { name: "Ghi luật chỗ khách đọc", text: "Đưa vào trang đặt lịch, email xác nhận hoặc tin nhắn chốt giờ. Dùng cùng một đoạn chữ ở mọi nơi." },
      { name: "Nhìn lại sau một tháng", text: "Đếm xem có mấy khách trễ, mấy người làm gọn, mấy người dời. Số không hợp thì chỉnh, rồi báo cả tiệm." },
    ],
  },
  faq: [
    { q: "Khách trễ 20 phút thì có nên làm không?", a: "Tùy còn bao nhiêu phút tới khách kế tiếp. Trong video còn 70 phút, bộ đủ cần 90 nên không kịp, nhưng sơn gel một màu 60 phút thì kịp. Vậy là đưa hai lựa chọn: làm gọn bây giờ hoặc dời giờ." },
    { q: "Tiệm nail nên chờ khách tối đa bao nhiêu phút?", a: "Không có con số chung. Ví dụ trong video là 25 phút, vì sau đó không còn đủ giờ cho bộ gọn. Bạn lấy thời gian bộ đủ, trừ thời gian bộ gọn, trừ vài phút dọn bàn là ra mức của tiệm mình." },
    { q: "Khách trễ mà không có ai hẹn sau thì sao?", a: "Nếu phía sau trống và thợ ở lại được thì cứ làm đủ. Nhưng nên nói nhẹ: “Hôm nay phía sau trống nên em làm đủ được cho chị.” Khách sẽ hiểu đó là may, không phải lúc nào cũng vậy." },
    { q: "Có nên phạt tiền khách đến trễ?", a: "Video không dùng tiền phạt, chỉ làm gọn hoặc hẹn lại. Nếu bạn muốn thu phí, khách phải được báo rõ từ lúc đặt, và bạn cần kiểm tra quy định nơi mình mở tiệm trước." },
    { q: "Khách quen hay trễ, nói sao cho khỏi mất lòng?", a: "Áp dụng cùng một luật, nhưng giúp khách bằng cách xếp giờ cuối buổi hoặc trước khoảng trống. Nói riêng với khách, lúc vui, đừng nói trước mặt người khác." },
  ],
  related: ["dat-coc-giu-lich", "mat-khach-vi-dat-lich-tin-nhan", "lich-hen", "thanh-toan-chinh-sach"],
};

export default article;
