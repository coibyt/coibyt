import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xin-khach-danh-gia/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-xin-khach-danh-gia-tiem-nail",
  lesson: "xin-khach-danh-gia",
  category: "marketing",
  title: "Cách xin khách đánh giá tiệm nail: đúng lúc, nói ngắn, làm cho dễ",
  metaTitle: "Cách xin khách đánh giá tiệm nail cho tự nhiên",
  metaDescription:
    "Cách xin khách đánh giá tiệm nail mà không ngại: chọn đúng lúc, một câu ngắn, mã QR ở quầy. Có câu nói mẫu, tin nhắn mẫu và ba việc không nên làm.",
  keyword: "cách xin khách đánh giá",
  keywords: ["xin đánh giá Google tiệm nail", "mẫu tin nhắn xin đánh giá", "ngại xin khách đánh giá", "mua đánh giá Google có sao không", "mã QR đánh giá ở quầy", "tăng đánh giá thật cho tiệm nail"],
  excerpt: "Khách nào về cũng khen mà trên mạng chỉ có bốn đánh giá. Ba điều chị Thu chỉ cho Linh, câu nói mẫu cho thợ hay ngại, và những cách làm nên tránh.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-xin-khach-danh-gia"),
    alt: "Tranh minh họa tiệm nail: bên trái cô thợ ngại ngùng đứng cạnh chị chủ tiệm, bên phải người khách vui vẻ cầm điện thoại",
  },
  takeaways: [
    "Nhờ đúng lúc khách **đang ngắm móng và cười**.",
    "Nói **một câu ngắn**: “Chị viết giúp em vài chữ nha?”",
    "Làm cho dễ: **mã QR ở quầy** hoặc gửi sẵn đường dẫn.",
    "**Không mua, không tặng quà đổi sao, không tự viết.** Google và nhiều nơi khác cấm đánh giá đổi lấy phần thưởng.",
    "Nhờ **mọi khách như nhau**, mỗi ngày ba người.",
  ],
  intro: [
    "Cách xin khách đánh giá làm nhiều thợ nail lúng túng hơn cả một bộ móng khó. Ở tiệm chị Thu, khách nào về cũng khen, mà trên mạng chỉ có bốn đánh giá. Linh thì ngại: “Xin thì kỳ lắm chị.” Thế là cả tiệm im, và khách mới tìm trên mạng không thấy ai nói gì về tay nghề của mấy chị em.",
    "Bài viết này đi cùng bài học video “Xin khách đánh giá sao cho tự nhiên?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần câu nói mẫu, tin nhắn mẫu và cách chia việc cho thợ được viết thêm để bạn dùng ở tiệm.",
  ],
  sections: [
    {
      id: "vi-sao-khach-khong-viet",
      title: "Khách hài lòng thường quên, mình nhắc thì họ nhớ",
      blocks: [
        { p: "Người đang bực thì có sẵn lý do để viết. Người đang vui thì ra xe, đón con, nấu cơm, rồi quên. Vậy nên tiệm làm tốt vẫn có thể vắng tiếng trên mạng. Nhờ khách viết vài chữ chỉ là nhắc một việc khách vốn sẵn lòng làm." },
        { p: "Nói với thợ hay ngại thế này: khách đã khen mình thành tiếng rồi, mình chỉ nhờ chị ấy nói lại câu đó ở chỗ người khác đọc được. Khách bận thì thôi, không sao hết. Nhờ xong mà khách lắc đầu, thợ vẫn cười và hẹn lần sau." },
        { p: "Còn vì sao phải bận tâm tới đánh giá? Khách mới chưa từng ngồi ghế của tiệm, họ nghe người lạ kể trước khi dám đặt. Bài [tìm tiệm mình trên Google](lesson:tiem-vang-tim-tren-google) chỉ bạn cách xem trang của mình bằng mắt của khách." },
      ],
    },
    {
      id: "ba-dieu",
      title: "Ba điều: đúng lúc, nói ngắn, làm cho dễ",
      blocks: [
        { h3: "Đúng lúc: khi khách ngắm móng và cười" },
        { p: "Có một khoảnh khắc khách xòe tay ra, xoay qua xoay lại, rồi cười. Nhờ ngay lúc đó. Đợi tới lúc khách lục ví, mặc áo khoác, nghe điện thoại thì đã trễ. Nếu khách đang không vừa ý, dừng lại hỏi và sửa móng trước, chuyện đánh giá để sau." },
        { h3: "Nói ngắn" },
        { p: "Câu của Linh chỉ có bảy chữ:" },
        { img: { src: img("noi-ngan"), w: 900, h: 980, alt: "Khung hình video “Nói ngắn”, Linh nói: Chị viết giúp em vài chữ nha?", caption: "Một câu là đủ." } },
        { p: "Không cần kể hoàn cảnh, không cần nói “năm sao”. Xin viết thật, khách thấy sao thì viết vậy. Vài kiểu nói khác để mỗi thợ chọn câu hợp miệng mình:" },
        {
          table: {
            head: ["Lúc nào", "Bạn có thể nói"],
            rows: [
              ["Khách đang ngắm móng", "“Chị viết giúp em vài chữ nha? Chị thấy sao viết vậy thôi.”"],
              ["Khách vừa khen", "“Nghe chị nói em vui quá. Chị viết lại câu đó lên mạng giùm em được không?”"],
              ["Ở quầy, lúc tính tiền", "“Mã này để viết nhận xét nè chị. Khi nào rảnh chị quét cũng được.”"],
              ["Khách nói đang vội", "“Dạ chị về cẩn thận. Em gửi đường dẫn qua tin nhắn, tối chị coi nha.”"],
              ["Khách lắc đầu", "“Dạ không sao đâu chị, hẹn chị lần sau nha.”"],
            ],
          },
        },
        { h3: "Làm cho dễ: quét mã hoặc bấm đường dẫn" },
        { p: "Khách phải tự tìm tên tiệm, chọn giữa ba tiệm trùng tên, rồi mò chỗ viết thì nhiều người bỏ. Để sẵn một tấm mã QR ở quầy, mở ra là tới đúng chỗ viết nhận xét." },
        { img: { src: img("quet-ma-o-quay"), w: 900, h: 980, alt: "Khung hình video “Làm cho dễ: quét mã ở quầy”", caption: "Mã đặt ở quầy, cao vừa tầm điện thoại." } },
        { p: "Trang doanh nghiệp trên Google có mục xin đánh giá, cho bạn sao chép đường dẫn riêng của tiệm. Lấy đường dẫn đó tạo mã QR rồi in. In xong nhớ thử bằng hai chiếc điện thoại khác nhau. Trên VaraaAi, khách làm xong còn nhận email mời đánh giá trang của tiệm, và bạn thêm được liên kết Google Maps, xem bài [đánh giá và Google](lesson:danh-gia-google)." },
        { note: "“Em Linh ở tiệm đây chị. Cảm ơn chị hôm nay đã ghé. Chị rảnh thì viết giúp tụi em vài chữ ở đây nha: (đường dẫn). Móng có gì chưa ưng chị cứ nhắn, em xem lại liền.”", kind: "tip", title: "Tin nhắn mẫu, gửi trong ngày" },
        { p: "Chỉ nhắn cho khách đã đồng ý nhận tin của tiệm, và nhắn một lần thôi. Khách không viết thì cũng đừng hỏi lại." },
      ],
    },
    {
      id: "ba-viec-dung-lam",
      title: "Ba việc đừng làm",
      blocks: [
        { img: { src: img("ba-viec-dung-lam"), w: 900, h: 980, alt: "Khung hình video “Đừng làm”: mua đánh giá thì khách nhìn là biết, tặng quà đổi 5 sao dễ bị gỡ và bị phạt, tự viết cho mình thì mất lòng tin", caption: "Ba cách làm nhanh mà hại lâu." } },
        {
          ul: [
            "**Mua đánh giá.** Hai chục lời khen giống nhau trong một ngày, người viết chưa từng ghé tiệm. Khách đọc là nhận ra, và nền tảng có thể gỡ hết.",
            "**Tặng quà để được năm sao.** Google và các nơi đăng đánh giá khác cấm đánh giá đổi lấy phần thưởng. Bớt 20 nghìn cho ai chấm sao cũng là đổi, dù tiệm không nói phải chấm mấy sao.",
            "**Tự viết, hay nhờ người nhà viết.** Một lần bị lộ thì những lời khen thật cũng bị nghi.",
          ],
        },
        { p: "Muốn cảm ơn khách thì cảm ơn bằng lời, và trả lời từng nhận xét. Quà thì dành cho việc khác, như khi [khách giới thiệu bạn](lesson:khach-gioi-thieu-ban) tới tiệm: quà đó cho việc dẫn bạn tới, không dính gì tới chuyện viết đánh giá." },
        { h3: "Nhờ mọi khách như nhau" },
        { p: "Có một cách làm nghe khôn mà không nên: hỏi dò trước, ai khen thì đưa mã, ai chê thì mời viết riêng cho tiệm. Như vậy trang của tiệm chỉ còn một nửa sự thật. Chị Thu dặn thợ nhờ ai cũng một câu đó, một tấm mã đó. Lỡ có người chấm thấp thì trả lời cho đàng hoàng, theo bài [khách chấm 1 sao](lesson:tra-loi-danh-gia-1-sao). Một trang có lời chê và có câu trả lời tử tế đọc lên thấy tin được." },
      ],
    },
    {
      id: "ba-khach-moi-ngay",
      title: "Mỗi ngày ba khách, hai tháng sau nhìn lại",
      blocks: [
        { p: "Đừng đặt chỉ tiêu số sao, hãy đặt chỉ tiêu số lần nhờ. Nhờ là việc mình làm được, viết hay không là quyền của khách. Cả tiệm nhờ ba khách mỗi ngày." },
        { img: { src: img("30-danh-gia-that"), w: 900, h: 980, alt: "Khung hình video: nhờ 3 khách mỗi ngày, 30 đánh giá thật, ví dụ minh họa", caption: "Ví dụ: từ 4 lên 30 đánh giá thật sau hai tháng." } },
        { p: "Trong ví dụ, hai tháng sau tiệm có 30 đánh giá thật. Thử tính ngược lại, giả sử tiệm mở 26 ngày mỗi tháng:" },
        {
          table: {
            head: ["Việc", "Con số ví dụ"],
            rows: [
              ["Số lần nhờ trong hai tháng", "3 khách × 52 ngày = 156 lần"],
              ["Đánh giá lúc đầu", "4"],
              ["Đánh giá sau hai tháng", "30, tức là thêm 26"],
              ["Tính ra", "Cứ 6 lần nhờ thì có 1 người viết"],
            ],
          },
        },
        { p: "Sáu người mới có một người viết, nên năm cái lắc đầu liên tiếp là bình thường. Cho Linh biết con số này, Linh bớt ngại hẳn. Tiệm bạn có thể cao hơn hay thấp hơn, cứ ghi lại số lần nhờ và số nhận xét mới mỗi tuần." },
        { p: "Chia việc cũng đơn giản: tiệm có ba thợ thì mỗi thợ nhờ một khách mỗi ngày. Ai cũng có câu của mình, không ai phải gánh hết. Cuối tuần đọc to vài nhận xét mới cho cả tiệm nghe. Thợ được khách gọi tên trong nhận xét thường vui cả buổi." },
      ],
    },
  ],
  howTo: {
    title: "Bắt đầu xin đánh giá trong tuần này",
    id: "bat-dau-tuan-nay",
    after: "ba-khach-moi-ngay",
    steps: [
      { name: "Lấy đường dẫn", text: "Sao chép đường dẫn viết đánh giá của tiệm, thử mở bằng máy của người khác." },
      { name: "In mã QR", text: "Đặt ở quầy với một dòng chữ: “Chị thấy sao, viết giúp tiệm vài chữ nha”." },
      { name: "Tập một câu", text: "Mỗi thợ chọn một câu hợp miệng, nói thử với nhau vài lần trước giờ mở cửa." },
      { name: "Nhờ ba khách mỗi ngày", text: "Ba khách bất kỳ, không lựa người khen. Gạch một dấu vào sổ mỗi lần nhờ." },
      { name: "Trả lời từng nhận xét", text: "Vài chữ thôi, có nhắc một chi tiết riêng của lần đó." },
    ],
  },
  faq: [
    { q: "Xin khách đánh giá lúc nào là hợp nhất?", a: "Ngay khi khách ngắm bộ móng xong và cười, trước khi ra quầy. Nếu khách vội thì xin gửi đường dẫn qua tin nhắn trong ngày." },
    { q: "Tặng quà cho khách viết đánh giá có được không?", a: "Không nên. Google và các nền tảng đánh giá khác cấm đánh giá đổi lấy phần thưởng, kể cả bớt vài chục nghìn. Đánh giá có thể bị gỡ, và khách khác biết được thì mất tin." },
    { q: "Có nên chỉ nhờ những khách hay khen không?", a: "Không. Nhờ mọi khách cùng một câu, cùng một mã. Vậy trang của tiệm mới phản ánh đúng, và bạn cũng biết chỗ nào cần sửa." },
    { q: "Bao lâu thì có 30 đánh giá?", a: "Trong ví dụ là hai tháng, với ba lần nhờ mỗi ngày. Tiệm của bạn có thể nhanh hơn hay chậm hơn. Việc nắm được trong tay là số lần nhờ." },
    { q: "Nhờ rồi mà khách viết lời chê thì sao?", a: "Cảm ơn, xin lỗi nếu mình sai, mời khách quay lại sửa, viết ngắn và bình tĩnh. Đừng xin khách xóa bằng cách tặng tiền." },
  ],
  related: ["tra-loi-danh-gia-1-sao", "danh-gia-google", "khach-gioi-thieu-ban", "tiem-vang-tim-tren-google"],
};

export default article;
