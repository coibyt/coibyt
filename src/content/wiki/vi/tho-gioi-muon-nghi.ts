import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-gioi-muon-nghi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tho-nail-gioi-muon-nghi-viec-giu-lai-cach-nao",
  lesson: "tho-gioi-muon-nghi",
  category: "salon",
  title: "Thợ nail giỏi muốn nghỉ việc: hỏi ba câu trước khi nói chuyện tăng lương",
  metaTitle: "Thợ nail giỏi muốn nghỉ việc: giữ lại cách nào?",
  metaDescription:
    "Thợ nail giỏi muốn nghỉ việc chưa chắc vì tiền. Ba câu chủ tiệm nên hỏi, ba lời hứa ghi ra giấy và mẫu nói chuyện mỗi tháng để giữ thợ trước khi quá muộn.",
  keyword: "thợ nail giỏi muốn nghỉ việc",
  keywords: ["giữ chân thợ nail", "thợ nail nghỉ việc", "cách giữ nhân viên tiệm nail", "nói chuyện với thợ xin nghỉ", "quản lý thợ nail", "thợ nail làm quá giờ"],
  excerpt: "Câu đầu tiên chủ tiệm bật ra thường là “chị tăng lương nhé”. Hỏi ba câu trước thì mới biết thợ cần gì.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tho-gioi-muon-nghi"),
    alt: "Tranh vẽ: bên trái cô thợ tóc đuôi ngựa buồn bã đứng cạnh chị chủ tiệm, bên phải hai người ngồi nói chuyện ở bàn",
  },
  takeaways: [
    "Nghe thợ xin nghỉ, **khoan nói tới tiền**. Mời ngồi xuống và hỏi trước.",
    "Ba câu: điều gì làm em **mệt nhất**, em **muốn học thêm gì**, **một năm nữa** em muốn làm gì?",
    "Lương vẫn phải **xứng đáng**. Thấp hơn chỗ khác nhiều thì hỏi mấy câu cũng không giữ được.",
    "Hứa **ít thôi, ghi ra giấy, có ngày rõ ràng**, và làm đúng.",
    "Hỏi sớm, trước khi thợ muốn đi. Tuần này hỏi được một câu là đã khác.",
  ],
  intro: [
    "Thợ nail giỏi muốn nghỉ việc thường chọn lúc cuối ngày, khi khách đã về hết, rồi nói rất nhỏ: “Chị ơi, hết tháng em nghỉ việc.” Phản xạ của hầu hết chủ tiệm là nghĩ ngay tới tiền. Chị Thu cũng vậy: “Chị tăng lương cho em nhé?” Và Linh lắc đầu: “Không phải tại tiền đâu chị.”",
    "Bài viết đi cùng bài học “Thợ giỏi muốn nghỉ: giữ lại bằng cách nào?” trong khóa “Sổ tay chủ tiệm” của VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa. Không có cách nào giữ được tất cả mọi người, nhưng ba câu hỏi trong bài giúp bạn biết chuyện gì đang xảy ra thay vì đoán.",
  ],
  sections: [
    {
      id: "ba-cau-hoi",
      title: "Ba câu chị Thu hỏi Linh",
      blocks: [
        { p: "Chị mời Linh ngồi xuống, pha hai ly nước, rồi hỏi từng câu. Hỏi xong thì im, để Linh nói hết. Khó nhất là chỗ im đó, vì chủ nào nghe thợ than cũng muốn giải thích ngay." },
        { h3: "Câu 1: Điều gì làm em mệt nhất?" },
        { img: { src: img("dieu-gi-lam-em-met"), alt: "Câu hỏi điều gì làm em mệt nhất, Linh trả lời: Thứ Bảy nào cũng về sau 9 giờ", caption: "Câu trả lời thường là một chuyện rất cụ thể.", w: 900, h: 980 } },
        { p: "“Thứ Bảy nào em cũng về sau 9 giờ.” Chị Thu biết tiệm đông, nhưng chưa bao giờ đếm xem tối Thứ Bảy nào cũng là Linh đóng cửa. Người giỏi hay bị giao thêm việc vì làm nhanh và ít than. Tới lúc họ than thì đã mệt lâu rồi." },
        { h3: "Câu 2: Em muốn học thêm gì?" },
        { img: { src: img("em-muon-hoc-them-gi"), alt: "Câu hỏi em muốn học thêm gì, Linh trả lời: em muốn học vẽ, chưa dám nói", caption: "Nhiều mong muốn nhỏ nằm im vì không ai hỏi.", w: 900, h: 980 } },
        { p: "“Em muốn học vẽ, mà chưa dám nói.” Linh sợ chị nghĩ mình đòi hỏi, hoặc học xong rồi đi. Thợ làm mãi một kiểu thì chán, và chán lâu thì họ tìm nơi có cái mới để học." },
        { h3: "Câu 3: Một năm nữa em muốn làm gì?" },
        { img: { src: img("mot-nam-nua-em-muon-gi"), alt: "Câu hỏi một năm nữa em muốn làm gì, Linh trả lời: em muốn dạy thợ mới", caption: "Câu này cho biết thợ có thấy tương lai ở tiệm mình không.", w: 900, h: 980 } },
        { p: "“Em muốn dạy thợ mới.” Nghe câu này chị Thu mừng, vì tiệm cũng đang cần người kèm thợ mới. Có khi điều thợ muốn và điều tiệm cần trùng nhau, chỉ là chưa ai nói ra. Cũng có lúc câu trả lời là “em muốn mở tiệm riêng”. Khi đó hãy cảm ơn vì họ nói thật, và cùng tính một ngày chia tay êm đẹp." },
      ],
    },
    {
      id: "luong-van-phai-xung-dang",
      title: "Lương vẫn phải xứng đáng thì ba câu hỏi mới có tác dụng",
      blocks: [
        { p: "Nói “không phải tại tiền” không có nghĩa là tiền không quan trọng. Nếu tiệm bên cạnh trả cao hơn nhiều, hỏi han mấy cũng không giữ được. Trước khi ngồi xuống, hãy tự xem ba thứ:" },
        {
          ul: [
            "Các tiệm quanh đây đang trả thợ cùng tay nghề khoảng bao nhiêu? Hỏi người quen trong nghề, xem tin tuyển dụng.",
            "Lần cuối mình tăng cho người này là khi nào?",
            "Tính theo giờ thì sao? Thợ về sau 9 giờ mỗi Thứ Bảy thì tiền một giờ thấp hơn con số trên giấy.",
          ],
        },
        { p: "Cách chia lương cũng ảnh hưởng. Thợ ăn chia thuần hay lo nhất vào tháng vắng, và đó là lúc họ dễ nghe lời mời. Bài [lương cứng, ăn chia hay cho thuê ghế](lesson:luong-an-chia-thue-ghe) có bảng tính cho tháng đông và tháng vắng." },
        { h3: "Giữ một người thợ đáng giá bao nhiêu?" },
        { p: "Lấy ví dụ ở bài lương: tháng đông Linh làm 80 bộ, mỗi bộ 400 nghìn, tức 32 triệu tiền thu của tiệm. Linh đi, một phần khách đi theo, phần còn lại phải chờ. Chỉ cần một phần tư số bộ đó không ai làm thay, tiệm đã hụt 8 triệu trong một tháng. So với hai Thứ Bảy nghỉ và một buổi học vẽ thì bên nào rẻ hơn, bạn tự tính bằng số của tiệm mình." },
      ],
    },
    {
      id: "ba-loi-hua",
      title: "Ba lời hứa ghi ra giấy",
      blocks: [
        { img: { src: img("ba-loi-hua-ghi-ra-giay"), alt: "Ba việc chị Thu hứa và ghi ra giấy: mỗi tháng 2 Thứ Bảy nghỉ, mỗi tháng 1 buổi học vẽ, sau 3 tháng Linh kèm thợ mới", caption: "Mỗi lời hứa trả lời đúng một câu Linh đã nói.", w: 900, h: 980 } },
        {
          table: {
            head: ["Linh nói", "Chị Thu hứa", "Tiệm phải làm gì"],
            rows: [
              ["Thứ Bảy nào cũng về trễ", "Mỗi tháng nghỉ hai Thứ Bảy", "Xếp lịch trước một tháng, chặn giờ của Linh hai ngày đó"],
              ["Muốn học vẽ", "Mỗi tháng một buổi học vẽ", "Chọn ngày vắng, thống nhất ai trả tiền học và vật liệu"],
              ["Muốn dạy thợ mới", "Ba tháng nữa kèm thợ mới", "Nói rõ giờ kèm có được tính công không"],
            ],
          },
        },
        { p: "Chú ý là chị chỉ hứa ba việc, việc nào cũng có số và có ngày. Hứa “chị sẽ để ý hơn” thì thợ gật đầu cho qua. Còn tờ giấy ghi “Thứ Bảy 10 và 24 nghỉ” thì tới ngày là biết ngay chị có giữ lời hay không." },
        { note: "Đừng hứa điều chưa chắc làm được. Lỡ một lời hứa vào lúc này thường là lý do để thợ đi thật. Chưa quyết được thì nói: “Chị cần hai ngày để tính, Thứ Năm chị trả lời em.”", kind: "warn", title: "Hứa ít, giữ đủ" },
        { p: "Nếu tiệm dùng VaraaAi (miễn phí), bạn đặt [giờ làm riêng cho từng thợ](lesson:nhan-vien). Hai Thứ Bảy Linh nghỉ đã chặn thì khách không đặt được vào Linh ngày đó, khỏi cảnh hứa cho nghỉ rồi lại gọi vào làm." },
      ],
    },
    {
      id: "hoi-som",
      title: "Hỏi sớm, trước khi thợ muốn đi",
      blocks: [
        { p: "Linh ở lại. Đó là câu chuyện trong video, ngoài đời thì không chắc. Có người nói ra câu xin nghỉ thì lòng đã quyết. Vì vậy điều chị Thu nhớ nhất là hỏi sớm, lúc chưa có chuyện gì." },
        { p: "Vài dấu hiệu nên hỏi ngay trong tuần: thợ vốn vui mà ít nói hẳn, bắt đầu tới sát giờ, không còn góp ý, hay xin đổi ca, không hỏi gì về lịch tháng sau. Một dấu hiệu thì chưa nói lên điều gì. Vài dấu hiệu cùng lúc thì nên mời một ly nước." },
        { note: "“Em làm với chị lâu rồi mà chị ít hỏi. Dạo này điều gì làm em mệt nhất? Chị nghe thôi, chưa sửa được liền cũng để chị biết.”", kind: "tip", title: "Câu mở lời" },
        { p: "Với tiệm đông thợ, mỗi người mười phút một tháng là đủ. Chọn ngày vắng, ngồi chỗ không có khách nghe. Ghi một dòng sau mỗi lần nói chuyện để tháng sau hỏi tiếp, chứ đừng bắt thợ kể lại từ đầu. Chuyện hay làm thợ buồn mà ít ai nói ra là chia khách, xem bài [chia khách cho thợ sao cho công bằng](lesson:chia-khach-cho-tho)." },
      ],
    },
    {
      id: "neu-tho-van-di",
      title: "Nếu thợ vẫn đi thì chia tay sao cho đẹp",
      blocks: [
        { p: "Cảm ơn họ, hỏi ngày làm cuối và xem lại thỏa thuận về báo trước. Luật về nghỉ việc, lương tháng cuối và ngày phép mỗi nước một khác, nên hỏi kế toán cho đúng. Trả đủ và trả đúng ngày: những thợ còn lại đang nhìn cách bạn đối xử với người đi." },
        { p: "Với khách quen của người đó, nhắn một câu thật thà: “Linh không còn làm ở tiệm từ tháng sau. Chị mời em thử một lần với Mai, có gì chưa ưng chị sửa cho em.” Khách có thể đi theo Linh, và đó là quyền của họ. Xem [ghi chú khách hàng](lesson:khach-hang) trước buổi hẹn, người thợ mới sẽ biết khách thích dáng nào, màu nào." },
      ],
    },
  ],
  howTo: {
    title: "Buổi nói chuyện 20 phút khi thợ xin nghỉ",
    id: "buoi-noi-chuyen-20-phut",
    after: "luong-van-phai-xung-dang",
    lead: "Làm trong vòng một hai ngày, đừng để tới ngày làm cuối.",
    steps: [
      { name: "Cảm ơn và hẹn chỗ ngồi", text: "“Cảm ơn em nói với chị sớm. Mình ngồi với nhau một chút nhé?” Đừng trả giá ngay tại chỗ." },
      { name: "Hỏi ba câu, ghi lại đúng lời thợ", text: "Mệt nhất vì gì, muốn học gì, một năm nữa muốn làm gì. Hỏi xong thì im." },
      { name: "Đọc lại cho thợ nghe", text: "“Chị hiểu vậy đúng không?” Nhiều hiểu lầm được gỡ ở bước này." },
      { name: "Chọn tối đa ba việc làm được", text: "Việc nào cũng có số và có ngày. Nói luôn việc nào chưa làm được." },
      { name: "Ghi ra giấy, hẹn ngày xem lại", text: "Mỗi người giữ một bản. Hẹn sau một tháng ngồi lại, dù mọi thứ đang êm." },
    ],
  },
  faq: [
    { q: "Thợ nail giỏi xin nghỉ thì có nên tăng lương ngay không?", a: "Hỏi trước đã. Nếu lương đang thấp hơn chỗ khác nhiều thì phải chỉnh. Nếu thợ mệt vì giờ giấc hoặc chán vì không được học, tăng lương chỉ giữ được thêm ít lâu." },
    { q: "Thợ không chịu nói lý do thật thì sao?", a: "Đừng ép. Nói rằng bạn muốn biết để sửa cho người ở lại, và hẹn một lần khác. Câu hỏi cụ thể như “ngày nào trong tuần em ngán nhất?” thường dễ trả lời hơn “em có chuyện gì?”." },
    { q: "Cho thợ đi học rồi họ nghỉ thì có thiệt không?", a: "Có thể. Nhưng trong lúc ở lại, họ làm được thêm dịch vụ cho tiệm. Nếu khóa học tốn nhiều, hai bên có thể ghi thỏa thuận từ trước, và hỏi người rành luật xem điều khoản nào được phép." },
    { q: "Bao lâu thì nên ngồi nói chuyện riêng với thợ?", a: "Mỗi tháng mười phút một người là nhịp dễ giữ với tiệm nhỏ. Điều quan trọng là làm đều, kể cả khi tiệm đang êm." },
    { q: "Giữ một người thì thợ khác có so bì không?", a: "Có, nếu chỉ một người được hưởng mà không ai hiểu vì sao. Hãy hỏi cả tiệm cùng ba câu đó. Quyền lợi như ngày nghỉ Thứ Bảy nên xoay vòng và treo lịch cho mọi người thấy." },
  ],
  related: ["luong-an-chia-thue-ghe", "chia-khach-cho-tho", "nhan-vien", "chu-tiem-giao-viec"],
};

export default article;
