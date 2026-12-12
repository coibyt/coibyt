import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-vang-tim-tren-google/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tiem-nail-vang-khach-tu-tim-tren-google",
  lesson: "tiem-vang-tim-tren-google",
  category: "marketing",
  title: "Tiệm nail vắng khách: do vị trí, do giá, hay khách tìm không ra?",
  metaTitle: "Tiệm nail vắng khách: thử tìm tiệm mình trên Google",
  metaDescription:
    "Tiệm nail vắng khách? Trước khi dời tiệm hay giảm giá, hãy tự tìm tiệm mình trên điện thoại như khách lạ, kiểm tra ba câu và sửa ảnh, bảng giá, đặt lịch.",
  keyword: "tiệm nail vắng khách",
  keywords: ["tiệm nail gần đây", "đưa tiệm nail lên google maps", "tiệm nail không hiện trên google", "cách kéo khách cho tiệm nail", "tiệm nail ế khách phải làm sao", "bảng giá tiệm nail online"],
  excerpt: "Khách mới tìm tiệm trên điện thoại trước khi bước ra đường. Một phép thử năm phút cho bạn biết họ có thấy tiệm mình không.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tiem-vang-tim-tren-google"),
    alt: "Tranh vẽ: bên trái chị chủ tiệm ôm đầu nhìn vào điện thoại, bên phải một khách nữ đang cầm điện thoại",
  },
  takeaways: [
    "Đứng ngoài đường, gõ **“tiệm nail gần đây”** và xem tiệm mình có hiện ra không.",
    "Kiểm tra ba câu: khách **tìm có ra** không, có **biết giá trước** không, **10 giờ đêm có đặt được** không.",
    "Sửa từng thứ một: ảnh thật của tiệm, bảng giá rõ ràng, trang đặt lịch online.",
    "Vị trí và giá vẫn quan trọng, nhưng khách phải tìm thấy tiệm trước rồi mới so.",
    "Dời tiệm và giảm giá đều tốn kém, nên để sau khi đã thử việc nhỏ này.",
  ],
  intro: [
    "Tiệm nail vắng khách thì chủ nào cũng nghĩ ngay tới hai thứ: chỗ này khuất quá, hay giá mình cao quá? Dời tiệm thì tốn cả đống tiền, giảm giá thì làm nhiều mà còn ít. Trước khi động vào hai việc đó, có một việc nhỏ mất năm phút và không tốn đồng nào.",
    "Bài viết đi cùng bài học “Tiệm vắng khách? Thử tìm tiệm mình trên Google” trong khóa “Sổ tay chủ tiệm” của VaraaAi Academy. Chị Thu là nhân vật minh họa, nhưng việc chị làm thì bạn làm theo được ngay hôm nay.",
  ],
  sections: [
    {
      id: "tim-nhu-khach-la",
      title: "Gõ “tiệm nail gần đây” như một khách lạ",
      blocks: [
        { p: "Chị Thu đứng ngoài đường, lấy điện thoại, gõ “tiệm nail gần đây”. Mấy tiệm khác hiện ra: có ảnh thật, có giá, có nút đặt lịch. Tiệm chị không thấy đâu. Khách đang đứng cách cửa tiệm hai trăm mét cũng thấy y như vậy." },
        { img: { src: img("ket-qua-tim-tiem-nail"), alt: "Kết quả tìm kiếm trên điện thoại: ba tiệm khác có ảnh, bảng giá, giờ mở cửa và nút Đặt lịch, kèm dòng không thấy tiệm mình", caption: "Ba tiệm khác hiện ra, tiệm mình thì không.", w: 900, h: 980 } },
        { p: "Khách mới không đi ngang tiệm bạn. Họ vừa dọn tới khu này, hoặc tiệm quen vừa đóng cửa, hoặc ngày mai có tiệc. Họ ngồi trên ghế sofa và tìm trên điện thoại. Biển hiệu đẹp cỡ nào thì lúc đó cũng không giúp được." },
        { note: "Điện thoại của bạn đã quen tên tiệm bạn, nên kết quả có thể đẹp hơn thực tế. Hãy mở cửa sổ ẩn danh, đứng cách tiệm vài con phố, hoặc nhờ một người chưa từng tới tiệm tìm giúp rồi chụp màn hình gửi lại.", kind: "tip", title: "Tìm sao cho giống khách lạ" },
        { p: "Đừng chỉ gõ tên tiệm. Khách lạ chưa biết tên bạn. Thử vài câu họ hay gõ: “tiệm nail gần đây”, “làm móng” kèm tên quận hay tên khu phố, “sơn gel” kèm tên đường lớn gần nhất, “tiệm nail mở cửa Chủ nhật”." },
      ],
    },
    {
      id: "ba-cau-kiem-tra",
      title: "Ba câu chị Thu kiểm tra",
      blocks: [
        { h3: "Câu 1: tìm theo khu vực, tiệm có hiện ra không?" },
        { p: "Hiện ra rồi thì xem tiếp: địa chỉ có đúng không, giờ mở cửa có còn đúng không, ảnh có phải ảnh thật của tiệm không. Một giờ mở cửa sai cũng đủ làm khách chạy tới trước cửa đóng, rồi họ không quay lại nữa." },
        { img: { src: img("kiem-tra-tim-co-ra"), alt: "Danh sách kiểm tra tìm có ra không: địa chỉ đúng khu vực khách tìm, giờ mở cửa cập nhật, ảnh thật của tiệm và mẫu móng", caption: "Địa chỉ, giờ mở cửa, ảnh thật.", w: 900, h: 980 } },
        { h3: "Câu 2: khách có biết giá trước khi đến không?" },
        { p: "Không ghi giá, nhiều khách ngại hỏi. Họ sợ hỏi xong thấy mắc mà không làm thì kỳ, nên họ qua tiệm có ghi giá. Giá nào hay thay đổi theo mẫu thì ghi “từ”, ví dụ “vẽ móng từ…”. Khách cần một con số để yên tâm bước vào." },
        { h3: "Câu 3: mười giờ đêm khách muốn đặt lịch thì làm sao?" },
        { p: "Buổi tối xong việc nhà, khách mới nhớ tới bộ móng. Nếu chỉ có số điện thoại, họ nhắn rồi chờ. Sáng mai bạn trả lời thì có khi họ đã đặt chỗ khác." },
        { img: { src: img("dat-lich-luc-10-gio-dem"), alt: "Tin nhắn của khách lúc 10 giờ đêm hỏi mai còn chỗ không, bên dưới là câu hỏi phải chờ sáng mai", caption: "Khách hỏi lúc mười giờ đêm, ai trả lời?", w: 900, h: 980 } },
      ],
    },
    {
      id: "lam-lai-tung-thu",
      title: "Làm lại từng thứ: ảnh thật, bảng giá, đặt lịch online",
      blocks: [
        { p: "Chị Thu không làm hết trong một ngày. Chị sửa từng thứ, thứ nào xong là dùng được luôn." },
        { img: { src: img("ba-thu-lam-lai"), alt: "Ba thứ chị Thu làm lại: ảnh thật của tiệm với mẫu móng và không gian, bảng giá rõ ràng, trang đặt lịch online nhận lịch cả đêm", caption: "Ba thứ khách cần thấy trước khi chọn tiệm.", w: 900, h: 980 } },
        {
          table: {
            head: ["Việc", "Làm thế nào cho nhanh", "Xong khi"],
            rows: [
              ["Ảnh thật", "Chụp ban ngày, gần cửa sổ: mặt tiền, bàn làm, 5–10 bộ móng do tiệm làm", "Khách lạ nhìn ảnh là nhận ra tiệm khi tới nơi"],
              ["Bảng giá", "Ghi 8–10 dịch vụ khách hay làm nhất, có giá và thời gian", "Khách khỏi phải nhắn hỏi “bao nhiêu chị?”"],
              ["Hồ sơ trên Google", "Tạo hoặc nhận hồ sơ doanh nghiệp, xác minh, điền địa chỉ, giờ, số điện thoại", "Gõ tên tiệm thấy đúng thông tin"],
              ["Đặt lịch online", "Mở trang đặt lịch, gắn link vào hồ sơ Google, Facebook, Instagram", "Tự đặt thử được một lịch lúc nửa đêm"],
            ],
          },
        },
        { p: "Trang tiệm trên VaraaAi gom mấy thứ này vào một chỗ và không mất phí: ảnh và giới thiệu ở phần [hồ sơ salon](lesson:ho-so-salon), menu có giá ở phần [dịch vụ](lesson:dich-vu), khách tự đặt lịch cả ban đêm. Xong rồi bạn [chép link đặt lịch](lesson:chia-se-link) dán vào những chỗ khách hay thấy." },
        { note: "Tạo hồ sơ xong, tiệm chưa chắc hiện lên đầu ngay. Thứ tự kết quả còn tùy khách đang đứng ở đâu và gõ chữ gì. Không ai hứa trước được vị trí số một, nên hãy tránh những lời chào mời “bao lên top”.", kind: "warn", title: "Đừng kỳ vọng sai" },
      ],
    },
    {
      id: "truoc-khi-giam-gia",
      title: "Vì sao nên thử việc này trước khi giảm giá",
      blocks: [
        { p: "Vị trí và giá vẫn quan trọng. Nhưng khách phải tìm thấy tiệm trước rồi mới so. Tiệm không hiện ra thì giảm giá cũng chỉ giảm cho khách cũ, những người vốn đã chịu trả giá cũ." },
        { p: "Tính thử một ví dụ: tiệm làm 100 bộ một tháng, mỗi bộ 400 nghìn, thu 40 triệu. Giảm 20% còn 320 nghìn một bộ. Muốn thu lại đúng 40 triệu thì phải làm 125 bộ, tức thêm 25 bộ công và 25 bộ vật liệu. Nếu khách mới vẫn không thấy tiệm, 25 bộ đó ở đâu ra? Không có thêm ai thì tiệm mất 8 triệu một tháng." },
        { p: "Chụp lại ảnh, ghi bảng giá và mở trang đặt lịch thì tốn vài buổi tối. Làm xong, chờ vài tuần, đếm xem có thêm khách mới không. Lúc đó nói chuyện dời tiệm hay đổi giá mới có căn cứ. Nếu vẫn phân vân về giảm giá, đọc tiếp bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "hoi-khach-moi",
      title: "Hỏi khách mới một câu để biết mình sửa đúng chỗ",
      blocks: [
        { p: "Sửa xong mà không đếm thì không biết có tác dụng hay không. Mỗi khách mới ngồi xuống, hỏi một câu thật tự nhiên rồi ghi lại:" },
        { note: "“Em biết tiệm chị qua đâu vậy?” Ghi vào sổ một chữ: Google, Facebook, bạn giới thiệu, hay đi ngang. Sau một tháng cộng lại.", kind: "tip", title: "Câu hỏi cho khách mới" },
        {
          ul: [
            "Nhiều người nói “đi ngang”: biển hiệu và mặt tiền đang làm việc tốt.",
            "Không ai nói “Google”: quay lại câu 1, kiểm tra hồ sơ và ảnh.",
            "Nhiều người nói “bạn giới thiệu”: khách cũ đang thương tiệm, hãy mời họ viết đánh giá.",
            "Khách thấy tiệm trên mạng nhưng ít người đặt: xem lại bảng giá và cách đặt lịch.",
          ],
        },
        { p: "Đánh giá của khách cũ cũng giúp người lạ yên tâm hơn. Cách mời khách hài lòng để lại lời nhận xét nằm ở bài [đánh giá trên Google](lesson:danh-gia-google)." },
      ],
    },
  ],
  howTo: {
    title: "Phép thử 5 phút: tự tìm tiệm mình",
    id: "phep-thu-5-phut",
    after: "ba-cau-kiem-tra",
    lead: "Làm ngay hôm nay, chỉ cần chiếc điện thoại.",
    steps: [
      { name: "Bước ra ngoài tiệm", text: "Đi cách tiệm vài con phố, mở cửa sổ ẩn danh trên điện thoại." },
      { name: "Gõ “tiệm nail gần đây”", text: "Xem có tiệm mình không, đứng thứ mấy. Chụp màn hình để tháng sau so lại." },
      { name: "Bấm vào tiệm mình và tiệm đứng đầu", text: "So ảnh, giá, giờ mở cửa, cách đặt lịch. Tiệm kia có gì mà mình chưa có thì ghi ra." },
      { name: "Thử đặt một lịch", text: "Giả làm khách, thử đặt cho tối mai. Kẹt ở bước nào thì khách cũng kẹt ở bước đó." },
      { name: "Chọn một thứ sửa trước", text: "Thứ nào khách bực nhất thì sửa trong tuần này. Thứ còn lại để tuần sau." },
    ],
  },
  faq: [
    { q: "Tiệm nail vắng khách thì nên làm gì trước?", a: "Tự tìm tiệm mình trên điện thoại như một khách lạ. Nếu tiệm không hiện ra, không có giá hoặc không đặt lịch được buổi tối, sửa mấy chỗ đó trước rồi mới tính chuyện giảm giá hay dời tiệm." },
    { q: "Vì sao tiệm tôi không hiện trên Google?", a: "Có thể tiệm chưa có hồ sơ doanh nghiệp trên Google, hồ sơ chưa xác minh, địa chỉ sai hoặc thông tin còn trống. Kết quả cũng thay đổi theo chỗ khách đứng và chữ khách gõ." },
    { q: "Có nên ghi giá công khai không, sợ tiệm khác thấy?", a: "Tiệm khác muốn biết giá thì hỏi một câu là ra. Người thiệt khi không ghi giá là bạn, vì nhiều khách ngại hỏi và chọn tiệm khác. Giá thay đổi theo mẫu thì ghi “từ”." },
    { q: "Tiệm ở chỗ khuất có cứu được không?", a: "Vị trí khuất khiến ít người đi ngang, nhưng khách tìm trên điện thoại sẽ đi theo bản đồ. Hãy để địa chỉ chính xác và thêm ảnh mặt tiền, ghi chú lối vào hay chỗ đậu xe." },
    { q: "Ảnh chụp bằng điện thoại có được không?", a: "Được. Ảnh thật, đủ sáng, chụp đúng tiệm và đúng bộ móng thợ mình làm thì đáng tin hơn ảnh đẹp lấy trên mạng. Lau ống kính và chụp gần cửa sổ là đã khác nhiều." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "ho-so-salon", "danh-gia-google", "giam-gia-50-co-loi"],
};

export default article;
