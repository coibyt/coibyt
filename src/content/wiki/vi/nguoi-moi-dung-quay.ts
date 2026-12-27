import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nguoi-moi-dung-quay/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "le-tan-tiem-nail-nam-cau-can-thuoc",
  lesson: "nguoi-moi-dung-quay",
  category: "salon",
  title: "Lễ tân tiệm nail ngày đầu: năm câu cần thuộc và cách tập mười phút",
  metaTitle: "Lễ tân tiệm nail mới: năm câu trả lời cần thuộc",
  metaDescription:
    "Lễ tân tiệm nail mới vào hay run khi khách hỏi giá. Năm câu viết sẵn cho lúc bắt máy, báo giá, hết chỗ, khách chờ, chưa biết, kèm lịch tập năm ngày đầu.",
  keyword: "lễ tân tiệm nail",
  keywords: ["mẫu câu trả lời điện thoại tiệm nail", "người đứng quầy salon", "đào tạo lễ tân salon", "cách báo giá cho khách qua điện thoại", "tập xử lý khách khó tính"],
  excerpt: "Ngày đầu đứng quầy, bé Ngọc run khi khách hỏi giá. Chị Thu viết năm câu lên tấm thẻ, Linh đóng vai khách khó, tới chiều là Ngọc hết run.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-nguoi-moi-dung-quay"),
    alt: "Tranh minh họa: bên trái cô gái tóc ngắn nâu nhạt nghe điện thoại sau quầy trắng, bên phải một người khách",
  },
  takeaways: [
    "Viết **năm câu** lên một tấm thẻ nhỏ, đặt ngay cạnh điện thoại.",
    "Báo giá thì nói thẳng con số, rồi **gửi bảng giá**.",
    "Hết chỗ thì đưa **hai giờ cụ thể** cho khách chọn, đừng chỉ nói “hết chỗ rồi”.",
    "Không biết cũng được, miễn là hẹn giờ và **gọi lại đúng giờ đó**.",
    "Tập mười phút, một người đóng khách khó, trước khi để người mới tự nghe máy.",
  ],
  intro: [
    "Lễ tân tiệm nail là giọng nói đầu tiên khách nghe, và người mới nào cũng sợ cú điện thoại đầu. Tiệm hai của chị Thu vừa có người đứng quầy, bé Ngọc. Điện thoại reo, khách hỏi: “Sơn gel bao nhiêu em?” Ngọc run: “Dạ… em không biết.”",
    "Bài viết này đi cùng bài học video “Người mới đứng quầy: 5 câu cần thuộc” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật và giá là minh họa. Phần câu cho khách khó, tờ ghi cuộc gọi lại và lịch tập năm ngày là phần viết thêm, bạn chép về dùng luôn.",
  ],
  sections: [
    {
      id: "vi-sao-nguoi-moi-run",
      title: "Vì sao người mới run khi nghe máy?",
      blocks: [
        { p: "Thợ mới còn có người ngồi kế bên chỉ. Người đứng quầy thì một mình với cái điện thoại, và khách hỏi gì không ai biết trước. Ngọc không dở. Ngọc chỉ chưa có câu nào để bắt đầu." },
        { p: "Nhiều chủ tiệm đưa cho người mới cuốn bảng giá ba trang rồi nói “em học thuộc đi”. Chị Thu làm ngược lại. Chị viết đúng năm câu lên một tấm thẻ nhỏ, để ngay cạnh điện thoại. Người run vẫn đọc được một câu viết sẵn." },
        { p: "Năm câu này đủ cho phần lớn cuộc gọi ngày đầu: chào, giá, hết chỗ, phải chờ, và không biết. Mấy chuyện khác dồn hết vào câu thứ năm." },
      ],
    },
    {
      id: "nam-cau-tren-tam-the",
      title: "Năm câu trên tấm thẻ, chép là dùng được",
      blocks: [
        {
          table: {
            head: ["Lúc nào", "Nói gì", "Vì sao nói vậy"],
            rows: [
              ["1. Bắt máy", "“Dạ, tiệm Nhà Chị Thu, em Ngọc nghe.”", "Khách biết gọi đúng chỗ và biết đang nói với ai"],
              ["2. Khách hỏi giá", "“Sơn gel 250 nghìn. Em gửi bảng giá cho chị nha.”", "Có con số ngay, chi tiết đọc sau"],
              ["3. Hôm nay hết chỗ", "“Mai 10 giờ, hoặc 2 giờ. Chị chọn giờ nào?”", "Khách chọn một trong hai, dễ hơn tự nghĩ"],
              ["4. Khách phải chờ", "“Khoảng 10 phút nữa tới chị. Chị uống trà nha?”", "Biết chờ bao lâu thì đỡ sốt ruột"],
              ["5. Không biết", "“Để em hỏi, rồi gọi lại chị trước 5 giờ.”", "Có việc cụ thể, có giờ cụ thể"],
            ],
          },
        },
        { p: "Đổi tên tiệm, giá và giờ thành của bạn, rồi viết tay hoặc in chữ to. Giữ câu ngắn như nói chuyện. Câu nào Ngọc đọc lên thấy ngượng thì sửa cho hợp miệng Ngọc, miễn là đủ ý." },
      ],
    },
    {
      id: "gia-va-het-cho",
      title: "Hai câu đem khách vào lịch: giá và hết chỗ",
      blocks: [
        { img: { src: img("khach-hoi-gia"), w: 900, h: 980, alt: "Khung hình video “Khách hỏi giá”: tin nhắn của Ngọc “250K. Em gửi bảng giá cho chị nha.”", caption: "Con số trước, bảng giá sau." } },
        { p: "Đừng trả lời giá bằng câu “tùy chị ơi”. Món có một giá thì nói giá đó. Món có nhiều mức thì nói mức bắt đầu và lý do khác nhau: “Dạ đắp bột từ 350 nghìn, móng dài hoặc vẽ thêm thì em báo trước khi làm.” Số 350 là ví dụ, bạn thay bằng giá tiệm mình." },
        { p: "Sau con số là một câu hỏi: “Chị muốn làm hôm nay hay mai?” Khách gọi hỏi giá thường đang muốn đặt, đừng để cuộc gọi dừng ở con số. [Bảng giá](lesson:bang-gia) làm sẵn một lần thì lần nào gửi cũng nhanh." },
        { img: { src: img("hom-nay-het-cho"), w: 900, h: 980, alt: "Khung hình video “Hôm nay hết chỗ”: tin nhắn của Ngọc “Mai 10 giờ hoặc 2 giờ, chị chọn giờ nào?”", caption: "Hai giờ để chọn, một buổi sáng và một buổi chiều." } },
        { p: "Muốn đưa ra được hai giờ thì Ngọc phải nhìn thấy lịch trống. Trên VaraaAi, người đứng quầy mở [trang lịch hẹn](lesson:lich-hen), thấy cột của từng thợ, rồi thêm lịch cho khách ngay trong lúc nói chuyện. Khách không chọn giờ nào cả thì gửi link cho khách tự đặt." },
        { p: "Trước khi gác máy, ghi đủ và đọc lại: tên, số điện thoại, làm món gì, ngày giờ, có xin thợ nào không. Chừng đó là đủ giữ lịch. Đừng hỏi thêm ngày sinh, địa chỉ hay chuyện riêng nếu buổi hẹn không cần tới." },
      ],
    },
    {
      id: "khach-phai-cho",
      title: "Khách ngồi chờ: nói số phút thật",
      blocks: [
        { img: { src: img("khach-phai-cho"), w: 900, h: 980, alt: "Khung hình video “Khách phải chờ”: tin nhắn của Ngọc “Khoảng 10 phút nữa. Chị uống trà nha?”", caption: "Một con số và một ly trà." } },
        { p: "“Chút xíu nữa thôi chị” là câu làm khách bực nhất, vì không ai biết chút xíu là bao lâu. Ngọc quay vào hỏi thợ trước, rồi mới nói số phút. Thà nói 15 rồi xong trong 10, còn hơn nói 5 rồi bắt khách đợi 15." },
        { p: "Hết số phút đã hứa mà vẫn chưa xong thì ra nói lại, đừng ngồi im sau quầy. Khách đang gấp thì cho khách quyền chọn: chờ thêm, đổi thợ, hay dời sang giờ khác." },
      ],
    },
    {
      id: "khi-khong-biet",
      title: "Câu thứ năm quan trọng nhất: khi không biết",
      blocks: [
        { img: { src: img("khi-khong-biet"), w: 900, h: 980, alt: "Khung hình video “Khi không biết”: tin nhắn của Ngọc “Em hỏi rồi gọi lại trước 5 giờ.”", caption: "Có giờ hẹn thì khách mới yên tâm chờ." } },
        { p: "Người mới hay đoán đại vì sợ bị chê. Đoán sai giá hay hứa sai giờ thì tiệm phải đi xin lỗi. Chị Thu dặn Ngọc: không biết cũng không sao, miễn là nhớ gọi lại." },
        { p: "Muốn nhớ thì phải ghi. Đặt một tờ giấy kế điện thoại, kẻ năm cột. Cột cuối trống là còn nợ khách một cuộc gọi:" },
        {
          table: {
            head: ["Tên, số điện thoại", "Hỏi gì", "Cần hỏi ai", "Hẹn gọi trước", "Đã gọi"],
            rows: [
              ["Chị Mai, 09…", "Làm tóc cho cô dâu, nhóm 4 người", "Anh Tuấn", "5 giờ", "✓ 4 giờ 40"],
              ["Chị Hoa, 09…", "Đổi lịch của cả hai mẹ con", "Linh", "12 giờ", ""],
            ],
          },
        },
        { p: "Tới 5 giờ mà vẫn chưa có câu trả lời thì vẫn gọi: “Dạ em Ngọc đây, em chưa hỏi được anh Tuấn. Sáng mai 10 giờ em gọi lại chị nha.” Khách giận vì bị quên, ít ai giận vì được gọi báo." },
        { p: "Có vài chuyện Ngọc nên chuyển ngay, không tự trả lời: khách nói bị ngứa, sưng, đau sau khi làm; khách đòi hoàn tiền; khách xin giảm giá. Chuyện sức khỏe thì đừng khuyên thuốc hay nói “không sao đâu”. Gọi chị Thu liền, và xem bài [khách nối mi bị ngứa mắt](lesson:noi-mi-bi-ngua-mat)." },
      ],
    },
    {
      id: "tap-muoi-phut",
      title: "Tập mười phút với khách khó tính",
      blocks: [
        { p: "Linh đóng vai khách khó, Ngọc cầm điện thoại thật. Tập đủ năm câu, xong thì khen một điểm và sửa một điểm. Tới chiều Ngọc hết run. Mấy câu dưới đây để người đóng vai khách khỏi phải nghĩ:" },
        {
          table: {
            head: ["Khách khó nói", "Người đứng quầy có thể đáp"],
            rows: [
              ["“Sao mắc vậy? Bên kia rẻ hơn mà.”", "“Dạ giá bên em là 250 nghìn, em gửi chị xem gồm những gì nha.”"],
              ["“Chị muốn đúng 5 giờ chiều nay.”", "“Dạ 5 giờ kín rồi chị. Em còn 7 giờ tối nay hoặc 10 giờ sáng mai.”"],
              ["“Chị chờ nãy giờ rồi đó.”", "“Dạ em xin lỗi chị. Em vào hỏi thợ, ra báo chị số phút liền.”"],
              ["“Vậy mà cũng không biết hả?”", "“Dạ em mới vào. Em hỏi rồi gọi lại chị trước 5 giờ nha.”"],
            ],
          },
        },
        { note: "Người mới nói câu nào cũng run là chuyện thường. Đừng nhảy vào giành điện thoại giữa cuộc gọi. Nghe xong, đợi khách gác máy, rồi hai người mới nói chuyện với nhau.", kind: "tip", title: "Cho chủ tiệm" },
        { p: "Cuối tuần hỏi Ngọc: khách hay hỏi câu gì nhất? Câu nào lặp lại ba lần thì viết thêm vào mặt sau tấm thẻ. Thợ mới cũng cần một tuần đầu có người kèm, xem bài [tuần đầu của thợ nail mới](lesson:tuan-dau-cua-tho-moi)." },
      ],
    },
  ],
  howTo: {
    title: "Lịch tập năm ngày đầu cho người đứng quầy",
    id: "lich-tap-nam-ngay",
    after: "tap-muoi-phut",
    lead: "Mỗi ngày mười phút, trước giờ mở cửa.",
    steps: [
      { name: "Ngày 1: năm câu", text: "Đọc thẻ thành tiếng, rồi đóng vai một vòng. Trong ngày có người đứng cạnh khi nghe máy." },
      { name: "Ngày 2: giá", text: "Hỏi nhanh năm món khách hay làm nhất. Quên thì nhìn bảng giá, không phạt." },
      { name: "Ngày 3: lịch", text: "Tập thêm, dời và hủy một lịch hẹn thử. Tập đưa ra hai giờ trống." },
      { name: "Ngày 4: khách khó", text: "Đóng vai bốn tình huống trong bảng. Đổi vai để người mới hiểu cảm giác của khách." },
      { name: "Ngày 5: tự nghe máy", text: "Người kèm ngồi xa hơn. Cuối ngày xem tờ gọi lại, cột “đã gọi” phải kín." },
    ],
  },
  faq: [
    { q: "Lễ tân tiệm nail cần biết những gì trong ngày đầu?", a: "Biết chào, báo giá vài món chính, đưa ra giờ trống, nói thời gian chờ, và biết hẹn gọi lại khi chưa có câu trả lời. Những việc khác học dần trong tuần." },
    { q: "Khách hỏi giá qua điện thoại thì có nên nói liền không?", a: "Nên. Nói con số, gửi bảng giá, rồi hỏi khách muốn làm ngày nào. Món nhiều mức thì nói giá bắt đầu và điều gì làm giá thay đổi." },
    { q: "Hết chỗ thì trả lời khách sao cho khéo?", a: "Đưa hai giờ cụ thể gần nhất, ví dụ mai 10 giờ hoặc 2 giờ. Khách không hợp giờ nào thì gửi link để khách tự xem lịch trống." },
    { q: "Người đứng quầy trả lời sai giá thì xử lý thế nào?", a: "Gọi lại khách càng sớm càng tốt, xin lỗi và nói giá đúng trước khi khách tới. Khách đã tới rồi thì người quản lý quyết. Sau đó xem vì sao sai, thường là do bảng giá khó đọc." },
    { q: "Tiệm nhỏ không có lễ tân thì dùng năm câu này được không?", a: "Được. Dán tấm thẻ cạnh điện thoại để thợ nào nghe máy cũng nói giống nhau. Cho khách tự đặt lịch online thì đang làm móng cũng đỡ phải nghe điện thoại." },
  ],
  related: ["tuan-dau-cua-tho-moi", "lich-hen", "mat-khach-vi-dat-lich-tin-nhan", "quy-trinh-mot-trang"],
};

export default article;
