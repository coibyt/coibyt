import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dau-duong-vien-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "dau-duong-vien-mong",
  lesson: "dau-duong-vien-mong",
  category: "tips",
  title: "Dầu dưỡng viền móng: 4 câu đúng hay sai và cách thoa mỗi ngày",
  metaTitle: "Dầu dưỡng viền móng: đúng hay sai, thoa thế nào",
  metaDescription:
    "Dầu dưỡng viền móng có cần khi đã làm gel không, thoa bao lâu một lần, vì sao da khô dễ xước măng rô và cách thoa mỗi tối để bộ móng trông gọn lâu hơn.",
  keyword: "dầu dưỡng viền móng",
  keywords: ["dầu dưỡng móng", "cuticle oil là gì", "làm móng gel có cần dầu dưỡng", "xước măng rô", "cách dùng dầu dưỡng móng", "da quanh móng bị khô"],
  excerpt: "Lọ dầu nhỏ xíu mà nhiều người bỏ qua. Bốn câu đúng hay sai về dầu dưỡng viền móng, cách thoa mỗi tối và vì sao viền da mềm giúp bộ móng trông mới lâu hơn.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("giot-dau-duong-nho-len-vien-mong"),
    alt: "Giọt dầu dưỡng màu vàng óng rơi từ ống nhỏ giọt xuống viền da quanh móng tay sơn gel tím pastel, trên nền vải tím nhạt",
  },
  takeaways: [
    "Dầu dưỡng chăm phần **da quanh móng**, nên vẫn cần dù bạn sơn gel, sơn thường hay để móng trần.",
    "Thoa **mỗi ngày** mới thấy khác; một lần mỗi tuần là không đủ. Dễ nhớ nhất là trước khi đi ngủ.",
    "Da viền móng khô dễ nứt và **xước măng rô**, nhất là vào mùa đông.",
    "Viền da mềm, gọn giúp bộ móng vẫn trông gọn gàng khi móng mọc ra.",
  ],
  intro: [
    "Dầu dưỡng viền móng là lọ nhỏ nhất trên bàn làm móng, và cũng là lọ hay bị bỏ quên nhất. Nhiều người nghĩ đã làm gel thì không cần, hoặc thỉnh thoảng thoa một lần là đủ. Thật ra chính phần da quanh móng quyết định bộ móng trông gọn hay xơ xác sau vài tuần.",
    "Bài viết đi theo bài học “Dầu dưỡng viền móng: chai nhỏ hay bị bỏ quên” trong khóa “Moja Beauty: chọn kiểu, an toàn và chăm sóc tay chân” của VaraaAi Academy, khóa học cho khách từ salon Moja Beauty ở Helsinki. Bài học có dạng bốn câu đúng hay sai; ở đây mỗi câu được giải thích kỹ hơn, kèm cách thoa dầu đúng.",
  ],
  sections: [
    {
      id: "dau-duong-vien-mong-la-gi",
      title: "Dầu dưỡng viền móng là gì",
      blocks: [
        { p: "Dầu dưỡng viền móng (cuticle oil) là một loại dầu lỏng, thường đựng trong lọ có ống nhỏ giọt, cọ hoặc dạng bút. Nó được thoa lên phần da ở chân móng và hai bên mép móng, nơi da mỏng, dễ khô và dễ bong nhất." },
        { p: "Phần da này hằng ngày chịu nước, xà phòng, nước rửa tay, gió lạnh và không khí khô trong nhà có lò sưởi. Dầu dưỡng giúp nó mềm và bớt khô, để không nứt và bong ra thành những mảnh xước." },
        { img: { src: img("nho-dau-duong-len-mong-gel"), alt: "Bàn tay sơn gel tím pastel đặt trên khăn bông tím, tay kia cầm ống nhỏ giọt chấm dầu dưỡng lên viền da ở chân móng", caption: "Một giọt cho mỗi móng, nhỏ đúng vào viền da ở chân móng." } },
        { note: "Dầu dưỡng có nhiều thành phần khác nhau, đôi khi có dầu từ các loại hạt. Nếu bạn dị ứng với loại hạt nào, hãy đọc bảng thành phần trước khi mua.", kind: "info", title: "Đọc thành phần" },
      ],
    },
    {
      id: "dung-hay-sai",
      title: "4 câu đúng hay sai về dầu dưỡng viền móng",
      blocks: [
        { h3: "1. “Đã làm móng gel thì không cần dầu dưỡng.” Sai" },
        { p: "Dầu dưỡng chăm phần da quanh móng, không phải lớp gel. Dù bạn sơn gel, sơn thường, đắp móng hay để móng trần, phần da ấy vẫn khô như nhau. Với móng gel, viền da khô bong lên sát mép gel trông rất rõ, và khiến bạn muốn cạy hay cắn chỗ đó. Bài [điều gì xảy ra khi tự cạy sơn gel](lesson:tu-cay-son-gel) giải thích vì sao không nên." },
        { h3: "2. “Thoa dầu mỗi tuần một lần là đủ.” Sai" },
        { p: "Da quanh móng mất ẩm mỗi ngày, mỗi lần bạn rửa tay. Thoa một lần mỗi tuần thì gần như không kịp thấy khác. Thoa mỗi ngày mới thấy da mềm hơn, và dễ nhất là thoa trước khi đi ngủ, khi tay không phải chạm nước vài tiếng liền." },
        { img: { src: img("thoa-dau-duong-truoc-khi-ngu"), alt: "Phụ nữ ngồi trên giường buổi tối xoa dầu dưỡng vào đầu ngón tay, cạnh đó là lọ dầu nhỏ màu nâu, cuốn sách và đèn ngủ trên tủ đầu giường", caption: "Để lọ dầu cạnh giường: thấy nó mỗi tối là dễ nhớ." } },
        { h3: "3. “Da viền móng khô thì dễ bị xước măng rô.” Đúng" },
        { p: "Da khô mất độ dẻo, nên dễ nứt và bong thành những sợi da nhỏ ở mép móng, thường gọi là xước măng rô. Mùa đông là lúc chuyện này hay gặp nhất, vì không khí lạnh bên ngoài và khô bên trong nhà. Bài [giữ mi và móng không khô gãy mùa đông](lesson:mi-mong-mua-dong) có thêm vài thói quen cho mùa lạnh." },
        { img: { src: img("da-vien-mong-kho-co-xuoc-mang-ro"), alt: "Cận cảnh đầu ngón tay có móng trần, da quanh móng khô, hơi bong và có một vết xước măng rô nhỏ ở mép móng", caption: "Da quanh móng khô, bong nhẹ và có xước măng rô ở mép." } },
        { h3: "4. “Viền da mềm, gọn giúp bộ móng trông mới lâu hơn.” Đúng" },
        { p: "Sau vài tuần, móng mọc ra và để lộ một khoảng nhỏ ở chân móng. Nếu viền da quanh đó mềm và gọn, bộ móng vẫn trông gọn gàng. Nếu da khô, bong và xước, cùng bộ móng ấy trông cũ hơn hẳn, dù lớp gel vẫn còn nguyên." },
        { img: { src: img("vien-da-mem-gon-khi-mong-gel-moc-ra"), alt: "Bàn tay với bộ móng gel nude đã vài tuần, có khoảng móng mọc ra ở chân móng nhưng viền da vẫn mềm, gọn và mịn", caption: "Móng đã mọc ra nhưng viền da mềm, nên trông vẫn gọn." } },
      ],
    },
    {
      id: "xuoc-mang-ro-va-luu-y",
      title: "Xước măng rô: nên và không nên",
      blocks: [
        { p: "Khi đã lỡ có xước măng rô, cách xử lý quyết định nó lành gọn hay thành vết rách:" },
        {
          ul: [
            "**Đừng giật hay cắn.** Kéo sợi da thường làm vết rách sâu thêm vào phần da lành.",
            "**Cắt gọn sát gốc** bằng kềm cắt da sạch, rồi thoa dầu hoặc kem tay.",
            "**Thoa dầu đều mỗi tối** để những chỗ mới không bị khô và bong tiếp.",
            "**Đeo găng** khi rửa bát, lau dọn và khi ra ngoài trời lạnh.",
          ],
        },
        { note: "Nếu da quanh móng sưng đỏ, nóng, đau, có mủ hoặc không đỡ sau vài ngày, đó không còn là chuyện da khô. Hãy hỏi bác sĩ, và hoãn lịch làm móng đến khi da lành.", kind: "warn", title: "Khi nào cần đi khám" },
        { p: "Ở tiệm, viền da được làm sạch trong mỗi buổi làm móng; cách làm khác nhau giữa các kỹ thuật, như trong bài [Russian manicure và Classic manicure](lesson:russian-vs-classic). Dầu dưỡng ở nhà là phần giữ cho kết quả ấy đẹp đến lần hẹn sau." },
      ],
    },
    {
      id: "dat-lich",
      title: "Giữ bộ móng đẹp đến lần dặm sau",
      blocks: [
        { p: "Dầu dưỡng là một trong vài thói quen nhỏ giúp móng gel bền đẹp. Những thói quen ngược lại, làm gel bong sớm, có trong bài [5 thói quen làm móng gel nhanh bong](lesson:5-thoi-quen-gel-bong). Nếu bạn băn khoăn có nên cho móng “nghỉ” giữa các lần làm gel, xem bài [móng tay có cần thở](lesson:mong-co-can-tho)." },
        { p: "Bạn có thể hỏi thợ ở Moja Beauty nên chọn loại dầu nào cho da tay của mình. [Đặt lịch với Moja Beauty](/b/moja-beauty) trên VaraaAi: chọn dịch vụ, chọn giờ là xong." },
      ],
    },
  ],
  howTo: {
    title: "Cách thoa dầu dưỡng viền móng mỗi ngày",
    id: "cach-thoa-dau-duong",
    lead: "Mất chưa đến một phút, và hiệu quả nhất khi làm đều đặn mỗi tối.",
    supplies: ["Một lọ dầu dưỡng viền móng (ống nhỏ giọt, cọ hoặc dạng bút)", "Kem tay (tùy chọn)"],
    steps: [
      { name: "Tay sạch và khô", text: "Rửa tay, lau thật khô. Thoa lên da khô giúp dầu thấm đều hơn." },
      { name: "Một giọt cho mỗi móng", text: "Nhỏ một giọt nhỏ lên viền da ở chân móng. Không cần nhiều; dầu thừa chỉ làm trơn tay." },
      { name: "Xoa cho thấm", text: "Dùng đầu ngón tay cái xoa nhẹ theo vòng tròn quanh chân móng và hai bên mép móng, đến khi dầu thấm gần hết." },
      { name: "Khóa ẩm nếu muốn", text: "Sau khi dầu đã thấm, có thể thoa thêm một lớp kem tay mỏng, nhất là vào mùa đông." },
      { name: "Lặp lại mỗi tối", text: "Để lọ dầu cạnh giường để nhớ. Ban ngày, thoa thêm sau khi rửa tay nếu da đang khô." },
    ],
    after: "dung-hay-sai",
  },
  faq: [
    {
      q: "Làm móng gel có cần dầu dưỡng không?",
      a: "Có. Dầu dưỡng chăm phần da quanh móng chứ không phải lớp gel, nên dù bạn sơn gel hay không, phần da ấy vẫn cần được dưỡng.",
    },
    {
      q: "Bao lâu nên thoa dầu dưỡng viền móng một lần?",
      a: "Tốt nhất là mỗi ngày. Thoa một lần mỗi tuần gần như không thấy khác; dễ nhớ nhất là thoa trước khi đi ngủ.",
    },
    {
      q: "Vì sao hay bị xước măng rô vào mùa đông?",
      a: "Không khí lạnh bên ngoài và khô trong nhà làm da quanh móng mất ẩm. Da khô dễ nứt và bong ở mép móng, tạo thành xước măng rô. Dưỡng dầu mỗi tối và đeo găng giúp hạn chế chuyện này.",
    },
    {
      q: "Dầu dưỡng có làm sơn gel bong không?",
      a: "Dầu thoa lên da quanh móng hằng ngày không phải là thứ làm gel đã hoàn thiện bong ra. Chỉ trong ngày đi làm móng, đừng thoa dầu trước khi đến, vì thợ cần mặt móng sạch dầu để lớp gel mới bám tốt.",
    },
    {
      q: "Có nên cắt hay giật xước măng rô không?",
      a: "Đừng giật hay cắn, vì dễ làm rách sâu vào da lành. Cắt gọn sát gốc bằng kềm sạch rồi thoa dầu. Nếu chỗ đó sưng đỏ, đau hoặc có mủ, hãy hỏi bác sĩ.",
    },
  ],
  related: ["mi-mong-mua-dong", "5-thoi-quen-gel-bong", "mong-co-can-tho", "russian-vs-classic"],
};

export default article;
