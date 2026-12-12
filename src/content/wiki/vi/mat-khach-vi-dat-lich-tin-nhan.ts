import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mat-khach-vi-dat-lich-tin-nhan/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "nhan-lich-qua-tin-nhan-tiem-nail-mat-bao-nhieu-khach",
  lesson: "mat-khach-vi-dat-lich-tin-nhan",
  category: "salon",
  title: "Nhận lịch qua tin nhắn: tiệm nail mất bao nhiêu khách mà không biết?",
  metaTitle: "Nhận lịch qua tin nhắn làm tiệm nail mất bao nhiêu khách",
  metaDescription:
    "Nhận lịch qua tin nhắn Zalo, Facebook rồi ghi sổ dễ trả lời trễ, trùng giờ, khách quên hẹn. Cách đếm số khách mất trong một tuần và ba chỗ cần sửa ngay.",
  keyword: "nhận lịch qua tin nhắn",
  keywords: ["đặt lịch qua Zalo tiệm nail", "trùng lịch hẹn tiệm nail", "khách quên lịch hẹn", "sổ lịch hẹn tiệm nail", "phần mềm đặt lịch tiệm nail", "nhắc lịch hẹn cho khách"],
  excerpt: "Khách bỏ đi vì phải chờ trả lời thì không ai phàn nàn. Đếm thử một tuần, bạn sẽ thấy con số nằm ở đâu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-mat-khach-vi-dat-lich-tin-nhan"),
    alt: "Tranh vẽ: bên trái chị chủ tiệm căng thẳng nhìn điện thoại, bên phải chị đang làm móng cho khách",
  },
  takeaways: [
    "Ba chỗ rò khách hay gặp: **trả lời trễ, trùng giờ, khách quên hẹn**.",
    "Ví dụ trong video: 5 + 1 + 2 = **8 khách một tuần**, 32 khách một tháng, 9,6 triệu tiền công.",
    "Khách mất kiểu này không phàn nàn, nên chủ chỉ biết khi chịu ngồi đếm.",
    "Sửa ba chỗ: lịch hẹn ở **một nơi**, khách **tự chọn giờ trống**, **nhắc trước một ngày**.",
    "Tin nhắn vẫn giữ để trò chuyện với khách, còn lịch hẹn thì vào cuốn lịch thật.",
  ],
  intro: [
    "Nhận lịch qua tin nhắn là cách hầu hết tiệm nail bắt đầu: Zalo một ít, Facebook một ít, điện thoại một ít, rồi ghi hết vào sổ. Nó chạy được, nên ít ai nghĩ là nó đang làm mình mất khách. Chị Thu cũng nói “vẫn ổn mà”, cho tới khi chị thử đếm đúng một tuần.",
    "Bài viết đi cùng bài học “Nhận lịch qua tin nhắn: mất bao nhiêu khách?” trong khóa “Sổ tay chủ tiệm” của VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Con số của tiệm bạn có thể ít hơn hoặc nhiều hơn, và cuối bài có sẵn mẫu để bạn tự đếm.",
  ],
  sections: [
    {
      id: "mot-tuan-dem-thu",
      title: "Một tuần đếm thử của chị Thu",
      blocks: [
        { h3: "Trả lời trễ: mất 5 khách" },
        { p: "Thứ Ba, chị đang làm móng thì điện thoại rung liên tục. Ba khách hỏi gần như cùng lúc. Tay dính bột, trước mặt là khách đang ngồi, chị không thể buông ra mà gõ chữ." },
        { img: { src: img("tin-nhan-don-dap"), alt: "Ba tin nhắn dồn dập trên điện thoại: khách 1 hỏi chiều nay còn chỗ không, khách 2 hỏi 4 giờ được không, khách 3 gọi chị ơi", caption: "Ba khách hỏi trong lúc hai tay đang bận.", w: 900, h: 980 } },
        { p: "Hai tiếng sau chị mới trả lời được. Khách nhắn lại: “Em đặt chỗ khác rồi chị.” Khách không giận, họ chỉ cần một cái hẹn và tiệm khác trả lời trước. Cả tuần như vậy, mất 5 khách." },
        { h3: "Trùng giờ: mất 1 khách" },
        { p: "Thứ Bảy, hai khách cùng đến lúc 2 giờ. Một người đặt qua Zalo, đã ghi sổ. Một người gọi điện lúc chị đang dở tay, chị nói “được em” rồi quên ghi. Một người ngồi làm, một người bỏ về, và người bỏ về chắc khó quay lại." },
        { h3: "Quên hẹn: mất 2 khách" },
        { p: "Hai khách đặt từ tuần trước rồi quên, vì không ai nhắc. Ghế trống, thợ ngồi chơi, mà giờ đó đáng lẽ bán được cho người khác." },
      ],
    },
    {
      id: "cong-lai",
      title: "Cộng lại: 8 khách một tuần, gần 10 triệu một tháng",
      blocks: [
        { img: { src: img("tam-khach-mot-tuan"), alt: "Phép cộng 5 + 1 + 2 bằng 8 khách một tuần, tức 32 khách một tháng, có ghi ví dụ minh họa", caption: "Mỗi chỗ rò một ít, cộng lại thành 32 khách một tháng.", w: 900, h: 980 } },
        {
          table: {
            head: ["Lý do mất", "Mỗi tuần", "Mỗi tháng (4 tuần)", "Tính ra tiền, 300K một khách"],
            rows: [
              ["Trả lời trễ", "5 khách", "20 khách", "6 triệu"],
              ["Trùng giờ", "1 khách", "4 khách", "1,2 triệu"],
              ["Quên hẹn", "2 khách", "8 khách", "2,4 triệu"],
              ["Cộng", "8 khách", "32 khách", "9,6 triệu"],
            ],
          },
        },
        { p: "Nhìn bảng sẽ thấy nên sửa chỗ nào trước: trả lời trễ chiếm hơn một nửa. Đây là tiền thu vào, chưa phải tiền lời, vì bạn cũng bớt được vật liệu và công. Nhưng mặt bằng vẫn phải trả đủ dù ghế có khách hay không, nên phần mất thật vẫn đau." },
        { img: { src: img("tien-mat-trong-im-lang"), alt: "Phép tính 32 nhân 300 nghìn bằng 9,6 triệu mất trong im lặng, ví dụ minh họa cho một tháng", caption: "32 khách × 300 nghìn = 9,6 triệu.", w: 900, h: 980 } },
        { p: "Vì sao không ai biết? Vì không ai phàn nàn. Khách chê móng thì còn nhắn tin trách. Khách không được trả lời thì lặng lẽ sang tiệm khác. Trong sổ cũng không có dòng nào ghi “đã mất một người”." },
      ],
    },
    {
      id: "ba-cho-sua",
      title: "Ba chỗ chị Thu sửa để khỏi mất khách",
      blocks: [
        { img: { src: img("ba-cho-sua"), alt: "Ba chỗ sửa: lịch hẹn ở một nơi để không còn trùng giờ, khách tự chọn giờ trống không phải chờ trả lời, nhắc trước một ngày để bớt quên hẹn", caption: "Mỗi chỗ sửa chặn một chỗ rò.", w: 900, h: 980 } },
        { h3: "1. Mọi lịch hẹn nằm ở một nơi" },
        { p: "Khách hỏi ở đâu cũng được, nhưng lịch chỉ ghi ở một chỗ. Nghe điện xong là ghi ngay, không “lát nữa ghi”. Cả tiệm cùng nhìn một cuốn thì hết cảnh người này hứa, người kia không biết." },
        { h3: "2. Khách tự chọn giờ còn trống" },
        { p: "Đây là chỗ chặn được phần rò lớn nhất. Khách mở trang đặt lịch, thấy giờ nào trống thì bấm, không cần chờ ai rảnh tay. Lúc bạn đang làm móng hay đang ngủ thì lịch vẫn nhận được." },
        { h3: "3. Nhắc khách trước một ngày" },
        { p: "Một lời nhắc đúng lúc giúp khách nhớ, và nếu họ bận thì còn kịp báo để bạn đưa giờ đó cho người khác. Còn chuyện khách hủy sát giờ thì cần quy định riêng, xem bài [lấy cọc giữ lịch](lesson:dat-coc-giu-lich)." },
        { p: "Trên VaraaAi, ba việc này nằm chung một chỗ và miễn phí: khách đặt online cả ngày lẫn đêm, mỗi thợ một cột trong trang [lịch hẹn](lesson:lich-hen), khách có email thì nhận được email nhắc trước giờ hẹn. Lịch do khách gọi điện bạn vẫn thêm tay được vào cùng trang đó." },
      ],
    },
    {
      id: "tin-nhan-viet-san",
      title: "Giữ tin nhắn để trò chuyện, và viết sẵn vài câu",
      blocks: [
        { p: "Không ai bắt bạn bỏ Zalo. Khách vẫn nhắn hỏi mẫu, gửi ảnh, kể chuyện. Chỉ riêng phần hẹn giờ thì chuyển sang lịch. Viết sẵn mấy câu sau, lưu vào phần trả lời nhanh:" },
        {
          table: {
            head: ["Lúc nào", "Câu gửi"],
            rows: [
              ["Đang bận tay", "“Chị đang làm khách, em bấm link này xem giờ trống và đặt luôn nhé, khỏi chờ chị: [link].”"],
              ["Khách quen chỉ thích nhắn", "“Chị ghi cho em thứ Năm 3 giờ, thợ Linh, sơn gel. Em xem đúng chưa nhé.”"],
              ["Nhắc trước một ngày", "“Mai 2 giờ chiều em có hẹn làm móng ở tiệm chị. Bận thì nhắn chị hôm nay để chị xếp lại cho em.”"],
              ["Lỡ trùng giờ", "“Chị xếp trùng, lỗi của chị. Em ngồi uống nước 30 phút hay chị dời em sang giờ khác hôm nay?”"],
            ],
          },
        },
        { note: "Đặt tin nhắn tự động trên Facebook và Zalo của tiệm kèm link đặt lịch. Khách nhắn lúc 10 giờ đêm vẫn có thứ để bấm ngay, thay vì chờ tới sáng.", kind: "tip", title: "Để link ở nơi khách hay nhắn" },
        { p: "Link này lấy ở đâu và dán vào đâu, bài [chia sẻ link đặt lịch](lesson:chia-se-link) hướng dẫn từng bước." },
      ],
    },
    {
      id: "khach-lon-tuoi",
      title: "Khách lớn tuổi không quen đặt online thì sao?",
      blocks: [
        { p: "Cứ để họ gọi điện như cũ. Điều cần giữ là lịch của họ cũng vào chung một nơi. Bạn nghe máy, mở lịch, đọc giờ trống, ghi luôn trong lúc nói chuyện. Cuối cuộc gọi đọc lại một lần: ngày, giờ, dịch vụ, tên thợ." },
        { p: "Với khách vãng lai cũng vậy. Họ bước vào, bạn nhìn lịch là biết còn chỗ hay không, và ghi họ vào để không ai đặt chồng lên. Sau vài tuần, nhiều khách tự chuyển sang bấm link vì thấy nhanh hơn." },
      ],
    },
  ],
  howTo: {
    title: "Đếm thử một tuần: tiệm mình mất mấy khách?",
    id: "dem-thu-mot-tuan",
    after: "cong-lai",
    lead: "Một tờ giấy dán cạnh quầy là đủ. Cả tiệm cùng ghi, đúng bảy ngày.",
    steps: [
      { name: "Kẻ ba cột", text: "Trả lời trễ, trùng giờ, quên hẹn. Thêm một cột ngày." },
      { name: "Vạch một nét mỗi lần mất", text: "Khách nhắn “đặt chỗ khác rồi” hoặc không trả lời lại sau khi bạn trả lời trễ thì vạch vào cột một. Khách bỏ về vì trùng giờ vào cột hai. Khách không tới vào cột ba." },
      { name: "Cộng cuối tuần rồi nhân 4", text: "Ra số khách mất trong một tháng. Trong video là 8 × 4 = 32." },
      { name: "Nhân với giá trung bình một khách", text: "Dùng đúng giá tiệm mình. Viết con số thật to lên tờ giấy." },
      { name: "Sửa cột nhiều vạch nhất trước", text: "Sau một tháng đếm lại một tuần nữa để so. Có số thì biết sửa đúng hay chưa." },
    ],
  },
  faq: [
    { q: "Nhận lịch qua Zalo, Facebook có gì không tốt?", a: "Nhắn tin để nói chuyện thì tốt. Dở ở chỗ bạn phải rảnh tay mới trả lời được, lịch nằm rải nhiều nơi nên dễ trùng, và không có gì nhắc khách. Ba chỗ đó là chỗ mất khách." },
    { q: "Làm sao để không bị trùng lịch hẹn?", a: "Chỉ ghi lịch ở một nơi, ghi ngay lúc nhận, và cả tiệm cùng nhìn nơi đó. Lịch online mỗi thợ một cột thì giờ đã có người đặt sẽ không hiện ra cho khách khác chọn." },
    { q: "Nhắc khách trước bao lâu thì vừa?", a: "Video chọn một ngày. Khách kịp nhớ, và nếu bận thì bạn còn một ngày để đưa giờ đó cho người khác. Nhắc sát quá thì họ có báo hủy bạn cũng không kịp xoay." },
    { q: "Tiệm nhỏ chỉ có một mình có cần lịch online không?", a: "Làm một mình càng dễ trả lời trễ, vì không có ai nghe máy giúp. Nếu tuần nào bạn cũng thấy câu “em đặt chỗ khác rồi” thì nên thử. Bắt đầu bằng việc đếm một tuần." },
    { q: "Khách mất vì trả lời trễ có gọi lại được không?", a: "Nhắn một câu nhẹ nhàng: “Hôm trước chị trả lời trễ, lần sau em bấm link này là có giờ ngay nhé.” Không hứa được họ sẽ quay lại, nhưng ít nhất họ biết lần sau không phải chờ." },
  ],
  related: ["dat-coc-giu-lich", "tiem-vang-tim-tren-google", "lich-hen", "chia-se-link"],
};

export default article;
