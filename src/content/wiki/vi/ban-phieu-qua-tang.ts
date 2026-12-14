import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ban-phieu-qua-tang/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "ban-phieu-qua-tang-tiem-nail",
  lesson: "ban-phieu-qua-tang",
  category: "salon",
  title: "Bán phiếu quà tặng ở tiệm nail: tiền vô rồi, khi nào mới được tiêu?",
  metaTitle: "Bán phiếu quà tặng tiệm nail: 3 luật giữ tiền",
  metaDescription:
    "Bán phiếu quà tặng dịp Tết mà tiêu hết tiền thì qua Tết làm không công. Ba luật giữ tiền, mẫu sổ theo dõi mã số, nội dung cần ghi trên phiếu quà tặng.",
  keyword: "bán phiếu quà tặng",
  keywords: ["phiếu quà tặng tiệm nail", "gift voucher làm móng", "mẫu phiếu quà tặng tiệm nail", "quản lý phiếu quà tặng", "quà tặng mẹ làm móng dịp Tết", "thẻ quà tặng salon"],
  excerpt: "Bán 20 phiếu được 10 triệu, tiêu hết, rồi qua Tết 20 người cùng tới. Ba luật đơn giản để phiếu quà tặng đem về khách mới mà tiệm không hụt tiền.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-ban-phieu-qua-tang"),
    alt: "Tranh minh họa tiệm nail: bên trái là cô chủ tiệm trao phong bì quà màu vàng cho khách, bên phải cô ngồi bên bàn đầy hóa đơn",
  },
  takeaways: [
    "Phiếu bán rồi là **tiệm đang nợ khách một buổi làm**, tiền đó chưa phải của mình.",
    "**Để tiền phiếu riêng.** Khách làm xong mới chuyển qua tiền tiêu.",
    "Mỗi phiếu **một mã số**, ghi vào sổ kèm số tiền còn lại.",
    "Trên phiếu ghi rõ **hạn dùng** và **số để đặt lịch**.",
    "Người cầm phiếu thường là khách mới. Làm kỹ và hẹn luôn lần sau.",
  ],
  intro: [
    "Bán phiếu quà tặng là món dễ bán nhất trong năm của nhiều tiệm nail, nhất là gần Tết, Ngày của Mẹ hay 8 tháng 3. Chưa phải làm gì mà tiền đã vô. Chính chỗ đó dễ làm chủ tiệm nhầm: tiền nằm trong tay rồi, nhưng công việc thì còn nguyên phía trước.",
    "Bài viết này đi cùng bài học video “Bán phiếu quà tặng: tiền vô rồi, tiêu được chưa?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Mẫu sổ, câu nói mẫu và cách kiểm tiền mỗi tuần được viết thêm để bạn chép về dùng.",
  ],
  sections: [
    {
      id: "chuyen-hai-muoi-tam-phieu",
      title: "Chuyện hai mươi tấm phiếu của chị Thu",
      blocks: [
        { p: "Gần Tết, một khách hỏi: “Chị muốn mua tặng mẹ một buổi làm móng.” Chị Thu viết tay một tấm thiệp 500 nghìn. Khách khác thấy, cũng mua. Cả tháng bán được hai mươi tấm." },
        { img: { src: img("20-tam-10-trieu"), w: 900, h: 980, alt: "Khung hình video: 20 tấm bằng 10 triệu, mua đồ hết, ghi chú ví dụ minh họa", caption: "20 × 500 nghìn = 10 triệu, đã tiêu trước khi làm." } },
        { p: "Mười triệu đó chị đem mua đồ hết. Qua Tết, hai mươi người cùng tới. Thợ làm cả ngày mà không có tiền mới. Nếu mỗi buổi mất 90 phút thì hai mươi buổi là 30 giờ làm, vẫn phải trả công thợ, tiền nhà và vật liệu như thường." },
        { p: "Chị Thu không bị lỗ vì bán phiếu. Chị kẹt vì tiêu tiền của tháng sau trong tháng này." },
      ],
    },
    {
      id: "phieu-la-mon-no",
      title: "Phiếu bán rồi là tiệm đang nợ",
      blocks: [
        { img: { src: img("phieu-la-tiem-dang-no"), w: 900, h: 980, alt: "Khung hình video: phiếu đã bán nghĩa là tiệm đang nợ", caption: "Câu nên dán ngay trên hộp đựng tiền phiếu." } },
        { p: "Nghĩ như vậy thì mọi chuyện dễ tính hơn. Khách đưa 500 nghìn, tiệm nợ một buổi làm trị giá 500 nghìn. Buổi làm xong, món nợ hết, tiền mới là của tiệm. Trước lúc đó, bạn đang giữ hộ." },
        { p: "Mỗi tuần bạn chỉ cần một phép tính: **số phiếu chưa dùng × mệnh giá = số tiền phải còn trong hộp**. Ví dụ bán 20 tấm, đã có 6 người dùng hết, còn 14 tấm. Trong hộp phải có 7 triệu. Ít hơn là đã lỡ tiêu vào tiền của khách, và tuần này bạn bù lại." },
        {
          table: {
            head: ["Thời điểm", "Phiếu chưa dùng", "Tiền giữ riêng", "Tiền đã thành của tiệm"],
            rows: [
              ["Vừa bán xong", "20", "10 triệu", "0"],
              ["Sau 6 khách", "14", "7 triệu", "3 triệu"],
              ["Sau 15 khách", "5", "2,5 triệu", "7,5 triệu"],
              ["Sau 20 khách", "0", "0", "10 triệu"],
            ],
          },
        },
        { note: "Cách ghi sổ, cách tính thuế và quy định về hạn dùng của phiếu quà tặng mỗi nước một khác, và còn tùy loại phiếu. Hỏi cơ quan thuế hoặc kế toán của bạn trước đợt bán. Bài này chỉ nói về thói quen giữ tiền.", kind: "warn", title: "Thuế và sổ sách: hỏi trước" },
      ],
    },
    {
      id: "ba-luat",
      title: "Ba luật chị Thu đặt ra",
      blocks: [
        { h3: "Luật một: tiền phiếu để riêng" },
        { p: "Một phong bì, một cái hộp, hoặc một tài khoản phụ. Nơi nào cũng được, miễn đừng chung với tiền chợ và tiền mua sơn. Khách làm xong, cuối ngày bạn mới chuyển đúng số đó qua tiền của tiệm. Ai đã quen chia tiền theo [bốn hũ](lesson:thang-dong-thang-vang) thì đây là hũ thứ năm." },
        { h3: "Luật hai: mỗi phiếu một mã số" },
        { img: { src: img("moi-phieu-mot-ma"), w: 900, h: 980, alt: "Khung hình video “Mỗi phiếu một mã”: cần ghi mã số và số tiền còn lại", caption: "Mã số để khỏi ai dùng hai lần, số dư để khỏi cãi nhau." } },
        { p: "Đánh số từ 001, ghi lên phiếu và ghi vào sổ cùng lúc. Khách tới thì tìm mã trong sổ trước khi làm. Khách chỉ làm bộ 400 nghìn thì ghi còn lại 100 nghìn, đọc cho khách nghe. Sổ chỉ cần sáu cột:" },
        {
          table: {
            head: ["Mã số", "Ngày bán", "Mệnh giá", "Hạn dùng", "Ngày dùng", "Còn lại"],
            rows: [
              ["001", "10/1", "500 nghìn", "10/7", "20/2", "0"],
              ["002", "10/1", "500 nghìn", "10/7", "22/2", "100 nghìn"],
              ["003", "12/1", "500 nghìn", "12/7", "", "500 nghìn"],
            ],
          },
        },
        { p: "Ngày tháng và hạn sáu tháng trong bảng chỉ là ví dụ. Trên phiếu đừng ghi số thẻ ngân hàng hay thông tin riêng của người mua." },
        { h3: "Luật ba: ghi rõ hạn dùng và số để đặt lịch" },
        { img: { src: img("ghi-ro-tren-phieu"), w: 900, h: 980, alt: "Khung hình video “Ghi rõ trên phiếu”: hạn dùng và số để đặt lịch", caption: "Người cầm phiếu thường chưa từng tới tiệm, nên phải chỉ cho họ cách đặt." } },
        { p: "Người nhận phiếu có khi không biết tiệm ở đâu. Mặt sau của tấm phiếu nên có đủ:" },
        {
          ul: [
            "Tên tiệm, địa chỉ, số điện thoại để đặt lịch",
            "Mã số và mệnh giá",
            "Hạn dùng, viết hẳn ngày tháng năm",
            "Một dòng: “Vui lòng hẹn trước và báo mình có phiếu quà tặng.”",
            "Một dòng về số dư: dùng không hết thì sao, muốn làm thêm thì trả phần chênh",
          ],
        },
      ],
    },
    {
      id: "tranh-don-vao-mot-tuan",
      title: "Để hai mươi người đừng tới cùng một tuần",
      blocks: [
        { p: "Bạn không chọn được ngày khách tới, nhưng gợi ý được. Lúc bán, hỏi người mua: “Mẹ chị thường rảnh ngày nào? Em giữ chỗ luôn cho bác.” Đặt lịch ngay lúc mua thì bạn biết trước tuần nào đông, và người nhận quà cũng khỏi để quên phiếu trong ngăn kéo." },
        {
          table: {
            head: ["Lúc nào", "Bạn có thể nói"],
            rows: [
              ["Bán phiếu", "“Phiếu này dùng tới ngày… Sau Tết hai tuần đầu tiệm hay đông, bác tới từ tuần thứ ba thì thong thả hơn ạ.”"],
              ["Khách gọi đặt", "“Dạ bác đọc giúp con mã số trên phiếu. Con xem rồi giữ giờ cho bác.”"],
              ["Khách làm quá mệnh giá", "“Bộ này 600 nghìn, phiếu của bác 500, mình thêm 100 nghìn. Bác muốn làm bộ này hay bộ vừa đúng phiếu ạ?”"],
              ["Phiếu gần hết hạn", "“Phiếu của bác còn một tháng nữa. Con còn chỗ sáng Thứ Tư, bác ghé không ạ?”"],
            ],
          },
        },
        { p: "Bán nhiều phiếu trong một tháng thì nhìn lịch trước. Mỗi phiếu là một chỗ ngồi đã bán. Tiệm còn khoảng 30 giờ trống trong sáu tuần tới thì hai mươi phiếu 90 phút đã lấp hết." },
      ],
    },
    {
      id: "nguoi-cam-phieu-la-khach-moi",
      title: "Người cầm phiếu là một khách mới",
      blocks: [
        { p: "Mẹ của khách tới làm, rồi hẹn luôn lần sau. Tiệm thêm được một khách mới mà không tốn tiền quảng cáo. Vậy nên đừng coi buổi làm bằng phiếu là buổi “làm trả nợ”. Làm kỹ như mọi khách, hỏi bác thích màu gì, ghi lại, rồi hỏi thẳng: “Ba bốn tuần nữa con giữ giờ này cho bác nha?” Bài [khách mới không quay lại](lesson:khach-moi-khong-quay-lai) có thêm vài thói quen cho buổi đầu tiên." },
        { p: "Nếu không muốn viết tay, VaraaAi có mục [thẻ quà tặng cho salon](lesson:the-qua-tang-salon). Mỗi thẻ có mã riêng và mã QR, có hiệu lực và số lần dùng, gửi thẳng qua email. Khách tới thì bạn kiểm tra mã rồi ghi nhận lần dùng. Thẻ trên đó đếm theo số lần, nên nếu bạn bán phiếu theo số tiền và cho dùng dần thì vẫn cần ghi số dư trong sổ. Tiền thì vẫn nên để riêng, phần mềm không giữ hộ bạn được." },
      ],
    },
  ],
  howTo: {
    title: "Chuẩn bị một đợt bán phiếu quà tặng",
    id: "chuan-bi-dot-ban-phieu",
    after: "nguoi-cam-phieu-la-khach-moi",
    lead: "Làm trước dịp lễ chừng ba, bốn tuần.",
    supplies: ["Phiếu hoặc thiệp trống", "Một cuốn sổ sáu cột", "Phong bì, hộp hoặc tài khoản riêng cho tiền phiếu"],
    steps: [
      { name: "Hỏi quy định", text: "Gọi kế toán hoặc cơ quan thuế: hạn dùng, cách ghi sổ, thuế tính lúc nào." },
      { name: "Chọn mệnh giá và số lượng", text: "Mệnh giá vừa với một bộ hay làm. Số lượng dựa vào số giờ trống sau lễ." },
      { name: "Đánh số trước", text: "Ghi mã lên phiếu và vào sổ trước khi bán tấm đầu tiên." },
      { name: "Bán, và để tiền riêng ngay", text: "Cuối mỗi ngày bỏ tiền phiếu vào chỗ riêng, đừng đợi cuối tháng." },
      { name: "Kiểm mỗi tuần", text: "Đếm phiếu chưa dùng, nhân mệnh giá, so với tiền đang giữ. Hai số phải bằng nhau." },
    ],
  },
  faq: [
    { q: "Tiền bán phiếu quà tặng có được tính là doanh thu ngay không?", a: "Về cách giữ tiền, chị Thu chỉ coi là của mình khi khách làm xong. Còn ghi sổ và tính thuế lúc nào thì tùy nước và loại phiếu, bạn hỏi kế toán hoặc cơ quan thuế." },
    { q: "Phiếu quà tặng nên để hạn bao lâu?", a: "Đủ dài để người nhận thong thả sắp xếp, và đúng quy định nơi bạn mở tiệm, vì có nơi có quy định riêng về hạn dùng. Hỏi trước rồi hãy in." },
    { q: "Khách đánh mất phiếu thì sao?", a: "Nếu có mã số và tên người mua trong sổ, bạn tra được phiếu đã dùng chưa. Chưa dùng thì có thể cấp lại với mã mới và gạch mã cũ. Nên ghi cách xử lý này lên phiếu." },
    { q: "Khách dùng không hết tiền trong phiếu?", a: "Ghi số còn lại vào sổ và lên phiếu, khách dùng tiếp trước hạn. Việc có phải trả lại tiền thừa không thì tùy quy định, bạn kiểm tra và ghi rõ từ lúc bán." },
    { q: "Đang kẹt tiền, mượn tạm tiền phiếu được không?", a: "Nên tránh. Đó là tiền của những buổi làm sắp tới. Nếu đã lỡ dùng, ghi rõ đã mượn bao nhiêu và bù lại từng tuần trước khi khách tới đông." },
  ],
  related: ["the-qua-tang-salon", "thang-dong-thang-vang", "khach-moi-khong-quay-lai", "tach-tien-tiem-tien-nha"],
};

export default article;
