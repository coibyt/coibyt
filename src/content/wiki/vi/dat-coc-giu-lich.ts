import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-coc-giu-lich/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tiem-nail-co-nen-lay-tien-coc-khi-khach-dat-lich",
  lesson: "dat-coc-giu-lich",
  category: "salon",
  title: "Tiệm nail có nên lấy tiền cọc khi khách đặt lịch?",
  metaTitle: "Tiệm nail có nên lấy tiền cọc khi khách đặt lịch?",
  metaDescription:
    "Tiệm nail có nên lấy tiền cọc? Chỉ cọc ba trường hợp, mức khoảng 20%, nói rõ ba điều trước khi nhận. Kèm câu nhắn mẫu và cách linh động với khách quen.",
  keyword: "tiệm nail có nên lấy tiền cọc",
  keywords: ["khách hủy lịch sát giờ", "tiền cọc làm móng", "đặt cọc giữ lịch tiệm nail", "chính sách hủy lịch tiệm nail", "khách đặt lịch rồi không đến", "cọc bao nhiêu phần trăm"],
  excerpt: "Cọc là để giữ chỗ, không phải để phạt khách. Biết lấy của ai, bao nhiêu và nói thế nào thì khách tốt không giận.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-dat-coc-giu-lich"),
    alt: "Tranh vẽ: bên trái chị chủ tiệm sửng sốt, bên phải chị cầm một tấm bảng trống",
  },
  takeaways: [
    "Chỉ lấy cọc **ba trường hợp**: khách mới đặt bộ làm lâu, khách hay hủy sát giờ, ngày lễ Tết.",
    "Mức cọc khoảng **20%**: bộ 500 nghìn thì cọc 100 nghìn.",
    "Nói trước **ba điều**: cọc trừ vào hóa đơn, đổi trước một ngày thì giữ nguyên, hủy sát giờ thì mất.",
    "Khách quen lâu năm thì đừng đòi cọc chỉ vì bực một người khác.",
    "Khách có chuyện gấp thật thì linh động. Giữ chỗ là để giữ cả khách.",
  ],
  intro: [
    "Tiệm nail có nên lấy tiền cọc không? Chủ nào từng ngồi nhìn cái ghế trống hai tiếng chiều Thứ Bảy đều đã tự hỏi câu này. Lấy thì sợ khách giận, không lấy thì mỗi tuần mất vài buổi mà chẳng biết kêu ai.",
    "Bài viết đi cùng bài học “Khách hủy sát giờ: có nên lấy cọc?” trong khóa “Sổ tay chủ tiệm” của VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Bạn sẽ có danh sách ai cần cọc, cọc bao nhiêu, và mấy câu nhắn viết sẵn.",
  ],
  sections: [
    {
      id: "ghe-trong-hai-tieng",
      title: "Một cái ghế trống hai tiếng tốn bao nhiêu",
      blocks: [
        { p: "Thứ Bảy, chị Thu giữ ghế lúc 2 giờ cho một khách làm hai tiếng. Một giờ năm mươi, khách nhắn: “Em bận rồi, hẹn chị bữa khác.” Cay nhất là sáng hôm đó chị đã từ chối hai khách khác vì nghĩ mình hết chỗ." },
        { img: { src: img("tien-mat-vi-huy-sat-gio"), alt: "Phép tính 3 lần nhân 4 tuần nhân 300 nghìn bằng âm 3,6 triệu mỗi tháng, có ghi ví dụ minh họa", caption: "Ba lần hủy sát giờ một tuần, một tháng mất 3,6 triệu.", w: 900, h: 980 } },
        { p: "Một tuần ba lần như vậy, mỗi lần 300 nghìn: 3 × 4 tuần × 300 nghìn = 3,6 triệu một tháng. Thợ vẫn có mặt, đèn vẫn bật, tiền nhà vẫn chạy. Nếu thợ ăn chia thì họ cũng mất buổi đó." },
        { p: "Bực quá, chị Thu tuyên bố: “Từ mai, ai đặt lịch cũng phải trả tiền cọc!” Linh hỏi lại một câu: “Khách quen mười năm, chị cũng đòi cọc hả?” Chị nghĩ lại. Lấy cọc của tất cả mọi người thì người khó chịu nhất lại là những khách chưa bao giờ hủy." },
      ],
    },
    {
      id: "ba-truong-hop",
      title: "Chỉ lấy cọc ba trường hợp",
      blocks: [
        { img: { src: img("ba-truong-hop-lay-coc"), alt: "Danh sách chỉ cọc 3 trường hợp: khách mới đặt bộ làm lâu, khách hay hủy sát giờ, ngày lễ Tết giờ nào cũng có người chờ", caption: "Ba trường hợp đáng lấy cọc.", w: 900, h: 980 } },
        {
          table: {
            head: ["Ai", "Vì sao", "Ai thì khỏi"],
            rows: [
              ["Khách mới, đặt bộ làm lâu", "Chưa quen nhau, mà ghế bị giữ nhiều giờ", "Khách mới chỉ sơn gel nhanh"],
              ["Khách hay hủy sát giờ", "Đã hủy vài lần, có ghi lại", "Khách hủy một lần vì con ốm"],
              ["Ngày lễ, Tết", "Giờ nào cũng có người chờ, trống một chỗ là mất thật", "Ngày thường giữa tuần còn nhiều chỗ"],
            ],
          },
        },
        { p: "Muốn biết ai “hay hủy” thì phải ghi lại, đừng dựa vào trí nhớ lúc đang giận. Tự đặt một mốc, ví dụ hủy sát giờ từ ba lần trở lên thì lần sau cần cọc. Mốc này áp dụng như nhau cho mọi người, trừ khi có lý do thật." },
        { note: "Cọc không phải để phạt. Nghĩ vậy thì giọng nói cũng khác: “Chị giữ riêng hai tiếng cho em” nghe dễ chịu hơn “Tiệm chị ai cũng phải cọc”.", kind: "tip", title: "Nói giọng giữ chỗ" },
      ],
    },
    {
      id: "coc-bao-nhieu",
      title: "Cọc bao nhiêu là vừa: khoảng 20%",
      blocks: [
        { img: { src: img("coc-hai-muoi-phan-tram"), alt: "Mức cọc khoảng 20%: bộ móng giá trọn bộ 500 nghìn, tiền cọc giữ chỗ 100 nghìn, có ghi ví dụ minh họa", caption: "Bộ 500 nghìn, cọc 100 nghìn.", w: 900, h: 980 } },
        { p: "Video lấy mức khoảng 20%. Một trăm nghìn trên bộ năm trăm nghìn đủ để khách nhớ tới cái hẹn, mà chưa tới mức làm họ ngại đặt. Đòi cọc một nửa thì khách mới dễ bỏ đi trước khi bắt đầu." },
        {
          table: {
            head: ["Giá bộ móng", "Cọc 20%", "Còn trả tại tiệm"],
            rows: [
              ["300 nghìn", "60 nghìn", "240 nghìn"],
              ["500 nghìn", "100 nghìn", "400 nghìn"],
              ["800 nghìn", "160 nghìn", "640 nghìn"],
            ],
          },
        },
        { p: "Cọc không bù hết được buổi mất. Khách hủy bộ 500 nghìn mà bạn giữ 100 nghìn thì vẫn thiếu 400 nghìn. Cái được lớn hơn là khách nào bận sẽ báo sớm, và bạn còn kịp gọi người khác vào." },
      ],
    },
    {
      id: "noi-ro-ba-dieu",
      title: "Nói rõ ba điều trước khi nhận tiền cọc",
      blocks: [
        { img: { src: img("noi-ro-ba-dieu"), alt: "Ba điều nói trước: cọc trừ vào hóa đơn không phải trả thêm, đổi trước 1 ngày cọc giữ nguyên, hủy sát giờ mất cọc", caption: "Khách đọc ba dòng này trước khi chuyển tiền.", w: 900, h: 980 } },
        {
          ol: [
            "**Cọc trừ thẳng vào hóa đơn.** Khách không phải trả thêm đồng nào.",
            "**Đổi lịch trước một ngày, cọc giữ nguyên.** Khách chuyển sang buổi khác, tiền đi theo.",
            "**Hủy sát giờ thì mất cọc.** Nói thẳng, nhưng nói trước.",
          ],
        },
        { p: "Chép câu này, sửa số cho đúng tiệm mình rồi gửi khách:" },
        { note: "“Chị giữ riêng cho em Thứ Bảy 2 giờ, bộ làm hai tiếng. Em chuyển giúp chị 100 nghìn giữ chỗ nhé, hôm làm chị trừ thẳng vào hóa đơn. Em đổi ngày trước một ngày thì cọc vẫn còn. Hủy sát giờ thì chị không hoàn lại được. Em thấy ổn thì chị ghi lịch.”", kind: "tip", title: "Tin nhắn mẫu" },
        { note: "Quy định về tiền cọc, hủy lịch và hoàn tiền mỗi nước một khác, có nơi khách hàng được bảo vệ khá chặt. Trước khi ghi câu “mất cọc” lên bảng, hãy hỏi kế toán hoặc cơ quan bảo vệ người tiêu dùng nơi tiệm hoạt động, cả về cách ghi khoản cọc vào sổ và thuế.", kind: "warn", title: "Kiểm tra luật trước" },
        { p: "Nếu tiệm dùng VaraaAi (miễn phí), bạn điền mức “Tiền cọc” riêng cho từng [dịch vụ](lesson:dich-vu), và viết quy định ở phần [chính sách hủy](lesson:thanh-toan-chinh-sach) để khách đọc được. Cọc ở đây đi theo dịch vụ, nên hợp với bộ làm lâu. Riêng khách hay hủy thì bạn nhắn riêng, và ghi một dòng ở [hồ sơ khách hàng](lesson:khach-hang), phần ghi chú chỉ tiệm thấy." },
      ],
    },
    {
      id: "linh-dong",
      title: "Khi nào nên bỏ qua: chuyện gấp thật và khách quen",
      blocks: [
        { p: "Con sốt, xe hỏng, nhà có tang. Khách có chuyện gấp thật thì chị Thu vẫn linh động, chuyển cọc sang buổi sau. Giữ lại 100 nghìn mà mất một khách mỗi tháng ghé một lần thì lỗ to." },
        { p: "Trả lời được một câu là biết nên làm gì: trước giờ người này có giữ hẹn không? Có thì tin họ. Đây là lần thứ ba trong hai tháng thì cứ theo đúng ba điều đã nói." },
        { note: "“Không sao đâu em, lo cho cháu trước đã. Chị chuyển cọc sang buổi sau, khi nào rảnh em nhắn chị nhé.”", kind: "info", title: "Câu nhắn khi khách có chuyện gấp" },
        { p: "Trong ví dụ, sau một tháng chị Thu giảm từ ba lần hủy sát giờ xuống còn một lần mỗi tuần. Tính ra tiền: 1 × 4 × 300 nghìn = 1,2 triệu, thay vì 3,6 triệu, đỡ được 2,4 triệu một tháng. Tiệm bạn có thể khác, nên hãy đếm trước khi áp dụng và đếm lại sau bốn tuần. Nhớ là nhiều khách hủy chỉ vì quên, nên nhắc lịch trước một ngày cũng là một nửa cách chữa, xem bài [nhận lịch qua tin nhắn](lesson:mat-khach-vi-dat-lich-tin-nhan)." },
      ],
    },
  ],
  howTo: {
    title: "Bắt đầu lấy cọc mà không làm khách giận",
    id: "bat-dau-lay-coc",
    after: "noi-ro-ba-dieu",
    lead: "Làm theo thứ tự, mất khoảng một buổi tối chuẩn bị.",
    steps: [
      { name: "Đếm hai tuần hủy sát giờ", text: "Ghi ai hủy, bộ gì, báo trước bao lâu. Có khi bạn thấy chỉ ba bốn người gây ra gần hết." },
      { name: "Chọn bộ nào và ngày nào cần cọc", text: "Bộ làm lâu, dịp lễ Tết. Ghi ra danh sách ngắn để cả tiệm nói giống nhau." },
      { name: "Viết ba điều thành ba dòng", text: "Trừ vào hóa đơn, đổi trước một ngày, hủy sát giờ. Dán ở quầy và đưa lên trang đặt lịch." },
      { name: "Cho thợ tập nói", text: "Linh đọc tin nhắn mẫu thành tiếng vài lần. Thợ nói ngập ngừng thì khách cũng thấy lạ." },
      { name: "Sau một tháng đếm lại", text: "Hủy có giảm không, có khách nào bỏ đặt vì cọc không. Rồi chỉnh." },
    ],
  },
  faq: [
    { q: "Khách quen có cần đặt cọc không?", a: "Thường là không. Khách mười năm luôn đúng hẹn mà bị đòi cọc thì họ buồn. Trường hợp duy nhất nên cân nhắc là dịp lễ Tết đông nghịt, và khi đó nói rõ là ai cũng vậy." },
    { q: "Nên cọc bao nhiêu phần trăm khi làm móng?", a: "Video lấy khoảng 20%, ví dụ bộ 500 nghìn cọc 100 nghìn. Đủ để khách nhớ hẹn mà không làm họ ngại. Bạn có thể làm tròn cho dễ chuyển khoản." },
    { q: "Khách hủy sát giờ đòi lại cọc thì làm sao?", a: "Nhắc lại nhẹ nhàng ba điều đã gửi lúc đặt. Nếu họ có chuyện gấp thật, chuyển cọc sang buổi sau. Nếu họ vẫn không đồng ý, hãy xem quy định nơi bạn ở trước khi từ chối." },
    { q: "Khách không chịu đặt cọc thì có nhận lịch không?", a: "Tùy ngày. Giữa tuần còn nhiều chỗ thì có thể nhận và nhắc lịch kỹ. Chiều Thứ Bảy trước Tết thì bạn có thể mời họ chọn một ngày vắng hơn, khỏi cần cọc." },
    { q: "Lấy cọc có hết khách hủy sát giờ không?", a: "Không hết hẳn. Trong ví dụ còn một lần mỗi tuần. Cọc đi cùng lời nhắc trước một ngày và quy định rõ thì mới thấy khác." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "thanh-toan-chinh-sach", "dich-vu", "khach-hang"],
};

export default article;
