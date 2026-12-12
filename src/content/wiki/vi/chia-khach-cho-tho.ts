import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-khach-cho-tho/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-chia-khach-cho-tho-nail",
  lesson: "chia-khach-cho-tho",
  category: "salon",
  title: "Cách chia khách cho thợ nail: 3 luật để không ai ngồi chờ, không ai quá tải",
  metaTitle: "Cách chia khách cho thợ nail công bằng bằng 3 luật",
  metaDescription:
    "Cách chia khách cho thợ nail: khách hẹn đích danh giữ nguyên, khách vãng lai xoay vòng, bộ khó tính hai lượt. Có bảng ghi lượt mẫu và câu nói với thợ.",
  keyword: "cách chia khách cho thợ nail",
  keywords: ["chia tua tiệm nail", "xoay vòng khách cho thợ", "thợ mới không có khách", "tính lượt bộ móng khó", "nội quy chia khách tiệm nail", "thợ nail tị nhau vì khách"],
  excerpt: "Một thợ làm không kịp thở, một thợ ngồi chờ cả buổi. Ba luật dán lên tường, cộng một tờ ghi lượt, giúp khách được chia đều hơn mà không ai phải đoán.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chia-khach-cho-tho"),
    alt: "Tranh minh họa tiệm nail: bên trái là hai người thợ, bên phải là chủ tiệm áo đỏ mận, tạp dề vàng đang giơ hai ngón tay",
  },
  takeaways: [
    "Đếm thử **một tuần**: mỗi thợ làm bao nhiêu khách. Có con số rồi hẵng nói chuyện công bằng.",
    "Khách hẹn đích danh ai thì người đó làm. Khách vãng lai thì xoay vòng theo lượt.",
    "Bộ khó (đắp, vẽ tay) tính **hai lượt**, bộ thường (sơn gel) tính **một lượt**.",
    "Thợ mới bắt đầu từ bộ đơn giản, thợ vững tay xem lại trước khi khách về.",
    "Viết luật ra giấy, dán chỗ ai cũng thấy, rồi đếm lại sau một tháng.",
  ],
  intro: [
    "Tìm cách chia khách cho thợ nail thường bắt đầu từ một buổi chiều khó xử: một người làm liên tục từ sáng, một người ngồi lau bàn lần thứ ba vì không có ai để làm. Cả hai đều buồn, mỗi người một kiểu, và cả hai đều nhìn về phía chủ tiệm.",
    "Bài viết này đi cùng bài học video “Chia khách cho thợ: 3 luật để không ai ngồi chờ” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và bé Vy là nhân vật minh họa, các con số trong bài là ví dụ. Phần bảng ghi lượt và câu nói mẫu là phần viết thêm để bạn đem về tiệm dùng.",
  ],
  sections: [
    {
      id: "dem-mot-tuan",
      title: "Trước khi đặt luật, đếm thử một tuần",
      blocks: [
        { p: "Tiệm chị Thu có thợ mới là bé Vy, vừa học nghề xong. Khách vào, Linh làm gần hết, Vy ngồi chờ. Vy buồn vì không có khách. Linh cũng bực: “Khách khó toàn đẩy cho em.” Nghe qua thì tưởng hai người mâu thuẫn, thật ra họ đang than cùng một chuyện: khách chưa được chia theo cách nào cả." },
        { p: "Chị Thu không đi hỏi ai đúng ai sai. Chị đếm. Một tuần, Linh làm 30 khách, Vy làm 6 khách. Tổng cộng 36 khách, vậy Linh gánh khoảng 83%, Vy chỉ khoảng 17%. Nếu tiệm mở 6 ngày, Linh làm trung bình 5 khách một ngày, còn Vy đúng 1 khách." },
        { img: { src: img("dem-khach-mot-tuan"), w: 900, h: 980, alt: "Khung hình video với chữ “Đếm thử 1 tuần”: Linh 30 khách, Vy 6 khách, ghi chú ví dụ minh họa", caption: "Một tuần trước khi có luật: 30 và 6." } },
        { p: "Bạn đếm ở tiệm mình cũng đơn giản: lấy một tờ giấy, kẻ mỗi thợ một cột, xong một khách thì gạch một gạch. Ghi thêm chữ K cho bộ khó và chữ H cho khách hẹn đích danh. Hết tuần, bạn sẽ thấy ai ít khách vì chưa ai biết mặt, ai nhiều khách vì toàn ôm bộ khó." },
        { note: "Nếu thợ ăn chia theo doanh số, chia khách cũng là chia thu nhập. Cách trả lương và mức tối thiểu mỗi nước một khác, nên trước khi đổi cách chia có ảnh hưởng tới lương, bạn hỏi kế toán hoặc cơ quan lao động nơi mình mở tiệm.", kind: "info", title: "Liên quan tới lương" },
      ],
    },
    {
      id: "ba-luat-chia-khach",
      title: "Ba luật chia khách dán lên tường",
      blocks: [
        { h3: "Luật 1: khách hẹn ai, người đó làm" },
        { p: "Khách đã gọi đúng tên một thợ thì giữ nguyên. Khách chọn người vì hợp tay, hợp chuyện, và thợ đã mất công tạo được mối quan hệ đó. Lấy khách quen của Linh chuyển qua Vy cho đều thì Linh mất lòng, mà khách cũng chưa chắc vui." },
        { img: { src: img("khach-hen-dich-danh"), w: 900, h: 980, alt: "Khung hình video về luật thứ nhất: “Khách hẹn đích danh”, bên dưới là dòng “Hẹn ai, người đó làm”", caption: "Luật 1: hẹn ai, người đó làm." } },
        { h3: "Luật 2: khách vãng lai thì xoay vòng" },
        { p: "Khách bước vào mà không hẹn ai thì tới lượt ai, người đó làm. Đây là chỗ trước giờ hay sinh chuyện, vì ai nhanh miệng chào trước thì được khách, hoặc chủ tiệm quen miệng gọi người giỏi nhất." },
        { h3: "Luật 3: bộ khó tính hai lượt" },
        { p: "Một bộ đắp có vẽ tay không thể tính ngang một bộ sơn gel. Nếu chỉ đếm đầu khách thì người vững tay luôn thiệt. Luật ba gỡ đúng câu than của Linh: làm một bộ khó, coi như đã xong hai lượt." },
        { img: { src: img("tinh-luot-theo-do-kho"), w: 900, h: 980, alt: "Khung hình video “Tính lượt theo độ khó”: bộ khó gồm đắp, vẽ tay tính 2 lượt; bộ thường sơn gel tính 1 lượt", caption: "Luật 3: độ khó quyết định số lượt." } },
        {
          table: {
            head: ["Tình huống", "Ai làm", "Tính mấy lượt"],
            rows: [
              ["Khách hẹn đích danh Linh", "Linh", "Tiệm tự quyết, xem phần dưới"],
              ["Khách vãng lai, sơn gel", "Người tới lượt", "1 lượt"],
              ["Khách vãng lai, đắp hoặc vẽ tay", "Người tới lượt và làm được bộ đó", "2 lượt"],
            ],
          },
        },
      ],
    },
    {
      id: "bang-ghi-luot-mau",
      title: "Một ngày ghi lượt mẫu",
      blocks: [
        { p: "Luật nghe dễ, nhưng tới lúc đông khách mới thấy cần tờ ghi lượt. Cách gọn nhất: ai đang có **ít lượt hơn** thì nhận khách vãng lai kế tiếp. Bằng nhau thì theo thứ tự tên trên bảng. Dưới đây là một ngày ví dụ chỉ tính khách vãng lai, tên Linh đứng trước." },
        {
          table: {
            head: ["Khách", "Làm gì", "Ai nhận", "Linh", "Vy"],
            rows: [
              ["1", "Sơn gel", "Linh", "1", "0"],
              ["2", "Sơn gel", "Vy", "1", "1"],
              ["3", "Đắp, vẽ tay", "Linh", "3", "1"],
              ["4", "Sơn gel", "Vy", "3", "2"],
              ["5", "Sơn gel", "Vy", "3", "3"],
              ["6", "Sơn gel", "Linh", "4", "3"],
            ],
          },
        },
        { p: "Cuối ngày mỗi người làm 3 khách. Linh 4 lượt, Vy 3 lượt, nên khách vãng lai đầu tiên sáng mai tới phiên Vy nếu tiệm bạn cộng dồn qua ngày. Bạn cũng có thể xóa bảng mỗi sáng và đổi người đứng đầu, miễn là ai cũng biết trước." },
        { p: "Còn khách hẹn đích danh có tính lượt không? Video không nói, và mỗi tiệm chọn một kiểu. Nếu tính, người có nhiều khách quen sẽ nhận ít khách vãng lai hơn, thợ mới có thêm cơ hội. Nếu không tính, người có khách quen được thưởng công giữ khách, nhưng thợ mới lên chậm hơn. Chọn một kiểu rồi viết lên tường cùng ba luật kia." },
      ],
    },
    {
      id: "tho-moi-bo-don-gian",
      title: "Thợ mới bắt đầu từ bộ đơn giản",
      blocks: [
        { p: "Xoay vòng không có nghĩa là đẩy Vy vào một bộ đắp dài khi em chưa vững. Vy bắt đầu từ bộ đơn giản, Linh xem lại trước khi khách về. Khách yên tâm, Vy biết mình sai chỗ nào, còn Linh chỉ mất vài phút thay vì phải làm luôn cả bộ." },
        { p: "Để Linh không cảm thấy bị giao thêm việc không công, chủ tiệm nên nói rõ vai trò này và ghi nhận nó. Nếu trả thêm cho người kèm thợ mới thì thống nhất từ đầu. Bạn có thể dùng danh sách xem lại ngắn như sau:" },
        { ul: ["Viền sơn có sạch, có dính vào da không.", "Mười ngón có đều dáng và đều độ dài không.", "Có chỗ nào gồ, rỗ hoặc chưa khô không.", "Khách có điều gì chưa ưng mà ngại nói không."] },
        { note: "“Em Vy làm bộ này cho chị, xong rồi chị Linh xem lại một lượt trước khi chị về nha.” Nói trước như vậy, khách không ngạc nhiên khi có người thứ hai cầm tay mình lên xem.", kind: "tip", title: "Câu nói với khách" },
      ],
    },
    {
      id: "mot-thang-sau",
      title: "Một tháng sau: 24 và 14",
      blocks: [
        { p: "Trong câu chuyện, một tháng sau mỗi tuần Linh làm 24 khách, Vy 14 khách. Tổng là 38, Linh khoảng 63%, Vy khoảng 37%. Hai người chưa bằng nhau, và cũng không cần bằng: Linh vẫn có khách quen, vẫn nhận bộ khó. Điều đổi khác là Linh bớt 6 khách mỗi tuần, Vy thêm 8 khách để lên tay." },
        { img: { src: img("mot-thang-sau-chia-khach"), w: 900, h: 980, alt: "Khung hình video “1 tháng sau, mỗi tuần”: Linh 24 khách, Vy 14 khách, ghi chú ví dụ minh họa", caption: "Sau một tháng theo luật: 24 và 14." } },
        { p: "Đó là ví dụ, tiệm bạn sẽ ra số khác. Cái nên lấy về là thói quen đếm lại sau một tháng bằng đúng cách đếm ban đầu. Nếu dùng VaraaAi, mỗi thợ có một cột riêng trên [lịch hẹn của tiệm](lesson:lich-hen) nên nhìn là biết ai đang trống, còn khoản thu của từng người thì xem ở [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien). Phần mềm không chia lượt thay bạn, nó cho bạn con số để chia." },
        { p: "Khi [thêm thợ mới vào trang đặt lịch](lesson:nhan-vien), bạn chỉ chọn những dịch vụ người đó làm được. Vy chưa đắp vững thì khách đặt online sẽ không đặt nhầm bộ đắp với Vy." },
      ],
    },
  ],
  howTo: {
    title: "Áp dụng luật chia khách trong một tháng",
    id: "ap-dung-trong-mot-thang",
    after: "mot-thang-sau",
    lead: "Năm bước, mỗi bước chủ tiệm làm được trong một buổi.",
    steps: [
      { name: "Đếm một tuần", text: "Ghi số khách của từng thợ, đánh dấu bộ khó và khách hẹn đích danh. Chưa đổi gì trong tuần này." },
      { name: "Họp mười phút", text: "Đưa con số ra và nói: “Chị không trách ai, tại tiệm chưa có luật. Từ thứ Hai mình thử ba luật này một tháng.”" },
      { name: "Dán luật lên tường", text: "Viết ba luật, kèm danh sách bộ nào là bộ khó. Ghi rõ khách hẹn đích danh có tính lượt hay không." },
      { name: "Ghi lượt mỗi ngày", text: "Một bảng trắng nhỏ ở quầy là đủ. Ai nhận khách thì tự ghi lượt của mình ngay lúc đó." },
      { name: "Đếm lại và sửa", text: "Sau một tháng, đếm lại một tuần rồi hỏi thợ chỗ nào còn cấn. Sửa luật thì báo cả tiệm cùng lúc." },
    ],
  },
  faq: [
    { q: "Chia tua khách vãng lai trong tiệm nail thế nào cho công bằng?", a: "Xoay vòng theo lượt và tính cả độ khó: bộ thường một lượt, bộ khó hai lượt. Ai đang ít lượt hơn thì nhận khách vãng lai kế tiếp. Viết lượt lên bảng để cả tiệm cùng thấy." },
    { q: "Khách vào mà đòi người giỏi nhất thì sao?", a: "Khách đã gọi đúng tên một người thì theo luật một, người đó làm. Nếu khách chỉ hỏi “ai làm đẹp”, bạn giới thiệu người tới lượt và nói rõ bạn đó làm tốt kiểu gì. Khách vẫn muốn chọn người khác thì tôn trọng khách." },
    { q: "Thợ mới làm chưa đẹp, cho xoay vòng có mất khách không?", a: "Rủi ro đó có thật, nên thợ mới chỉ nhận bộ đơn giản và có người vững tay xem lại trước khi khách về. Tới lượt mà gặp bộ quá sức thì chuyển người khác, thợ mới nhận khách kế tiếp." },
    { q: "Bộ nào được coi là bộ khó?", a: "Trong video, bộ khó là đắp và vẽ tay, bộ thường là sơn gel. Tiệm bạn nên ngồi với thợ lập danh sách riêng, có thể dựa vào thời gian làm, rồi dán cạnh ba luật để khỏi cãi từng bộ." },
    { q: "Chia lượt bằng giấy hay bằng phần mềm?", a: "Lượt khách vãng lai ghi bảng trắng là nhanh nhất. Phần mềm giúp ở chỗ khác: lịch riêng từng thợ, dịch vụ ai làm được và doanh thu từng người, để cuối tháng bạn có số mà so." },
  ],
  related: ["khach-chi-chon-chu-tiem", "tho-gioi-muon-nghi", "nhan-vien", "doanh-thu-nhan-vien"],
};

export default article;
