import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-noi-lam-tu-nhien/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-tu-van-khach-lam-nail",
  lesson: "khach-noi-lam-tu-nhien",
  category: "salon",
  title: "Cách tư vấn khách làm nail khi khách nói “tự nhiên thôi em”: 3 câu hỏi, 1 phút",
  metaTitle: "Cách tư vấn khách làm nail: 3 câu hỏi trước khi làm",
  metaDescription:
    "Cách tư vấn khách làm nail khi khách chỉ nói “tự nhiên thôi em”: ba câu hỏi chưa tới một phút, câu nhắc lại để chốt mẫu và bảng dịch những câu khó hiểu.",
  keyword: "cách tư vấn khách làm nail",
  keywords: ["khách nói làm tự nhiên", "câu hỏi tư vấn khách làm móng", "khách chê móng đơn giản", "kịch bản tư vấn tiệm nail", "chốt mẫu móng với khách"],
  excerpt: "“Nhẹ nhàng, tự nhiên thôi em” có thể là màu nhạt, có thể là chút lấp lánh, cũng có thể là làm cho nhanh. Ba câu hỏi giúp thợ biết khách đang nói tới cái nào.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-noi-lam-tu-nhien"),
    alt: "Tranh minh họa: bên trái là khách mặc áo len xanh, bên phải là chủ tiệm và thợ nail ngồi nói chuyện bên bàn",
  },
  takeaways: [
    "Cùng câu “tự nhiên thôi”, mỗi khách hiểu một kiểu: màu nhạt, chút lấp lánh, hoặc làm cho nhanh.",
    "Hỏi ba câu: **có hình mẫu không, hằng ngày chị làm gì, có gì chị không thích không**.",
    "**Nhắc lại một lần** màu, độ dài, trang trí. Khách gật đầu rồi mới làm.",
    "Một phút hỏi đỡ được một tiếng sửa lại.",
    "Ghi lại câu trả lời để lần sau khỏi hỏi từ đầu.",
  ],
  intro: [
    "Cách tư vấn khách làm nail hay bị bỏ qua nhất lại là lúc khách dễ chịu nhất. Khách ngồi xuống, cười: “Làm nhẹ nhàng, tự nhiên thôi em.” Nghe thoải mái quá nên thợ bắt tay vào làm luôn, và một tiếng sau mới biết hai người nghĩ tới hai bộ móng khác nhau.",
    "Bài viết đi cùng bài học video “Khách nói “tự nhiên thôi em”: hỏi lại sao cho trúng?” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu, Linh và người khách là nhân vật minh họa. Bảng dịch câu nói và các tình huống khó bên dưới là phần viết thêm để thợ trong tiệm tập với nhau.",
  ],
  sections: [
    {
      id: "mot-cau-nhieu-nghia",
      title: "Một câu “tự nhiên”, ba ý khác nhau",
      blocks: [
        { p: "Linh nghe khách nói “tự nhiên”, liền làm màu hồng nhạt, móng ngắn, không vẽ gì hết. Một tiếng sau, khách nhìn tay: “Ủa, sao đơn giản quá vậy?” Linh không làm sai kỹ thuật. Khách cũng không đổi ý. Chữ “tự nhiên” trong đầu mỗi người là một hình khác." },
        { img: { src: img("tu-nhien-la-gi"), w: 900, h: 980, alt: "Khung hình video “Tự nhiên là…”: khách A muốn màu nhạt, khách B muốn một chút lấp lánh, khách C muốn làm cho nhanh", caption: "Cùng hai chữ, ba khách muốn ba thứ." } },
        { p: "Những câu kiểu này có nhiều: “tùy em”, “sao cũng được”, “đẹp là được”. Khách nói vậy vì ngại, vì chưa biết gọi tên kiểu mình thích, hoặc vì tin bạn. Việc của thợ là hỏi tiếp một câu nhẹ nhàng. Bảng dưới là gợi ý, không phải từ điển." },
        {
          table: {
            head: ["Khách nói", "Có thể khách muốn", "Câu hỏi lại"],
            rows: [
              ["“Tự nhiên thôi em”", "Màu nhạt, hoặc chút lấp lánh, hoặc làm nhanh", "“Chị thích trơn hẳn hay có một điểm nhỏ lấp lánh ạ?”"],
              ["“Tùy em”", "Muốn được gợi ý, chưa biết chọn gì", "“Em đưa chị hai mẫu, chị chỉ em mẫu nào gần ý hơn nha?”"],
              ["“Đừng dài quá”", "Độ dài bao nhiêu thì chưa rõ", "“Ngang đầu ngón tay hay dài hơn một chút vậy chị?”"],
              ["“Giống lần trước”", "Nhớ là thích, có thể không nhớ chi tiết", "“Lần trước chị làm hồng sữa, móng ngắn, đúng không chị?”"],
              ["“Nhanh giùm em”", "Sắp có việc", "“Mấy giờ chị cần đi để em chọn kiểu vừa giờ?”"],
            ],
          },
        },
      ],
    },
    {
      id: "ba-cau-hoi",
      title: "Ba câu hỏi, chưa tới một phút",
      blocks: [
        { h3: "Câu 1: “Chị có hình mẫu nào không?”" },
        { p: "Một tấm hình rõ hơn mười câu tả. Khách không có hình thì đưa bảng mẫu của tiệm hoặc ảnh bộ móng thợ đã làm, và chỉ đưa hai ba mẫu thôi. Đưa năm chục mẫu thì khách lại nói “tùy em”. Nhớ hỏi thêm khách thích gì trong hình: màu, dáng hay phần trang trí. Nhiều khi họ chỉ thích đúng một chi tiết." },
        { img: { src: img("cau-hoi-hinh-mau"), w: 900, h: 980, alt: "Khung hình video với câu hỏi “Chị có hình mẫu không?” và dòng “1 tấm hình > 10 câu tả”", caption: "Câu một: xin một tấm hình." } },
        { h3: "Câu 2: “Hằng ngày chị làm việc gì?”" },
        { p: "Câu này quyết định độ dài và độ bền. Khách rửa chén nhiều thì đừng để móng quá dài. Người gõ máy cả ngày, người bế em bé, người làm bếp đều cần một bộ móng không vướng tay. Hỏi như trò chuyện, khách trả lời rất tự nhiên." },
        { img: { src: img("cau-hoi-cong-viec-hang-ngay"), w: 900, h: 980, alt: "Khung hình video với câu hỏi “Hằng ngày chị làm gì?” và gợi ý “Rửa chén nhiều: móng ngắn”", caption: "Câu hai: đôi tay đó làm việc gì cả ngày." } },
        { h3: "Câu 3: “Có gì chị không thích không?”" },
        { p: "Đây là câu nhiều người quên hỏi. Khách khó nói mình thích gì, nhưng nói mình ghét gì thì nhanh lắm: “Chị không thích móng nhọn”, “Đừng có kim tuyến nha em”. Một câu như vậy loại ngay được nửa số mẫu." },
        { note: "Hỏi lần lượt, để khách trả lời xong mới hỏi câu tiếp. Ba câu dồn một hơi nghe giống điền phiếu hơn là tiếp khách.", kind: "tip", title: "Giọng hỏi" },
      ],
    },
    {
      id: "nhac-lai-mot-lan",
      title: "Nhắc lại một lần, đợi khách gật đầu",
      blocks: [
        { p: "Hỏi xong, nói gọn lại điều mình đã hiểu: “Vậy là hồng sữa, móng ngắn, một viên đá nhỏ, đúng không chị?” Khách gật đầu, lúc đó mới bắt đầu làm. Nếu khách ngập ngừng, đó là lúc sửa rẻ nhất trong cả buổi." },
        { img: { src: img("nhac-lai-truoc-khi-lam"), w: 900, h: 980, alt: "Khung hình video “Nhắc lại 1 lần”: hồng sữa, móng ngắn, 1 viên đá nhỏ", caption: "Nhắc lại đủ màu, độ dài và trang trí." } },
        { p: "Câu nhắc lại nên có bốn thứ: **màu, dáng và độ dài, trang trí, giá kèm thời gian**. Video nói ba thứ đầu. Giá và thời gian nên thêm vào, vì viên đá nhỏ hay đường vẽ có thể làm hóa đơn đổi khác. Ví dụ: “Hồng sữa, móng ngắn bo tròn, một viên đá ở ngón áp út, khoảng một tiếng, giá như trên bảng. Em làm nha chị?”" },
        { p: "Sơn thử một ngón cũng là cách nhắc lại. Màu trên hũ và màu trên tay khác nhau, cho khách nhìn ngón đầu tiên dưới ánh đèn rồi hãy sơn chín ngón còn lại." },
        { note: "[Bảng giá có tên và giá từng dịch vụ](lesson:bang-gia) giúp phần giá bớt ngại. Bạn chỉ tay vào dòng trang trí, khách tự thấy thêm bao nhiêu.", kind: "info" },
      ],
    },
    {
      id: "mot-phut-doi-mot-tieng",
      title: "Một phút hỏi đổi lấy một tiếng sửa",
      blocks: [
        { p: "Video tóm lại bằng một câu: hỏi một phút, đỡ một tiếng sửa lại. Thử tính theo ví dụ đó. Một thợ làm 5 khách một ngày, hỏi mỗi khách một phút thì tốn 5 phút. Cả tuần 6 ngày là 30 phút. Chỉ cần tránh được một lần làm lại trong tuần, thợ đã lời 30 phút, chưa kể khách kế tiếp không phải ngồi chờ." },
        { p: "Bạn có thể kiểm ở tiệm mình bằng cách ghi lại mỗi lần phải sửa vì “không đúng ý”. Sau vài tuần, nhìn xem thường trật ở màu, ở độ dài hay ở trang trí. Trật chỗ nào thì hỏi kỹ chỗ đó." },
        { p: "Còn nếu đã lỡ làm xong mà khách thất vọng thì đừng giải thích dài. Hỏi đúng một câu: “Chị muốn em thêm gì để vừa ý hơn?” Nhiều trường hợp chỉ cần thêm chi tiết nhỏ trên một hai ngón." },
      ],
    },
    {
      id: "ghi-lai-cho-lan-sau",
      title: "Ghi lại để lần sau khỏi hỏi từ đầu",
      blocks: [
        { p: "Ba câu trả lời đó là thông tin quý, đừng để nó mất khi khách ra về. Trong [sổ khách hàng của VaraaAi](lesson:khach-hang) có ô ghi chú nội bộ mà chỉ tiệm thấy. Một dòng là đủ: “Hồng sữa, móng ngắn bo tròn, một đá nhỏ, không thích kim tuyến, rửa chén nhiều.”" },
        { p: "Lần sau thợ nào làm cũng mở đầu được bằng câu: “Chị vẫn thích hồng sữa móng ngắn phải không ạ, hay hôm nay mình đổi chút?” Khách thấy mình được nhớ, còn thợ thì không phải đoán lại." },
        { p: "Với khách đặt lịch qua mạng, ảnh mẫu trên [trang của tiệm](lesson:ho-so-salon) làm thay một phần câu hỏi đầu tiên: khách đã xem kiểu tiệm làm trước khi tới, chỉ cần chỉ vào hình." },
      ],
    },
  ],
  howTo: {
    title: "Kịch bản tư vấn một phút",
    id: "kich-ban-mot-phut",
    after: "nhac-lai-mot-lan",
    lead: "In ra dán ở bàn làm cho đến khi cả tiệm quen miệng.",
    steps: [
      { name: "Xin hình", text: "“Chị có hình mẫu nào không, hay em đưa chị coi hai ba mẫu nha?”" },
      { name: "Hỏi về đôi tay", text: "“Hằng ngày chị làm việc gì, có hay rửa chén hay gõ máy không chị?”" },
      { name: "Hỏi điều không thích", text: "“Có gì chị không thích không, như màu nào hay dáng nào?”" },
      { name: "Nhắc lại", text: "“Vậy là hồng sữa, móng ngắn, một viên đá nhỏ, đúng không chị?”" },
      { name: "Đợi gật đầu", text: "Khách gật thì làm. Khách ngập ngừng thì hỏi: “Chị còn phân vân chỗ nào?”" },
    ],
  },
  faq: [
    { q: "Khách nói “làm tự nhiên thôi” thì nên làm màu gì?", a: "Đừng đoán màu vội. Hỏi khách có hình mẫu không và thích trơn hẳn hay có chút lấp lánh. Có người muốn màu nhạt, có người muốn một điểm nhỏ, có người chỉ muốn làm cho nhanh." },
    { q: "Hỏi nhiều có làm khách khó chịu không?", a: "Ba câu chưa tới một phút và đều hỏi về khách, nên phần lớn cuộc trò chuyện sẽ thoải mái. Hỏi từng câu một, vừa hỏi vừa xem tay khách. Khách đang vội thì nhắc lại ngắn gọn rồi làm." },
    { q: "Khách không có hình mẫu thì làm sao?", a: "Đưa hai hoặc ba mẫu khác hẳn nhau, ví dụ một bộ trơn, một bộ có đá nhỏ, một bộ có đường vẽ. Khách chỉ vào mẫu nào thì hỏi tiếp họ thích điều gì ở đó." },
    { q: "Làm xong khách mới chê đơn giản thì xử lý thế nào?", a: "Hỏi khách muốn thêm gì, rồi nói rõ phần thêm mất bao lâu và có tính tiền không. Nếu lỗi ở chỗ mình chưa hỏi kỹ, nhiều tiệm chọn thêm một chi tiết nhỏ miễn phí. Mức nào là do tiệm bạn quyết định." },
    { q: "Làm sao để cả tiệm cùng hỏi giống nhau?", a: "Dán kịch bản năm bước ở bàn làm, rồi cho thợ tập với nhau: một người đóng vai khách chỉ nói “tùy em”. Tập mười phút trước giờ mở cửa là đủ." },
  ],
  related: ["khach-moi-khong-quay-lai", "mong-bong-loi-tai-ai", "khach-hang", "bang-gia"],
};

export default article;
