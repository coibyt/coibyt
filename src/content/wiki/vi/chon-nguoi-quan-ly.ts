import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-nguoi-quan-ly/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chon-quan-ly-tiem-nail",
  lesson: "chon-nguoi-quan-ly",
  category: "salon",
  title: "Chọn quản lý tiệm nail: thợ giỏi nhất có phải người hợp nhất?",
  metaTitle: "Chọn quản lý tiệm nail: 4 điều cần nhìn ở một người thợ",
  metaDescription:
    "Chọn quản lý tiệm nail đừng chỉ nhìn tay nghề. Bốn điều cần xem ở người thợ, câu hỏi để nói chuyện, cách giao việc trong ba tháng và thỏa thuận lương.",
  keyword: "chọn quản lý tiệm nail",
  keywords: ["người quản lý tiệm nail cần gì", "giao việc quản lý cho thợ nail", "lương quản lý tiệm nail", "thợ chính lên quản lý", "phỏng vấn quản lý salon"],
  excerpt: "Linh làm móng đẹp nhất nên ai cũng nghĩ Linh sẽ quản lý. Chị Thu nhìn bốn điều khác, hỏi Linh có muốn không, rồi giao từng phần trong ba tháng và trả thêm lương.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chon-nguoi-quan-ly"),
    alt: "Tranh minh họa: bên trái cô thợ buộc tóc đuôi ngựa cầm bảng ghi và chùm chìa khóa, bên phải chủ tiệm và thợ ngồi nói chuyện ở bàn",
  },
  takeaways: [
    "Làm móng giỏi và lo cho cả tiệm là **hai việc khác nhau**.",
    "Nhìn bốn điều: báo chuyện sớm, được thợ khác tin, dám nói chuyện khó, và **thật sự muốn làm**.",
    "Hỏi trước khi giao. Nhiều khi mình quên mất câu này.",
    "Giao từng phần: tháng một xếp lịch, tháng hai đặt hàng, tháng ba sổ sách.",
    "Thêm việc thì **thêm lương**, ghi ra giấy ngay từ đầu.",
  ],
  intro: [
    "Tới lúc chọn quản lý tiệm nail, gần như ai cũng chỉ ngay vào người làm đẹp nhất. Ở tiệm chị Thu, người đó là Linh. Nhưng tay vẽ đẹp không nói được Linh sẽ làm gì khi hai thợ giận nhau, hay khi cuối ngày tiền trong ngăn thiếu hai trăm nghìn.",
    "Bài viết này đi cùng bài học video “Chọn người quản lý tiệm: thợ giỏi nhất chưa chắc hợp” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Câu hỏi để ngồi nói chuyện, bản ghi việc và cách tính phần lương thêm được viết bổ sung. Quy định về lương, giờ làm và hợp đồng mỗi nước một khác, bạn kiểm tra nơi mình ở trước khi ký.",
  ],
  sections: [
    {
      id: "hai-viec-khac-nhau",
      title: "Làm móng giỏi và lo cả tiệm là hai việc",
      blocks: [
        { p: "Thợ giỏi lo cho một khách, một bàn, một bộ móng. Người quản lý lo cho năm cái bàn cùng lúc, mà phần lớn việc lại không ai khen: ai làm ca Chủ Nhật, gel trắng còn mấy chai, khách nào đang chờ lâu." },
        { p: "Có người thợ rất giỏi nhận chức quản lý rồi buồn, vì ngồi với sổ sách nhiều hơn với cây cọ. Tiệm vừa mất một người thợ hay, vừa có một người quản lý không vui. Vậy nên đừng coi chức quản lý là phần thưởng cho tay nghề. Tay nghề thì thưởng bằng giá cao hơn, học thêm, hoặc cho kèm thợ mới." },
      ],
    },
    {
      id: "bon-dieu",
      title: "Bốn điều chị Thu nhìn",
      blocks: [
        { h3: "Một: khi có chuyện, báo sớm hay giấu?" },
        { img: { src: img("bao-som-hay-giau"), w: 900, h: 980, alt: "Khung hình video: “Khi có chuyện: báo sớm, hay giấu?”", caption: "Điều đầu tiên cần nhìn." } },
        { p: "Làm đổ chai gel, lỡ hẹn trùng hai khách, khách về mà mặt không vui. Người bạn cần là người nói ngay trong ngày, kể cả khi lỗi là của họ. Nhớ lại ba chuyện không hay gần nhất ở tiệm, ai là người cho bạn biết đầu tiên? Có thể là người đó, và có thể không phải Linh của bạn." },
        { p: "Cũng nhìn lại mình một chút. Nếu lần nào có người báo tin xấu bạn cũng nổi nóng, thì lần sau không ai báo nữa." },
        { h3: "Hai: thợ khác có nghe và tin không?" },
        { p: "Hỏi từng người, hỏi riêng. Đừng hỏi “em thấy Linh làm quản lý được không?”, vì ai cũng sẽ nói được. Hỏi: “Hôm chị vắng, có chuyện thì em hay hỏi ai?” Cái tên lặp lại nhiều lần là câu trả lời." },
        { h3: "Ba: có chịu nói chuyện khó không?" },
        { p: "Nhắc một thợ hay trễ giờ, trả lời một khách đang giận. Người này không cần nói hay. Họ cần nói nhẹ nhàng mà rõ, và không tránh. Muốn biết, bạn cho họ thử một lần khi bạn đứng gần, ví dụ xin lỗi một khách phải chờ lâu." },
        { h3: "Bốn: người đó có muốn làm không?" },
        { p: "Nhiều khi mình quên hỏi câu này. Thợ ngại từ chối chủ, nên gật rồi mệt. Hỏi ở chỗ riêng, cho họ vài ngày suy nghĩ, và nói trước rằng trả lời không cũng chẳng ảnh hưởng gì." },
      ],
    },
    {
      id: "cuoc-noi-chuyen",
      title: "Ngồi xuống hỏi, rồi nghe cho hết",
      blocks: [
        { img: { src: img("linh-so-so-sach"), w: 900, h: 980, alt: "Khung hình video: tin nhắn của Linh “Em muốn, mà em sợ sổ sách.”", caption: "Một câu trả lời thật, và rất dùng được." } },
        { p: "Linh nói muốn làm, mà sợ sổ sách. Chị Thu không nói “dễ lắm em ơi”. Chị để phần sổ sách lại sau cùng và ngồi làm chung. Biết người ta sợ gì thì mới sắp việc cho đúng." },
        {
          table: {
            head: ["Câu hỏi", "Nghe điều gì"],
            rows: [
              ["“Nếu lo tiệm, phần nào em thích, phần nào em ngại?”", "Phần ngại là phần phải dạy, hoặc để người khác làm"],
              ["“Em kể chị nghe một lần em phải nói chuyện khó với ai đó đi.”", "Người đó có nói thẳng, có để ý cảm giác bên kia không"],
              ["“Em vẫn muốn làm móng bao nhiêu ngày một tuần?”", "Nhiều người muốn giữ khách của mình, nên chia ngày từ đầu"],
              ["“Có gì làm em bỏ cuộc sau ba tháng không?”", "Giờ giấc, gia đình, tiền: biết sớm thì tính được"],
            ],
          },
        },
        { p: "Nếu câu trả lời là không, cảm ơn và thôi. Lúc đó bạn chia việc cho hai người, mỗi người một phần, hoặc tìm người ngoài. Tiệm không có thợ nào muốn làm quản lý là chuyện thường gặp." },
      ],
    },
    {
      id: "giao-tung-phan",
      title: "Giao từng phần trong ba tháng",
      blocks: [
        { img: { src: img("giao-tung-phan-ba-thang"), w: 900, h: 980, alt: "Khung hình video “Giao từng phần”: tháng 1 xếp lịch cho thợ, tháng 2 kiểm đồ và đặt hàng, tháng 3 sổ sách cùng chị Thu", caption: "Mỗi tháng thêm một phần, phần khó để cuối." } },
        { p: "Trao cả chùm chìa khóa trong một ngày thì ai cũng ngộp. Chị Thu chia ba tháng. Cột bên phải là gợi ý thêm, để hai bên cùng biết khi nào phần đó coi như xong." },
        {
          table: {
            head: ["Tháng", "Giao việc gì", "Xong khi"],
            rows: [
              ["1", "Xếp lịch cho thợ", "Lịch tuần sau có trước Thứ Năm, thợ xin đổi ca thì hỏi người quản lý"],
              ["2", "Kiểm đồ, đặt hàng", "Có danh sách mức tối thiểu, không hết món nào giữa tuần"],
              ["3", "Sổ sách, làm cùng chủ tiệm", "Cuối ngày đếm tiền khớp, chỗ lệch được ghi lại và báo ngay"],
            ],
          },
        },
        { p: "Mỗi tuần ngồi với nhau mười lăm phút: tuần này vướng gì, cần chị quyết gì. Nói rõ người quản lý được tự quyết tới đâu. Ví dụ, làm lại miễn phí cho khách thì tự quyết, còn đổi giá, tuyển người, cho nghỉ việc thì hỏi chủ. Bài [chủ tiệm giao việc gì trước](lesson:chu-tiem-giao-viec) cũng giữ giá cả, tuyển người và tiền bạc ở phía chủ." },
        { p: "Phần quyền xem cũng nên đi theo từng tháng. Trong mục [nhân viên](lesson:nhan-vien) của VaraaAi, mỗi người có tài khoản riêng và bạn chọn họ xem được phần nào. Tháng đầu mở lịch của cả tiệm là đủ. Chừng nào tới phần sổ sách thì hãy mở doanh thu." },
        { p: "Còn một việc hay quên: báo cho cả tiệm. Nói trước mặt mọi người rằng từ tuần này ai cần đổi ca thì hỏi Linh. Sau đó, thợ nào vẫn chạy tới bạn thì bạn chỉ qua Linh. Bạn trả lời giùm vài lần là chức quản lý chỉ còn cái tên." },
      ],
    },
    {
      id: "them-viec-them-luong",
      title: "Thêm việc thì thêm lương, ghi ra giấy",
      blocks: [
        { img: { src: img("them-viec-them-luong"), w: 900, h: 980, alt: "Khung hình video: “Thêm việc, thêm lương”", caption: "Nói chuyện tiền trước, việc mới chạy lâu." } },
        { p: "Tính thử vì sao phải trả thêm. Ví dụ Linh dành năm tiếng mỗi tuần cho việc quản lý, bốn tuần là hai mươi tiếng. Mỗi bộ móng mất 90 phút, tức là Linh bớt khoảng mười ba bộ. Nếu công mỗi bộ là 100 nghìn, Linh mất khoảng 1 triệu 300 nghìn một tháng vì nhận thêm trách nhiệm. Phần lương thêm thấp hơn con số đó thì thành ra Linh trả tiền để được làm quản lý." },
        { p: "Có tiệm trả một khoản cố định mỗi tháng, có tiệm trả theo giờ quản lý. Cách nào cũng được, miễn hợp với quy định lao động nơi bạn ở và hai bên đều tính lại ra cùng một số. Ghi ra một trang giấy:" },
        {
          ul: [
            "Những việc người quản lý lo, và những việc vẫn hỏi chủ.",
            "Bao nhiêu giờ mỗi tuần cho việc quản lý, bao nhiêu giờ làm móng.",
            "Lương thêm bao nhiêu, trả khi nào, bắt đầu từ ngày nào.",
            "Ngày hai bên ngồi lại, ví dụ sau ba tháng, và nếu không hợp thì quay về làm thợ như cũ với điều kiện nào.",
          ],
        },
        { note: "“Em thử ba tháng nha. Nếu em thấy không hợp, em về làm móng như trước, chị không buồn gì hết. Mình ghi ra giấy cho chắc, cả phần lương thêm.”", kind: "tip", title: "Câu để mở lời" },
        { p: "Khi người quản lý đã lo được tiệm vài tuần không có bạn, câu chuyện [mở tiệm thứ hai](lesson:mo-tiem-thu-hai) mới có nền để tính tiếp." },
      ],
    },
  ],
  howTo: {
    title: "Chọn người quản lý trong hai tuần",
    id: "chon-trong-hai-tuan",
    after: "them-viec-them-luong",
    steps: [
      { name: "Viết việc trước, viết tên sau", text: "Liệt kê những việc bạn muốn giao. Nhìn danh sách rồi mới nghĩ tới người." },
      { name: "Nhớ lại ba chuyện không hay", text: "Với mỗi chuyện, ai báo bạn đầu tiên, ai xử lý, ai im lặng." },
      { name: "Hỏi riêng từng thợ", text: "Khi chị vắng, có chuyện thì em hỏi ai? Ghi lại những cái tên." },
      { name: "Hỏi người đó có muốn không", text: "Cho vài ngày suy nghĩ. Nghe phần họ thích và phần họ sợ." },
      { name: "Viết thỏa thuận một trang", text: "Việc, giờ, quyền quyết, lương thêm, ngày xem lại. Kiểm tra quy định lao động rồi hai bên cùng ký." },
      { name: "Báo cả tiệm và giao phần đầu", text: "Bắt đầu bằng lịch của thợ. Tháng sau mới thêm phần khác." },
    ],
  },
  faq: [
    { q: "Thợ giỏi nhất có nên làm quản lý không?", a: "Có thể, nếu người đó báo chuyện sớm, được thợ khác tin, dám nói chuyện khó và muốn làm. Riêng tay nghề thì chưa đủ để quyết định." },
    { q: "Quản lý tiệm nail làm những việc gì?", a: "Trong video là xếp lịch cho thợ, kiểm đồ đặt hàng, và sổ sách cùng chủ tiệm. Giá cả, tuyển người và tiền bạc lớn thì chủ vẫn nên giữ." },
    { q: "Trả lương quản lý tiệm nail bao nhiêu?", a: "Không có mức chung. Ít nhất nên bù được số bộ móng người đó bớt làm, cộng thêm phần cho trách nhiệm. Xem quy định về lương nơi bạn mở tiệm, và ghi con số ra giấy." },
    { q: "Thợ khác không phục người quản lý mới thì sao?", a: "Nói rõ trước cả tiệm người đó được quyết việc gì. Nghe riêng người chưa phục, rồi vẫn chuyển câu hỏi về đúng người quản lý. Bạn trả lời thay là thợ sẽ bỏ qua họ." },
    { q: "Không ai trong tiệm muốn làm quản lý thì sao?", a: "Chia việc nhỏ ra: một người lo lịch, một người lo kho, mỗi người được trả phần của mình. Hoặc tuyển người có kinh nghiệm quản lý, và cho họ thời gian quen tiệm." },
  ],
  related: ["chu-tiem-giao-viec", "mo-tiem-thu-hai", "tho-gioi-muon-nghi", "nhan-vien"],
};

export default article;
