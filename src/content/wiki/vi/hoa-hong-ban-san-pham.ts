import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-hong-ban-san-pham/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chia-hoa-hong-ban-san-pham-trong-tiem",
  lesson: "hoa-hong-ban-san-pham",
  category: "salon",
  title: "Chia hoa hồng bán sản phẩm trong tiệm: tính từ một chai dầu gội và bốn luật dễ nhớ",
  metaTitle: "Chia hoa hồng bán sản phẩm trong tiệm sao cho công bằng",
  metaDescription:
    "Chia hoa hồng bán sản phẩm sao cho thợ khỏi giành nhau: tính một chai dầu gội 300 nghìn, bốn luật dễ nhớ, bảng thử mức phần trăm và mẫu sổ ghi cuối tháng.",
  keyword: "chia hoa hồng bán sản phẩm",
  keywords: ["hoa hồng cho thợ salon", "bán dầu gội trong tiệm tóc", "cách tính hoa hồng 10 phần trăm", "bán sản phẩm tại tiệm nail", "chia hoa hồng cho hai người"],
  excerpt: "Tuấn nói em bán hết mà. Hân nói em tư vấn trước chứ. Chị Thu lấy một chai dầu gội ra tính cho cả nhóm coi, rồi đặt bốn luật.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-hoa-hong-ban-san-pham"),
    alt: "Tranh minh họa: bên trái thợ tóc cho khách xem chai dầu gội trơn cạnh kệ nhỏ, bên phải chủ tiệm cầm máy tính",
  },
  takeaways: [
    "Tính **một chai** trước mặt cả nhóm: bán 300, nhập 180, hoa hồng 30, tiệm còn 90 nghìn, chưa tính thuế.",
    "Hoa hồng tính theo **phần trăm giá bán** để ai cũng tự tính được.",
    "**Ai tư vấn, người đó hưởng.** Hai người cùng tư vấn thì chia đôi, nói liền trong ngày.",
    "Khách trả hàng thì hoa hồng đó trừ lại.",
    "Khách không cần thì **đừng mời ép**. Mất khách quen tốn hơn một chai dầu gội.",
  ],
  intro: [
    "Chia hoa hồng bán sản phẩm không rõ thì bán được hàng lại sinh chuyện. Tiệm hai của chị Thu có thêm kệ dầu gội, tuần đầu bán được mười chai. Tuấn nói: “Em bán hết mà.” Hân nói: “Em tư vấn trước chứ.” Chị Thu lấy một chai ra, tính cho cả nhóm coi.",
    "Bài viết này đi cùng bài học video “Thợ bán sản phẩm: chia hoa hồng sao cho công bằng?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, giá là ví dụ và chưa tính thuế. Bảng thử các mức phần trăm, mẫu sổ ghi và câu tư vấn là phần viết thêm.",
  ],
  sections: [
    {
      id: "tinh-mot-chai",
      title: "Tính một chai cho cả nhóm cùng thấy",
      blocks: [
        { img: { src: img("tinh-mot-chai-dau-goi"), w: 900, h: 980, alt: "Khung hình video “1 chai dầu gội”: giá bán 300K, tiền nhập 180K, hoa hồng 10% giá bán 30K, tiệm còn 90K chưa tính thuế; ghi chú ví dụ minh họa", caption: "Thợ thấy số thật thì hiểu vì sao là ba mươi nghìn." } },
        { p: "Nhiều thợ nghĩ chai ba trăm nghìn thì tiệm lời ba trăm. Cộng trừ ra giấy là hết hiểu lầm:" },
        {
          table: {
            head: ["Khoản", "Số tiền", "Còn lại"],
            rows: [
              ["Khách trả", "300 nghìn", "300 nghìn"],
              ["Trả tiền nhập cho hãng", "180 nghìn", "120 nghìn"],
              ["Hoa hồng 10 phần trăm giá bán", "30 nghìn", "90 nghìn"],
            ],
          },
        },
        { p: "Chín mươi nghìn đó chưa tính thuế, và còn phải gánh chai bể, chai hết hạn, tiền kệ, phí quẹt thẻ. Nếu nơi bạn ở tính thêm bảo hiểm trên hoa hồng thì số còn lại ít hơn nữa." },
      ],
    },
    {
      id: "bao-nhieu-phan-tram",
      title: "Nên để hoa hồng bao nhiêu phần trăm?",
      blocks: [
        { p: "Mười phần trăm là con số của chị Thu, bạn không cần chép theo. Thử vài mức với cùng một chai rồi nhìn xem mình chịu được mức nào:" },
        {
          table: {
            head: ["Hoa hồng", "Thợ nhận một chai", "Tiệm còn một chai", "Bán 32 chai tiệm còn"],
            rows: [
              ["5%", "15 nghìn", "105 nghìn", "3 triệu 360 nghìn"],
              ["10%", "30 nghìn", "90 nghìn", "2 triệu 880 nghìn"],
              ["15%", "45 nghìn", "75 nghìn", "2 triệu 400 nghìn"],
              ["20%", "60 nghìn", "60 nghìn", "1 triệu 920 nghìn"],
            ],
          },
        },
        { p: "Tiền nhập khác thì kết quả khác hẳn. Món nào nhập tới 240 nghìn mà bán 300 thì trả 20 phần trăm là tiệm không còn đồng nào. Nên xem từng loại hàng, rồi chọn một mức chung mà loại nào cũng chịu nổi." },
        { p: "Coi chừng lúc giảm giá. Bán chai này bớt 20 phần trăm còn 240 nghìn, hoa hồng 24, tiền nhập vẫn 180, tiệm còn 36 nghìn thay vì 90." },
      ],
    },
    {
      id: "ai-tu-van",
      title: "Ai được hưởng: người tư vấn hay người thu tiền?",
      blocks: [
        { img: { src: img("ai-tu-van-nay-huong"), w: 900, h: 980, alt: "Khung hình video luật hai: “Ai tư vấn, nấy hưởng. Không tính người thu tiền”", caption: "Người đứng quầy chỉ bấm máy, không phải người bán." } },
        { p: "Tiệm chị Thu có bốn luật, đọc một phút là xong:" },
        {
          ol: [
            "**Hoa hồng dựa trên giá bán.** Tính trên lời thì thợ phải tin số của chủ. Tính trên giá bán thì ai cũng tự nhân được.",
            "**Ai tư vấn, người đó hưởng.** Người đứng quầy thu tiền không tính là người bán.",
            "**Hai người cùng tư vấn thì chia đôi.** Mỗi người 15 nghìn một chai. Nói liền trong ngày.",
            "**Khách trả hàng thì hoa hồng đó trừ lại.** Vì chai đó coi như chưa bán.",
          ],
        },
        { p: "Vậy mười chai tuần đầu thì sao? Lúc đó chưa có luật. Cách êm nhất là chia đôi cả mười chai: 10 nhân 30 là 300 nghìn, mỗi người 150. Rồi từ hôm sau làm theo luật mới, đừng lật lại chuyện cũ." },
      ],
    },
    {
      id: "hai-nguoi",
      title: "Hai người cùng tư vấn: nói liền, đừng để cuối tháng",
      blocks: [
        { img: { src: img("hai-nguoi-chia-doi"), w: 900, h: 980, alt: "Khung hình video luật ba: “Hai người thì chia đôi. Nói liền trong ngày”", caption: "Để ba tuần sau thì chẳng ai nhớ đúng." } },
        { p: "Hân nói với khách là tóc nhuộm nên dùng loại dầu gội dịu. Một tiếng sau Tuấn lấy chai xuống cho khách ngửi. Cả hai đều góp phần. Nếu ghi ngay lúc khách mua thì mất mười giây. Để tới cuối tháng thì mỗi người nhớ một kiểu." },
        { p: "Đặt một cuốn sổ hoặc một bảng tính ở quầy, mỗi chai một dòng:" },
        {
          table: {
            head: ["Ngày", "Món", "Giá bán", "Ai tư vấn", "Hoa hồng"],
            rows: [
              ["3/3", "Dầu gội", "300 nghìn", "Tuấn", "30 nghìn"],
              ["3/3", "Dầu gội", "300 nghìn", "Tuấn và Hân", "15 và 15 nghìn"],
              ["5/3", "Dầu gội, khách trả lại", "Trừ 300 nghìn", "Tuấn", "Trừ 30 nghìn"],
            ],
          },
        },
        { p: "Dòng thứ ba ghi số trừ, đừng xóa dòng cũ. Có đủ dòng thì cuối tháng đọc lại mới khớp. Nếu khách trả hàng khi tháng trước đã trả lương rồi, hỏi kế toán xem được điều chỉnh thế nào, vì hoa hồng cũng là tiền lương." },
        { p: "Chai dầu gội bán cho khách và chai dùng ở bồn gội nên để riêng. Hàng dùng trong tiệm theo dõi ở [kho hàng](lesson:kho-hang), hàng bán cho khách thì có phần [sản phẩm và đơn hàng](lesson:san-pham-don-hang) trên VaraaAi." },
      ],
    },
    {
      id: "dung-moi-ep",
      title: "Điều chị Thu dặn kỹ nhất: đừng mời ép",
      blocks: [
        { p: "Có hoa hồng thì dễ quá tay. Khách tới cắt tóc mà nghe ba lần về dầu gội thì lần sau họ ngại tới. Chị Thu dặn: khách không cần thì đừng mời. Khi khách hỏi, hoặc khi thợ thấy có lý do thật, thì nói một lần." },
        { note: "“Tóc chị mới nhuộm, em hay dùng loại này vì nó dịu. Ở nhà chị đang xài loại gì? Nếu còn thì chị xài hết đã, khỏi mua thêm.”", kind: "tip", title: "Tư vấn mà không ép" },
        { p: "Câu cuối nghe như mất một lần bán. Nhưng khách nhớ là tiệm nói thật. Ai thấy ngại khi mở lời thì đọc thêm bài [mời thêm dịch vụ](lesson:moi-them-dich-vu)." },
        { p: "Chủ tiệm cũng đừng đặt chỉ tiêu bao nhiêu chai một tuần. Có chỉ tiêu là có người bán cho đủ số. Và đừng để thợ nói quá về công dụng. Khách có da đầu đau, ngứa hay rụng tóc nhiều thì khuyên đi khám, đừng bán dầu gội." },
      ],
    },
    {
      id: "cuoi-thang",
      title: "Cuối tháng: đọc sổ chung",
      blocks: [
        { img: { src: img("hoa-hong-cuoi-thang"), w: 900, h: 980, alt: "Khung hình video “Hoa hồng cuối tháng”: Tuấn 20 chai nhân 30K là 600K, Hân 12 chai nhân 30K là 360K; ghi chú ví dụ minh họa", caption: "Số nào cũng nhân ra được, không ai phải hỏi lại." } },
        { p: "Tuấn 20 chai, 20 nhân 30 là 600 nghìn. Hân 12 chai, 360 nghìn. Cả tiệm bán 32 chai, trả hoa hồng 960 nghìn, còn lại 32 nhân 90 là 2 triệu 880 nghìn, chưa tính thuế." },
        { p: "Đọc số thì đọc chung, còn khen thì đừng chỉ khen người bán nhiều. Tuấn gội đầu cho khách nên dễ nói chuyện dầu gội hơn Hân. Người làm móng thì hợp với kem tay, dầu dưỡng viền." },
        { note: "Hoa hồng là một phần tiền lương. Thuế, bảo hiểm và luật lao động mỗi nước một khác. Viết luật chia ra giấy, đưa vào thỏa thuận làm việc và hỏi kế toán trước khi trả tháng đầu.", kind: "warn", title: "Giấy tờ cho rõ" },
        { p: "Cách trả lương phần dịch vụ là chuyện khác, có ở bài [lương, ăn chia hay thuê ghế](lesson:luong-an-chia-thue-ghe)." },
      ],
    },
  ],
  howTo: {
    title: "Đặt luật hoa hồng trong một buổi họp",
    id: "dat-luat-hoa-hong",
    after: "cuoi-thang",
    lead: "Cần một chai hàng, một tờ giấy và nửa tiếng.",
    steps: [
      { name: "Tính một chai", text: "Viết giá bán, tiền nhập, hoa hồng và phần tiệm còn cho cả nhóm xem." },
      { name: "Chọn một mức phần trăm", text: "Thử với món lời ít nhất. Món đó chịu được thì món khác cũng chịu được." },
      { name: "Đọc bốn luật", text: "Tính trên giá bán, ai tư vấn nấy hưởng, hai người chia đôi, trả hàng thì trừ lại." },
      { name: "Để sổ ở quầy", text: "Mỗi chai một dòng, ghi ngay lúc khách mua." },
      { name: "Hỏi kế toán rồi viết ra giấy", text: "Kiểm tra thuế và luật lao động, ghi vào thỏa thuận, cả hai bên giữ một bản." },
    ],
  },
  faq: [
    { q: "Hoa hồng bán sản phẩm trong salon bao nhiêu là vừa?", a: "Bài này không đưa ra mức chuẩn. Chị Thu lấy 10 phần trăm giá bán làm ví dụ. Bạn thử mức của mình với món có tiền nhập cao nhất, xem sau thuế tiệm còn gì không." },
    { q: "Tính hoa hồng trên giá bán hay trên tiền lời?", a: "Trên giá bán thì thợ tự tính được, đỡ thắc mắc. Trên tiền lời thì an toàn hơn cho tiệm khi có món lời mỏng, nhưng bạn phải cho thợ xem tiền nhập." },
    { q: "Người đứng quầy có được hoa hồng không?", a: "Theo luật của chị Thu thì không, nếu chỉ thu tiền. Nếu chính người đó tư vấn cho khách thì được hưởng như mọi người." },
    { q: "Khách trả hàng thì hoa hồng tính sao?", a: "Trừ lại phần của chai đó. Ghi một dòng trừ trong sổ. Nếu đã trả lương rồi thì hỏi kế toán trước khi điều chỉnh, vì luật mỗi nơi một khác." },
    { q: "Thợ ngại bán hàng thì có ép không?", a: "Đừng ép. Có người giỏi tay nghề mà không thích mời. Họ chỉ cần trả lời đúng khi khách hỏi, vậy là đủ." },
  ],
  related: ["moi-them-dich-vu", "luong-an-chia-thue-ghe", "san-pham-don-hang", "combo-van-co-loi"],
};

export default article;
