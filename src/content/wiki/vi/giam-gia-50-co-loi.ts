import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giam-gia-50-co-loi/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "tiem-nail-giam-gia-50-phan-tram-co-loi-khong",
  lesson: "giam-gia-50-co-loi",
  category: "marketing",
  title: "Tiệm nail giảm giá 50%: bấm máy tính xem còn lời bao nhiêu",
  metaTitle: "Tiệm nail giảm giá 50% có lời không? Cách tính dễ hiểu",
  metaDescription:
    "Tiệm nail giảm giá 50% còn lời bao nhiêu một bộ? Phép tính từ 170 xuống 20 nghìn, bảng so các mức giảm, ba cách kéo khách khác và tin nhắn mẫu gửi khách.",
  keyword: "tiệm nail giảm giá 50%",
  keywords: ["khuyến mãi tiệm nail", "giảm giá có lời không", "cách kéo khách tiệm nail vắng", "ưu đãi khách quay lại tiệm nail", "giảm giá giờ vắng", "tiệm nail đối diện giảm giá"],
  excerpt: "Giảm một nửa giá không có nghĩa là lời còn một nửa. Trong ví dụ của chị Thu, lời từ 170 nghìn còn 20 nghìn một bộ, phải làm 85 khách mới bằng 10 khách giá thường.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-giam-gia-50-co-loi"),
    alt: "Tranh minh họa: bên trái chủ tiệm cầm máy tính, bên phải bốn người thợ mệt mỏi ngồi trên ghế đẩu",
  },
  takeaways: [
    "Giảm 50% thì khách trả một nửa, nhưng **vật liệu và công thợ vẫn y nguyên**. Phần lời gánh hết.",
    "Ví dụ: giá 300 nghìn còn lời 170 nghìn. Giá 150 nghìn chỉ còn **20 nghìn**.",
    "Muốn lời bằng 10 khách giá thường, tiệm phải làm **85 khách** giá một nửa.",
    "Ba cách khác: giảm nhẹ vào giờ vắng, tặng kèm mà giữ giá, ưu đãi cho lần hẹn thứ hai.",
    "Trước khi treo bảng, trừ hết chi phí rồi nhìn xem còn bao nhiêu.",
  ],
  intro: [
    "Thấy tiệm nail giảm giá 50% ngay bên kia đường, chủ tiệm nào cũng sốt ruột. Chị Thu cũng vậy: “Hay mình cũng giảm?” Linh không nói nên hay không nên, chỉ đưa máy tính: “Chị bấm thử đã.”",
    "Bài viết đi cùng video “Giảm giá 50% có lời không? Bấm thử trước khi treo bảng” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa, các con số là ví dụ. Bạn đọc xong có thể bấm lại đúng phép tính đó với giá của tiệm mình trong vài phút.",
  ],
  sections: [
    {
      id: "phep-tinh-mot-bo-mong",
      title: "Giảm 50%, một bộ móng còn lời bao nhiêu?",
      blocks: [
        { p: "Giá thường một bộ là 300 nghìn. Trừ vật liệu 30 nghìn, trừ công thợ 100 nghìn, còn 170 nghìn. Số này dùng để trả tiền nhà, điện nước, rồi mới tới phần của chủ." },
        { p: "Giảm một nửa, khách trả 150 nghìn. Hũ gel không rẻ đi, thợ vẫn ngồi đủ một tiếng, nên chi phí vẫn 130 nghìn. Còn lại 20 nghìn. Giá giảm một nửa mà phần còn lại mất gần hết: từ 170 xuống 20 là bay 150 nghìn, đúng bằng số tiền bạn vừa bớt cho khách." },
        { img: { src: img("giam-50-con-lai"), alt: "Cột tiền khi giảm 50%: khách trả một bộ 150 nghìn, trong đó công thợ 100 và vật liệu 30, phần còn lại rất mỏng", w: 900, h: 980, caption: "Công thợ và vật liệu không giảm theo giá." } },
        { p: "Giờ tính tới số khách. 10 khách giá thường để lại 1.700 nghìn. Với 20 nghìn một bộ, cần 1.700 : 20 = 85 khách mới bằng. Tiệm chị Thu có 5 ghế, vậy mỗi ghế phải làm thêm cho đủ 17 khách chỉ để về lại chỗ cũ." },
        { img: { src: img("so-khach-phai-lam"), alt: "Phép tính lời bằng 10 khách giá thường: 1.700K chia 20K bằng 85 khách", w: 900, h: 980 } },
      ],
    },
    {
      id: "bang-cac-muc-giam",
      title: "Giảm bao nhiêu thì còn chịu được?",
      blocks: [
        { p: "Vẫn bộ móng 300 nghìn với 130 nghìn chi phí, bảng dưới cho thấy từng mức giảm để lại bao nhiêu, và cần mấy khách để bằng 10 khách giá thường." },
        {
          table: {
            head: ["Mức giảm", "Khách trả", "Còn lại một bộ", "Số khách để được 1.700 nghìn"],
            rows: [
              ["Không giảm", "300 nghìn", "170 nghìn", "10"],
              ["10%", "270 nghìn", "140 nghìn", "13"],
              ["20%", "240 nghìn", "110 nghìn", "16"],
              ["30%", "210 nghìn", "80 nghìn", "22"],
              ["50%", "150 nghìn", "20 nghìn", "85"],
            ],
          },
        },
        { p: "Từ 10% lên 20%, số khách cần thêm còn vừa sức. Qua 30% là tăng rất nhanh. Mốc hòa vốn trong ví dụ là 130 nghìn một bộ, tức giảm khoảng 57%. Dưới mốc đó, càng đông càng lỗ." },
        { note: "Tiệm trả công theo phần trăm thì con số khác: giá giảm, tiền thợ cũng giảm theo. Lúc đó người chịu một phần khoản giảm là thợ. Hãy bàn trước với thợ và ghi rõ tính phần trăm trên giá gốc hay giá đã giảm. Xem thêm bài [lương, ăn chia, thuê ghế](lesson:luong-an-chia-thue-ghe).", kind: "warn", title: "Nếu tiệm ăn chia" },
      ],
    },
    {
      id: "ba-cach-khac",
      title: "Ba cách kéo khách mà không phải giảm một nửa",
      blocks: [
        { p: "Chị Thu không treo bảng theo tiệm đối diện. Chị chọn ba việc nhỏ hơn, mỗi việc có lý do riêng." },
        { img: { src: img("ba-cach-khac"), alt: "Bảng ba cách khác: giảm nhẹ giờ vắng, tặng kèm việc nhỏ giữ nguyên giá, ưu đãi lần hẹn thứ 2 để khách quay lại", w: 900, h: 980 } },
        { h3: "1. Giảm nhẹ vào giờ vắng" },
        { p: "Sáng Thứ Ba, giảm 10 phần trăm. Khách trả 270, trừ 130, vẫn còn 140 nghìn. Giờ đó ghế đang trống, thêm được khách nào hay khách đó. Nhớ ghi rõ ngày giờ, để khách cuối tuần không đòi cùng giá." },
        { img: { src: img("giam-10-sang-thu-ba"), alt: "Cột tiền khi giảm 10% sáng Thứ Ba: khách trả một bộ 270 nghìn, công thợ 100, vật liệu 30, phần còn lại 140", w: 900, h: 980 } },
        { h3: "2. Tặng kèm, giữ nguyên giá" },
        { p: "Tặng một việc ngắn và ít tốn đồ, ví dụ dưỡng da tay, dán hai viên đá, hay sửa một móng gãy. Nếu món tặng hết 10 nghìn vật liệu và không thêm mấy phút, bộ 300 vẫn để lại 160 nghìn. Bảng giá của bạn không đổi, nên sau này khỏi phải giải thích vì sao giá tăng lại." },
        { h3: "3. Ưu đãi cho lần hẹn thứ hai" },
        { p: "Khách ham rẻ làm một lần rồi đi là chuyện thường gặp. Để ưu đãi ở lần sau thì người nhận là người quay lại. Bạn có thể dùng [thẻ khách quen](lesson:the-khach-quen) miễn phí của VaraaAi để đóng dấu, hoặc chỉ cần ghi vào lịch hẹn của khách." },
      ],
    },
    {
      id: "noi-gi-khi-khach-so-gia",
      title: "Nói gì khi khách bảo “bên kia giảm một nửa kìa”?",
      blocks: [
        { p: "Khách nhắc tới tiệm đối diện chưa chắc đã muốn bỏ đi. Trả lời nhẹ nhàng, không nói xấu bên kia, rồi đưa một lựa chọn có thật." },
        {
          ul: [
            "Tại tiệm: “Dạ em có thấy. Bên em giữ giá này để làm đủ giờ cho chị. Nếu chị rảnh sáng Thứ Ba thì em bớt 10 phần trăm.”",
            "Nhắn khách cũ: “Chị ơi, sáng Thứ Ba tuần này tiệm còn hai chỗ trống, chị ghé em bớt 10 phần trăm nha. Chị chọn giờ ở link này.”",
            "Khi khách ra về: “Lần tới chị quay lại trong bốn tuần, em tặng phần dưỡng tay. Em ghi sẵn vào lịch cho chị luôn nhé?”",
          ],
        },
        { p: "Muốn biết giờ nào thật sự vắng, mở [trang lịch hẹn](lesson:lich-hen) của bốn tuần gần nhất và đếm ghế trống theo buổi. Giảm đúng buổi trống thì mới đáng, còn giảm vào chiều Thứ Bảy là bớt tiền của khách vốn đã đến." },
        { note: "Đừng ghi “chỉ hôm nay” nếu ngày nào cũng giảm, và đừng nâng giá gốc lên rồi mới giảm. Luật về quảng cáo giá mỗi nước một khác, bạn nên hỏi cơ quan địa phương trước khi treo bảng lớn.", kind: "warn" },
      ],
    },
  ],
  howTo: {
    title: "Bấm thử trước khi giảm giá",
    id: "bam-thu-truoc-khi-giam",
    after: "ba-cach-khac",
    lead: "Cần máy tính, hóa đơn vật liệu và bảng lương. Mất khoảng mười phút cho một dịch vụ.",
    steps: [
      { name: "Chọn một dịch vụ", text: "Lấy dịch vụ bạn định giảm, ghi giá thường của nó." },
      { name: "Cộng chi phí của một lần làm", text: "Vật liệu và công thợ cho đúng dịch vụ đó. Trong ví dụ là 30 + 100 = 130 nghìn." },
      { name: "Trừ ở giá đã giảm", text: "Lấy giá sau giảm trừ chi phí. Nếu còn gần 0 hoặc âm, dừng ở đây." },
      { name: "Chia ra số khách", text: "Lấy tiền lời bạn đang có chia cho phần còn lại mới. Nhìn số ghế xem có làm nổi không." },
      { name: "Thử nhỏ, có ngày kết thúc", text: "Chạy một buổi vắng trong bốn tuần, ghi số khách mới và số khách quay lại, rồi mới quyết định làm tiếp." },
    ],
  },
  faq: [
    { q: "Tiệm nail giảm giá 50% có lời không?", a: "Trong ví dụ, bộ 300 nghìn giảm còn 150, trừ 130 nghìn vật liệu và công thợ thì còn 20 nghìn. Vẫn dương, nhưng chưa trả tiền nhà. Tiệm bạn có thể còn ít hơn hoặc lỗ, nên phải tính bằng số của mình." },
    { q: "Giảm giá bao nhiêu phần trăm là hợp lý cho tiệm nail?", a: "Không có mức chung. Hãy xem phần còn lại sau chi phí. Với ví dụ ở đây, giảm 10% còn 140 nghìn một bộ và cần 13 khách để bằng 10 khách giá thường, nên làm được vào giờ vắng." },
    { q: "Tiệm đối diện giảm giá mạnh thì mình nên làm gì?", a: "Bấm phép tính của mình trước, đừng chạy theo. Sau đó chọn việc nhỏ hơn: giảm nhẹ giờ vắng, tặng kèm, hoặc ưu đãi lần hẹn thứ hai. Đồng thời nhắn cho khách cũ, vì họ đã biết tay nghề của tiệm." },
    { q: "Nên giảm giá hay tặng kèm dịch vụ?", a: "Tặng kèm giữ được giá trên bảng. Chọn món tốn ít vật liệu và ít phút. Nếu món tặng kéo dài thêm nửa tiếng thì nó tốn công thợ, có khi đắt hơn cả giảm 10%." },
    { q: "Khi nào nên giảm giá cho khách mới?", a: "Khi bạn có ghế trống và có kế hoạch cho họ quay lại. Để phần ưu đãi ở lần hẹn thứ hai thì khách có lý do trở lại, còn lần đầu tiệm vẫn thu đủ tiền công." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai", "thang-dong-thang-vang", "tang-gia-lam-nail"],
};

export default article;
