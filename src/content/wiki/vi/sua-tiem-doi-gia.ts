import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/sua-tiem-doi-gia/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "sua-tiem-nail-khong-doi-gia",
  lesson: "sua-tiem-doi-gia",
  category: "salon",
  title: "Sửa tiệm nail hay bị đội giá: bốn luật giữ tiền và thứ tự việc nên làm trước",
  metaTitle: "Sửa tiệm nail không đội giá: 4 luật và thứ tự làm",
  metaDescription:
    "Sửa tiệm nail báo 80 triệu rồi thành 110 triệu? Bốn luật giữ tiền: báo giá từng món, duyệt việc thêm, trả theo phần, để riêng 10%, kèm bảng mẫu để dùng.",
  keyword: "sửa tiệm nail",
  keywords: ["chi phí sửa tiệm nail", "báo giá sửa tiệm", "trang trí tiệm nail", "sửa tiệm bị đội giá", "làm việc với thợ xây"],
  excerpt: "Anh thợ xây nói khoảng 80 triệu, hai tuần sau thành 110 triệu mà chưa xong. Chị Thu dừng một ngày, đặt bốn luật, rồi xếp lại việc nào làm trước.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-sua-tiem-doi-gia"),
    alt: "Tranh minh họa: bên trái chủ tiệm cầm tờ giấy nói chuyện với thợ xây đội mũ vàng, bên phải chủ tiệm ngồi trước bàn đầy hóa đơn",
  },
  takeaways: [
    "Giá “khoảng” thì chưa phải báo giá. Xin **giá từng món**, viết ra giấy.",
    "Muốn thêm gì, nghe giá trước, **gật đầu rồi mới làm**.",
    "Trả tiền **theo phần việc đã xong**, giữ lại phần cuối tới lúc xem lại hết lỗi.",
    "Để riêng một khoản cho chuyện bất ngờ. Chị Thu để 10 phần trăm.",
    "Điện nước làm trước, sơn và gương làm sau, kệ trang trí chờ có khách.",
  ],
  intro: [
    "Sửa tiệm nail dễ vượt tiền nhất ở những chỗ nhỏ: thêm cái ổ điện, thêm tấm gương, thêm cái kệ. Anh thợ xây của chị Thu nói “khoảng tám mươi triệu thôi chị”. Hai tuần sau thành một trăm mười triệu, mà tiệm vẫn chưa xong.",
    "Bài viết này đi cùng bài học video “Sửa tiệm đội giá: 4 luật để không vượt tiền” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu là nhân vật minh họa, các con số là ví dụ. Bảng báo giá mẫu, tin nhắn duyệt việc thêm và danh sách xem lại lúc nhận tiệm là phần viết thêm.",
  ],
  sections: [
    {
      id: "tien-tang-tu-dau",
      title: "80 triệu thành 110 triệu: tiền tăng từ đâu ra?",
      blocks: [
        { img: { src: img("tien-sua-tang-len"), w: 900, h: 980, alt: "Khung hình video: “80 thành 110 triệu mà chưa xong”, ghi chú ví dụ minh họa", caption: "Hai tuần, thêm 30 triệu." } },
        { p: "Chị Thu không gọi món nào lớn. Chị chỉ nói “anh làm thêm giùm em cái này” mỗi ngày một lần. Anh thợ cũng không lừa chị, vì chị nhờ thì anh làm. Chỗ hở là không ai nói giá lúc nhờ, nên tới cuối tuần cộng lại mới giật mình." },
        { p: "Thử chia 30 triệu tăng thêm đó ra cho dễ thấy. Các dòng dưới là số chúng tôi đặt ra để làm ví dụ:" },
        {
          table: {
            head: ["Món thêm", "Cách tính", "Số tiền"],
            rows: [
              ["Bốn ổ điện", "4 × 1,5 triệu", "6 triệu"],
              ["Ba tấm gương có đèn", "3 × 3 triệu", "9 triệu"],
              ["Kệ gỗ trang trí", "Trọn bộ", "15 triệu"],
              ["Cộng lại", "6 + 9 + 15", "30 triệu"],
            ],
          },
        },
        { p: "Nhìn từng dòng thì dòng nào cũng nghe được. Cộng lại thì bằng hơn một phần ba số tiền ban đầu. Nếu chị biết con số 30 triệu từ đầu, chắc chị đã để cái kệ lại." },
      ],
    },
    {
      id: "bao-gia-tung-mon",
      title: "Luật 1: báo giá từng món, không nhận giá “khoảng”",
      blocks: [
        { img: { src: img("bao-gia-tung-mon"), w: 900, h: 980, alt: "Khung hình video luật thứ nhất: “Báo giá từng món. Không nhận giá “khoảng””", caption: "Có từng dòng thì mới biết bỏ dòng nào." } },
        { p: "Một con số tròn không cho bạn biết bên trong có gì. Bạn cũng không so được hai nhà thầu với nhau, vì người này tính tiền dọn xà bần còn người kia thì không. Xin báo giá có từng dòng, mỗi dòng ghi rõ làm gì, vật liệu loại nào, ai mua." },
        {
          table: {
            head: ["Món", "Ghi rõ trong báo giá", "Ví dụ"],
            rows: [
              ["Điện", "Số ổ, vị trí, đèn, dây cho máy hút", "18 triệu"],
              ["Nước", "Bồn gội, bồn rửa tay, đường thoát", "14 triệu"],
              ["Sơn", "Mấy lớp, loại sơn, có trám tường không", "12 triệu"],
              ["Gương và đèn bàn", "Kích thước, ai mua, ai gắn", "16 triệu"],
              ["Quầy và bàn", "Đóng mới hay ráp đồ có sẵn", "12 triệu"],
              ["Dọn dẹp, chở bỏ", "Chở mấy chuyến, đổ ở đâu", "8 triệu"],
              ["Tổng cộng", "Đã gồm thuế hay chưa", "80 triệu"],
            ],
          },
        },
        { p: "Dòng cuối hay bị quên. Hỏi thẳng giá đó đã có thuế chưa, có hóa đơn không. Và hỏi luôn những gì không nằm trong giá, vì phần đó mới làm bạn bất ngờ." },
      ],
    },
    {
      id: "them-gi-bao-truoc",
      title: "Luật 2 và 3: gật đầu rồi mới làm, xong phần nào trả phần đó",
      blocks: [
        { p: "Sửa tiệm kiểu gì cũng có việc phát sinh. Đục tường ra mới thấy ống cũ bị mục thì phải thay thôi. Chị Thu không cấm làm thêm. Chị chỉ xin nghe giá và số ngày trước, rồi trả lời bằng tin nhắn để cả hai bên cùng giữ." },
        { note: "“Anh ơi, từ nay món nào ngoài báo giá thì anh nhắn em ba thứ: làm gì, bao nhiêu tiền, trễ thêm mấy ngày. Em trả lời “đồng ý” thì mình làm. Chưa có tin của em thì anh khoan làm giúp em nha.”", kind: "tip", title: "Tin nhắn gửi thợ xây" },
        { p: "Nếu người nhà hay thợ trong tiệm cũng ghé xem công trình, dặn họ luật này. Một câu “chị làm thêm cái kệ chỗ này đẹp nè” của người quen cũng có thể thành hóa đơn. Chỉ một người được gật đầu." },
        { p: "Chuyện trả tiền cũng vậy. Trả hết từ đầu thì bạn không còn gì để giữ nhịp. Chị Thu chia tiền theo phần việc. Với báo giá mẫu ở trên, có thể chia như sau:" },
        {
          table: {
            head: ["Phần việc", "Xong nghĩa là", "Trả"],
            rows: [
              ["Điện và nước", "Bật đèn, mở nước, không rò", "32 triệu"],
              ["Sơn", "Khô, đều màu, không loang", "12 triệu"],
              ["Gương, đèn, quầy, bàn", "Gắn chắc, dùng thử được", "28 triệu"],
              ["Dọn dẹp và sửa lỗi nhỏ", "Đi xem lại cả tiệm, ký nhận", "8 triệu"],
            ],
          },
        },
        { p: "Bốn phần cộng lại vẫn là 80 triệu. Có thợ cần ứng tiền mua vật liệu. Chuyện đó bình thường, miễn là ghi rõ ứng bao nhiêu, mua gì, và giữ hóa đơn mua hàng." },
      ],
    },
    {
      id: "khoan-bat-ngo",
      title: "Luật 4: để riêng 10 phần trăm cho chuyện bất ngờ",
      blocks: [
        { img: { src: img("de-rieng-muoi-phan-tram"), w: 900, h: 980, alt: "Khung hình video luật thứ tư: “Để riêng một khoản, 10% cho bất ngờ”, ghi chú ví dụ minh họa", caption: "Mười phần trăm là mức chị Thu chọn." } },
        { p: "Mười phần trăm của 80 triệu là 8 triệu, vậy chị nên có 88 triệu trước khi bắt đầu. Nhà cũ, lâu chưa sửa thì có thể phải để nhiều hơn. Hỏi người đã xem tận nơi, vì mỗi căn mỗi khác." },
        { p: "Nói thật, 8 triệu không đủ che 30 triệu phát sinh. Khoản để riêng chỉ dành cho thứ không ai thấy trước, như ống nước mục. Cái kệ, tấm gương là ý thích của mình, nó phải qua luật hai. Trộn hai thứ đó lại thì để riêng bao nhiêu cũng hết. Không đụng tới khoản này thì nó về lại quỹ dự phòng của tiệm. Tổng số tiền mở tiệm chị Thu tính ở bài [mở tiệm cần bao nhiêu tiền](lesson:mo-tiem-can-bao-nhieu-tien)." },
      ],
    },
    {
      id: "viec-nao-lam-truoc",
      title: "Việc nào làm trước, việc nào để tháng sau?",
      blocks: [
        { img: { src: img("viec-nao-lam-truoc"), w: 900, h: 980, alt: "Khung hình video “Việc nào làm trước?”: điện, nước, không có thì không mở được, trước; sơn, gương, xong trong tuần này, sau; kệ trang trí, tiệm có khách rồi làm, tháng sau", caption: "Hỏi từng món: thiếu nó thì tiệm có mở cửa được không?" } },
        { p: "Chị Thu xếp việc bằng một câu hỏi: thiếu món này, tiệm có nhận khách được không? Không có điện nước thì chịu. Tường chưa sơn thì khách thấy ngay. Kệ trang trí thì khách vẫn làm móng bình thường khi chưa có." },
        { p: "Thứ tự này cũng đỡ phải làm lại. Dây điện đi trong tường thì phải xong trước khi sơn. Nên [xếp chỗ làm trong tiệm](lesson:xep-cho-lam-trong-tiem) trên giấy xong rồi mới gọi thợ điện, kẻo ổ cắm nằm một nơi mà bàn nằm một nẻo." },
        { p: "Điện, nước và phần kết cấu phải do người có tay nghề và đủ điều kiện làm. Một số thay đổi cần chủ nhà đồng ý hoặc cần giấy phép, mỗi nơi một quy định. Hỏi trước khi đục, và xem lại [hợp đồng thuê mặt bằng](lesson:hop-dong-thue-mat-bang) coi ai chịu phần nào, lúc trả nhà có phải làm lại như cũ không." },
      ],
    },
    {
      id: "dung-o-115-trieu",
      title: "Dừng ở 115 triệu: được gì, mất gì?",
      blocks: [
        { p: "Cuối cùng tiền dừng ở 115 triệu, và xong đúng ngày. So với câu “khoảng tám mươi”, chị vẫn tốn thêm 35 triệu. Bốn luật không lấy lại được số đã tiêu. Nó giữ cho hai tuần cuối chỉ thêm 5 triệu, trong khi hai tuần đầu thêm tới 30 triệu." },
        { p: "Xong đúng ngày cũng là tiền. Ví dụ tiền nhà 30 triệu một tháng, tính tròn một ngày 1 triệu. Trễ mười ngày là mất 10 triệu tiền nhà mà chưa có khách nào. Vì vậy trong tin nhắn duyệt việc thêm, số ngày trễ quan trọng như số tiền." },
        { p: "Đang sửa thì khoan mở lịch cho tuần đầu tiên. Chờ điện nước xong và có ngày nhận tiệm, bạn hãy đặt [giờ mở cửa](lesson:gio-mo-cua) trên VaraaAi, khách sẽ chỉ chọn được những ngày tiệm thật sự làm việc." },
      ],
    },
  ],
  howTo: {
    title: "Năm bước trước khi thợ bắt đầu",
    id: "nam-buoc-truoc-khi-sua",
    after: "dung-o-115-trieu",
    lead: "Đang sửa dở cũng làm được: xin dừng một ngày như chị Thu.",
    steps: [
      { name: "Viết danh sách món cần làm", text: "Chia ba cột: phải có để mở cửa, xong trong tuần khai trương, để tháng sau." },
      { name: "Xin báo giá từng dòng", text: "Hỏi hai hoặc ba nơi cùng một danh sách, để so dòng với dòng." },
      { name: "Chốt cách duyệt việc thêm", text: "Nhắn trước ba thứ: làm gì, bao nhiêu, trễ mấy ngày. Chỉ một người được gật đầu." },
      { name: "Chia tiền theo phần việc", text: "Viết rõ “xong” nghĩa là gì cho từng phần, giữ lại phần cuối." },
      { name: "Để riêng khoản bất ngờ", text: "Chuyển khoản đó sang chỗ khác để khỏi lỡ tay xài." },
    ],
  },
  faq: [
    { q: "Sửa tiệm nail hết bao nhiêu tiền?", a: "Tùy căn nhà, số bàn và việc phải kéo thêm điện nước. Trong câu chuyện là 115 triệu, chỉ là ví dụ. Cách chắc nhất là xin hai, ba báo giá từng món cho chính mặt bằng của bạn." },
    { q: "Thợ xây đòi ứng tiền trước thì có nên đưa không?", a: "Ứng tiền vật liệu là chuyện thường gặp. Ghi rõ ứng bao nhiêu, mua gì, trừ vào phần nào, và giữ hóa đơn. Đừng trả hết trước khi xong." },
    { q: "Đã lỡ đội giá rồi thì làm sao?", a: "Xin dừng một ngày, ngồi với thợ viết lại ba danh sách: đã xong, đang làm, chưa làm. Xin giá từng món cho phần còn lại, rồi bỏ bớt những gì chưa cần để mở cửa." },
    { q: "Nên để dành bao nhiêu cho phát sinh?", a: "Chị Thu để 10 phần trăm, đó là lựa chọn của chị. Nhà cũ hoặc phải đi lại đường nước thì nên hỏi người xem tận nơi và để nhiều hơn." },
    { q: "Thuê mặt bằng thì có được tự sửa không?", a: "Xem hợp đồng và hỏi chủ nhà bằng tin nhắn trước khi làm. Việc đụng tới tường, nước, điện hay bảng hiệu có thể cần chủ nhà đồng ý hoặc cần giấy phép." },
  ],
  related: ["xep-cho-lam-trong-tiem", "mo-tiem-can-bao-nhieu-tien", "hop-dong-thue-mat-bang", "sang-lai-tiem-cu"],
};

export default article;
