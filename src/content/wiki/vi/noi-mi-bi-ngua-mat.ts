import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-bi-ngua-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "noi-mi-bi-ngua-mat-tiem-nen-lam-gi",
  lesson: "noi-mi-bi-ngua-mat",
  category: "salon",
  title: "Khách nối mi bị ngứa mắt: chủ tiệm trả lời sao, khi nào bảo khách đi bác sĩ ngay",
  metaTitle: "Khách nối mi bị ngứa mắt: chủ tiệm cần làm gì trước?",
  metaDescription:
    "Khách nối mi bị ngứa mắt nhắn cho tiệm: trả lời liền, hỏi ba câu, khi nào khuyên đi bác sĩ ngay, dặn khách điều gì và ghi lại những gì. Có tin nhắn mẫu.",
  keyword: "nối mi bị ngứa mắt",
  keywords: ["nối mi bị sưng mắt", "dị ứng keo nối mi", "thử keo trước khi nối mi", "xử lý khách bị ngứa mắt", "hồ sơ khách nối mi"],
  excerpt: "Bảy giờ sáng khách nhắn mắt ngứa quá. Hân định nói vài bữa là hết. Chị Thu lắc đầu: mình không phải bác sĩ, đừng đoán bệnh.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-noi-mi-bi-ngua-mat"),
    alt: "Tranh minh họa: bên trái khách lo lắng cầm điện thoại, tay để gần mắt đang khó chịu, bên phải chủ tiệm ngồi ở bàn",
  },
  takeaways: [
    "**Trả lời liền** và hỏi ba câu: mắt có đỏ, có sưng, có đau không.",
    "**Sưng, đau, nhìn mờ, chảy ghèn hoặc khó thở: đi bác sĩ ngay.** Khó thở thì gọi cấp cứu.",
    "Dặn khách đừng dụi mắt và **đừng tự giật mi**.",
    "Đừng đoán bệnh, đừng chỉ thuốc hay thuốc nhỏ mắt, đừng hứa là sẽ hết.",
    "Ghi lại ngày làm, tên keo và hình khách gửi. Có nối lại hay không thì chờ bác sĩ nói.",
  ],
  intro: [
    "Khách nối mi bị ngứa mắt thường nhắn vào lúc tiệm chưa mở cửa. Bảy giờ sáng, điện thoại chị Thu kêu: “Em mới nối mi hôm qua. Mắt em ngứa quá.” Hân đọc tin, hoảng: “Hay mình nói vài bữa là hết hả chị?” Chị Thu lắc đầu. Mình không phải bác sĩ, đừng đoán bệnh.",
    "Bài viết này đi cùng bài học video “Khách nối mi bị ngứa mắt: làm gì trước?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa. Bài này dành cho chủ tiệm và **không phải lời khuyên y tế**. Nếu bạn chính là người đang bị sưng, đau hay nhìn mờ, hãy đi khám trước rồi đọc sau.",
  ],
  sections: [
    {
      id: "vi-sao-dung-doan",
      title: "Vì sao không được nói “vài bữa là hết”?",
      blocks: [
        { p: "Hân nói vậy vì muốn khách yên tâm. Nhưng Hân không nhìn thấy mắt khách, và có nhìn thấy cũng không biết được bên trong ra sao. Khách nghe lời, ngồi nhà chờ, lỡ mắt nặng thêm thì câu trấn an đó làm khách đi khám trễ." },
        { p: "Có bốn câu tiệm không nên nói:" },
        {
          table: {
            head: ["Đừng nói", "Vì sao", "Nói thay bằng"],
            rows: [
              ["“Vài bữa là hết.”", "Mình không biết chắc", "“Em không đoán được, chị cho em hỏi vài câu.”"],
              ["“Chắc chị bị dị ứng rồi.”", "Đó là việc của bác sĩ", "“Để bác sĩ xem cho chắc chị nha.”"],
              ["“Chị mua thuốc nhỏ mắt này nhỏ đi.”", "Tiệm không được chỉ thuốc", "“Chị hỏi bác sĩ hoặc dược sĩ trước khi dùng thuốc.”"],
              ["“Ai làm cũng vậy, không sao đâu.”", "Khách thấy mình bị gạt đi", "“Em cảm ơn chị đã nhắn liền cho em.”"],
            ],
          },
        },
      ],
    },
    {
      id: "hoi-ba-cau",
      title: "Một: trả lời liền và hỏi ba câu",
      blocks: [
        { img: { src: img("hoi-do-sung-dau"), w: 900, h: 980, alt: "Khung hình video việc thứ nhất: “Trả lời liền. Đỏ? Sưng? Đau?”", caption: "Ba câu hỏi ngắn, khách trả lời được ngay." } },
        { p: "Trả lời trước đã, dù chưa biết hết. Khách đang sợ, im lặng làm khách sợ thêm. Hỏi mắt có đỏ, có sưng, có đau không. Hỏi thêm một câu nữa: nhìn có mờ không. Câu trả lời giúp bạn biết phải giục khách đi khám ngay tới mức nào, không phải để tiệm tìm ra bệnh." },
        { note: "“Dạ em cảm ơn chị đã nhắn. Em xin lỗi vì chị đang khó chịu. Mắt chị có đỏ, có sưng, có đau không ạ? Chị nhìn có bị mờ không? Chị đừng dụi mắt, và đừng tự gỡ mi nha. Nếu có sưng, đau, nhìn mờ hay chảy ghèn thì chị đi bác sĩ ngay giúp em.”", kind: "tip", title: "Tin nhắn đầu tiên, chép được" },
        { p: "Không ai trực điện thoại lúc bảy giờ sáng thì sao? Ghi lên trang tiệm và tờ dặn khách sau khi nối mi: mắt sưng, đau, nhìn mờ thì đi khám ngay, đừng chờ tiệm mở cửa." },
      ],
    },
    {
      id: "di-bac-si-ngay",
      title: "Hai: khi nào bảo khách đi bác sĩ ngay",
      blocks: [
        { img: { src: img("di-bac-si-ngay"), w: 900, h: 980, alt: "Khung hình video việc thứ hai: “Sưng, đau, nhìn mờ. Đi bác sĩ ngay”", caption: "Có một trong các dấu hiệu này là đi khám." } },
        {
          note: "Mắt hoặc mí sưng, đau, nhìn mờ, chảy ghèn: đi bác sĩ ngay trong ngày. Khó thở, mặt hay cổ họng sưng: gọi cấp cứu ngay. Ở Việt Nam gọi 115. Ở nước khác gọi số cấp cứu nơi khách đang ở, ví dụ Phần Lan là 112.",
          kind: "warn",
          title: "Đừng chờ, đừng nhắn qua nhắn lại",
        },
        { p: "Còn khách chỉ ngứa, không sưng, không đau? Tiệm vẫn không kết luận. Khuyên khách hỏi bác sĩ hoặc dược sĩ, và nói rõ là nếu có thêm dấu hiệu nào ở trên thì đi khám liền. Hẹn giờ nhắn lại trong ngày." },
        { p: "Khách nói sợ tốn tiền khám, sợ làm phiền? Nói thẳng: “Mắt quan trọng hơn bộ mi chị ơi.” Chuyện tiền nong với tiệm để tính sau, đừng đem ra bàn lúc khách đang đau." },
      ],
    },
    {
      id: "dan-khach",
      title: "Ba: dặn khách đừng dụi, đừng tự giật mi",
      blocks: [
        { p: "Ngứa thì ai cũng muốn dụi, và khi bực mình thì muốn giật hết mi ra. Giật mi có thể kéo theo mi thật và làm mí mắt đau thêm. Tự nhỏ chất gỡ keo ở nhà lại càng không, vì thứ đó dễ chảy vào mắt." },
        { p: "Mi có cần gỡ ra không, khi nào gỡ, hãy để khách hỏi bác sĩ. Nếu bác sĩ nói gỡ, thợ mi gỡ tại tiệm theo đúng cách và không tính tiền. Mắt đang sưng đau thì khám trước, gỡ sau." },
      ],
    },
    {
      id: "ghi-lai",
      title: "Bốn: ghi lại hết trong ngày",
      blocks: [
        { img: { src: img("ghi-lai-ngay-ten-keo"), w: 900, h: 980, alt: "Khung hình video việc thứ tư: “Ghi lại hết. Ngày, tên keo, hình”", caption: "Bác sĩ có thể hỏi khách tên keo đã dùng." } },
        { p: "Bác sĩ thường hỏi khách đã tiếp xúc với gì. Khách làm sao biết tên keo. Vì vậy tiệm gửi cho khách một dòng thông tin, và giữ lại một bản:" },
        {
          ul: [
            "Ngày giờ làm, tên thợ, kiểu mi.",
            "Tên keo, hãng, số lô và ngày mở chai.",
            "Các thứ khác đã dùng: nước rửa mi, miếng dán mí dưới, chất gỡ keo.",
            "Khách nhắn lúc mấy giờ, tả thế nào, gửi hình gì.",
            "Tiệm đã trả lời gì, khách có đi khám không, bác sĩ dặn gì nếu khách muốn kể.",
          ],
        },
        { p: "Chuyện sức khỏe là thông tin riêng. Chỉ ghi điều cần cho dịch vụ, chỉ người làm cho khách mới đọc, không gửi hình mắt khách vào nhóm chat cả tiệm. Ở châu Âu, dữ liệu sức khỏe được bảo vệ đặc biệt theo GDPR. Nơi khác thì bạn hỏi quy định tại chỗ." },
        { p: "Tạm ngưng dùng chai keo đó cho tới khi xem lại xong, và báo cho nơi bán. Nếu tiệm có bảo hiểm trách nhiệm, đọc xem hợp đồng yêu cầu báo trong bao lâu." },
      ],
    },
    {
      id: "nhan-hoi-tham",
      title: "Buổi chiều nhắn hỏi thăm lại",
      blocks: [
        { p: "Trong video, khách đi khám trong ngày. Chiều đó Hân nhắn hỏi thăm. Tin nhắn này không nhắc tới đánh giá, tới tiền, hay tới lịch hẹn kế." },
        { note: "“Chị ơi, em Hân đây. Chị đi khám rồi thấy sao ạ? Em có gửi tên keo ở trên, bác sĩ cần gì thêm thì chị nhắn em nha. Chị nghỉ cho khỏe, mi thì mình tính sau.”", kind: "tip", title: "Tin nhắn hỏi thăm" },
        { p: "Còn nối lại hay không, chờ bác sĩ nói. Khách năn nỉ, tiệm cũng không tự quyết. Trong lúc chờ, đừng đổi sang loại keo khác để “thử xem sao”. Khách muốn đọc thêm cho mình thì gửi bài [cay mắt sau khi nối mi](lesson:cay-mat-hay-di-ung)." },
      ],
    },
    {
      id: "truoc-khi-noi",
      title: "Từ lần sau: hỏi trước, thử keo, ghi sổ",
      blocks: [
        { img: { src: img("truoc-khi-noi-mi-hoi-gi"), w: 900, h: 980, alt: "Khung hình video “Trước khi nối mi”: hỏi dị ứng, từng bị ngứa hay sưng chưa; thử keo trước theo hướng dẫn của hãng; ghi vào sổ khách, lần sau mở ra xem", caption: "Ba việc làm trước khi khách nằm xuống." } },
        { p: "Hân thêm ba việc vào mỗi ca nối mi. Hỏi khách từng bị ngứa, sưng vì keo mi, mỹ phẩm hay băng dán chưa. Thử keo trước, đúng cách và đúng thời gian hãng keo ghi. Rồi ghi vào hồ sơ khách." },
        { p: "Nói thật với khách là thử keo không bảo đảm tuyệt đối. Thử không sao, sau này vẫn có thể bị. Vì vậy lần nào cũng hỏi lại một câu, kể cả khách quen. Khách đã từng bị phản ứng thì đừng làm, mời khách hỏi bác sĩ trước." },
        { p: "Trên VaraaAi, mỗi khách có [hồ sơ với ghi chú riêng](lesson:khach-hang) chỉ tiệm đọc được. Nơi nối mi cần thoáng khí, và cách phòng dị ứng cho cả thợ có ở bài [dị ứng hóa chất trong nghề](lesson:di-ung-hoa-chat). Khách sắp tới lần đầu thì gửi trước bài [trước khi nối mi](lesson:truoc-khi-noi-mi)." },
      ],
    },
  ],
  howTo: {
    title: "Khi khách nhắn mắt ngứa sau nối mi",
    id: "khi-khach-nhan-mat-ngua",
    after: "truoc-khi-noi",
    lead: "In ra, để ở quầy. Ai cầm điện thoại cũng làm theo được.",
    steps: [
      { name: "Trả lời liền", text: "Cảm ơn khách đã báo, hỏi mắt có đỏ, sưng, đau hay nhìn mờ không." },
      { name: "Giục đi khám khi cần", text: "Sưng, đau, nhìn mờ, chảy ghèn thì đi bác sĩ ngay. Khó thở thì gọi cấp cứu." },
      { name: "Dặn hai điều", text: "Đừng dụi mắt, đừng tự giật mi hay tự gỡ keo." },
      { name: "Gửi tên keo và ghi lại", text: "Gửi khách tên keo để đưa bác sĩ, ghi ngày, giờ, hình vào hồ sơ." },
      { name: "Hỏi thăm lại trong ngày", text: "Nhắn một lần nữa. Có nối lại hay không thì theo lời bác sĩ." },
    ],
  },
  faq: [
    { q: "Nối mi bị ngứa mắt có sao không?", a: "Tiệm và bài viết này không trả lời được câu đó. Hãy hỏi bác sĩ hoặc dược sĩ. Nếu mắt sưng, đau, nhìn mờ hay chảy ghèn thì đi khám ngay, khó thở thì gọi cấp cứu." },
    { q: "Khách hỏi nhỏ thuốc gì cho hết ngứa thì trả lời sao?", a: "Nói thật là tiệm không chỉ thuốc được, và mời khách hỏi bác sĩ hoặc dược sĩ. Gửi kèm tên keo đã dùng để họ biết khách đã tiếp xúc với gì." },
    { q: "Có nên gỡ mi cho khách liền không?", a: "Nếu mắt đang sưng hay đau thì khám trước. Bác sĩ nói gỡ thì thợ mi gỡ tại tiệm đúng cách. Khách đừng tự giật ở nhà." },
    { q: "Thử keo rồi mà vẫn bị thì sao?", a: "Vẫn có thể xảy ra, vì thử keo không loại trừ được phản ứng về sau. Làm đúng các bước như trên, ghi lại, và lần sau chỉ nối khi bác sĩ nói được." },
    { q: "Có phải trả lại tiền cho khách không?", a: "Tùy quy định nơi bạn ở và chính sách của tiệm. Lúc khách đang khó chịu thì lo chuyện khám trước. Sau đó hỏi cơ quan bảo vệ người tiêu dùng hoặc bên bảo hiểm nếu cần." },
  ],
  related: ["cay-mat-hay-di-ung", "truoc-khi-noi-mi", "di-ung-hoa-chat", "mong-co-dau-hieu-la"],
};

export default article;
