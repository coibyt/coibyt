import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-bong-loi-tai-ai/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mong-gel-bi-bong-sau-3-ngay-tiem-xu-ly-the-nao",
  lesson: "mong-bong-loi-tai-ai",
  category: "salon",
  title: "Móng gel bị bong sau 3 ngày, khách phàn nàn: chủ tiệm xử lý thế nào cho êm",
  metaTitle: "Móng gel bị bong, khách phàn nàn: chủ tiệm xử lý thế nào",
  metaDescription:
    "Móng gel bị bong sau 3 ngày và khách nhắn phàn nàn? Cách xin lỗi, sửa miễn phí, hỏi thợ mà không đổ lỗi, và mẫu quy định bảo hành 7 ngày cho tiệm nail.",
  keyword: "móng gel bị bong",
  keywords: [
    "khách phàn nàn móng bong",
    "bảo hành móng gel 7 ngày",
    "quy định làm lại móng miễn phí",
    "cách trả lời khách chê tiệm nail",
    "thợ làm hỏng móng ai chịu",
    "có nên trừ lương thợ nail",
  ],
  excerpt: "Khách gửi ảnh móng bong kèm câu “Tiệm làm vậy hả chị?”. Ba bước: tiệm chịu trước, hỏi thợ vì sao bong, rồi viết thành quy định bảo hành khách đọc được khi đặt lịch.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-mong-bong-loi-tai-ai"),
    alt: "Tranh vẽ một khách không vui cầm điện thoại ở bên trái, chủ tiệm mặc áo đỏ nâu chắp tay xin lỗi ở bên phải",
  },
  takeaways: [
    "**Tiệm chịu trước:** xin lỗi, mời khách quay lại, sửa miễn phí. Với khách, lỗi là của tiệm.",
    "**Đừng trách thợ trước mặt khách và đừng trừ lương.** Lần sau thợ sẽ giấu lỗi hoặc xin nghỉ.",
    "**Nói chuyện riêng sau giờ làm** và hỏi “vì sao bong”, đừng hỏi “ai sai”.",
    "**Viết thành quy định**, ví dụ bảo hành làm lại trong 7 ngày, và ghi ngay chỗ khách đặt lịch.",
    "Ghi lại từng ca bong: ai làm, gel nào, đèn nào. Ba ca giống nhau là có nguyên nhân chung.",
  ],
  intro: [
    "Móng gel bị bong là lời phàn nàn chủ tiệm nail nào cũng có ngày nhận được. Trong video, tin nhắn tới vào thứ Bảy, đúng lúc tiệm đông: “Móng em bong rồi chị ơi.” Bộ móng thợ Linh làm, mới ba ngày. Kèm một tấm ảnh và câu hỏi: “Tiệm làm vậy hả chị?”",
    "Bài viết đi cùng video “Móng gel bong sau 3 ngày: ai chịu?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, con số là ví dụ. Bạn sẽ có sẵn tin nhắn trả lời, danh sách câu hỏi cho thợ và một mẫu quy định bảo hành để sửa theo tiệm mình.",
  ],
  sections: [
    {
      id: "hai-viec-sai",
      title: "Hai việc sai hay làm lúc đang nóng ruột",
      blocks: [
        { img: { src: img("tin-nhan-mong-bong-3-ngay"), alt: "Màn hình “Mới 3 ngày” với tin nhắn Zalo của khách: “Móng em bong rồi chị ơi.”", caption: "Tin nhắn mở đầu câu chuyện trong video.", w: 900, h: 980 } },
        { p: "**Việc sai thứ nhất là trách thợ trước mặt khách.** Nghĩ là làm vậy để khách thấy mình nghiêm. Khách lại chỉ thấy tiệm đổ lỗi cho nhau, còn bộ móng của họ vẫn đang bong. Người thợ đứng đó thì mất mặt, và cả buổi còn lại làm cho khách khác cũng run tay." },
        { p: "**Việc sai thứ hai là trừ lương thợ.** Số tiền giữ lại được thường nhỏ, cái giá thì lớn: lần sau thợ giấu lỗi, dặn riêng khách “có gì nhắn em, đừng nói chị chủ”, hoặc xin nghỉ. Khi lỗi bị giấu, bạn không còn cách nào biết cây đèn đã yếu hay chai gel có vấn đề." },
        { note: "Trừ lương vì lỗi tay nghề có được phép hay không thì luật mỗi nước một khác, và nhiều trường hợp còn tùy hợp đồng. Trước khi trừ bất cứ khoản nào, hãy hỏi kế toán hoặc cơ quan lao động nơi bạn mở tiệm.", kind: "warn", title: "Về chuyện trừ lương" },
      ],
    },
    {
      id: "tiem-chiu-truoc",
      title: "Bước một: tiệm chịu trước, trả lời khách thế nào",
      blocks: [
        { p: "Khách đặt lịch ở tiệm, trả tiền cho tiệm, nên với họ lỗi là của tiệm. Tin trả lời cần ba ý: xin lỗi, sửa miễn phí, và một giờ hẹn cụ thể. Trả lời càng sớm càng tốt, kể cả khi bạn chưa biết nguyên nhân." },
        { note: "“Chị xin lỗi em, mới ba ngày mà bong là tiệm phải sửa cho em rồi. Em ghé làm lại miễn phí nha. Chị còn 5 giờ chiều nay hoặc 10 giờ sáng mai, em tiện giờ nào?”", kind: "tip", title: "Tin nhắn trả lời để sẵn" },
        { p: "Vài điều nên tránh trong tin nhắn đầu tiên:" },
        {
          ul: [
            "Hỏi ngay “Em có làm gì mạnh tay không?”. Câu hỏi này cần, nhưng để lúc khách ngồi vào ghế và hỏi nhẹ nhàng.",
            "Nói tên thợ: “Để chị la con Linh.”",
            "Giải thích dài về gel và đèn. Khách cần giờ sửa trước.",
            "Hứa chung chung: “Hôm nào rảnh em ghé.” Khách sẽ hiểu là cho qua chuyện.",
          ],
        },
        { p: "Thử tính theo giá ví dụ 300K một bộ: một khách làm mỗi tháng một lần là 3,6 triệu một năm. Đặt số đó cạnh một buổi sửa vài ngón, bạn sẽ thấy sửa miễn phí là quyết định dễ." },
      ],
    },
    {
      id: "hoi-vi-sao-bong",
      title: "Bước hai: nói chuyện riêng với thợ, hỏi “vì sao bong”",
      blocks: [
        { p: "Đợi hết giờ làm, ngồi riêng hai người. Chị Thu không hỏi “ai sai”, chị hỏi “vì sao bong”. Câu đầu bắt người ta tự bảo vệ mình. Câu sau mời người ta cùng tìm." },
        { img: { src: img("dung-hoi-ai-sai"), alt: "Bảng “Nói chuyện riêng”: đừng hỏi “Ai sai?”, hãy hỏi “Vì sao bong?”", caption: "Đổi một câu hỏi, cuộc nói chuyện đi hướng khác.", w: 900, h: 980 } },
        { p: "Video nêu hai khả năng thường gặp: gel chưa khô kỹ, hoặc khách làm việc nhà nhiều. Cách xử lý của hai trường hợp khác hẳn nhau, nên phải tìm cho ra." },
        { img: { src: img("hai-nguyen-nhan-bong-gel"), alt: "Bảng “Vì sao bong?”: gel chưa khô kỹ thì kiểm tra đèn và thời gian hơ, khách làm việc nhà nhiều thì dặn khách đeo găng tay", caption: "Mỗi nguyên nhân có một cách phòng riêng.", w: 900, h: 980 } },
        { p: "Bảng sau thêm vài nguyên nhân trong nghề hay gặp để hai chị em cùng dò." },
        {
          table: {
            head: ["Dấu hiệu", "Có thể do", "Việc cần làm"],
            rows: [
              ["Cả mảng gel bong, mặt dưới còn mềm hoặc dính", "Gel chưa khô kỹ", "Kiểm tra đèn, thời gian hơ, phủ lớp mỏng hơn"],
              ["Bong từ chân móng hoặc viền da", "Gel tràn lên da, chuẩn bị móng chưa sạch", "Chừa viền da, lau sạch bụi và dầu trước khi phủ"],
              ["Bong từ đầu móng", "Chưa bọc đầu móng, hoặc khách dùng móng cạy đồ", "Bọc đầu móng, dặn khách không dùng móng làm dụng cụ"],
              ["Bong vài ngón bên tay thuận", "Rửa chén, giặt đồ, chất tẩy rửa", "Dặn khách đeo găng tay khi làm việc nhà"],
              ["Nhiều khách của nhiều thợ cùng bong", "Đèn yếu, lô gel mới, hoặc dùng sai cặp gel và đèn", "Đổi đèn, đọc lại hướng dẫn của hãng, tạm ngưng lô gel đó"],
            ],
          },
        },
        { p: "Phần dặn khách, bạn gửi luôn bài [5 thói quen làm gel nhanh bong](lesson:5-thoi-quen-gel-bong) cho tiện. Nếu khách kể da quanh móng ngứa, đỏ hay nổi mụn nước thì đừng phủ gel mới lên: ngưng làm, khuyên khách đi khám, và đọc bài [dị ứng sơn gel](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "quy-dinh-bao-hanh",
      title: "Bước ba: viết thành quy định bảo hành",
      blocks: [
        { p: "Không có quy định thì mỗi lần bong là một lần thương lượng, khách dữ được sửa, khách hiền thì im lặng bỏ đi. Ví dụ trong video: bảo hành làm lại 7 ngày, miễn phí, ghi rõ ngay khi khách đặt lịch." },
        { img: { src: img("quy-dinh-bao-hanh-7-ngay"), alt: "Bảng “Viết thành quy định”: bảo hành làm lại 7 ngày, miễn phí, ghi rõ khi khách đặt lịch, ghi chú quy định ví dụ", caption: "Quy định ví dụ. Số ngày bạn tự chọn cho hợp với dịch vụ của mình.", w: 900, h: 980 } },
        { note: "“Móng gel bong hoặc hở mép trong 7 ngày: nhắn tiệm kèm một tấm ảnh, tiệm sửa miễn phí. Móng gãy do va đập hoặc tự cạy gel: tiệm sửa theo giá từng ngón. Sau 7 ngày: tính giá sửa thông thường.”", kind: "info", title: "Mẫu quy định, sửa lại theo tiệm bạn" },
        { p: "Đặt đoạn này ở nơi khách nhìn thấy trước khi đặt: trong mô tả ngắn của dịch vụ, xem bài [menu dịch vụ](lesson:dich-vu), và cạnh quy định hủy lịch ở phần [chính sách của salon](lesson:thanh-toan-chinh-sach). Khách đọc trước nên yên tâm. Thợ biết trước nên không sợ." },
        { p: "Nói rõ với thợ cách tính công cho buổi sửa: ai làm bộ đầu thì người đó sửa, giờ sửa có được tính lương không. Chuyện nhỏ này mà để mập mờ thì thợ sẽ né khách quay lại. Ngoài quy định của tiệm, khách có thể còn có quyền theo luật bảo vệ người tiêu dùng ở từng nước, nên kiểm tra trước khi viết câu “không hoàn tiền”." },
      ],
    },
  ],
  howTo: {
    title: "Xử lý một ca móng bong từ lúc nhận tin nhắn",
    id: "cac-buoc-xu-ly-mong-bong",
    after: "quy-dinh-bao-hanh",
    lead: "Làm theo thứ tự này thì khách được lo trước, còn nguyên nhân được tìm sau.",
    steps: [
      { name: "Trả lời trong ngày", text: "Xin lỗi, nói sửa miễn phí, đưa hai giờ hẹn cho khách chọn." },
      { name: "Xem móng khi khách tới", text: "Nhìn chỗ bong bắt đầu từ đâu, chụp một tấm ảnh, hỏi nhẹ mấy ngày qua khách có làm việc nhà hay đụng mạnh không." },
      { name: "Sửa cho đẹp và dặn khách", text: "Sửa các ngón bị bong, xem luôn những ngón còn lại. Dặn đeo găng tay và đừng tự cạy mép." },
      { name: "Nói chuyện với thợ sau giờ làm", text: "Đưa ảnh ra, hỏi “vì sao bong”, cùng kiểm tra đèn, thời gian hơ và cách chuẩn bị móng." },
      { name: "Ghi lại và hỏi thăm khách", text: "Ghi ngày, thợ, loại gel, nguyên nhân vào ghi chú khách. Một tuần sau nhắn hỏi bộ móng còn ổn không." },
    ],
  },
  faq: [
    { q: "Móng gel bị bong sau 3 ngày là do tiệm hay do khách?", a: "Có thể do cả hai. Gel chưa khô kỹ là việc của tiệm, làm việc nhà không đeo găng là việc của khách. Nhưng khi mới ba ngày, tiệm nên sửa trước rồi tìm nguyên nhân sau." },
    { q: "Nên bảo hành móng gel bao nhiêu ngày?", a: "Video lấy ví dụ 7 ngày. Không có con số bắt buộc chung cho mọi tiệm, bạn chọn theo loại dịch vụ và kinh nghiệm của mình. Điều cần nhất là ghi rõ để khách đọc trước khi đặt lịch." },
    { q: "Có nên trừ lương thợ khi khách phải làm lại không?", a: "Nên tránh. Thợ bị trừ lương dễ giấu lỗi hoặc xin nghỉ, và bạn mất cơ hội sửa nguyên nhân. Về mặt luật, quy định mỗi nước một khác, hãy hỏi kế toán hoặc cơ quan lao động." },
    { q: "Khách đòi trả lại tiền thì sao?", a: "Mời khách quay lại để xem và sửa trước. Nếu khách không muốn sửa, xem lại quy định bạn đã ghi và luật bảo vệ người tiêu dùng nơi bạn mở tiệm, rồi trả lời lịch sự, rõ ràng bằng tin nhắn." },
    { q: "Một thợ bị khách quay lại sửa nhiều lần thì làm gì?", a: "Xem ghi chép trước: cùng một loại gel, một cây đèn hay một dạng móng? Nếu nguyên nhân nằm ở kỹ thuật, dành một buổi ngồi làm mẫu cùng thợ và theo dõi thêm vài tuần." },
  ],
  related: ["khach-chi-tin-chu-tiem", "tang-gia-lam-nail", "tra-loi-danh-gia-1-sao", "thanh-toan-chinh-sach"],
};

export default article;
