import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-ten-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "dat-ten-tiem-nail",
  lesson: "dat-ten-tiem",
  category: "salon",
  title: "Đặt tên tiệm nail: bốn phép thử và ba chỗ phải xem trước khi làm bảng hiệu",
  metaTitle: "Đặt tên tiệm nail: 4 phép thử trước khi làm bảng hiệu",
  metaDescription:
    "Đặt tên tiệm nail sao cho khách nhớ và tìm ra? Bốn phép thử: đọc qua điện thoại, tìm trên mạng, thêm dịch vụ, năm năm nữa, và ba chỗ xem tên còn trống không.",
  keyword: "đặt tên tiệm nail",
  keywords: ["tên tiệm nail hay", "cách đặt tên tiệm nail dễ nhớ", "tên tiệm nail tóc mi", "kiểm tra tên hộ kinh doanh", "đổi tên tiệm nail"],
  excerpt: "Công Chúa Móng, Byuti Xtai hay Thu Hai? Chị Thu thử mỗi tên bốn cách, rồi nhận ra khách quen đã đặt tên giùm chị từ lâu.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-dat-ten-tiem"),
    alt: "Tranh minh họa: bên trái cả nhóm bốn người trong tiệm reo vui, bên phải chủ tiệm cầm điện thoại",
  },
  takeaways: [
    "Đọc tên **qua điện thoại**. Người nghe viết sai thì khách cũng sẽ gõ sai.",
    "Tìm tên đó trên mạng và trên bản đồ, xem **có tiệm nào trùng chưa**.",
    "Tên có chữ “móng” sẽ chật khi tiệm làm thêm tóc và mi.",
    "Hỏi mình: **năm năm nữa** còn thích tên này không?",
    "Xem tên đăng ký, nhãn hiệu, trang web và mạng xã hội **trước khi đặt làm bảng hiệu**.",
  ],
  intro: [
    "Đặt tên tiệm nail thì vui, ai cũng có ý kiến. Vy muốn “Công Chúa Móng”. Hân muốn “Byuti Xtai”. Linh đùa: “Thu Hai, vì là tiệm thứ hai của chị Thu.” Cả nhóm cười cả buổi, nhưng chị Thu còn phải hỏi một câu: khách có nhớ tên này không, và có tìm ra không?",
    "Bài viết này đi cùng bài học video “Đặt tên tiệm: 4 phép thử trước khi làm bảng hiệu” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Các nhân vật và tên tiệm trong chuyện đều do chúng tôi đặt ra để minh họa. Bảng chấm, danh sách chỗ cần xem và cách đổi tên cho tiệm đang chạy là phần viết thêm.",
  ],
  sections: [
    {
      id: "ca-nhom-nghi-ten",
      title: "Cứ để cả nhóm nghĩ tên, rồi mới thử",
      blocks: [
        { img: { src: img("ca-nhom-nghi-ten"), w: 900, h: 980, alt: "Khung hình video “Cả nhóm nghĩ tên”: Công Chúa Móng của Vy, Byuti Xtai của Hân, Thu Hai của Linh", caption: "Nghĩ trước cho nhiều, chấm sau." } },
        { p: "Rủ cả nhóm cùng nghĩ là ý hay. Thợ là người nhắc tên tiệm với khách mỗi ngày. Cho mỗi người viết năm tên ra giấy, chưa ai được chê. Nếu bí, thử năm hướng này:" },
        { ul: [
          "Tên người: khách quen đang gọi bạn là gì?",
          "Nơi chốn: tên đường, cái cây trước cửa, khu phố.",
          "Cảm giác khi bước vào: yên, ấm, sáng.",
          "Một chữ ngắn dễ đọc ở cả hai thứ tiếng, nếu khách của bạn nói nhiều tiếng.",
          "Chuyện riêng của tiệm mà bạn kể được trong một câu.",
        ] },
        { p: "Sau đó mỗi người chọn hai tên, gom lại còn ba hoặc bốn tên để đem đi thử. Chị Thu là người quyết cuối cùng, và nói trước điều đó cho khỏi ai buồn." },
      ],
    },
    {
      id: "doc-qua-dien-thoai",
      title: "Phép thử 1: đọc tên qua điện thoại",
      blocks: [
        { img: { src: img("doc-ten-qua-dien-thoai"), w: 900, h: 980, alt: "Khung hình video phép thử thứ nhất: “Đọc qua điện thoại. Viết lại có đúng?”", caption: "Gọi cho một người chưa biết tên này." } },
        { p: "Gọi cho ba người, đọc tên tiệm một lần, nhờ họ nhắn lại đúng chữ họ nghe. Đừng đánh vần giùm. Ba tin nhắn giống nhau và đúng thì qua. Sai hai người là phải nghĩ lại, vì khách nghe bạn bè kể ở ngoài cũng y như vậy: nghe một lần, rồi về nhà gõ tìm." },
        { p: "Viết cách điệu hay rớt ở đây. Byuti Xtai nhìn thì ngộ, đọc lên thì người ta viết “Beauty Style”, và ra một trang toàn tiệm khác. Tiệm ở nước ngoài nên gọi cho cả một khách bản xứ, vì tên có dấu tiếng Việt họ thường gõ không dấu." },
      ],
    },
    {
      id: "ba-phep-thu-con-lai",
      title: "Phép thử 2, 3 và 4: trùng tên, thêm dịch vụ, năm năm nữa",
      blocks: [
        { p: "**Tìm trên mạng.** Gõ tên kèm tên thành phố, gõ trên bản đồ, gõ trên mạng xã hội. Cùng khu đã có tiệm trùng hoặc na ná thì bỏ, kẻo khách của bạn đi lộn qua đó và lời chê dành cho họ lại rơi vào bạn. Thử cả chữ không dấu." },
        { p: "**Thêm dịch vụ.** Tiệm hai của chị Thu làm móng, tóc và mi. Một cái tên chỉ nói về móng sẽ làm khách tóc tưởng nhầm chỗ. Bạn chưa có ý định [thêm dịch vụ mới](lesson:them-dich-vu-moi) cũng nên nghĩ tới, vì bảng hiệu thì treo lâu." },
        { p: "**Năm năm nữa.** Tên theo mốt thì mau cũ. Thử tưởng tượng mình bắt máy, đọc tên tiệm hai mươi lần một ngày, suốt năm năm. Nếu thấy ngượng ngay từ bây giờ thì biết rồi đó." },
      ],
    },
    {
      id: "ket-qua",
      title: "Kết quả: ba tên đều vui, và đều rớt",
      blocks: [
        { img: { src: img("ket-qua-bon-phep-thu"), w: 900, h: 980, alt: "Khung hình video “Thử rồi mới biết”: Công Chúa Móng, khách làm tóc ngại vô; Byuti Xtai, không ai viết đúng; Thu Hai, nghe như Thứ Hai", caption: "Mỗi tên rớt vì một lý do khác nhau." } },
        { p: "Bảng dưới ghi lại theo câu chuyện. Cột cuối là cái tên chị Thu tìm được sau đó." },
        {
          table: {
            head: ["Phép thử", "Công Chúa Móng", "Byuti Xtai", "Thu Hai", "Nhà Chị Thu"],
            rows: [
              ["Đọc qua điện thoại", "Viết được", "Không ai viết đúng", "Nghe như Thứ Hai", "Viết được"],
              ["Hợp khi có tóc, mi", "Không", "Được", "Được", "Được"],
              ["Khách nhớ vì đâu", "Nghe vui", "Nhìn lạ", "Câu đùa trong nhóm", "Câu họ vẫn nói"],
            ],
          },
        },
        { p: "Câu đùa “Thu Hai” dễ thương với người trong nhóm. Khách nghe thì tưởng tiệm chỉ mở cửa thứ Hai. Một cái tên phải giải thích mới hiểu thì tiệm sẽ phải giải thích hoài." },
        { p: "Rồi chị chợt nhớ khách quen hay nói: “Qua nhà chị Thu.” Họ đã đặt tên xong từ lâu, chị chỉ việc nghe lại. Bạn cũng thử coi: lướt tin nhắn cũ, đọc đánh giá trên mạng, xem khách gọi tiệm mình bằng chữ gì." },
        { note: "Tên người có một điểm trừ. Khách dễ đòi đúng người đó làm, và khi sang tiệm thì tên khó đi theo chủ mới. Chị Thu chấp nhận điều này, vì ai bước vào cũng là “qua nhà chị Thu”, dù hôm đó Linh hay Vy làm. Đọc thêm bài [khách chỉ chọn chủ tiệm](lesson:khach-chi-chon-chu-tiem).", kind: "info", title: "Dùng tên mình đặt cho tiệm" },
      ],
    },
    {
      id: "ten-con-trong-khong",
      title: "Trước khi làm bảng hiệu: tên còn trống không?",
      blocks: [
        { img: { src: img("ten-con-trong-khong"), w: 900, h: 980, alt: "Khung hình video “Tên còn trống không?”: tên đăng ký kinh doanh, hỏi nơi đăng ký; tên trang web, tìm thử; tên mạng xã hội, giống nhau thì dễ nhớ", caption: "Ba chỗ, xem trong một buổi." } },
        { p: "Thích một cái tên và được dùng cái tên đó là hai chuyện khác nhau. Chị Thu xem ba chỗ trước khi trả tiền cho ai. Xem thêm cả nhãn hiệu, vì tên chưa ai đăng ký kinh doanh vẫn có thể là nhãn hiệu của người khác." },
        {
          table: {
            head: ["Chỗ cần xem", "Làm gì"],
            rows: [
              ["Tên đăng ký kinh doanh", "Ở Việt Nam: tra trên [Cổng thông tin đăng ký doanh nghiệp](https://dangkykinhdoanh.gov.vn) và hỏi nơi bạn đăng ký. Ở Phần Lan: tra tên tại PRH và YTJ. Nước khác: hỏi cơ quan đăng ký nơi bạn ở"],
              ["Nhãn hiệu", "Hỏi cơ quan sở hữu trí tuệ hoặc người làm dịch vụ nhãn hiệu"],
              ["Tên trang web", "Gõ thử địa chỉ, có dấu gạch và không dấu gạch. Tránh địa chỉ chỉ khác tiệm khác một chữ"],
              ["Mạng xã hội", "Tìm cùng một tên trên các trang bạn dùng, giữ chỗ cùng lúc nếu còn"],
            ],
          },
        },
        { p: "Trang web còn trống chưa có nghĩa là tên được phép dùng. Có ai đó vẫn có thể giữ tên ấy ở sổ đăng ký hay nhãn hiệu. Nếu thấy một tên gần giống, hỏi nơi đăng ký hoặc luật sư trước khi in bất cứ thứ gì." },
        { p: "Khi đã chắc, dùng đúng một cách viết ở mọi nơi: bảng hiệu, bản đồ, mạng xã hội và [hồ sơ salon](lesson:ho-so-salon) trên VaraaAi. Khách gõ một lần là ra, xem thêm bài [khách tìm tiệm trên Google](lesson:tiem-vang-tim-tren-google)." },
      ],
    },
    {
      id: "tiem-dang-chay",
      title: "Tiệm đang chạy mà muốn đổi tên thì sao?",
      blocks: [
        { p: "Chỉ đổi khi tên cũ gây rắc rối thật: khách hay tìm nhầm, bị trùng, hoặc dịch vụ đã khác hẳn. Khách quen đã nhớ tên cũ, nên cho họ thời gian. Báo trước vài tuần, để cả hai tên cạnh nhau một thời gian, và nhắc là thợ vẫn vậy." },
        { note: "“Chị ơi, từ tháng sau tiệm em đổi tên thành Nhà Chị Thu. Vẫn chỗ cũ, vẫn thợ cũ, số điện thoại không đổi. Lịch chị đã đặt vẫn giữ nguyên nha.”", kind: "tip", title: "Tin nhắn báo đổi tên" },
        { p: "Tiệm thứ hai thì nghĩ xem dùng chung tên hay tên riêng. Dùng chung tên kèm tên khu phố giúp khách hiểu đây là một nhà, nhưng phải ghi địa chỉ thật rõ để họ khỏi tới nhầm. Trên VaraaAi, mỗi [chi nhánh](lesson:chi-nhanh) có trang đặt lịch riêng với địa chỉ của mình." },
      ],
    },
  ],
  howTo: {
    title: "Chọn tên trong ba ngày",
    id: "chon-ten-ba-ngay",
    after: "tiem-dang-chay",
    lead: "Làm xong mới gọi chỗ làm bảng hiệu.",
    steps: [
      { name: "Ngày 1: gom tên", text: "Mỗi người viết năm tên. Đọc lại tin nhắn cũ xem khách gọi tiệm là gì. Giữ lại ba, bốn tên." },
      { name: "Ngày 2: gọi ba người", text: "Đọc tên một lần, nhờ họ nhắn lại. Tìm từng tên trên mạng và bản đồ." },
      { name: "Ngày 2, buổi tối: hai câu hỏi", text: "Thêm dịch vụ thì tên còn hợp không? Năm năm nữa mình còn thích không?" },
      { name: "Ngày 3: xem tên còn trống", text: "Sổ đăng ký, nhãn hiệu, trang web, mạng xã hội. Có gì nghi ngờ thì hỏi trước." },
      { name: "Chốt một cách viết", text: "Ghi ra giấy đúng chữ hoa, dấu, khoảng cách, rồi gửi cho chỗ làm bảng hiệu." },
    ],
  },
  faq: [
    { q: "Đặt tên tiệm nail thế nào cho khách dễ nhớ?", a: "Ngắn, đọc lên là viết được, và có lý do để nhớ. Thử bằng cách đọc qua điện thoại cho ba người rồi nhờ họ viết lại." },
    { q: "Có nên để chữ “nail” trong tên tiệm không?", a: "Có lợi là khách hiểu ngay tiệm làm gì. Nhưng nếu sau này thêm tóc hay mi thì tên sẽ chật. Bạn có thể để tên chung, rồi ghi dịch vụ ở dòng nhỏ bên dưới." },
    { q: "Trùng tên với tiệm ở thành phố khác có sao không?", a: "Còn tùy tên đó đã được đăng ký hoặc bảo hộ ở đâu. Hỏi cơ quan đăng ký nơi bạn ở trước. Kể cả khi được phép, khách tìm trên mạng vẫn dễ lẫn." },
    { q: "Tên miền còn trống thì tôi dùng tên đó được chưa?", a: "Chưa chắc. Tên miền, tên đăng ký kinh doanh và nhãn hiệu là ba chuyện riêng, phải xem đủ cả ba." },
    { q: "Có nên lấy tên mình đặt cho tiệm không?", a: "Được, nhất là khi khách đã quen gọi vậy. Cân nhắc chuyện khách đòi đúng bạn làm, và chuyện sau này muốn sang lại tiệm." },
  ],
  related: ["gia-tiem-moi", "them-dich-vu-moi", "tiem-vang-tim-tren-google", "ho-so-salon"],
};

export default article;
