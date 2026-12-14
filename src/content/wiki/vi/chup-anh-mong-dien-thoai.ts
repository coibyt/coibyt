import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chup-anh-mong-dien-thoai/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "chup-anh-mong-bang-dien-thoai",
  lesson: "chup-anh-mong-dien-thoai",
  category: "marketing",
  title: "Chụp ảnh móng bằng điện thoại: bốn chỗ cần sửa để ảnh sáng, rõ và giống móng thật",
  metaTitle: "Chụp ảnh móng bằng điện thoại: sửa 4 chỗ là rõ",
  metaDescription:
    "Cách chụp ảnh móng bằng điện thoại ngay tại tiệm nail: ánh sáng cửa sổ, nền trơn, lau ống kính, chụp ba tấm. Có câu xin phép khách và bảng sửa ảnh lỗi.",
  keyword: "chụp ảnh móng bằng điện thoại",
  keywords: ["cách chụp móng đẹp", "chụp ảnh nail cho tiệm", "chụp móng bị tối", "góc chụp móng tay đẹp", "xin phép khách đăng ảnh móng", "ảnh móng thật đăng trang tiệm"],
  excerpt: "Móng đẹp mà ảnh tối thì khách lướt qua. Sửa ánh sáng, nền, ống kính và góc chụp là đủ, không cần mua máy ảnh. Kèm câu xin phép khách và cách giữ nhịp mỗi ngày một bộ.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chup-anh-mong-dien-thoai"),
    alt: "Tranh minh họa tiệm nail: bên trái cô thợ tóc đuôi ngựa dùng điện thoại chụp bàn tay của khách, bên phải cô giơ ngón tay cái",
  },
  takeaways: [
    "Đưa tay khách ra **gần cửa sổ** và tắt đèn vàng trước khi bấm máy.",
    "Trải **một tấm khăn màu be** làm nền, dọn hết chai lọ khỏi khung hình.",
    "**Lau ống kính** rồi chụp ba tấm: cả bàn tay, gần hơn, và một tấm nghiêng.",
    "Hỏi khách trước khi đăng, khách từ chối thì thôi, và ghi câu trả lời lại.",
    "Mỗi ngày một bộ, 26 ngày mở cửa là **26 bộ ảnh thật** của chính tiệm mình.",
  ],
  intro: [
    "Chụp ảnh móng bằng điện thoại thì tiệm nào cũng làm, nhưng nhiều tấm chụp xong lại không dám đăng. Linh cũng vậy: bộ móng rất đẹp, lên ảnh thì tối thui. Khách vào trang của tiệm, thấy ảnh mờ là lướt qua, đâu biết ngoài đời bộ đó đẹp cỡ nào.",
    "Bài viết này đi cùng bài học video “Chụp ảnh móng bằng điện thoại: sửa 4 chỗ là rõ” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ. Phần bảng sửa lỗi, cách chọn góc chụp và câu xin phép được viết thêm để bạn dùng ngay tại tiệm.",
  ],
  sections: [
    {
      id: "anh-sang-va-nen",
      title: "Chỗ thứ nhất và thứ hai: ánh sáng và nền",
      blocks: [
        { p: "Chị Thu không mua máy ảnh. Chị chỉ dắt Linh ra cửa sổ. Ánh sáng ban ngày đi từ một bên vào làm thấy rõ độ bóng và dáng móng, còn bóng đèn vàng thì nhuộm vàng luôn da tay lẫn màu sơn. Màu hồng sữa dưới đèn vàng trông như màu kem cũ." },
        { img: { src: img("anh-sang-cua-so"), w: 900, h: 980, alt: "Khung hình video với dòng chữ “Ánh sáng cửa sổ, tắt đèn vàng”", caption: "Ra gần cửa sổ, tắt đèn vàng rồi mới chụp." } },
        { p: "Vài điều nhỏ khi đứng ở cửa sổ:" },
        {
          ul: [
            "Để cửa sổ ở **bên cạnh** bàn tay. Cửa sổ nằm sau lưng bàn tay thì ngón tay bị tối, nằm sau lưng bạn thì bóng của bạn đổ lên móng.",
            "Nắng gắt chiếu thẳng làm móng lóa trắng một mảng. Kéo rèm mỏng lại, hoặc lùi vào trong một bước.",
            "Đừng trộn hai thứ ánh sáng. Đã chụp bằng ánh sáng ngoài trời thì tắt hẳn đèn bàn phía trên tay khách.",
            "Tắt luôn đèn flash của điện thoại. Flash để lại một chấm trắng trên mặt gel bóng.",
          ],
        },
        { p: "Tới cái nền. Bàn làm móng sau một buổi có bụi, có giấy lau, có chai cồn. Mắt người xem chạy theo mấy thứ đó trước khi nhìn tới móng. Một tấm khăn trơn màu be là đủ. Linh gấp sẵn một tấm khăn sạch trong ngăn kéo, chỉ dùng để chụp, trải ra mất vài giây." },
        { note: "Tiệm không có cửa sổ, hoặc làm khách buổi tối? Dùng một chiếc đèn ánh sáng trắng, đặt lệch sang một bên, và dùng đúng chiếc đèn đó cho mọi tấm ảnh. Ảnh trên trang sẽ đều màu với nhau.", kind: "tip", title: "Khi không có ánh sáng ban ngày" },
      ],
    },
    {
      id: "ong-kinh-va-ba-tam",
      title: "Chỗ thứ ba và thứ tư: ống kính và ba tấm ảnh",
      blocks: [
        { p: "Điện thoại của thợ bị cầm cả ngày bằng bàn tay dính dầu dưỡng và kem. Ống kính dính một lớp dầu mỏng thì ảnh đục như có sương, chỉnh kiểu gì cũng không trong lại. Lau bằng khăn mềm, khô, trước mỗi lần chụp. Đây là chỗ sửa rẻ nhất trong bốn chỗ." },
        { p: "Rồi chụp ba tấm, lần nào cũng theo đúng thứ tự đó để khỏi phải nghĩ:" },
        { img: { src: img("chup-ba-tam"), w: 900, h: 980, alt: "Khung hình video “Chụp 3 tấm”: xa, gần, nghiêng", caption: "Ba tấm cho mỗi bộ: xa, gần, nghiêng." } },
        {
          table: {
            head: ["Tấm", "Chụp thế nào", "Khách xem được gì"],
            rows: [
              ["Cả bàn tay", "Các ngón khép nhẹ, tay đặt thoải mái trên khăn", "Dáng móng và độ dài có hợp bàn tay không"],
              ["Gần hơn", "Lấy hai tới bốn ngón, chạm vào móng trên màn hình để lấy nét", "Màu sơn, nét vẽ, viền da sạch"],
              ["Nghiêng", "Hạ điện thoại thấp xuống, chụp từ bên hông", "Độ bóng và độ dày của móng"],
            ],
          },
        },
        { p: "Muốn chụp gần thì đưa máy lại gần một chút rồi cắt ảnh sau. Phóng to bằng hai ngón tay trên màn hình dễ làm ảnh vỡ. Máy đứng quá sát mà không lấy nét được thì lùi ra một gang tay. Và trước khi bấm, thoa dầu viền móng rồi lau bớt, vì da khô lên hình rất rõ." },
      ],
    },
    {
      id: "xin-phep-khach",
      title: "Xin phép khách rồi mới đăng",
      blocks: [
        { p: "Bàn tay là của khách, nên hỏi trước. Câu của Linh chỉ có một hơi: “Em đăng hình này được không chị?” Hỏi lúc khách đang ngắm móng, đưa luôn tấm ảnh cho khách xem. Đa phần câu chuyện dừng ở đó, có hoặc không." },
        { img: { src: img("xin-phep-khach"), w: 900, h: 980, alt: "Khung hình video với dòng chữ “Xin phép khách rồi mới đăng”", caption: "Hỏi một câu, khách gật rồi mới đăng." } },
        { p: "Nếu trong ảnh có mặt khách, hình xăm hay nhẫn cưới khắc tên, hỏi kỹ hơn và nói rõ sẽ đăng ở đâu. Vài câu bạn đọc lên dùng được:" },
        {
          ul: [
            "“Em chụp tay thôi nha, không có mặt chị. Em đăng lên trang của tiệm được không chị?”",
            "“Tấm này có mặt chị nè. Chị muốn em đăng, hay em cắt lại còn tay thôi?”",
            "Khách từ chối: “Dạ không sao chị, vậy em gửi hình cho chị giữ nha.”",
            "Khách đổi ý sau khi đăng: “Dạ em gỡ liền, cảm ơn chị đã nhắn.”",
          ],
        },
        { p: "Câu trả lời của khách nên ghi lại, để lần sau thợ khác khỏi đăng nhầm. Trên VaraaAi, bạn viết vào ghi chú nội bộ trong [sổ khách hàng](lesson:khach-hang), kiểu như “đồng ý đăng ảnh tay, không đăng mặt, 14/12”. Ghi chú này chỉ tiệm thấy. Quy định về hình ảnh cá nhân mỗi nước một khác, nên có gì chưa chắc thì hỏi lại cho kỹ. Khách là trẻ em thì phải hỏi cha mẹ." },
      ],
    },
    {
      id: "dung-chinh-qua-tay",
      title: "Chỉnh màu vừa thôi, để khách tới thấy đúng hình",
      blocks: [
        { p: "Ảnh hơi tối thì kéo sáng lên một chút, lệch thì cắt lại cho thẳng. Dừng ở đó. Làm da mịn như nhựa, đổi hồng thành tím, kéo móng dài ra thì tấm ảnh đang hứa một điều mà thợ không làm được. Khách tới, cầm hình so với tay mình, rồi buồn." },
        { p: "Cách thử rất dễ: giơ điện thoại cạnh bàn tay thật của khách. Hai màu nhìn giống nhau là được. Mà ảnh lấy trên mạng về cũng vậy, đừng đăng như bộ móng của tiệm. Bài [khách đưa hình mẫu](lesson:khach-dua-hinh-mau) kể chuyện khách cầm hình tới và thợ phải nói sao cho thật lòng." },
        {
          table: {
            head: ["Ảnh bị gì", "Thường là do", "Sửa thử"],
            rows: [
              ["Tối, xám", "Đứng xa cửa sổ, hoặc cửa sổ sau lưng bàn tay", "Xoay cho cửa sổ nằm bên cạnh"],
              ["Vàng khè", "Đèn vàng trong tiệm còn bật", "Tắt đèn, chụp lại"],
              ["Đục như sương", "Ống kính dính dầu", "Lau rồi chụp lại"],
              ["Móng nhòe, khăn lại nét", "Máy lấy nét nhầm chỗ", "Chạm vào móng trên màn hình"],
              ["Có vệt trắng trên móng", "Flash hoặc nắng chiếu thẳng", "Tắt flash, kéo rèm mỏng"],
              ["Rối mắt", "Chai lọ, giấy lau trong khung", "Trải khăn trơn, dọn bớt"],
            ],
          },
        },
      ],
    },
    {
      id: "moi-ngay-mot-bo",
      title: "Mỗi ngày một bộ, một tháng có 26 bộ",
      blocks: [
        { p: "Chụp hết mọi khách thì thợ mệt và bỏ cuộc sau vài hôm. Chị Thu đặt mức thấp: cả tiệm chọn một bộ mỗi ngày. Tiệm mở 26 ngày trong tháng thì cuối tháng có 26 bộ, mỗi bộ ba tấm là 78 tấm ảnh. Đăng không hết." },
        { img: { src: img("moi-ngay-mot-bo"), w: 900, h: 980, alt: "Khung hình video “Mỗi ngày 1 bộ”, một tháng được 26 bộ ảnh thật", caption: "Một bộ mỗi ngày, cuối tháng có 26 bộ." } },
        { p: "Chọn bộ nào? Đừng chỉ chọn bộ cầu kỳ nhất. Khách mới muốn biết tiệm làm bộ bình thường có sạch, có đều không. Xen kẽ sơn một màu, french, móng ngắn, móng có vẽ, đủ tông da và đủ độ tuổi. Nhìn vào là khách thấy bàn tay giống tay mình." },
        { p: "Chụp xong nhớ dùng. Vài tấm đẹp nhất để lên [hồ sơ salon](lesson:ho-so-salon), nơi khách xem trước khi đặt lịch. Phần còn lại chia ra đăng trong tuần theo [lịch đăng bài 7 ngày](lesson:lich-dang-bai-7-ngay). Và ảnh nào đăng lên cũng nên kèm [link đặt lịch](lesson:chia-se-link), để khách thích là chọn giờ được ngay." },
      ],
    },
  ],
  howTo: {
    title: "Chụp một bộ móng trong vài phút",
    id: "cac-buoc-chup",
    after: "ong-kinh-va-ba-tam",
    lead: "Làm đúng thứ tự này với bộ kế tiếp của bạn.",
    supplies: ["Điện thoại", "Một tấm khăn trơn màu be, sạch", "Khăn mềm, khô để lau ống kính", "Dầu viền móng"],
    steps: [
      { name: "Xin phép", text: "Hỏi khách có cho chụp và đăng không. Khách chỉ muốn giữ hình riêng thì chụp tặng khách." },
      { name: "Ra cửa sổ", text: "Đặt tay khách lên khăn, cửa sổ nằm một bên, tắt đèn vàng và flash." },
      { name: "Lau ống kính", text: "Lau bằng khăn mềm khô. Nhìn qua màn hình xem còn đục không." },
      { name: "Chụp ba tấm", text: "Cả bàn tay, gần hơn, rồi nghiêng. Chạm vào móng để lấy nét mỗi lần." },
      { name: "So với tay thật", text: "Giơ máy cạnh bàn tay, chỉnh sáng nhẹ nếu cần, lưu vào một thư mục chung của tiệm." },
    ],
  },
  faq: [
    { q: "Chụp ảnh móng bằng điện thoại cũ có đẹp được không?", a: "Được, nếu đủ sáng và ống kính sạch. Bốn chỗ trong video đều không tốn tiền mua máy: ánh sáng cửa sổ, khăn trơn, lau ống kính và chụp ba góc." },
    { q: "Vì sao ảnh móng hay bị vàng?", a: "Thường là do đèn vàng trong tiệm còn bật, hoặc trộn ánh sáng ngoài trời với đèn bàn. Tắt đèn vàng, ra gần cửa sổ rồi chụp lại." },
    { q: "Chỉ chụp bàn tay, không thấy mặt thì có cần xin phép không?", a: "Cứ hỏi. Nhiều người nhận ra tay mình qua nhẫn, hình xăm, vết sẹo. Hỏi mất vài giây và khách thấy được tôn trọng." },
    { q: "Nên dùng bộ lọc làm đẹp không?", a: "Chỉ nên kéo sáng nhẹ và cắt cho thẳng. Bộ lọc đổi màu sơn làm khách chọn nhầm màu, tới tiệm thấy khác hình thì thất vọng." },
    { q: "Thợ bận quá, không có lúc nào chụp thì sao?", a: "Chỉ cần một bộ mỗi ngày cho cả tiệm. Chọn bộ xong ngay trước một khoảng trống trong lịch, và cho mỗi thợ nhận một ngày trong tuần." },
  ],
  related: ["lich-dang-bai-7-ngay", "khach-dua-hinh-mau", "ho-so-salon", "chia-se-link"],
};

export default article;
