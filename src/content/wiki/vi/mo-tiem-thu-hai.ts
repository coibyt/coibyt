import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-thu-hai/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "mo-tiem-nail-thu-hai",
  lesson: "mo-tiem-thu-hai",
  category: "salon",
  title: "Mở tiệm nail thứ hai: bốn câu tự hỏi trước khi đi tìm mặt bằng",
  metaTitle: "Mở tiệm nail thứ hai: bốn câu tự hỏi trước khi ký",
  metaDescription:
    "Mở tiệm nail thứ hai khi tiệm đang kín lịch: bốn câu tự hỏi về người quản lý, tiền dự phòng, khách theo ai, kèm cách tính và kế hoạch một năm để làm theo.",
  keyword: "mở tiệm nail thứ hai",
  keywords: ["khi nào nên mở thêm tiệm nail", "mở chi nhánh tiệm nail", "tiền dự phòng khi mở tiệm", "kế hoạch mở thêm tiệm nail", "quản lý hai tiệm nail"],
  excerpt: "Tiệm kín lịch cả tháng, ai cũng giục mở thêm. Chị Thu tự hỏi bốn câu, trả lời thật lòng, và ra chữ “chưa”. Bài này có cách tính tiền dự phòng và kế hoạch một năm.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mo-tiem-thu-hai"),
    alt: "Tranh minh họa: bên trái chủ tiệm ngước nhìn mặt tiền một tiệm, bên phải chủ tiệm đang suy nghĩ",
  },
  takeaways: [
    "Kín lịch là tin vui, nhưng chưa nói được tiệm có **tự chạy khi vắng chủ** hay không.",
    "Trước khi xem mặt bằng phải có **tên người quản lý**, hỏi rồi và họ đã gật.",
    "Tính tiền dự phòng cho những tháng tiệm mới **chưa có lời**. Câu chuyện lấy mốc sáu tháng làm ví dụ.",
    "Đếm xem bao nhiêu khách tới vì tiệm, bao nhiêu khách tới vì chính tay bạn.",
    "Trả lời “chưa” thì viết kế hoạch một năm: người trước, tiền sau.",
  ],
  intro: [
    "Ý định mở tiệm nail thứ hai hay tới vào lúc tiệm kín lịch cả tháng và có người quen nói “mở thêm tiệm nữa đi!”. Chị Thu nghe thì mừng, mà cũng sợ. Hai tiệm là hai lần tiền nhà, hai lần thợ nghỉ bệnh, hai lần lo.",
    "Bài viết này đi cùng bài học video “Mở tiệm thứ hai: bạn đã sẵn sàng chưa?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần tính tiền dự phòng, bài thử vắng hai tuần và kế hoạch theo quý được viết thêm. Chuyện thuê nhà, thuế và lao động mỗi nước một khác, bạn hỏi kế toán hoặc cơ quan nơi mình ở.",
  ],
  sections: [
    {
      id: "vang-chu-hai-tuan",
      title: "Câu 1: vắng bạn hai tuần, tiệm này có tự chạy không?",
      blocks: [
        { img: { src: img("vang-chu-hai-tuan"), w: 900, h: 980, alt: "Khung hình video câu hỏi thứ nhất: “Vắng chủ 2 tuần, tiệm có tự chạy?”", caption: "Tiệm đầu chưa tự chạy thì tiệm hai kéo cả hai xuống." } },
        { p: "Khi mở tiệm mới, những tháng đầu bạn sẽ ở bên đó gần như cả ngày. Tiệm cũ lúc ấy phải sống không có bạn. Cách biết chắc nhất là thử thật. Nghỉ hẳn một tuần trước, theo bài [nghỉ một tuần, tiệm vẫn chạy](lesson:nghi-mot-tuan-tiem-van-chay), rồi vài tháng sau thử hai tuần." },
        { p: "Trong hai tuần thử, nhờ thợ ghi lại mỗi lần phải gọi cho bạn và gọi vì chuyện gì. Mỗi cuộc gọi là một chỗ chưa có hướng dẫn. Ví dụ: khách xin đổi tiền cọc, hết gel màu hay dùng, thợ xin về sớm, máy thanh toán hư. Viết cho mỗi chuyện vài dòng cách xử lý, lần thử sau sẽ ít cuộc gọi hơn." },
      ],
    },
    {
      id: "ai-quan-ly",
      title: "Câu 2: ai quản lý tiệm mới, có tên cụ thể chưa?",
      blocks: [
        { p: "“Tới đó rồi tuyển” chưa phải là câu trả lời. Phải có một cái tên, người đó đã được hỏi, và đã nói muốn làm. Người mới tuyển chưa quen cách làm của bạn, mà tiệm mới thì ngày nào cũng có chuyện lạ. Nếu người quản lý là thợ đang làm ở tiệm cũ, nhớ tính luôn ai thay ghế của họ." },
        { p: "Chị Thu chưa chọn được ai. Linh lo được tiệm hai tuần, nhưng trông giùm hai tuần khác với gánh cả năm. Cách chọn và cách giao việc dần nằm ở bài [chọn người quản lý](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "tien-du-phong",
      title: "Câu 3: đủ tiền cho sáu tháng chưa có lời không?",
      blocks: [
        { img: { src: img("tien-du-phong-sau-thang"), w: 900, h: 980, alt: "Khung hình video câu hỏi thứ ba: “Tiền dự phòng: đủ 6 tháng chưa?”", caption: "Sáu tháng là mốc chị Thu tự đặt." } },
        { p: "Tiệm mới ít khi kín khách từ ngày đầu. Tiền nhà, lương và điện nước thì tới đúng hẹn. Khoản dự phòng là tiền trả những thứ đó trong lúc chờ khách. Nó nằm riêng với tiền sửa sang, tiền cọc mặt bằng và tiền mua bàn ghế. Sáu tháng là con số của câu chuyện, không phải luật. Tiệm bạn cần nhiều hay ít tùy chỗ thuê, tùy thợ, tùy khách." },
        { p: "Cách tính với số ví dụ: tiệm mới tốn cố định 40 triệu một tháng." },
        {
          table: {
            head: ["Khoản", "Cách tính", "Số tiền"],
            rows: [
              ["Cần cho sáu tháng", "40 triệu × 6", "240 triệu"],
              ["Đang có, bốn tháng", "40 triệu × 4", "160 triệu"],
              ["Còn thiếu hai tháng", "240 triệu trừ 160 triệu", "80 triệu"],
              ["Để dành trong một năm", "80 triệu chia 12", "Khoảng 6 triệu 700 nghìn mỗi tháng"],
            ],
          },
        },
        { p: "Con số cuối là con số hữu ích nhất, vì nó cho biết kế hoạch một năm có khả thi không. Nếu mỗi tháng tiệm cũ chỉ dư ba triệu, phải kéo dài thời gian hoặc chọn mặt bằng nhỏ hơn. Muốn biết mình dư thật bao nhiêu, trước hết phải [tách tiền tiệm và tiền nhà](lesson:tach-tien-tiem-tien-nha). Tiền dự phòng của tiệm cũ cho [tháng vắng](lesson:thang-dong-thang-vang) cũng để yên, đừng gom chung." },
      ],
    },
    {
      id: "khach-toi-vi-ai",
      title: "Câu 4: khách đông vì tiệm, hay vì tay bạn?",
      blocks: [
        { p: "Chị Thu thấy một nửa khách là theo chị. Nếu chị qua tiệm mới, nửa đó có thể đi theo, có thể ở lại với Linh, cũng có thể đi chỗ khác. Không ai chắc được, nhưng tính trước thì tính được." },
        { p: "Ví dụ tiệm có 100 lượt khách một tháng, 50 lượt là của chị Thu. Chị làm sáu ngày một tuần, nay dành ba ngày cho tiệm mới. Vậy khoảng 25 lượt mỗi tháng phải chuyển qua thợ khác, hoặc dời ngày. Mỗi lượt còn khoảng 170 nghìn sau vật liệu và công thợ, thì chỗ có thể hụt là 4 triệu 250 nghìn một tháng. Số này cộng thêm vào phần phải dự phòng." },
        { p: "Muốn nửa đó nhỏ lại, bắt đầu từ bây giờ: giới thiệu thợ với khách quen, cho khách làm thử với thợ khi bạn ngồi kế bên. Bài [khách chỉ chọn chủ tiệm](lesson:khach-chi-chon-chu-tiem) chỉ từng bước. Trên VaraaAi, trang doanh thu theo nhân viên cho thấy mỗi người đang giữ bao nhiêu phần, nên bạn khỏi đoán." },
      ],
    },
    {
      id: "tra-loi-that-long",
      title: "Trả lời thật lòng: “chưa” khác với “không”",
      blocks: [
        { img: { src: img("tra-loi-that-long"), w: 900, h: 980, alt: "Khung hình video “Trả lời thật lòng”: tiệm tự chạy, Linh lo được 2 tuần: có; người quản lý chưa chọn: chưa; tiền dự phòng mới được 4 tháng: chưa; khách theo tiệm, một nửa theo chị Thu: một nửa; ghi chú ví dụ minh họa", caption: "Một câu có, hai câu chưa, một câu nửa nọ nửa kia." } },
        { p: "Kết quả của chị Thu là chưa. Chị không buồn, vì bây giờ chị biết còn thiếu đúng hai thứ: một người và hai tháng tiền. Người quen có hỏi lại, chị trả lời gọn:" },
        { note: "“Em muốn lắm chứ. Mà em còn thiếu người quản lý với ít tiền để dành. Em hẹn mình một năm, tới đó em tính lại.”", kind: "tip", title: "Khi ai cũng giục mở thêm" },
        { p: "Câu đó cũng giúp bạn khi có người gọi báo mặt bằng đẹp, phải chốt trong ngày. Mặt bằng tốt thì sau này vẫn có. Ký rồi thì khó rút ra, và hợp đồng nên đọc kỹ theo bài [hợp đồng thuê mặt bằng](lesson:hop-dong-thue-mat-bang)." },
      ],
    },
    {
      id: "ke-hoach-mot-nam",
      title: "Kế hoạch một năm: người, rồi tiền",
      blocks: [
        { img: { src: img("ke-hoach-mot-nam"), w: 900, h: 980, alt: "Khung hình video: “Kế hoạch 1 năm. Người, rồi tiền”", caption: "Chọn người trước, để dành tiếp hai tháng." } },
        { p: "Chị Thu viết hai việc cho một năm: chọn người quản lý, để dành thêm hai tháng. Bảng dưới chia hai việc đó theo quý, bạn sửa cho hợp tiệm mình." },
        {
          table: {
            head: ["Quý", "Người", "Tiền và tiệm"],
            rows: [
              ["1", "Nói chuyện với người mình nghĩ tới, hỏi họ có muốn không", "Tách tiền tiệm, tiền nhà. Mở chỗ để dành riêng"],
              ["2", "Giao từng phần việc: xếp lịch, đặt hàng", "Để dành đều mỗi tháng. Viết hướng dẫn cho việc hay bị gọi"],
              ["3", "Người đó lo tiệm hai tuần khi bạn đi vắng", "Đếm lại số khách theo bạn và theo tiệm"],
              ["4", "Chốt vai trò và lương, ghi ra giấy", "Trả lời lại bốn câu. Đủ thì mới đi xem mặt bằng"],
            ],
          },
        },
        { p: "Tới ngày mở thật, mỗi tiệm nên có lịch, thợ và bảng giá riêng để khỏi lẫn. VaraaAi có phần [chi nhánh](lesson:chi-nhanh) cho chuyện này: một tài khoản, mỗi tiệm một trang đặt lịch." },
      ],
    },
  ],
  howTo: {
    title: "Tối nay: trả lời bốn câu trong nửa tiếng",
    id: "tra-loi-bon-cau",
    after: "ke-hoach-mot-nam",
    lead: "Lấy giấy viết ra, đừng trả lời trong đầu.",
    steps: [
      { name: "Nhớ lại lần nghỉ gần nhất", text: "Bạn vắng mấy ngày, tiệm gọi mấy lần? Chưa từng nghỉ thì câu một là “chưa”." },
      { name: "Viết một cái tên", text: "Ai sẽ quản lý, và bạn đã hỏi họ chưa? Không có tên thì để trống, đừng viết “sẽ tuyển”." },
      { name: "Chia tiền dự phòng", text: "Lấy tiền đang để dành chia cho tiền cố định một tháng của tiệm mới. Ra số tháng." },
      { name: "Đếm khách theo bạn", text: "Xem lịch bốn tuần qua, bao nhiêu lượt đặt đích danh bạn." },
      { name: "Ghi ngày tính lại", text: "Câu nào “chưa” thì viết việc cần làm và một ngày trên lịch để trả lời lại." },
    ],
  },
  faq: [
    { q: "Khi nào nên mở tiệm nail thứ hai?", a: "Khi tiệm đầu chạy được lúc vắng bạn, đã có người quản lý cụ thể, và có tiền cho những tháng tiệm mới chưa có lời. Kín lịch thôi thì chưa đủ để quyết." },
    { q: "Cần để dành bao nhiêu tiền để mở thêm tiệm?", a: "Lấy tiền cố định một tháng của tiệm mới nhân số tháng bạn muốn phòng, rồi cộng tiền sửa sang, tiền cọc và đồ đạc. Chị Thu chọn sáu tháng, đó là ví dụ của câu chuyện. Hỏi kế toán cho trường hợp của bạn." },
    { q: "Tiệm đang kín lịch, không mở thêm thì làm gì?", a: "Xem lại giá, giờ mở cửa và chỗ trống theo từng thợ trước. Có khi thêm một người hoặc tăng giá nhẹ là đủ bớt quá tải, ít rủi ro hơn nhiều." },
    { q: "Có nên để người nhà quản lý tiệm thứ hai không?", a: "Được, nếu người đó muốn làm và thợ nể họ. Vẫn cần ghi rõ việc, giờ và lương ra giấy như với người ngoài." },
    { q: "Mở tiệm hai mà khách vẫn đòi chủ làm thì sao?", a: "Cho khách làm quen với thợ từ trước ngày mở, và báo rõ bạn ở tiệm nào vào ngày nào. Lịch đặt online chia theo từng người giúp khách tự thấy." },
  ],
  related: ["chon-nguoi-quan-ly", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha", "hop-dong-thue-mat-bang"],
};

export default article;
