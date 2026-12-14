import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-moi-mo-ben-canh/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "canh-tranh-tiem-nail-moi-mo-ben-canh",
  lesson: "tiem-moi-mo-ben-canh",
  category: "salon",
  title: "Cạnh tranh tiệm nail: tiệm mới mở bên cạnh giảm nửa giá, mình làm gì?",
  metaTitle: "Cạnh tranh tiệm nail: tiệm mới bên cạnh giảm nửa giá",
  metaDescription:
    "Cạnh tranh tiệm nail khi bên kia đường giảm 50%: cách tính trước khi giảm theo, ba việc giữ khách quen, tin nhắn mẫu và câu nói khi khách đi thử quay về.",
  keyword: "cạnh tranh tiệm nail",
  keywords: ["tiệm nail mới mở gần tiệm mình", "đối thủ giảm giá tiệm nail", "cách giữ khách quen tiệm nail", "có nên giảm giá theo đối thủ", "khách qua tiệm khác làm nail"],
  excerpt: "Tiệm mới bên kia đường giảm một nửa giá, khách mình chạy qua thử. Chị Thu không giảm theo mà làm ba việc khác. Bài này có phép tính, tin nhắn mẫu và bảng tình huống.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tiem-moi-mo-ben-canh"),
    alt: "Tranh minh họa: bên trái là chủ tiệm lo lắng trước một tiệm mới màu hồng treo bong bóng, bên phải là chủ tiệm vẫy tay chào",
  },
  takeaways: [
    "Khoan giảm giá theo. Lấy giá một nửa **trừ vật liệu và công thợ** xem còn bao nhiêu đã.",
    "Lo cho **khách quen trước**: nhắn từng người và hẹn sẵn lần tới.",
    "Nói được tiệm mình giỏi gì, bằng việc cụ thể khách nhìn thấy.",
    "Qua chào hàng xóm một tiếng và không nói xấu họ với khách.",
    "Khách đi thử thì cứ để cửa mở. Đừng trách, đừng bắt họ giải thích.",
  ],
  intro: [
    "Chuyện cạnh tranh tiệm nail thường bắt đầu bằng một dàn bong bóng bên kia đường và tấm bảng giảm 50%. Thợ chạy vô báo khách mình qua bên đó rồi, còn bạn thì cầm cây viết tính sửa bảng giá. Khoảng nửa tiếng đó là lúc dễ quyết định sai nhất.",
    "Bài viết này đi cùng bài học video “Tiệm mới mở bên cạnh giảm nửa giá: mình làm gì?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Vy là nhân vật minh họa, các con số là ví dụ. Phép tính theo tháng, tin nhắn mẫu và bảng tình huống được viết thêm để bạn dùng cho tiệm mình.",
  ],
  sections: [
    {
      id: "khoan-giam-gia-theo",
      title: "Khoan giảm giá theo, tính thử một bộ đã",
      blocks: [
        { p: "Phản xạ đầu tiên của chị Thu cũng là giảm theo. Rồi chị ngồi xuống tính: giảm một nửa thì làm cả ngày cũng không lời." },
        { img: { src: img("giam-nua-het-loi"), w: 900, h: 980, alt: "Khung hình video: chị Thu tính thử, chữ “Giảm 50%: không còn lời”", caption: "Giảm một nửa giá thu, chi phí thì vẫn đủ." } },
        { p: "Lấy lại con số ở bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi): một bộ 300 nghìn, vật liệu 30 nghìn, công thợ 100 nghìn. Đây là ví dụ, bạn thay bằng số của mình." },
        {
          table: {
            head: ["Một ngày làm 8 bộ", "Giá thường", "Giảm một nửa"],
            rows: [
              ["Tiền thu", "2 triệu 400", "1 triệu 200"],
              ["Vật liệu và công thợ", "1 triệu 040", "1 triệu 040"],
              ["Còn lại", "1 triệu 360", "160 nghìn"],
            ],
          },
        },
        { p: "160 nghìn đó còn phải trả mặt bằng, điện nước, thuế. Cả tiệm mệt như ngày đông khách mà cuối ngày coi như không có gì. Trong khi đó, tiệm mới giảm giá khai trương thường là giảm một đợt để người ta biết mặt. Mình giảm theo thì lại thành giá lâu dài, vì khách quen của mình đã thấy giá đó rồi." },
        { p: "Tính thêm theo tháng cho dễ quyết. Giả sử tiệm có 100 lượt khách một tháng, mỗi bộ giá thường còn 170 nghìn, tức 17 triệu. Giảm một nửa, mỗi bộ còn 20 nghìn, tức 2 triệu. Giảm theo hai tháng là mất 30 triệu. Còn nếu giữ giá mà tám khách đi thử chỗ khác suốt hai tháng, mỗi người mỗi tháng một lần, thì mất 16 lượt, tức khoảng 2 triệu 720 nghìn. Mất tám khách thì xót, nhưng rẻ hơn nhiều so với tự giảm giá cho cả trăm lượt còn lại." },
      ],
    },
    {
      id: "giu-khach-quen-truoc",
      title: "Việc thứ nhất: giữ khách quen trước",
      blocks: [
        { p: "Khách quen là người đã tin mình. Chị Thu nhắn từng người, hẹn sẵn lần tới. Khách có giờ hẹn trong lịch thì ít khi ghé đại chỗ khác, mà thợ cũng yên tâm vì nhìn thấy tuần sau có người." },
        { img: { src: img("giu-khach-quen-hen-san"), w: 900, h: 980, alt: "Khung hình video về việc thứ nhất: “Giữ khách quen. Hẹn sẵn lần tới”", caption: "Nhắn từng người, và chốt luôn lần tới." } },
        { p: "Nhắn riêng, có tên, có chuyện của người đó. Tin gửi hàng loạt đọc là biết liền. Chỉ nhắn những khách đã đồng ý nhận tin của tiệm, và ai bảo thôi thì ngừng." },
        { note: "“Chị Mai ơi, bộ hồng sữa hôm trước chắc cũng ba tuần rồi ha. Em giữ cho chị sáng Thứ Bảy 10 giờ với Linh như mọi lần được không chị? Chị bận thì em dời.”", kind: "tip", title: "Tin nhắn hẹn lần tới, chép về sửa tên" },
        { p: "Câu này không nhắc gì tới tiệm bên kia, cũng không kèm giảm giá. Nếu chưa biết bắt đầu từ ai, bạn mở [sổ khách hàng](lesson:khach-hang) trên VaraaAi: lịch sử và ghi chú từng người nằm ở đó, nên nhắc đúng màu, đúng thợ là chuyện vài giây. Khách đã lâu không ghé thì nhắn kiểu khác, bài [khách ba tháng không tới](lesson:khach-3-thang-khong-toi) có mẫu riêng." },
      ],
    },
    {
      id: "noi-ro-minh-gioi-gi",
      title: "Việc thứ hai: nói rõ tiệm mình giỏi gì",
      blocks: [
        { p: "Chị Thu chọn ba chữ: sạch, bền, và nhớ ý từng khách. Tiệm nào cũng nói mình sạch và bền, nên khách chỉ tin khi có thứ nhìn thấy được. Bạn đổi mỗi chữ thành một việc:" },
        {
          table: {
            head: ["Mình nói", "Khách nhìn thấy gì"],
            rows: [
              ["Sạch", "Dụng cụ được làm sạch theo quy trình và lấy ra trước mặt khách, bàn lau xong mới mời ngồi"],
              ["Bền", "Có lời hứa sửa lại trong số ngày rõ ràng, ghi ở quầy và trên trang đặt lịch"],
              ["Nhớ ý khách", "Thợ biết lần trước khách làm màu gì, thích móng ngắn hay dài, khỏi hỏi lại từ đầu"],
              ["Đúng giờ", "Khách hẹn giờ nào ngồi giờ đó, trễ thì được báo trước"],
            ],
          },
        },
        { p: "Chọn hai hoặc ba dòng tiệm làm được thật, rồi cho cả tiệm nói giống nhau. Nếu viết mãi không ra, hỏi khách quen: “Chị ở xa mà vẫn ghé tiệm em, là vì gì vậy chị?” Họ trả lời nhanh hơn mình nghĩ. Câu đó bạn đem lên trang tiệm, kèm vài tấm ảnh móng do chính thợ mình làm." },
      ],
    },
    {
      id: "qua-chao-hang-xom",
      title: "Việc thứ ba: qua chào một tiếng",
      blocks: [
        { p: "Hàng xóm đâu phải kẻ thù. Chị Thu qua chào, nói vài câu, rồi về. Từ đó hai bên gặp nhau ngoài đường còn gật đầu được. Có ngày tiệm bạn kín chỗ, hoặc tiệm họ không nhận làm chân, hai bên còn chỉ khách qua lại." },
        { note: "“Chào chị, em là Thu bên tiệm đối diện. Chúc chị khai trương đông khách nha. Có gì cần mượn thì cứ qua em.”", kind: "tip", title: "Câu chào, nói chừng đó là đủ" },
        { p: "Phần khó là không nói xấu. Khách hỏi “bên kia làm được không em?”, bạn cứ trả lời: “Em chưa làm bên đó nên em không rõ. Bên em thì chị biết rồi đó.” Chê tiệm khác, khách sẽ thắc mắc lúc mình vắng mặt thì tiệm nói gì về mình. Giá của mỗi tiệm thì mỗi tiệm tự quyết, gặp nhau đừng bàn chuyện cùng giữ giá hay cùng tăng giá, vì nhiều nước cấm thỏa thuận kiểu đó." },
      ],
    },
    {
      id: "khach-di-thu-cua-van-mo",
      title: "Khách đi thử: cửa vẫn mở",
      blocks: [
        { p: "Tháng đầu, tám khách của chị Thu qua bên kia thử. Chị không giận, chỉ nói: “Chị ghé lại lúc nào cũng được.”" },
        { img: { src: img("tam-khach-di-thu"), w: 900, h: 980, alt: "Khung hình video: “8 khách đi thử, cửa vẫn mở”, ghi chú ví dụ minh họa", caption: "Tám người đi thử, không ai bị trách." } },
        { p: "Hai tháng sau, tiệm kia hết giảm giá, năm người quay lại. Ba người ở lại bên đó, và chuyện đó bình thường. Đây là con số của câu chuyện. Tiệm bạn có thể hơn, có thể kém." },
        { img: { src: img("nam-khach-quay-lai"), w: 900, h: 980, alt: "Khung hình video: “Bên kia hết giảm, 5 người quay lại”, ghi chú ví dụ minh họa", caption: "Hết đợt giảm giá, năm người trở về." } },
        { p: "Khách quay lại thường hơi ngại. Bạn đón sao cho họ khỏi phải giải thích:" },
        {
          table: {
            head: ["Tình huống", "Bạn có thể nói"],
            rows: [
              ["Khách nói thẳng là sẽ qua bên kia thử", "“Dạ chị cứ thử cho biết. Chị ghé lại lúc nào cũng được nha.”"],
              ["Khách hỏi sao mình không giảm", "“Giá này em mới trả đủ cho thợ và làm kỹ được cho chị. Giảm nửa là em phải làm vội.”"],
              ["Khách quay về sau hai tháng", "“Chào chị, lâu quá mới gặp! Hôm nay chị vẫn thích móng ngắn như trước hả?”"],
              ["Khách cần tháo bộ làm ở tiệm khác", "“Để em coi móng trước nha chị, rồi em báo giờ và giá cho chị chọn.”"],
            ],
          },
        },
        { p: "Nếu sau ba tháng vẫn mất khách đều đều thì lý do có thể không nằm ở giá bên kia. Hãy nhìn lại mình: khách có phải chờ lâu không, có gọi được không, móng có bong sớm không. Ghi mỗi tuần một hàng theo bài [năm con số mỗi tuần](lesson:nam-con-so-moi-tuan) là thấy chỗ nào tụt." },
      ],
    },
  ],
  howTo: {
    title: "Bảy ngày đầu khi có tiệm mới mở gần bên",
    id: "bay-ngay-dau",
    after: "khach-di-thu-cua-van-mo",
    lead: "Làm theo thứ tự, chưa đụng tới bảng giá.",
    steps: [
      { name: "Ngày 1: tính một bộ", text: "Lấy bộ hay làm nhất, trừ vật liệu và công thợ, ở giá thường và ở giá một nửa. Dán kết quả chỗ bạn hay nhìn." },
      { name: "Ngày 2: nói với thợ", text: "Cho cả tiệm biết mình không giảm theo, vì sao, và dặn nhau không nói xấu bên kia." },
      { name: "Ngày 3 và 4: nhắn khách quen", text: "Chọn hai mươi người hay ghé nhất. Mỗi người một tin riêng, có giờ hẹn cụ thể." },
      { name: "Ngày 5: viết ba điều mình giỏi", text: "Mỗi điều kèm một việc khách thấy được. Đưa lên trang tiệm và dán ở quầy." },
      { name: "Ngày 6: qua chào", text: "Đi lúc họ vắng khách, nói vài câu rồi về." },
      { name: "Ngày 7: ghi con số", text: "Ghi số khách tới, số khách hẹn lần sau. Bốn tuần sau so lại rồi mới tính chuyện thay đổi." },
    ],
  },
  faq: [
    { q: "Tiệm bên cạnh giảm 50%, mình có nên giảm theo không?", a: "Tính trước đã. Trong ví dụ, bộ 300 nghìn giảm một nửa chỉ còn 20 nghìn sau vật liệu và công thợ, chưa trả mặt bằng. Nếu muốn ưu đãi, giảm nhẹ vào giờ vắng đỡ hại hơn giảm cả bảng giá." },
    { q: "Làm sao giữ khách quen khi có tiệm mới mở gần?", a: "Nhắn riêng từng người, nhắc đúng bộ lần trước và đưa giờ cụ thể cho lần tới. Lúc khách làm xong cũng hỏi luôn lịch sau, trước khi họ ra khỏi cửa." },
    { q: "Khách bỏ đi bao lâu thì quay lại?", a: "Không ai biết trước. Trong câu chuyện, năm trong tám người về lại sau hai tháng, khi bên kia hết giảm giá. Việc mình làm được là đón họ vui vẻ, không trách." },
    { q: "Khách hỏi tiệm bên kia làm có tốt không, trả lời sao?", a: "Nói thật là mình chưa làm bên đó nên không rõ, rồi quay về việc của mình. Đừng chê, kể cả khi khách chê trước." },
    { q: "Có nên xin khách quen viết đánh giá lúc này không?", a: "Được, nếu bạn mời mọi khách như nhau và không tặng gì để đổi lấy đánh giá. Google không cho đổi quà lấy đánh giá. Cách mời tự nhiên nằm trong bài xin khách đánh giá của khóa này." },
  ],
  related: ["giam-gia-50-co-loi", "khach-3-thang-khong-toi", "khach-moi-khong-quay-lai", "xin-khach-danh-gia"],
};

export default article;
