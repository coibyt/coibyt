import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/combo-van-co-loi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-tinh-gia-combo-tiem-nail-toc",
  lesson: "combo-van-co-loi",
  category: "marketing",
  title: "Cách tính giá combo ở tiệm nail tóc: bớt cho khách mà tiệm vẫn còn lời",
  metaTitle: "Cách tính giá combo tiệm nail tóc để vẫn còn lời",
  metaDescription:
    "Cách tính giá combo gội sấy và sơn gel: giảm 20% chỉ còn 64 nghìn, bớt 30 nghìn thì còn 120 nghìn. Có công thức, giờ nên bán và bảng kiểm tra mỗi tháng.",
  keyword: "cách tính giá combo",
  keywords: ["combo tiệm nail", "combo gội sấy và sơn gel", "giảm giá combo salon", "khuyến mãi giờ vắng tiệm nail", "tính lời combo dịch vụ"],
  excerpt: "Vy muốn giảm 20% cho gội sấy và sơn gel. Chị Thu bấm máy tính trước, rồi làm một combo khác: khách vẫn được bớt, tiệm còn gần gấp đôi.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-combo-van-co-loi"),
    alt: "Tranh minh họa: bên trái chủ tiệm cầm máy tính bấm số, bên phải hai cô thợ cười với nhau bên ly trà sữa",
  },
  takeaways: [
    "Giảm 20% giá bán, trong ví dụ này, làm **phần còn lại mất hơn một nửa**: từ 150 nghìn xuống 64 nghìn.",
    "Tính số tiền bớt từ **phần còn lại**, đừng tính theo phần trăm giá.",
    "Ghép hai món **làm được cùng lúc** để ghế trống sớm hơn.",
    "Chỉ bán vào **giờ vắng**, ví dụ thứ Ba tới thứ Năm, trước 3 giờ chiều.",
    "Mỗi tháng tính lại một lần. Combo không có lời thì bỏ.",
  ],
  intro: [
    "Cách tính giá combo nhiều tiệm hay dùng là cộng giá hai món rồi trừ hai mươi phần trăm. Vy cũng nghĩ vậy: “Gội sấy với sơn gel, mình giảm hai mươi phần trăm nha chị!” Nghe thì vui. Chị Thu gật gù, rồi lấy máy tính ra bấm trước đã.",
    "Bài viết này đi cùng bài học video “Combo gội sấy và sơn gel: bớt bao nhiêu thì còn lời?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ và chưa tính thuế. Phần công thức, cách tính theo giờ ghế và bảng kiểm tra cuối tháng là phần viết thêm.",
  ],
  sections: [
    {
      id: "ban-tung-mon",
      title: "Bán từng món thì tiệm còn bao nhiêu?",
      blocks: [
        { img: { src: img("bang-gia-tung-mon"), w: 900, h: 980, alt: "Khung hình video “Bán từng món”: gội và sấy 45 phút 180K, sơn gel 40 phút 250K, cộng lại 430K, chưa tính thuế, ghi chú ví dụ minh họa", caption: "Bắt đầu từ giá thường, chưa bớt đồng nào." } },
        { p: "Gội sấy 180 nghìn, sơn gel 250 nghìn, cộng lại 430 nghìn. Chi phí của hai món là 280 nghìn: đồ dùng, tiền công, phần tiền nhà. Vậy tiệm còn 150 nghìn." },
        { p: "Con số 150 nghìn này mới là chỗ để bạn bớt cho khách. 280 nghìn kia phải trả dù khách mua kiểu gì: chai dầu gội không rẻ đi, thợ vẫn làm đủ giờ. Chưa biết chi phí từng món thì tính cái đó trước, theo cách trong bài [giá ở tiệm mới](lesson:gia-tiem-moi) hoặc bài [lời bao nhiêu một bộ móng](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "giam-20-phan-tram",
      title: "Giảm 20%: khách bớt một phần năm, tiệm mất hơn một nửa",
      blocks: [
        { img: { src: img("tiem-con-lai-so-sanh"), w: 900, h: 980, alt: "Khung hình video “Tiệm còn lại”: thanh bán từng món 150K dài hơn hẳn thanh giảm 20% còn 64K, ghi chú ví dụ minh họa", caption: "Cùng công việc đó, phần của tiệm ngắn đi hơn một nửa." } },
        { p: "Hai mươi phần trăm của 430 nghìn là 86 nghìn. Khách trả 344 nghìn, trừ chi phí 280 nghìn, tiệm còn 64 nghìn. Khách thấy mình được bớt một phần năm. Tiệm thì mất 86 trên 150 nghìn, tức hơn một nửa phần của mình." },
        { p: "Đặt ba cách bán cạnh nhau sẽ thấy rõ. Cột cuối là số combo phải bán để được bằng mười khách mua giá thường, tức 1 triệu 500 nghìn:" },
        {
          table: {
            head: ["Cách bán", "Khách trả", "Tiệm còn", "Phải bán mấy lần để còn 1,5 triệu"],
            rows: [
              ["Bán từng món", "430 nghìn", "150 nghìn", "10"],
              ["Combo bớt 30 nghìn", "400 nghìn", "120 nghìn", "13"],
              ["Combo giảm 20%", "344 nghìn", "64 nghìn", "24"],
            ],
          },
        },
        { p: "Hai mươi bốn so với mười. Thêm mười bốn khách là thêm mười bốn lần gội, sấy, sơn, dọn, trong khi tiền cuối tháng vẫn vậy. Nếu bạn đang nghĩ tới mức giảm sâu hơn nữa thì đọc bài [giảm giá 50% có lời không](lesson:giam-gia-50-co-loi) trước khi treo bảng." },
      ],
    },
    {
      id: "bot-tu-phan-con-lai",
      title: "Việc 1: bớt từ phần còn lại",
      blocks: [
        { img: { src: img("combo-bot-tu-phan-con-lai"), w: 900, h: 980, alt: "Khung hình video “Bớt từ phần còn lại”: combo 400K, tiệm còn 120K", caption: "Bớt 30 nghìn, giá tròn, dễ nhớ." } },
        { p: "Chị Thu nhìn vào 150 nghìn rồi hỏi: mình muốn giữ lại ít nhất bao nhiêu? Chị bớt 30 nghìn. Combo thành 400 nghìn, tiệm còn 120 nghìn. Giá lại tròn, khách nghe một lần là nhớ." },
        { p: "Bạn làm y như vậy với tiệm mình, chỉ một phép trừ: **số tiền bớt được nhiều nhất = giá hai món − chi phí hai món − số tiền bạn muốn giữ**. Ví dụ bạn muốn giữ ít nhất 100 nghìn thì 430 − 280 − 100 = 50 nghìn. Bớt tới 50 là hết, hơn nữa thì thôi." },
        { p: "Khi quảng cáo, nói số tiền thay vì phần trăm. “Gội sấy và sơn gel 400 nghìn, bớt 30 nghìn” thì khách hiểu ngay và không so với bảng “giảm 20%” của tiệm bên cạnh." },
      ],
    },
    {
      id: "lam-cung-luc",
      title: "Việc 2: ghép hai món làm được cùng lúc",
      blocks: [
        { p: "Làm lần lượt thì gội sấy 45 phút, sơn gel 40 phút, khách ngồi 85 phút. Nếu thợ tóc lo tóc trong lúc thợ nail lo tay, khách về sớm hơn và ghế trống sớm hơn. Giả sử tiệm bạn làm chung hết 50 phút, thử tính theo giờ ghế:" },
        {
          table: {
            head: ["Cách làm", "Thời gian", "Tiệm còn", "Tính ra một giờ ghế"],
            rows: [
              ["Từng món, lần lượt", "85 phút", "150 nghìn", "Khoảng 106 nghìn"],
              ["Combo làm cùng lúc", "50 phút", "120 nghìn", "144 nghìn"],
            ],
          },
        },
        { p: "Bớt 30 nghìn mà một giờ ghế lại còn nhiều hơn. Nhưng con số đó chỉ đúng khi có khách kế ngồi vào ghế. Tiền công thì không giảm, vì vẫn là hai người thợ làm đủ việc của mình." },
        { p: "Không phải hai món nào cũng hợp nhau. Máy sấy thổi tóc và bụi vào lớp gel chưa khô là hỏng bộ móng, vậy nên bàn trước ai làm khúc nào. Thứ tự làm chung có ở bài [làm tóc và móng cùng buổi](lesson:lam-toc-va-mong-cung-buoi). Hai món mà một người làm hết, như sơn tay rồi sơn chân, thì ghép lại không tiết kiệm được bao nhiêu thời gian, nên bớt ít thôi." },
      ],
    },
    {
      id: "gio-vang",
      title: "Việc 3 và 4: bán giờ vắng, mỗi tháng tính lại",
      blocks: [
        { img: { src: img("ban-vao-gio-vang"), w: 900, h: 980, alt: "Khung hình video “Bán vào giờ vắng”: thứ Ba tới thứ Năm, trước 3 giờ", caption: "Chiều thứ Bảy đã kín khách thì không cần combo." } },
        { p: "Sáng thứ Tư ghế trống, một combo để lại 120 nghìn tốt hơn là không có gì. Chiều thứ Bảy thì khác. Ghế đó vốn có người trả đủ giá, bán combo vào là tự lấy đi 30 nghìn của mình. Chị Thu chỉ bán thứ Ba tới thứ Năm, trước 3 giờ chiều." },
        { p: "Trên VaraaAi, bạn có thể thêm combo thành một dòng riêng trong [dịch vụ](lesson:dich-vu), có giá và số phút của nó, rồi ghi khung giờ ngay trong tên: “Combo gội sấy + sơn gel, thứ Ba tới thứ Năm trước 3 giờ”. Khách đọc là biết, người đứng quầy cũng khỏi giải thích." },
        { p: "Cuối tháng, ngồi lại với bốn câu hỏi. Lấy ví dụ tháng này bán 20 combo:" },
        {
          table: {
            head: ["Câu hỏi", "Ví dụ", "Bạn làm gì"],
            rows: [
              ["Combo để lại bao nhiêu?", "20 × 120 = 2 triệu 400 nghìn", "Ghi lại để so với tháng sau"],
              ["Bao nhiêu người vốn vẫn mua cả hai món?", "8 người, vậy đã bớt 8 × 30 = 240 nghìn cho khách sẵn có", "Nếu gần như ai cũng vậy thì combo không giúp gì"],
              ["Chi phí có tăng không?", "Đồ dùng lên 20 nghìn, còn 100 nghìn một combo", "Sửa giá hoặc sửa cách ghép"],
              ["Có lấn vào giờ đông không?", "5 combo rơi vào chiều thứ Bảy", "Nhắc lại khung giờ với cả nhóm"],
            ],
          },
        },
        { p: "Combo nào không có lời thì bỏ, đừng tiếc. Khách hỏi thì nói thật: “Dạ combo đó hết rồi chị, giờ bên em có combo khác hợp giờ sáng.”" },
        { note: "“Chị ơi, ngày mai em có combo gội sấy với sơn gel, 400 nghìn, hai người làm một lượt nên chị ngồi không lâu. Mua riêng là 430. Chị muốn em giữ 10 giờ hay 1 giờ?”", kind: "tip", title: "Câu mời cho người đứng quầy" },
        { p: "Khách không cần cả hai món thì thôi, đừng ép. Cách mời nhẹ nhàng có ở bài [mời khách làm thêm mà không bị ghét](lesson:moi-them-dich-vu)." },
      ],
    },
  ],
  howTo: {
    title: "Làm một combo có lời trong hai mươi phút",
    id: "lam-mot-combo",
    after: "gio-vang",
    lead: "Lấy giấy, máy tính và bảng giá của tiệm.",
    steps: [
      { name: "Chọn hai món", text: "Hai món khách hay làm chung, và hai người thợ làm được cùng lúc." },
      { name: "Cộng giá và cộng chi phí", text: "Giá trừ chi phí ra phần còn lại. Trong ví dụ là 430 trừ 280, còn 150 nghìn." },
      { name: "Đặt mức muốn giữ", text: "Viết số tiền ít nhất tiệm phải còn sau mỗi combo. Phần dư mới là phần bớt cho khách." },
      { name: "Chọn khung giờ", text: "Mở lịch bốn tuần qua, tìm những buổi hay trống. Chỉ bán vào các buổi đó." },
      { name: "Hẹn ngày xem lại", text: "Ghi vào lịch một ngày cuối tháng. Tới ngày đó tính lại, giữ hay bỏ." },
    ],
  },
  faq: [
    { q: "Combo nên giảm bao nhiêu phần trăm?", a: "Đừng bắt đầu bằng phần trăm. Lấy giá hai món trừ chi phí, trừ số tiền bạn muốn giữ, phần còn dư là mức bớt nhiều nhất. Trong ví dụ, chị Thu bớt 30 nghìn trên 430 nghìn, khoảng 7 phần trăm." },
    { q: "Vì sao giảm 20% mà tiệm mất hơn một nửa?", a: "Vì chi phí không giảm theo giá. Khách bớt được 86 nghìn, và cả 86 nghìn đó lấy từ 150 nghìn phần của tiệm, nên chỉ còn 64 nghìn." },
    { q: "Hai món nào hợp để làm combo?", a: "Hai món làm được cùng lúc bởi hai người, như gội sấy và làm tay. Khách ngồi ít hơn, ghế trống sớm hơn. Nhớ bàn thứ tự để máy sấy không thổi bụi vào gel chưa khô." },
    { q: "Có nên bán combo vào cuối tuần không?", a: "Nếu cuối tuần tiệm đã kín thì không cần. Combo hợp với giờ trống. Tiệm bạn vắng lúc nào thì bán lúc đó, không nhất thiết là thứ Ba tới thứ Năm." },
    { q: "Khách mua combo rồi đòi bỏ một món thì tính sao?", a: "Tính món còn lại theo giá thường, và nói trước điều này lúc khách đặt. Ghi một dòng trong phần mô tả combo: giá này dành cho hai món làm cùng buổi." },
  ],
  related: ["giam-gia-50-co-loi", "moi-them-dich-vu", "gia-tiem-moi", "lam-toc-va-mong-cung-buoi"],
};

export default article;
