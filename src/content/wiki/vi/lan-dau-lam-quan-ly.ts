import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lan-dau-lam-quan-ly/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "lan-dau-lam-quan-ly-tiem-nail",
  lesson: "lan-dau-lam-quan-ly",
  category: "salon",
  title: "Lần đầu làm quản lý tiệm nail: nhắc bạn thân đi trễ mà không mất bạn",
  metaTitle: "Lần đầu làm quản lý tiệm nail: nhắc bạn thân đi trễ",
  metaDescription:
    "Lần đầu làm quản lý tiệm nail, Linh nhắc bạn thân trước mặt cả nhóm và bị giận. Bốn bước làm lại, câu nói mẫu, bảng ai quyết việc gì và phần của chủ tiệm.",
  keyword: "lần đầu làm quản lý",
  keywords: ["quản lý bạn thân ở tiệm nail", "nhắc nhân viên đi trễ", "thợ nail đi trễ", "chủ tiệm giao quyền cho quản lý", "nói chuyện riêng với nhân viên"],
  excerpt: "Vy trễ ba ngày trong tuần đầu Linh làm quản lý. Linh nhắc giữa tiệm, Vy giận. Chị Thu chỉ Linh làm lại bốn bước, rồi làm luôn phần việc của chủ.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lan-dau-lam-quan-ly"),
    alt: "Tranh minh họa: bên trái cô thợ tóc cột đuôi ngựa cầm bảng kẹp và chùm chìa khóa, bên phải hai cô thợ đang bực nhau",
  },
  takeaways: [
    "Chuyện nhắc nhở thì **nói riêng, hai người thôi**.",
    "Nói **việc đã xảy ra**: mấy ngày, mấy phút, khách phải chờ. Đừng nói về con người.",
    "**Hỏi lý do trước**, rồi mới bàn cách sửa.",
    "Chốt lại một cách cụ thể, có giờ rõ ràng, và hẹn ngày xem lại.",
    "Chủ tiệm phải nói với **cả nhóm** người quản lý được quyết việc gì.",
  ],
  intro: [
    "Lần đầu làm quản lý mà người đi trễ lại là bạn thân thì khó thật. Linh giờ coi tiệm cũ, tuần đầu Vy trễ ba ngày. Linh nhắc ngay trước mặt cả nhóm. Vy giận: “Lên quản lý rồi khó vậy?” Tối đó Linh gọi chị Thu: “Chị ơi, em mất bạn rồi.”",
    "Bài viết này đi cùng bài học video “Lần đầu làm quản lý: nhắc bạn mà không mất bạn” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, giờ giấc là ví dụ. Bài nói về cách trò chuyện trong tiệm. Giờ làm, cảnh cáo hay cho nghỉ việc thì theo luật và hợp đồng, mỗi nước một khác, bạn hỏi cơ quan lao động hoặc người có chuyên môn trước.",
  ],
  sections: [
    {
      id: "vi-sao-vy-gian",
      title: "Vì sao Linh nói đúng mà Vy vẫn giận?",
      blocks: [
        { p: "Vy trễ thật, Linh nhắc không sai. Sai ở chỗ nhắc. Trước mặt cả nhóm, Vy không nghe được chữ “trễ” nữa, Vy chỉ nghe thấy mình bị bẽ mặt. Mà người vừa làm mình bẽ mặt hôm qua còn ngồi ăn trưa chung." },
        { p: "Linh cũng không dễ chịu gì. Người mới lên quản lý hay rơi vào hai đầu. Hoặc né luôn vì sợ mất lòng, rồi cả nhóm bắt đầu trễ theo. Hoặc nói thật gắt để ai cũng thấy mình là quản lý. Cách của chị Thu nằm ở giữa: nói thẳng, nói riêng, và nghe." },
      ],
    },
    {
      id: "bon-buoc-lam-lai",
      title: "Làm lại, bốn bước",
      blocks: [
        { h3: "Bước 1: nói riêng" },
        { p: "Hai người thôi, chỗ không ai nghe thấy. Đừng nhắn trong nhóm chung, vì nhóm chung cũng là trước mặt mọi người. Hẹn nhẹ nhàng: “Hết khách chị em mình ngồi mười phút nha.” Đợt trước lỡ nói giữa tiệm thì mở đầu bằng lời xin lỗi về chuyện đó." },
        { h3: "Bước 2: nói việc, đừng nói người" },
        { img: { src: img("noi-viec-dung-noi-nguoi"), w: 900, h: 980, alt: "Khung hình video “Nói việc, đừng nói người”: tin nhắn của Linh “3 ngày em trễ 20 phút, khách phải chờ.”", caption: "Ba ngày, hai mươi phút, khách chờ: ba điều không cãi được." } },
        { p: "Linh nói: “Ba ngày em tới trễ hai mươi phút, khách phải ngồi chờ.” Câu này chỉ có số và chuyện đã xảy ra, Vy không cãi được mà cũng không bị chê. Trước khi nói, mở lịch xem lại cho đúng ngày. Bảng dưới đổi vài câu hay buột miệng:" },
        {
          table: {
            head: ["Đừng nói", "Nói thay bằng"],
            rows: [
              ["“Em lúc nào cũng trễ.”", "“Tuần này ba ngày em tới lúc 9 giờ 20.”"],
              ["“Em vô trách nhiệm quá.”", "“Khách 9 giờ phải ngồi chờ hai mươi phút.”"],
              ["“Ai cũng phàn nàn về em.”", "“Hôm thứ Tư chị phải mở máy và dọn bàn giùm em.”"],
              ["“Em phải biết tự giác chứ.”", "“Từ tuần sau mình làm sao cho kịp khách đầu tiên?”"],
            ],
          },
        },
        { h3: "Bước 3: hỏi lý do trước" },
        { img: { src: img("hoi-ly-do-truoc"), w: 900, h: 980, alt: "Khung hình video “Hỏi lý do trước”: tin nhắn của Vy “Sáng em phải chở em trai đi học.”", caption: "Vy không lười. Vy có việc nhà mà chưa dám nói." } },
        { p: "“Có chuyện gì hả em?” rồi im lặng, để Vy nói. Vy nói nhỏ: “Sáng em phải chở em trai đi học.” Vậy là khác hẳn với ngủ quên. Nếu Linh la trước khi hỏi, Linh sẽ không bao giờ biết chuyện này. Lý do riêng tư thì giữ kín, cả nhóm chỉ cần biết giờ mới." },
        { h3: "Bước 4: tìm cách, rồi chốt lại" },
        { img: { src: img("tim-cach-roi-chot"), w: 900, h: 980, alt: "Khung hình video “Tìm cách, rồi chốt”: vô ca lúc 9 giờ 30", caption: "Chốt bằng một giờ cụ thể." } },
        { p: "Vy vô ca lúc chín giờ rưỡi, và về trễ hơn nửa tiếng. Số giờ làm vẫn như cũ, tiệm có người dọn cuối ngày, khách đầu của Vy không phải chờ nữa. Đổi giờ thì ghi lại, và xem hợp đồng với luật nơi bạn ở có đòi hỏi gì không." },
        { p: "Chốt xong thì sửa lịch liền. Trên VaraaAi, mỗi [nhân viên](lesson:nhan-vien) có lịch làm việc riêng. Đổi giờ của Vy thành 9 giờ 30 thì khách không còn đặt được Vy lúc 9 giờ." },
      ],
    },
    {
      id: "cuoc-noi-chuyen-mau",
      title: "Cả cuộc nói chuyện, mười phút",
      blocks: [
        { p: "Đọc trước một lần cho quen miệng, rồi nói theo cách của bạn:" },
        {
          ul: [
            "**Mở đầu:** “Hôm qua chị nói em trước mặt mọi người, chị xin lỗi. Chuyện đó chị phải nói riêng.”",
            "**Việc:** “Tuần này ba ngày em tới trễ hai mươi phút, khách 9 giờ phải ngồi chờ.”",
            "**Hỏi:** “Buổi sáng có chuyện gì hả em?” Rồi nghe cho hết.",
            "**Tìm cách:** “Vậy mấy giờ thì em tới chắc chắn được?”",
            "**Chốt:** “Từ thứ Hai em vô 9 giờ 30, về trễ hơn nửa tiếng. Hai tuần nữa mình coi lại nha.”",
            "**Kết:** “Hôm nào kẹt thì nhắn chị trước 8 giờ rưỡi, chị báo khách.”",
          ],
        },
        { note: "Hỏi nhiều hơn nói. Nếu mười phút mà chỉ có một người nói thì đó là la, chưa phải nói chuyện.", kind: "tip", title: "Dấu hiệu dễ nhận ra" },
        { p: "Hai tuần sau, giữ đúng hẹn. Vy đúng giờ thì nói một câu cảm ơn. Vẫn trễ thì ngồi riêng lần nữa, nói lại điều đã chốt và báo chị Thu. Từ đây trở đi có thể dính tới hợp đồng, đừng để Linh tự xử một mình." },
      ],
    },
    {
      id: "phan-cua-chu-tiem",
      title: "Phần của chủ: nói rõ ai quyết việc gì",
      blocks: [
        { p: "Vy không nghe Linh một phần vì chưa ai nói với Vy là Linh được quyết. Hôm trước còn là bạn cùng bàn, hôm sau tự nhiên sắp ca. Chỗ này là việc của chị Thu. Chị nói với cả nhóm, có mặt Linh:" },
        { note: "“Từ tuần này, lịch làm và đổi ca thì Linh quyết. Muốn đổi thì báo Linh trước một ngày. Lương và giá thì vẫn hỏi chị. Ai hỏi chị chuyện ca, chị sẽ chỉ qua Linh.”", kind: "info", title: "Lời chị Thu nói với cả nhóm" },
        { img: { src: img("ai-quyet-viec-gi"), w: 900, h: 980, alt: "Khung hình video bảng “Ai quyết việc gì?”: lịch làm, xếp ca mỗi tuần: Linh; đổi ca, báo trước 1 ngày: Linh; lương và giá, hỏi trước khi hứa: chị Thu", caption: "Ba dòng, dán trong phòng thợ." } },
        { p: "Ba dòng trong video là khung. Hai dòng cuối bảng dưới đây là gợi ý thêm, vì đó là những chuyện hay kẹt nhất khi chủ không có mặt:" },
        {
          table: {
            head: ["Việc", "Ai quyết", "Cách làm"],
            rows: [
              ["Lịch làm", "Linh", "Xếp ca mỗi tuần, đăng cho cả nhóm cùng thấy"],
              ["Đổi ca", "Linh", "Báo trước một ngày"],
              ["Lương và giá", "Chị Thu", "Linh hỏi trước khi hứa với ai"],
              ["Khách chê, cần làm lại", "Linh", "Làm lại miễn phí, ghi sổ, tối báo chị Thu"],
              ["Nhắc lần thứ hai về cùng một chuyện", "Linh và chị Thu", "Bàn trước với nhau rồi mới nói"],
            ],
          },
        },
        { p: "Nói xong thì chủ phải giữ lời. Vy gọi thẳng chị Thu xin đổi ca, chị trả lời: “Em hỏi Linh nha.” Chỉ một lần chị gật đầu qua mặt Linh là cả nhóm biết đường đi vòng. Cách chọn và giao việc từng phần thì có ở bài [chọn người quản lý](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "van-la-ban",
      title: "Quản lý và vẫn là bạn",
      blocks: [
        { p: "Hết giờ, hai đứa vẫn đi uống trà sữa. Được vậy là nhờ tách ra. Trong giờ làm, Linh là người sắp ca. Ngoài giờ, chuyện tiệm để ở tiệm." },
        { p: "Ba điều Linh tự dặn mình, bạn dùng thử:" },
        {
          ul: [
            "Bạn thân cũng theo cùng một luật. Vy được đổi giờ vì có lý do và khách không bị ảnh hưởng, người khác xin như vậy cũng được xem xét y như vậy.",
            "Không kể chuyện lương hay chuyện riêng của người khác bên ly trà sữa.",
            "Có chuyện thì nói trong tuần, đừng để dành rồi tuôn ra một lần.",
          ],
        },
        { p: "Chuyện giận nhau giữa hai người thợ với nhau thì hơi khác, vì có người đứng giữa. Bài [hai thợ giận nhau](lesson:hai-tho-gian-nhau) nói riêng về chuyện đó." },
      ],
    },
  ],
  howTo: {
    title: "Tuần đầu của người mới lên quản lý",
    id: "tuan-dau-lam-quan-ly",
    after: "van-la-ban",
    steps: [
      { name: "Chủ tiệm báo cả nhóm", text: "Nói rõ ai quyết lịch, ai quyết đổi ca, ai quyết lương và giá. Người quản lý phải có mặt." },
      { name: "Dán bảng ai quyết việc gì", text: "Ba tới năm dòng, để trong phòng thợ." },
      { name: "Ngồi riêng với từng người mười phút", text: "Hỏi: giờ nào em thấy khó, điều gì đang làm em bực, em cần gì ở chị." },
      { name: "Ghi việc, đừng ghi cảm giác", text: "Có chuyện thì ghi ngày, giờ, khách bị ảnh hưởng ra sao. Nói riêng trong vòng một hai ngày." },
      { name: "Cuối tuần gặp chủ tiệm", text: "Mười lăm phút: chuyện gì đã quyết, chuyện gì chưa dám quyết, tuần sau cần giúp gì." },
    ],
  },
  faq: [
    { q: "Lần đầu làm quản lý nên nhắc nhân viên đi trễ thế nào?", a: "Nói riêng, nêu ngày và số phút trễ, nói khách bị ảnh hưởng ra sao, rồi hỏi lý do. Sau đó cùng chốt một giờ cụ thể và hẹn ngày xem lại." },
    { q: "Lỡ la bạn trước mặt cả nhóm rồi thì làm sao?", a: "Xin lỗi về cách nói, đừng rút lại chuyện đi trễ. Ví dụ: “Chị nói em giữa tiệm là chị sai. Còn chuyện trễ thì mình ngồi bàn nha.”" },
    { q: "Cho một người đổi giờ thì người khác xin theo có được không?", a: "Cứ xem từng trường hợp theo cùng một cách: có lý do gì, tiệm còn đủ người không, khách có bị ảnh hưởng không. Cách xét giống nhau thì kết quả khác nhau vẫn giải thích được." },
    { q: "Thợ cứ gọi thẳng cho chủ, bỏ qua quản lý thì sao?", a: "Chủ chỉ người đó quay lại hỏi quản lý, lần nào cũng vậy. Nếu chủ trả lời giùm, người quản lý chỉ còn cái tên." },
    { q: "Nhắc nhiều lần vẫn trễ thì có được trừ lương hay cho nghỉ không?", a: "Việc này phụ thuộc luật lao động và hợp đồng nơi bạn ở, bài này không trả lời thay được. Hỏi cơ quan lao động hoặc người có chuyên môn trước khi làm." },
  ],
  related: ["chon-nguoi-quan-ly", "hai-tho-gian-nhau", "vang-mat-xem-gi-moi-toi", "chu-tiem-giao-viec"],
};

export default article;
