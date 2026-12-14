import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tach-tien-tiem-tien-nha/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "quan-ly-tien-tiem-nail-tach-tien-nha",
  lesson: "tach-tien-tiem-tien-nha",
  category: "salon",
  title: "Quản lý tiền tiệm nail: tách tiền tiệm khỏi tiền nhà trong ba bước",
  metaTitle: "Quản lý tiền tiệm nail: tách tiền tiệm, tiền nhà",
  metaDescription:
    "Quản lý tiền tiệm nail bằng ba bước: tài khoản riêng, tự trả lương, việc nhà xài tiền lương. Có cách tính lương cho chủ và mẫu ghi khi lỡ lấy tiền tiệm.",
  keyword: "quản lý tiền tiệm nail",
  keywords: ["tách tiền tiệm và tiền nhà", "chủ tiệm nail tự trả lương", "tiệm đông mà không có tiền", "tài khoản riêng cho tiệm nail", "chia tiền tiệm nail", "tiệm nail lời hay lỗ"],
  excerpt: "Tiệm đông khách mà tới ngày trả tiền nhà lại thiếu. Chị Thu tách tiền tiệm khỏi tiền chợ bằng ba bước, và ba tháng sau nhìn tài khoản là biết lời bao nhiêu.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tach-tien-tiem-tien-nha"),
    alt: "Tranh minh họa tiệm nail: bên trái chị chủ tiệm chống cằm suy nghĩ, bên phải chị cầm máy tính tính tiền",
  },
  takeaways: [
    "Tiền tiệm và tiền chợ nằm chung một ví thì cuối tháng **không biết lời hay lỗ**.",
    "Mở **một tài khoản riêng** cho tiệm, mọi khoản khách trả đều vô đó.",
    "Tự trả lương cho mình: **cùng một số, cùng một ngày** mỗi tháng.",
    "Việc nhà xài tiền lương. Lỡ lấy thêm từ tiệm thì ghi lại rồi trả vô.",
    "Tiền vô thì chia sẵn: mặt bằng và điện nước, công thợ, vật tư, để dành.",
  ],
  intro: [
    "Quản lý tiền tiệm nail hay rối ở một chỗ rất nhỏ: cái ví. Tối nào chị Thu cũng bỏ tiền khách trả vô ví, sáng ra đi chợ cũng lấy từ cái ví đó. Cuối tháng chị không biết tiệm lời hay lỗ. Tới ngày trả tiền nhà thì thiếu hai triệu, mà tiệm vẫn đông.",
    "Bài viết này đi cùng bài học video “Tách tiền tiệm và tiền nhà: 3 bước để biết tiệm lời hay lỗ” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Phần tính lương cho chủ và mẫu ghi chép được viết thêm để bạn dùng cho tiệm mình.",
  ],
  sections: [
    {
      id: "hai-trieu-di-dau",
      title: "Tiệm vẫn đông, vậy hai triệu đi đâu?",
      blocks: [
        { p: "Không có ai lấy mất hai triệu của chị Thu. Nó đi từng chút một. Thử tính: mỗi sáng đi chợ rút từ ví tiệm 100 nghìn, 20 buổi là đủ hai triệu. Từng lần rút thì nhỏ, nên chẳng ai nhớ mà ghi." },
        { p: "Cái khó là lúc nhìn vô ví, bạn chỉ thấy còn bao nhiêu tiền. Bạn không thấy trong đó có phần tiền nhà của tuần sau, phần công của thợ, phần tiền sơn sắp phải đặt. Ví đầy thì tưởng là lời. Ví mỏng thì tưởng tiệm ế, trong khi có thể hôm qua vừa đóng tiền học cho con." },
        { p: "Trước khi sửa, bạn làm thử một phép đo trong bảy ngày. Cứ lần nào lấy tiền tiệm lo việc nhà thì ghi một dòng vô điện thoại. Hết tuần cộng lại rồi nhân bốn, bạn sẽ có con số gần đúng của một tháng. Nhiều người làm xong bước này là hết muốn để chung ví." },
      ],
    },
    {
      id: "ba-buoc-tach-tien",
      title: "Ba bước tách tiền của chị Thu",
      blocks: [
        { h3: "Bước 1: một tài khoản riêng cho tiệm" },
        { p: "Khách chuyển khoản thì vô tài khoản này. Khách trả tiền mặt thì cuối ngày đếm, ghi, rồi nộp vô, mỗi tuần một hai lần cũng được. Điều cần giữ là **tiền khách trả vô hết một chỗ** trước khi đi đâu tiếp. Mọi khoản chi của tiệm cũng ra từ đây: tiền nhà, tiền sơn, công thợ." },
        { img: { src: img("tai-khoan-rieng"), w: 900, h: 980, alt: "Khung hình video bước một “Tài khoản riêng”: tiền khách vô hết đó", caption: "Bước 1: tiền khách trả vô một chỗ duy nhất." } },
        { p: "Tùy nơi bạn ở và cách đăng ký kinh doanh, tiệm có thể phải dùng tài khoản đứng tên cơ sở kinh doanh thay vì tài khoản cá nhân thứ hai. Bạn hỏi ngân hàng hoặc kế toán trước khi mở." },
        { h3: "Bước 2: tự trả lương cho mình" },
        { p: "Một số cố định, một ngày cố định. Tới ngày đó, bạn chuyển từ tài khoản tiệm qua tài khoản nhà, ghi rõ nội dung. Nhiều chủ tiệm trả cho thợ rất đều mà quên mình, rồi thiếu đâu lấy đó." },
        { img: { src: img("tra-luong-cho-minh"), w: 900, h: 980, alt: "Khung hình video bước hai “Trả lương cho mình”: cùng số, cùng ngày", caption: "Bước 2: chủ tiệm cũng có ngày lãnh lương." } },
        { p: "Trên giấy tờ, khoản này gọi là lương, rút vốn hay chia lợi nhuận thì tùy loại hình kinh doanh và từng nước, và cách tính thuế cũng khác. Bạn hỏi kế toán cho đúng tên. Còn thói quen cùng số, cùng ngày thì ai cũng làm được." },
        { h3: "Bước 3: việc nhà xài tiền lương" },
        { p: "Tiền chợ, tiền học, tiền xăng đi chơi đều lấy từ tài khoản nhà. Không lấy thêm từ tiệm. Bạn cất thẻ của tiệm ở ngăn riêng, hoặc để luôn ở tiệm, thì lúc đứng ở quầy chợ sẽ khỏi phải đấu tranh." },
      ],
    },
    {
      id: "tra-minh-bao-nhieu",
      title: "Chủ tiệm nên trả lương cho mình bao nhiêu?",
      blocks: [
        { p: "Video chỉ nói “một số cố định”, vì mỗi tiệm mỗi khác. Một cách tính an toàn là nhìn lại ba tháng gần nhất, lấy tiền thu trừ hết chi phí của tiệm, rồi dựa vào **tháng thấp nhất**. Ví dụ:" },
        {
          table: {
            head: ["Tháng", "Còn lại sau chi phí", "Ghi chú"],
            rows: [
              ["Tháng 1 (ví dụ)", "14 triệu", "Tháng đông"],
              ["Tháng 2", "9 triệu", "Thấp nhất, lấy số này làm mốc"],
              ["Tháng 3", "12 triệu", "Tháng thường"],
            ],
          },
        },
        { p: "Từ mốc 9 triệu, bạn có thể trả mình 7 triệu và để dành 2 triệu. Tháng 14 triệu vẫn lãnh 7 triệu, 7 triệu dư nằm lại tiệm. Nhờ vậy tháng xấu lương vẫn đều, việc nhà khỏi chao đảo. Cứ ba hay sáu tháng bạn xem lại một lần, dư đều thì tăng lương cho mình." },
        { p: "Nếu tính ra số lương không đủ sống, đó là tin cần biết sớm. Lúc này phải nhìn vô giá và chi phí, bằng cách tính [lợi nhuận một bộ móng](lesson:loi-nhuan-mot-bo-mong). Lấy thêm tiền trong ví chỉ giúp được tới ngày trả tiền nhà kế tiếp." },
      ],
    },
    {
      id: "chia-tien-bon-phan",
      title: "Tiền vô tiệm, chia sẵn bốn phần",
      blocks: [
        { p: "Tách tài khoản xong, chị Thu chia tiền ngay khi tiền vô. Phần nào có việc của phần đó, nên tới ngày trả tiền nhà không còn phải gom góp." },
        { img: { src: img("chia-tien-bon-phan"), w: 900, h: 980, alt: "Khung hình video “Chia 4 phần”: mặt bằng và điện nước trả đúng hạn, công thợ kể cả lương của mình, vật tư mua theo danh sách, để dành cho tháng vắng", caption: "Bốn phần, và lương của chủ nằm chung với công thợ." } },
        { p: "Dưới đây là ví dụ cho một tuần thu 20 triệu. Bạn thay bằng số thật của tiệm mình, lấy từ hóa đơn tháng trước:" },
        {
          table: {
            head: ["Phần", "Số tiền ví dụ", "Dùng để"],
            rows: [
              ["Mặt bằng, điện nước", "5 triệu", "Trả đúng hạn, bốn tuần được 20 triệu"],
              ["Công thợ", "10 triệu", "Lương thợ và lương của bạn"],
              ["Vật tư", "2 triệu", "Mua theo danh sách, hết phần thì đợi tuần sau"],
              ["Để dành", "3 triệu", "Tháng vắng, sửa máy, và tiền thuế"],
            ],
          },
        },
        { p: "Trong phần để dành, tiền thuế nên có chỗ riêng, vì đó là tiền sẽ phải trả. Bài [chuẩn bị thuế cho tiệm nail](lesson:thue-tiem-nail-chuan-bi) nói kỹ chuyện này. Còn để dành bao nhiêu cho tháng vắng thì bạn xem bài [tháng đông, tháng vắng](lesson:thang-dong-thang-vang)." },
        { p: "Muốn biết mỗi tuần tiệm thu bao nhiêu và từng thợ mang về bao nhiêu, bạn xem mục [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) trên VaraaAi rồi so với số tiền đã vô tài khoản. Hai số lệch nhau thì tìm ngay trong tuần, để lâu khó nhớ." },
      ],
    },
    {
      id: "lo-lay-tien-tiem",
      title: "Tháng đầu lỡ lấy tiền tiệm thì làm sao?",
      blocks: [
        { p: "Chị Thu cũng lỡ lấy hai lần trong tháng đầu. Chị không bỏ cuộc, cũng không giấu. Chị ghi lại rồi trả vô." },
        { img: { src: img("lo-lay-hai-lan"), w: 900, h: 980, alt: "Khung hình video “Lỡ lấy 2 lần”: ghi lại, trả vô", caption: "Lỡ thì ghi, rồi trả lại cho tiệm." } },
        { p: "Mẫu ghi chỉ cần bốn cột. Ví dụ lấy hai lần, tổng cộng 800 nghìn:" },
        {
          table: {
            head: ["Ngày", "Lấy bao nhiêu", "Vì sao", "Trả lại"],
            rows: [
              ["Mùng 6", "300 nghìn", "Đi chợ quên thẻ nhà", "Trừ vô lương ngày 30"],
              ["Ngày 17", "500 nghìn", "Sửa xe", "Trừ vô lương ngày 30"],
            ],
          },
        },
        { p: "Tới ngày lãnh lương, thay vì chuyển 7 triệu thì chuyển 6 triệu 200 nghìn. Vậy là hết nợ. Nếu tháng nào bạn cũng lấy thêm cỡ đó, có lẽ lương đặt thấp quá so với việc nhà, hoặc việc nhà cần ngồi tính lại. Cột “Vì sao” sẽ cho bạn biết." },
        { note: "Nhà có hai vợ chồng thì nói với nhau một câu cho rõ: “Từ tháng này em lãnh lương ngày 30, việc nhà mình xài số đó. Thiếu thì hai đứa tính, đừng lấy tiền trong tiệm nha.” Một người tách mà người kia vẫn mở ngăn kéo thì không tách được.", kind: "tip", title: "Nói trước với người nhà" },
        { p: "Ba tháng sau, chị Thu nhìn tài khoản là biết tiệm lời bao nhiêu. Tiền nhà đã trả, lương đã trả, vật tư đã mua, thì phần còn lại là của tiệm. Con số đó trả lời được những câu lớn hơn: có nên thay ghế, có nên thêm thợ." },
      ],
    },
  ],
  howTo: {
    title: "Tách tiền tiệm và tiền nhà trong tháng này",
    id: "cac-buoc-tach-tien",
    after: "lo-lay-tien-tiem",
    lead: "Làm theo thứ tự, bước sau dựa vào bước trước.",
    steps: [
      { name: "Ghi bảy ngày", text: "Mỗi lần lấy tiền tiệm lo việc nhà thì ghi một dòng, hết tuần cộng lại." },
      { name: "Mở tài khoản riêng", text: "Hỏi ngân hàng loại tài khoản hợp với cách bạn đăng ký kinh doanh, rồi đổi số tài khoản dán ở quầy." },
      { name: "Chọn lương và ngày lãnh", text: "Dựa vào tháng thấp nhất trong ba tháng gần đây. Đặt lệnh chuyển tiền tự động nếu ngân hàng có." },
      { name: "Chia tiền mỗi tuần", text: "Chọn một buổi cố định, chia tiền vô bốn phần theo hóa đơn thật." },
      { name: "Xem lại sau ba tháng", text: "Coi tài khoản còn bao nhiêu sau khi trả hết, rồi chỉnh lương và phần để dành." },
    ],
  },
  faq: [
    { q: "Tiệm nhỏ một mình làm có cần tách tiền không?", a: "Có, và làm một mình lại dễ tách vì chỉ có bạn cầm tiền. Một tài khoản cho tiệm, một cho nhà, một ngày lãnh lương là đủ để biết tiệm có nuôi nổi mình không." },
    { q: "Khách trả tiền mặt thì tách thế nào?", a: "Để tiền tiệm trong hộp riêng có khóa, cuối ngày đếm và ghi lại, rồi nộp vô tài khoản tiệm theo ngày cố định. Đừng bỏ tiền đó vô ví cá nhân, dù chỉ để qua đêm." },
    { q: "Tháng vắng không đủ trả lương cho mình thì sao?", a: "Lấy từ phần để dành, vì nó được lập ra cho lúc này. Nếu nhiều tháng liền vẫn không đủ, bạn cần xem lại giá, chi phí và số khách, đừng chỉ giảm lương mình mãi." },
    { q: "Lương của chủ tiệm có phải đóng thuế không?", a: "Tùy nước và loại hình kinh doanh, nên bài này không trả lời thay được. Bạn hỏi cơ quan thuế hoặc kế toán xem khoản chuyển cho mình phải ghi và khai ra sao." },
    { q: "Bao lâu thì thấy rõ tiệm lời hay lỗ?", a: "Trong câu chuyện là ba tháng. Tháng đầu thường còn lẫn lộn, qua vài lần trả tiền nhà và lãnh lương thì con số mới đáng tin." },
  ],
  related: ["thang-dong-thang-vang", "loi-nhuan-mot-bo-mong", "thue-tiem-nail-chuan-bi", "doanh-thu-nhan-vien"],
};

export default article;
