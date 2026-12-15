import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-mat-bang-mo-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chon-mat-bang-mo-tiem-nail",
  lesson: "chon-mat-bang-mo-tiem",
  category: "salon",
  title: "Chọn mặt bằng mở tiệm nail: xách ghế ra ngồi đếm người đi bộ trước khi thuê",
  metaTitle: "Chọn mặt bằng mở tiệm nail: đếm người trước khi thuê",
  metaDescription:
    "Chọn mặt bằng mở tiệm nail giữa góc đường lớn và phố nhỏ: cách đếm người đi bộ ba lần một ngày, mẫu ghi sổ, cách so tiền nhà và câu hỏi cho chủ nhà.",
  keyword: "chọn mặt bằng mở tiệm nail",
  keywords: ["thuê mặt bằng mở tiệm nail", "vị trí mở tiệm nail", "cách đếm khách qua lại", "mặt bằng phố nhỏ hay đường lớn", "câu hỏi cho chủ nhà khi thuê"],
  excerpt: "Góc đường lớn 30 triệu, xe chạy ào ào. Phố nhỏ gần chợ 18 triệu. Chị Thu xách ghế ra ngồi đếm một tiếng ở mỗi chỗ, và con số làm cả nhóm bất ngờ.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-chon-mat-bang-mo-tiem"),
    alt: "Tranh minh họa: bên trái chủ tiệm ngồi trên ghế nhỏ màu xanh với cuốn sổ, bên phải một khách hàng",
  },
  takeaways: [
    "Xe đông chưa chắc khách đông. **Đếm người đi bộ**, bỏ qua xe chạy ngang.",
    "Đếm ba lần một ngày: **sáng, trưa, chiều tối**, và lặp lại vào vài ngày khác nhau.",
    "Nhìn xem người đi qua **có giống khách của tiệm mình** không.",
    "Tiền nhà chênh 12 triệu một tháng là 144 triệu một năm. Tính ra số bộ móng phải làm thêm để trả phần chênh đó.",
    "Hỏi chủ nhà về chỗ đậu xe, chỗ treo bảng hiệu, nước và thông gió trước khi nói chuyện tiền cọc.",
  ],
  intro: [
    "Chọn mặt bằng mở tiệm nail, mắt mình hay bị chỗ đông xe hút vào. Chị Thu đang có hai chỗ để chọn: góc đường lớn, tiền nhà 30 triệu một tháng, và một căn trong phố nhỏ gần chợ, 18 triệu. Vy chọn liền: “Góc đường lớn đi chị, xe đông lắm!” Chị Thu chưa trả lời. Chiều hôm đó chị xách cái ghế nhỏ ra lề đường ngồi đếm.",
    "Bài này đi cùng bài học video “Chọn mặt bằng mở tiệm: đếm người đi qua” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật và con số là ví dụ. Đếm người giúp bạn so hai chỗ với nhau, chứ không hứa được bao nhiêu người sẽ bước vào.",
  ],
  sections: [
    {
      id: "hai-cho-trong",
      title: "Hai chỗ trống, hai kiểu đông",
      blocks: [
        { img: { src: img("hai-cho-trong"), w: 900, h: 980, alt: "Bảng 2 chỗ trống: góc đường lớn nhiều xe chạy qua 30 triệu, phố nhỏ gần chợ 18 triệu; ví dụ minh họa", caption: "Chênh nhau 12 triệu một tháng." } },
        { p: "Người lái xe ở góc đường lớn đang lo nhìn đèn, nhìn xe trước mặt. Thấy bảng hiệu tiệm nail thì họ cũng đã chạy qua mất rồi. Còn người xách giỏ đi chợ thì đi chậm, đi qua hằng ngày, và có thể dừng lại coi bảng giá." },
        { p: "Nói vậy không có nghĩa là đường lớn luôn dở. Có tiệm sống nhờ khách đặt lịch trước và lái xe tới, chỗ đậu xe với họ quan trọng hơn người đi bộ. Nên câu đầu tiên là hỏi chính tiệm bạn: khách hiện giờ tới bằng cách nào? Hỏi thử hai mươi khách trong tuần này là biết." },
      ],
    },
    {
      id: "dem-cho-dung",
      title: "Đếm sao cho đúng",
      blocks: [
        { img: { src: img("dem-ba-lan-mot-ngay"), w: 900, h: 980, alt: "Khung hình video: “Đếm 3 lần một ngày: sáng, trưa, chiều tối”", caption: "Một con phố buổi sáng và buổi tối có thể khác hẳn nhau." } },
        { p: "Đứng ngay trước cửa chỗ định thuê, mỗi lần một tiếng. Chỉ đếm người đi bộ đi ngang qua cửa. Ai có vẻ giống khách của mình thì đánh thêm một dấu sao. Dưới đây là mẫu sổ. Hai con số buổi chiều tối lấy từ video, các số còn lại là ví dụ điền thêm cho dễ thấy:" },
        {
          table: {
            head: ["Giờ đếm", "Góc đường lớn", "Phố nhỏ", "Ghi chú"],
            rows: [
              ["Sáng, 9 đến 10 giờ", "10 người", "30 người", "Người đi chợ, đưa con đi học về"],
              ["Trưa, 12 đến 13 giờ", "15 người", "25 người", "Nhân viên đi ăn trưa"],
              ["Chiều tối, 17 đến 18 giờ", "20 người", "65 người", "Người tan làm ghé mua đồ ăn"],
              ["Cộng ba tiếng", "45 người", "120 người", "Chưa phải số khách"],
            ],
          },
        },
        { img: { src: img("dem-nguoi-mot-gio"), w: 900, h: 980, alt: "Biểu đồ số người đi bộ ngang trong 1 giờ: góc đường lớn 20, phố nhỏ 65; ví dụ minh họa", caption: "Cùng một giờ chiều tối, phố nhỏ đông người đi bộ hơn hẳn." } },
        { p: "Một buổi đếm chưa nói được nhiều. Mưa một trận là con số đổi. Nên đếm ít nhất một ngày thường, một ngày thứ Bảy, và thêm một ngày trời xấu. Gần trường học thì nhớ là mùa hè khác mùa học. Hai chỗ phải đếm cùng khung giờ, cùng kiểu ngày, thì mới so được." },
      ],
    },
    {
      id: "ho-la-ai",
      title: "Họ là ai, có giống khách mình không?",
      blocks: [
        { p: "Đông mà không phải khách mình thì cũng như không. Sáu mươi lăm người đi qua toàn học sinh thì khác với sáu mươi lăm chị đi làm về. Trong lúc ngồi, nhìn thêm mấy thứ:" },
        {
          ul: [
            "Họ đi thong thả hay vội chạy cho kịp xe buýt?",
            "Tay họ có làm móng không? Cái này nhìn vui mà có ích.",
            "Họ ghé những tiệm nào bên cạnh? Tiệm thuốc, tiệm bánh, quán cà phê đông là tin tốt.",
            "Gần đó đã có mấy tiệm nail, tóc, mi? Họ đang kín hay trống khách?",
          ],
        },
        { p: "Có tiệm khác gần bên chưa phải là lý do bỏ đi. Nhưng bạn nên biết trước mình khác họ ở chỗ nào. Bài [tiệm mới mở bên cạnh](lesson:tiem-moi-mo-ben-canh) nói kỹ chuyện này. Ghé vô mua ly nước, hỏi người bán hàng kế bên: “Phố này ngày nào vắng nhất vậy chị?” Họ ngồi đó cả năm, biết nhiều hơn bạn đếm ba ngày." },
      ],
    },
    {
      id: "so-tien-nha",
      title: "So tiền nhà: 12 triệu chênh nhau là bao nhiêu bộ móng?",
      blocks: [
        { p: "Phố nhỏ rẻ hơn 12 triệu một tháng, vậy một năm là 12 × 12 = 144 triệu. Muốn biết góc đường lớn có đáng tiền không, đổi phần chênh đó ra việc phải làm." },
        { p: "Ví dụ mỗi bộ móng còn lại 170 nghìn sau vật liệu và công thợ, theo cách tính ở bài [lời từ một bộ móng](lesson:loi-nhuan-mot-bo-mong). 12 triệu chia 170 nghìn ra khoảng 71 bộ. Mở cửa 26 ngày một tháng thì mỗi ngày phải có thêm gần 3 khách, chỉ để trả phần tiền nhà cao hơn. Vậy câu hỏi là: góc đường lớn có đem về thêm 3 khách mỗi ngày không? Nhìn con số 20 người đi bộ, chị Thu nghĩ là khó." },
        { p: "Chị chọn phố nhỏ. Tiền nhà nhẹ hơn cũng làm [vốn mở tiệm](lesson:mo-tiem-can-bao-nhieu-tien) nhẹ hơn, vì tháng nào vắng khách cũng thiếu ít lại." },
        { note: "Tiền nhà rẻ mà mỗi năm tăng mạnh thì hai ba năm sau hết rẻ. Hỏi mức tăng tối đa và đọc kỹ [hợp đồng thuê](lesson:hop-dong-thue-mat-bang) trước khi so.", kind: "warn", title: "Coi chừng giá năm đầu" },
      ],
    },
    {
      id: "hoi-chu-nha",
      title: "Ba điều phải hỏi chủ nhà",
      blocks: [
        { img: { src: img("hoi-them-ba-dieu"), w: 900, h: 980, alt: "Bảng hỏi thêm 3 điều: chỗ đậu xe, có mấy chỗ; bảng hiệu, được treo ở đâu; nước và thông gió, đủ cho ghế tóc không", caption: "Hỏi lúc chưa đặt cọc thì dễ nói chuyện hơn." } },
        {
          ul: [
            "**Chỗ đậu xe.** Có mấy chỗ, khách đậu được bao lâu, có mất tiền không? Xe thợ để ở đâu?",
            "**Bảng hiệu.** Được treo ở đâu, lớn cỡ nào, có được gắn đèn không? Có cần xin phép ai nữa không?",
            "**Nước và thông gió.** Đường nước có đủ cho bồn gội và ghế làm chân không? Mùi gel, bụi móng thoát ra ngoài bằng đường nào?",
          ],
        },
        { p: "Tiệm mới của chị Thu có thêm tóc và mi, nên nước với thông gió là chuyện lớn. Kéo thêm đường nước hay ống gió tốn tiền, lại cần người có chuyên môn, và có thể phải được chủ nhà đồng ý. Hỏi luôn căn đó có được phép mở tiệm làm đẹp không. Câu trả lời nào quan trọng thì xin ghi vô hợp đồng." },
        { p: "Nếu đã thấy ưng, đo phòng rồi [vẽ thử chỗ làm](lesson:xep-cho-lam-trong-tiem) ra giấy. Có căn nhìn rộng mà đặt đủ ghế xong thì hết lối đi. Sau này mở cửa, nhớ để địa chỉ và cách vào chỗ đậu xe trên [trang tiệm của bạn ở VaraaAi](lesson:ho-so-salon), khách mới khỏi đi lòng vòng." },
      ],
    },
  ],
  howTo: {
    title: "Một tuần đi coi hai chỗ",
    id: "mot-tuan-di-coi",
    after: "hoi-chu-nha",
    lead: "Mang theo ghế xếp, cuốn sổ, cây bút và chai nước.",
    steps: [
      { name: "Hỏi khách hiện giờ", text: "Hai mươi khách trong tuần: “Chị tới tiệm bằng gì vậy?” Ghi đi bộ, xe máy, xe hơi hay xe buýt." },
      { name: "Đếm ngày thường", text: "Một tiếng buổi sáng, buổi trưa, buổi chiều tối trước mỗi chỗ. Nhờ một người thân đếm chỗ kia cùng giờ." },
      { name: "Đếm thứ Bảy", text: "Làm lại y như vậy. Đánh dấu sao những người giống khách mình." },
      { name: "Nói chuyện với hàng xóm", text: "Hỏi ngày nào vắng, người thuê trước vì sao đi, có hay ngập nước hay cúp điện không." },
      { name: "Gặp chủ nhà", text: "Hỏi ba điều, cộng thêm tiền cọc và mức tăng giá. Đem giấy tờ về nhà đọc." },
    ],
  },
  faq: [
    { q: "Mở tiệm nail ở đường lớn hay phố nhỏ tốt hơn?", a: "Tùy khách của bạn tới bằng gì. Khách đi bộ, tiện đường ghé vô thì phố nhỏ gần chợ có thể hợp hơn. Khách đặt lịch và lái xe tới thì cần chỗ đậu xe. Đếm và hỏi trước khi quyết." },
    { q: "Cần đếm mấy ngày thì đủ?", a: "Chị Thu đếm ba lần trong ngày. Bạn nên làm ít nhất vài ngày khác nhau, có ngày thường và có thứ Bảy. Một tiếng duy nhất rất dễ gặp lúc đông hay vắng bất thường." },
    { q: "Nhiều người đi qua thì có bao nhiêu người thành khách?", a: "Không ai nói trước được. Con số đếm chỉ để so hai chỗ với nhau. Giá, bảng hiệu, tay nghề và tiếng lành của tiệm mới quyết định phần còn lại." },
    { q: "Tiền nhà bao nhiêu là vừa?", a: "Lấy tiền nhà chia cho số tiền còn lại từ một bộ móng để biết phải làm bao nhiêu bộ chỉ để trả tiền nhà. Nếu con số đó làm bạn lo thì chỗ đó quá mắc so với tiệm mình." },
    { q: "Thấy chỗ đẹp mà chủ nhà giục cọc ngay thì sao?", a: "Xin một hai ngày để đọc hợp đồng và đếm thêm. Nếu bị ép trả lời liền, cân nhắc kỹ, vì bạn sẽ làm việc với chủ nhà này nhiều năm." },
  ],
  related: ["hop-dong-thue-mat-bang", "mo-tiem-can-bao-nhieu-tien", "sang-lai-tiem-cu", "tiem-moi-mo-ben-canh"],
};

export default article;
