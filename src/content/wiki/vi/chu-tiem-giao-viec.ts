import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-tiem-giao-viec/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chu-tiem-nail-giao-viec-cho-tho",
  lesson: "chu-tiem-giao-viec",
  category: "salon",
  title: "Chủ tiệm nail giao việc cho thợ: giao gì trước, giữ lại gì",
  metaTitle: "Chủ tiệm nail giao việc cho thợ: giao gì trước, giữ gì?",
  metaDescription:
    "Chủ tiệm nail giao việc cho thợ thế nào cho yên tâm: hai câu hỏi để chọn việc, ba việc giao trước, ba việc giữ lại và tờ hướng dẫn năm dòng chép được ngay.",
  keyword: "chủ tiệm nail giao việc",
  keywords: ["cách giao việc cho nhân viên tiệm nail", "quản lý tiệm nail đỡ mệt", "việc nào chủ tiệm nên tự làm", "hướng dẫn công việc cho thợ nail", "chủ tiệm làm quá nhiều việc"],
  excerpt: "Mười giờ tối vẫn chưa ăn cơm vì việc gì cũng tự tay làm. Hai câu hỏi giúp bạn chọn ra việc nào giao được ngay ngày mai, việc nào nên giữ.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chu-tiem-giao-viec"),
    alt: "Tranh minh họa chủ tiệm nail: bên trái chị ngồi giữa đống giấy tờ lúc đêm khuya, bên phải chị thư giãn trên ghế bành",
  },
  takeaways: [
    "Viết hết việc ra giấy, rồi hỏi mỗi việc hai câu: có lặp lại không, sai có sửa được không.",
    "Hai câu đều “có” thì giao được. Giao trước: **xác nhận lịch hẹn, kiểm đồ và đặt hàng, dọn và chuẩn bị bàn**.",
    "Giữ lại ba việc: **giá cả, tuyển người, tiền bạc**.",
    "Mỗi việc giao đi cần năm dòng hướng dẫn và một lần làm mẫu.",
    "Ví dụ trong video: bớt 1,5 tiếng mỗi ngày, 26 ngày là **39 tiếng một tháng**.",
  ],
  intro: [
    "Chuyện chủ tiệm nail giao việc cho thợ nghe thì hiển nhiên, nhưng nhiều người vẫn tự làm hết: làm móng, trả lời tin nhắn, mua đồ, dọn tiệm, tính sổ. Lý do thường là một câu rất thật: “Chỉ cho người ta làm còn lâu hơn mình tự làm.” Đúng là lâu hơn, ở lần đầu tiên.",
    "Bài viết đi cùng bài học video “Chủ tiệm giao việc gì trước cho đỡ kiệt sức?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, số giờ trong bài là ví dụ. Ba tờ hướng dẫn mẫu bên dưới là phần viết thêm, bạn chép về sửa theo tiệm mình.",
  ],
  sections: [
    {
      id: "hai-cau-hoi",
      title: "Hai câu hỏi để biết việc nào giao được",
      blocks: [
        { p: "10 giờ tối, chị Thu vẫn chưa ăn cơm. Linh nói: “Chị giao bớt cho tụi em đi.” Chị muốn lắm, chỉ không biết bắt đầu từ việc nào. Chị viết hết việc trong ngày ra một tờ giấy, rồi hỏi mỗi việc hai câu." },
        { ol: ["**Việc này có lặp lại mỗi ngày không?** Việc lặp lại thì công chỉ dẫn một lần được dùng mãi. Việc theo tuần cũng tính, miễn là nó đều đặn.", "**Người khác làm sai, có sửa được không?** Thiếu một chai sơn thì mua thêm. Định giá sai cả bảng thì mất lời mỗi ngày mà không hay."] },
        { p: "Hai câu đều “có” thì giao được. Một câu “không” thì giữ lại, ít nhất là lúc này. Đây là tờ giấy ví dụ, bạn thử điền việc của mình vào:" },
        {
          table: {
            head: ["Việc", "Lặp lại?", "Sai sửa được?", "Kết luận"],
            rows: [
              ["Xác nhận lịch hẹn", "Có, mỗi sáng", "Có, gọi lại khách", "Giao"],
              ["Kiểm đồ, đặt hàng", "Có, mỗi tuần", "Có, đặt bổ sung", "Giao"],
              ["Dọn, chuẩn bị bàn", "Có, mỗi ngày", "Có, làm lại", "Giao"],
              ["Định giá dịch vụ", "Không", "Khó, sai là mất lời", "Giữ"],
              ["Tuyển người", "Không", "Khó, ảnh hưởng cả tiệm", "Giữ"],
              ["Tiền bạc, sổ sách", "Có", "Khó, chủ phải nắm", "Giữ"],
            ],
          },
        },
      ],
    },
    {
      id: "ba-viec-giao-truoc",
      title: "Ba việc nên giao trước",
      blocks: [
        { img: { src: img("ba-viec-giao-truoc"), w: 900, h: 980, alt: "Khung hình video “Giao trước 3 việc”: xác nhận lịch hẹn mỗi sáng; kiểm đồ, đặt hàng mỗi tuần; dọn, chuẩn bị bàn mỗi ngày", caption: "Ba việc giao trước, kèm nhịp làm của từng việc." } },
        { p: "**Xác nhận lịch hẹn, mỗi sáng.** Một người mở lịch, xem hôm nay và ngày mai có ai, nhắn những khách cần nhắn. Nếu tiệm dùng [trang lịch hẹn của VaraaAi](lesson:lich-hen), khách có email sẽ nhận được email xác nhận và nhắc lịch, nên người phụ trách chỉ lo số khách còn lại." },
        { p: "**Kiểm đồ và đặt hàng, mỗi tuần.** Đếm theo danh sách, món nào dưới mức tối thiểu thì ghi vào đơn. Bạn vẫn có thể giữ quyền duyệt đơn trước khi trả tiền. Danh sách này làm trên giấy hay trong [mục kho hàng](lesson:kho-hang) đều được." },
        { p: "**Dọn và chuẩn bị bàn, mỗi ngày.** Bàn sạch, dụng cụ đã khử trùng, khăn mới, đèn bật được. Việc này nên chia theo phiên để không rơi hết vào người dễ tính nhất tiệm." },
        { note: "Mỗi việc chỉ nên có **một người chịu trách nhiệm chính**. Nói “tụi em để ý đồ giùm chị” thì cuối tuần ai cũng tưởng người kia đã đếm.", kind: "tip", title: "Một việc, một tên" },
      ],
    },
    {
      id: "ba-viec-giu-lai",
      title: "Ba việc chủ tiệm nên giữ lại",
      blocks: [
        { img: { src: img("ba-viec-giu-lai"), w: 900, h: 980, alt: "Khung hình video “Giữ lại 3 việc”: giá cả, sai là mất lời; tuyển người, ảnh hưởng cả tiệm; tiền bạc, chủ phải nắm", caption: "Ba việc giữ lại và lý do." } },
        { ul: ["**Giá cả.** Thợ có thể góp ý bộ nào làm lâu, bộ nào khách hay chê đắt. Con số cuối cùng vẫn là của bạn, vì chỉ bạn biết hết chi phí.", "**Tuyển người.** Nhờ Linh xem tay nghề người mới thì tốt. Quyết định nhận ai là việc của chủ.", "**Tiền bạc.** Kế toán có thể làm sổ giúp, nhưng bạn phải tự đọc được tháng này thu bao nhiêu, chi bao nhiêu, còn bao nhiêu."] },
        { p: "Giữ lại không có nghĩa là giấu. Thợ biết vì sao giá như vậy thì trả lời khách cũng tự tin hơn. Trên VaraaAi, bạn chọn được [mỗi nhân viên thấy những mục nào](lesson:nhan-vien), ví dụ kỹ thuật viên xem lịch của mình còn phần quản trị thì chủ tiệm giữ." },
      ],
    },
    {
      id: "to-huong-dan-nam-dong",
      title: "Tờ hướng dẫn năm dòng: ba mẫu chép được ngay",
      blocks: [
        { p: "Giao bằng miệng thì mỗi người nhớ một kiểu. Chị Thu viết năm dòng cho mỗi việc, rồi làm mẫu một lần. Năm dòng buộc bạn chọn điều quan trọng, và vừa đủ ngắn để dán cạnh chỗ làm." },
        { img: { src: img("nam-dong-huong-dan"), w: 900, h: 980, alt: "Khung hình video với hai dòng chữ: “Viết 5 dòng hướng dẫn” và “Làm mẫu 1 lần”", caption: "Viết năm dòng, làm mẫu một lần." } },
        { h3: "Mẫu 1: xác nhận lịch hẹn" },
        { ol: ["9 giờ sáng, mở lịch hôm nay và ngày mai.", "Nhắn khách chưa xác nhận: “Dạ em nhắc chị lịch làm móng 14 giờ ngày mai ở tiệm nha.”", "Khách muốn đổi giờ thì tìm giờ trống và sửa lịch liền.", "Khách chưa trả lời thì đánh dấu, đầu giờ chiều gọi một lần.", "Có chuyện lạ như khách đòi hoàn cọc thì báo chị Thu."] },
        { h3: "Mẫu 2: kiểm đồ, đặt hàng" },
        { ol: ["Chiều thứ Hai, đếm theo danh sách dán trong tủ.", "Món nào dưới mức tối thiểu thì ghi vào đơn.", "Kiểm thêm màu sơn khách hỏi nhiều trong tuần.", "Gửi đơn cho chị Thu duyệt trước 17 giờ.", "Hàng về thì đếm lại, xếp vào tủ, gạch khỏi đơn."] },
        { h3: "Mẫu 3: dọn và chuẩn bị bàn" },
        { ol: ["Lau bàn và tay ghế sau mỗi khách.", "Dụng cụ dùng rồi đem rửa và khử trùng, không để lại trên bàn.", "Trải khăn mới, thay đồ dùng một lần.", "Kiểm đèn, máy mài, thùng rác.", "Cuối ngày ký tên lên tờ lịch dọn."] },
        { p: "Các giờ trong mẫu là ví dụ. Điều nên giữ là mỗi tờ đều có giờ làm, có việc cụ thể, và có một dòng nói rõ khi nào phải hỏi chủ tiệm." },
      ],
    },
    {
      id: "tuan-dau-co-loi",
      title: "Tuần đầu sẽ có lỗi, và 39 tiếng nhận lại",
      blocks: [
        { p: "Tuần đầu, Linh đặt thiếu một chai sơn. Chị Thu không lấy lại việc. Lần sau đã có danh sách. Nếu bạn giành làm lại sau lỗi đầu tiên, thợ sẽ hiểu rằng tốt nhất là đừng nhận. Hãy hỏi: “Tờ hướng dẫn thiếu dòng nào để lần sau không sót?” rồi sửa tờ giấy, không sửa người." },
        { p: "Phần nhận lại tính được. Mỗi ngày bớt 1,5 tiếng, một tháng làm 26 ngày là 1,5 × 26 = 39 tiếng. Nếu coi một ngày làm là 8 tiếng thì gần 5 ngày công." },
        { img: { src: img("so-gio-tiet-kiem-moi-thang"), w: 900, h: 980, alt: "Khung hình video với phép tính 1,5 tiếng × 26 ngày = 39 tiếng mỗi tháng, ghi chú ví dụ minh họa", caption: "Ví dụ: bớt 1,5 tiếng mỗi ngày là 39 tiếng một tháng." } },
        { p: "Số của tiệm bạn sẽ khác, nên bấm giờ thử một tuần. Cũng nhớ rằng giờ đó không biến mất, có người khác làm thay. Hãy xếp việc vào giờ làm của thợ, đừng để thành việc không công sau giờ. Quy định về giờ làm và tiền lương mỗi nước một khác, bạn hỏi kế toán hoặc cơ quan lao động nếu chưa chắc." },
      ],
    },
  ],
  howTo: {
    title: "Giao việc đầu tiên ngay ngày mai",
    id: "giao-viec-ngay-mai",
    after: "tuan-dau-co-loi",
    lead: "Chọn một việc thôi. Việc đó chạy êm rồi mới giao việc thứ hai.",
    steps: [
      { name: "Tối nay viết ra giấy", text: "Ghi hết việc bạn đã làm hôm nay, kể cả việc năm phút." },
      { name: "Hỏi hai câu", text: "Đánh dấu những việc vừa lặp lại vừa sửa được khi sai. Chọn một việc trong số đó." },
      { name: "Viết năm dòng", text: "Giờ làm, từng bước, và khi nào thì phải hỏi bạn." },
      { name: "Làm mẫu một lần", text: "Bạn làm, thợ nhìn. Hôm sau thợ làm, bạn đứng cạnh." },
      { name: "Một tuần sau xem lại", text: "Hỏi thợ chỗ nào vướng, thêm hoặc bớt dòng trên tờ hướng dẫn rồi để họ tự làm." },
    ],
  },
  faq: [
    { q: "Chủ tiệm nail nên giao việc gì trước?", a: "Giao trước những việc lặp lại và sai thì sửa được: xác nhận lịch hẹn mỗi sáng, kiểm đồ và đặt hàng mỗi tuần, dọn và chuẩn bị bàn mỗi ngày." },
    { q: "Việc nào chủ tiệm không nên giao?", a: "Video giữ lại ba việc: giá cả, tuyển người và tiền bạc. Sai ở đây làm mất lời hoặc ảnh hưởng cả tiệm. Bạn vẫn có thể nhờ người khác góp ý hay chuẩn bị số liệu." },
    { q: "Thợ làm sai thì có nên lấy lại việc không?", a: "Lỗi nhỏ thì đừng lấy lại. Xem tờ hướng dẫn thiếu dòng nào, bổ sung rồi để thợ làm tiếp. Nếu cùng một lỗi lặp lại nhiều lần dù hướng dẫn đã rõ, lúc đó mới đổi người hoặc đổi việc." },
    { q: "Thợ không muốn nhận thêm việc thì sao?", a: "Hỏi lý do trước. Thường là sợ làm không công hoặc sợ bị la khi sai. Xếp việc vào giờ làm, chia theo phiên, và nói rõ ai phụ trách việc gì. Nếu việc thêm cần trả thêm thì thống nhất ngay từ đầu." },
    { q: "Tiệm chỉ có hai người thì giao được gì?", a: "Vẫn giao được một việc lặp lại, ví dụ mỗi người tự chuẩn bị bàn mình và thay phiên kiểm đồ. Phần nhắn nhắc lịch có thể để email tự động lo bớt." },
  ],
  related: ["tho-gioi-muon-nghi", "nghi-mot-tuan-tiem-van-chay", "nhan-vien", "lich-hen"],
};

export default article;
