import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-cho-nguoi-deo-kinh/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "deo-kinh-can-co-noi-mi-duoc-khong",
  lesson: "mi-cho-nguoi-deo-kinh",
  category: "tips",
  title: "Đeo kính cận có nối mi được không? Chọn độ dài và độ cong để mi không chạm tròng",
  metaTitle: "Đeo kính cận có nối mi được không? Độ dài và độ cong",
  metaDescription:
    "Đeo kính cận vẫn nối mi được nếu chọn đúng độ dài và độ cong. So sánh 4 lần thử từ 13 mm cong C đến 9 mm cong L, và vì sao nên mang kính theo khi đi nối mi.",
  keyword: "đeo kính cận có nối mi được không",
  keywords: ["nối mi cho người đeo kính", "mi nối chạm kính", "độ cong mi nối khi đeo kính", "mi nối độ cong L", "đeo kính áp tròng đi nối mi", "mi nối bao nhiêu mm khi đeo kính"],
  excerpt: "Đeo kính cận vẫn nối mi đẹp được, miễn là độ dài và độ cong vừa với khoảng cách tới tròng kính. Bài viết đi qua bốn lần thử trong video và mẹo mang kính theo.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("co-gai-deo-kinh-can-voi-mi-noi"),
    alt: "Cô gái tóc nâu búi cao đeo kính cận gọng tròn đồi mồi mỉm cười trong quán cà phê, hàng mi nối cong lên rõ phía sau tròng kính",
  },
  takeaways: [
    "Đeo kính cận vẫn nối mi được; chỉ cần chọn đúng độ dài và độ cong.",
    "Mi dài mà cong nhẹ (ví dụ 13 mm, cong C) dễ chạm tròng kính mỗi lần chớp mắt.",
    "Độ cong mạnh hơn như D hoặc L đưa ngọn mi hướng lên, cách xa tròng; L gần như dựng thẳng, hợp kính đeo sát mắt.",
    "Mang theo cặp kính bạn đeo hằng ngày để thợ đo khoảng cách thật trên mặt bạn.",
    "Nếu đeo kính áp tròng, tháo ra trước khi nối mi và mang theo hộp đựng.",
  ],
  intro: [
    "Đeo kính cận có nối mi được không? Được. Điều cần chú ý chỉ là khoảng cách từ mắt tới tròng kính, thường chỉ hơn một centimet. Nếu sợi mi vừa dài vừa cong nhẹ, ngọn mi chĩa thẳng về phía trước và quẹt vào tròng mỗi lần chớp. Chọn độ dài ngắn lại một chút và độ cong mạnh hơn, hàng mi hướng lên trên và kính không còn vướng.",
    "Bài viết đi theo bài học “Đeo kính có nối mi được? Chọn độ dài và độ cong không chạm tròng” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa video ngắn cho khách của salon Moja Beauty ở Helsinki. Đọc xong, bạn biết nên hỏi thợ điều gì và cần mang gì khi đến.",
  ],
  sections: [
    {
      id: "vi-sao-mi-cham-kinh",
      title: "Vì sao mi nối hay chạm kính",
      blocks: [
        { p: "Ngọn mi vươn ra phía trước bao xa phụ thuộc vào hai thứ: sợi mi dài bao nhiêu và cong lên bao nhiêu. Sợi dài mà cong ít thì đi gần như thẳng về phía tròng kính. Sợi ngắn hơn hoặc cong nhiều hơn thì ngọn mi quay lên trên, phần nhô ra phía trước ngắn lại." },
        { p: "Khi mi chạm kính, bạn sẽ thấy vướng mỗi lần chớp mắt, tròng kính có vệt mờ phải lau liên tục, và các sợi mi bị cọ nhiều lần mỗi ngày nên dễ bị đẩy lệch hướng. Không ai muốn bộ mi mới mà phải đeo kính trễ xuống mũi." },
      ],
    },
    {
      id: "bon-lan-thu",
      title: "Bốn lần thử: từ 13 mm cong C đến 9 mm cong L",
      blocks: [
        { p: "Video thử bốn tổ hợp độ dài và độ cong trên cùng một cặp kính. Kết quả cho thấy độ cong quan trọng không kém độ dài:" },
        {
          table: {
            head: ["Lần thử", "Độ dài", "Độ cong", "Kết quả"],
            rows: [
              ["1", "13 mm", "C", "Chạm tròng kính mỗi lần chớp mắt"],
              ["2", "11 mm", "C", "Đỡ hơn nhưng vẫn sát kính, dễ để lại vệt trên tròng"],
              ["3", "10 mm", "D", "Mi cong hướng lên, cách xa tròng"],
              ["4", "9 mm", "L", "Mi được nâng gần như thẳng lên, hợp kính đeo sát mắt"],
            ],
          },
        },
        { img: { src: img("mi-noi-cong-khong-cham-trong-kinh"), alt: "Cận cảnh đôi mắt nâu sau cặp kính gọng tròn đồi mồi, hàng mi nối cong hướng lên và không chạm vào tròng kính", caption: "Mi cong hướng lên nên có khoảng trống giữa ngọn mi và tròng kính." } },
        { note: "Các con số trong video là ví dụ cho một cặp kính và một đôi mắt. Độ dài phù hợp với bạn phụ thuộc vào gọng kính, cách bạn đeo kính và mi thật của bạn.", kind: "info", title: "Không có con số chung cho mọi người" },
      ],
    },
    {
      id: "chon-do-cong",
      title: "Chọn độ cong D hay L khi đeo kính",
      blocks: [
        { p: "D là độ cong mạnh, ngọn mi uốn lên rõ. Với phần lớn kính cận, D đi cùng độ dài vừa phải là đủ để mi không chạm tròng mà vẫn trông dài và mở." },
        { p: "L có phần gốc thẳng, đến gần ngọn mới bẻ cong lên gần như thẳng đứng. Kiểu này hợp khi kính đeo rất sát mắt, và cũng hợp khi mi thật của bạn mọc thẳng hoặc hơi chúc xuống." },
        { p: "Thợ không chỉ nhìn kính mà còn nhìn hướng mọc của mi thật. Chân sợi mi nối phải nằm áp dọc theo sợi mi thật thì mới bám chắc, nên đôi khi thợ chọn độ cong khác một chút so với bảng trên. Bài [độ cong mi nối theo dáng mắt](lesson:do-cong-theo-mat) giải thích kỹ C, CC, D và L." },
        { note: "Muốn chọn cả kiểu mi theo dáng mắt (Doll Eye, Squirrel, Cat Eye, Wispy)? Đọc bài [kiểu nối mi theo dáng mắt](lesson:dang-mi-dang-mat). Với người đeo kính, sợi dài nhất của kiểu đó vẫn phải nằm trong giới hạn không chạm tròng.", kind: "tip" },
      ],
    },
    {
      id: "mang-kinh-theo",
      title: "Mẹo nhỏ: mang kính theo khi đi nối mi",
      blocks: [
        { p: "Khoảng cách từ mắt tới tròng kính khác nhau theo từng gọng, độ cao của sống mũi, ve mũi và cách bạn đeo kính. Chỉ vài milimét chênh lệch là đủ để mi chạm hay không chạm. Vì vậy video khuyên mang cặp kính bạn đeo hằng ngày khi đi nối mi, để thợ đo khoảng cách thật và chọn độ dài cho bạn." },
        { img: { src: img("khach-dua-kinh-cho-tho-mi-do-khoang-cach"), alt: "Khách nữ ngồi trên giường nối mi mỉm cười đưa cặp kính gọng đồi mồi cho thợ mi đeo găng tay đen, trên bàn có bảng các kiểu mi", caption: "Mang kính theo để thợ đo khoảng cách thật." } },
        {
          ul: [
            "Nếu bạn có nhiều cặp, mang cặp đeo nhiều nhất, hoặc cặp có tròng gần mắt nhất.",
            "Kính râm to bản hay kính thể thao thường ôm sát mặt hơn; nếu bạn đeo chúng nhiều, hãy kể với thợ.",
            "Khi bộ mi xong, đeo kính lên và chớp mắt vài lần trước khi về. Nếu có sợi nào chạm, đó là lúc dễ chỉnh nhất.",
          ],
        },
      ],
    },
    {
      id: "kinh-ap-trong",
      title: "Đeo kính áp tròng thì sao?",
      blocks: [
        { p: "Bạn vẫn nối mi được khi dùng kính áp tròng. Thông thường thợ sẽ nhờ bạn tháo kính áp tròng trước khi bắt đầu, vì bạn nhắm mắt khá lâu, nhất là lần đầu. Hãy mang theo hộp đựng và dung dịch, hoặc mang kính gọng để đeo về." },
        { note: "Nếu mắt đỏ, cay hoặc ngứa kéo dài sau khi nối mi, đừng đợi; hãy liên hệ salon và đi khám bác sĩ. Bài [cay mắt hay dị ứng keo](lesson:cay-mat-hay-di-ung) giúp bạn phân biệt hai trường hợp.", kind: "warn" },
        { p: "Nếu bạn chỉ muốn mi cong hơn mà không cần dài hơn, uốn mi cũng là một lựa chọn hợp với người đeo kính, vì mi thật không dài thêm. Bài [nối mi hay uốn mi](lesson:noi-mi-vs-uon-mi) so sánh hai cách." },
        { p: "Khi đặt lịch, bạn có thể ghi chú rằng mình đeo kính để thợ chuẩn bị trước. [Đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  howTo: {
    title: "Chuẩn bị buổi nối mi khi bạn đeo kính",
    after: "mang-kinh-theo",
    lead: "Bốn việc nhỏ giúp bộ mi mới hợp với cặp kính của bạn ngay từ lần đầu.",
    supplies: ["Cặp kính bạn đeo hằng ngày", "Hộp đựng kính áp tròng, nếu có"],
    steps: [
      { name: "Mang kính theo", text: "Cho thợ xem cặp kính bạn đeo nhiều nhất để đo khoảng cách từ mắt tới tròng." },
      { name: "Kể thói quen đeo kính", text: "Nói với thợ bạn đeo kính bao nhiêu giờ mỗi ngày và có dùng kính râm, kính thể thao hay kính áp tròng không." },
      { name: "Tháo kính áp tròng", text: "Nếu dùng kính áp tròng, tháo ra trước khi bắt đầu và cất vào hộp." },
      { name: "Đeo thử trước khi về", text: "Khi xong, đeo kính lên và chớp mắt vài lần. Nếu sợi nào chạm tròng, nói ngay để thợ xem lại." },
    ],
  },
  faq: [
    {
      q: "Đeo kính cận có nối mi được không?",
      a: "Được. Chỉ cần chọn độ dài và độ cong sao cho ngọn mi không chạm tròng kính khi bạn chớp mắt. Mang kính theo khi đi nối để thợ đo khoảng cách thật.",
    },
    {
      q: "Người đeo kính nên nối mi dài bao nhiêu?",
      a: "Không có một con số chung. Trong video, 13 mm cong C chạm kính, còn 10 mm cong D và 9 mm cong L thì không. Độ dài hợp với bạn tùy gọng kính, cách đeo và mi thật.",
    },
    {
      q: "Đeo kính nên chọn mi nối độ cong nào?",
      a: "Độ cong mạnh như D hoặc L thường hợp hơn C, vì ngọn mi hướng lên trên thay vì chĩa về phía tròng. L gần như dựng thẳng, hợp kính đeo sát mắt.",
    },
    {
      q: "Mi nối chạm kính có sao không?",
      a: "Mi chạm kính gây vướng mỗi lần chớp mắt, làm tròng kính có vệt và khiến sợi mi bị cọ nhiều lần mỗi ngày. Nếu bị vậy, hãy nhờ thợ xem lại độ dài và độ cong ở lần dặm.",
    },
    {
      q: "Đeo kính áp tròng có cần tháo khi nối mi không?",
      a: "Thường là có. Bạn nhắm mắt khá lâu trong lúc nối, nên thợ sẽ nhờ bạn tháo kính áp tròng trước. Mang theo hộp đựng hoặc kính gọng để đeo về.",
    },
  ],
  related: ["do-cong-theo-mat", "dang-mi-dang-mat", "noi-mi-vs-uon-mi", "cham-soc-sau-lam-mi"],
};

export default article;
