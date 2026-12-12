import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/luong-an-chia-thue-ghe/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "cach-tra-luong-tho-nail-an-chia-hay-thue-ghe",
  lesson: "luong-an-chia-thue-ghe",
  category: "salon",
  title: "Cách trả lương thợ nail: lương cứng, ăn chia hay cho thuê ghế?",
  metaTitle: "Cách trả lương thợ nail: lương cứng, ăn chia, thuê ghế",
  metaDescription:
    "Cách trả lương thợ nail: so sánh lương cứng, ăn chia 40% và cho thuê ghế bằng ví dụ tháng đông, tháng vắng, cách tính điểm hòa và mẫu thỏa thuận ghi ra giấy.",
  keyword: "cách trả lương thợ nail",
  keywords: ["ăn chia phần trăm tiệm nail", "lương cứng thợ nail", "cho thuê ghế tiệm nail", "lương cơ bản cộng phần trăm", "tỷ lệ ăn chia thợ nail", "mở tiệm nail trả lương thợ"],
  excerpt: "Cùng một người thợ, tháng đông và tháng vắng cho ra hai kết quả rất khác. Bài này tính thử từng cách trả công để bạn chọn cách hợp với tiệm mình.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-luong-an-chia-thue-ghe"),
    alt: "Tranh vẽ: bên trái chị chủ tiệm mặc áo đỏ đô, tạp dề vàng đang suy nghĩ, bên phải bốn người thợ ngồi trên ghế đẩu",
  },
  takeaways: [
    "**Lương cứng:** thợ yên tâm, nhưng tháng vắng chủ vẫn trả đủ.",
    "**Ăn chia:** tháng đông thợ nhận nhiều, tháng vắng thợ lo và có khi bỏ đi.",
    "**Cho thuê ghế:** chủ có tiền đều, đổi lại khó giữ một chất lượng chung, và còn dính hợp đồng, thuế.",
    "**Ở giữa:** lương cơ bản thấp cộng phần trăm theo bộ, hai bên cùng chia bớt rủi ro.",
    "Tính thử một tháng đông và một tháng vắng, ghi rõ ra giấy, hỏi kế toán rồi mới chọn.",
  ],
  intro: [
    "Mở tiệm xong, gần như ai cũng kẹt ở một câu: chọn cách trả lương thợ nail nào bây giờ? Lương cứng, ăn chia, hay cho thuê ghế đều có tiệm đang làm. Chọn sai thì mất tiền đã đành, đau hơn là mất luôn người thợ giỏi.",
    "Bài viết đi cùng bài học “Lương cứng, ăn chia hay cho thuê ghế?” trong khóa “Sổ tay chủ tiệm” của VaraaAi Academy. Chị Thu và Linh là nhân vật minh họa, các con số là ví dụ để bạn thấy cách tính. Hãy thay bằng số của tiệm mình trước khi quyết.",
  ],
  sections: [
    {
      id: "ba-cach-tra-cong",
      title: "Ba cách trả công thợ nail khác nhau ở chỗ nào",
      blocks: [
        { p: "Khác nhau lớn nhất là ai chịu phần thiệt khi tiệm vắng. Với lương cứng, chủ tiệm chịu. Với ăn chia, hai bên cùng giảm nhưng thợ thấy đau hơn vì đó là tiền ăn của họ. Với cho thuê ghế, người thuê chịu gần hết: khách ít hay nhiều thì tiền ghế vẫn phải trả." },
        {
          table: {
            head: ["Cách trả", "Thợ nhận gì", "Được", "Mất"],
            rows: [
              ["Lương cứng", "Ví dụ 8 triệu một tháng, đông hay vắng cũng vậy", "Thợ yên tâm, chủ dễ dự tính", "Tháng vắng chủ vẫn trả đủ, làm nhiều không được thêm"],
              ["Ăn chia", "Ví dụ 40% mỗi bộ, bộ 400K thì được 160K", "Làm nhiều nhận nhiều", "Tháng vắng thợ lo, dễ tìm chỗ khác"],
              ["Cho thuê ghế", "Toàn bộ tiền khách của mình, trừ tiền ghế và chi phí", "Chủ có tiền đều mỗi tháng", "Mỗi người làm một kiểu, khó giữ một chất lượng"],
              ["Lương cơ bản + phần trăm", "Một khoản chắc chắn, cộng thêm theo bộ", "Hai bên cùng chia rủi ro", "Phải ghi sổ kỹ, cách tính dài hơn"],
            ],
          },
        },
      ],
    },
    {
      id: "tinh-thu-dong-vang",
      title: "Tính thử: tháng đông 80 bộ, tháng vắng 40 bộ",
      blocks: [
        { p: "Lấy đúng ví dụ trong video. Một bộ móng giá 400 nghìn, Linh ăn chia 40%, tức 160 nghìn mỗi bộ. Tháng đông Linh làm 80 bộ: 80 × 160 nghìn = 12,8 triệu, hơn hẳn mức lương cứng 8 triệu." },
        { img: { src: img("thang-dong-80-bo"), alt: "Biểu đồ tháng đông 80 bộ: lương cứng 8 triệu, ăn chia 40% được 12,8 triệu, có ghi ví dụ minh họa", caption: "Tháng đông, ăn chia có lợi cho thợ.", w: 900, h: 980 } },
        { p: "Tháng vắng chỉ có 40 bộ: 40 × 160 nghìn = 6,4 triệu. Cùng một người, cùng tay nghề, mà tháng này nhận đúng một nửa tháng kia. Tiền nhà, tiền học của con thì đâu có giảm một nửa. Đó là lúc thợ bắt đầu để ý tiệm khác tuyển người." },
        { img: { src: img("thang-vang-40-bo"), alt: "Biểu đồ tháng vắng 40 bộ: lương cứng vẫn 8 triệu, ăn chia 40% chỉ còn 6,4 triệu, có ghi ví dụ minh họa", caption: "Tháng vắng, ăn chia thấp hơn lương cứng 1,6 triệu.", w: 900, h: 980 } },
        { h3: "Điểm hòa: bao nhiêu bộ thì hai cách bằng nhau" },
        { p: "Lấy lương cứng chia cho tiền công một bộ: 8 triệu ÷ 160 nghìn = 50 bộ. Thợ làm trên 50 bộ một tháng thì ăn chia lợi cho thợ hơn, dưới 50 bộ thì lương cứng lợi cho thợ hơn. Tiệm bạn chỉ cần thay hai con số là ra điểm hòa của mình." },
        { h3: "Nhìn từ phía chủ tiệm" },
        { p: "Tháng đông, 80 bộ thu 32 triệu. Trả lương cứng 8 triệu là một phần tư tiền thu. Tháng vắng, 40 bộ thu 16 triệu, cũng 8 triệu đó đã ăn mất một nửa, mà tiền mặt bằng và vật liệu còn chưa trừ. Muốn biết sau khi trừ hết thì còn bao nhiêu, xem bài [lợi nhuận một bộ móng](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "cho-thue-ghe",
      title: "Cho thuê ghế tiệm nail: nhẹ đầu hơn, nhưng khó giữ chất lượng",
      blocks: [
        { p: "Thợ trả cho tiệm một khoản cố định mỗi tháng. Khách và giá do thợ tự lo. Chủ tiệm biết chắc tháng này có bao nhiêu tiền ghế, không phải lo xếp khách cho người thuê." },
        { img: { src: img("cho-thue-ghe"), alt: "Bảng cho thuê ghế: thợ trả tiền ghế cố định mỗi tháng, khách và giá thợ tự lo", caption: "Thuê ghế: tiền ghế cố định, khách và giá người thuê tự lo.", w: 900, h: 980 } },
        { p: "Đổi lại, mỗi người làm một kiểu. Người này nhận sửa móng miễn phí, người kia không. Khách chỉ nhớ tên tiệm trên biển hiệu, nên một bộ móng làm ẩu của người thuê ghế vẫn thành tiếng xấu chung. Nếu chọn cách này, hãy thống nhất trước vài điều: vệ sinh dụng cụ, giờ ra vào, ai mua vật liệu, ai trả lời khi khách phàn nàn." },
        { note: "Thuê ghế còn dính hợp đồng và thuế, và mỗi nước một luật. Có nơi, nếu bạn vẫn xếp giờ, định giá và chia khách cho người thuê, cơ quan chức năng có thể coi đó là nhân viên. Hãy hỏi kế toán hoặc cơ quan thuế nơi tiệm hoạt động trước khi ký.", kind: "warn", title: "Hỏi trước khi ký" },
      ],
    },
    {
      id: "luong-co-ban-cong-phan-tram",
      title: "Cách ở giữa: lương cơ bản thấp cộng phần trăm theo bộ",
      blocks: [
        { p: "Nhiều tiệm chọn cách này. Thợ có một phần chắc chắn để yên tâm, chủ không phải gánh hết tháng vắng, và ai làm nhiều thì nhận nhiều." },
        { img: { src: img("luong-co-ban-cong-phan-tram"), alt: "Cách ở giữa nhiều tiệm chọn: lương cơ bản thấp là phần chắc chắn, cộng phần trăm theo bộ, làm nhiều nhận nhiều", caption: "Một phần chắc chắn, một phần theo sức làm.", w: 900, h: 980 } },
        { p: "Video không đưa con số cho cách này, nên mình lấy thử một mức: lương cơ bản 4 triệu cộng 20% mỗi bộ, tức 80 nghìn một bộ 400 nghìn. Đây chỉ là ví dụ để so." },
        {
          table: {
            head: ["Trong tháng", "Lương cứng", "Ăn chia 40%", "4 triệu + 20%"],
            rows: [
              ["Đông, 80 bộ", "8 triệu", "12,8 triệu", "10,4 triệu"],
              ["Vừa, 50 bộ", "8 triệu", "8 triệu", "8 triệu"],
              ["Vắng, 40 bộ", "8 triệu", "6,4 triệu", "7,2 triệu"],
            ],
          },
        },
        { p: "Nhìn hàng dưới cùng: tháng vắng, thợ hụt 800 nghìn so với lương cứng thay vì hụt 1,6 triệu. Chủ tiệm thì bớt được 800 nghìn đúng lúc tiệm khó. Không ai ôm hết phần thiệt. Lưu ý là lương cơ bản phải đúng mức tối thiểu theo luật nơi bạn ở, nếu nơi đó có quy định." },
      ],
    },
    {
      id: "ghi-ra-giay",
      title: "Ghi gì ra giấy để cuối tháng khỏi cãi nhau",
      blocks: [
        { p: "Hầu hết chuyện giận nhau về tiền bắt đầu từ một câu “chị tưởng em biết rồi”. Một tờ giấy hai bên cùng ký, trả lời đủ những câu dưới đây, sẽ đỡ rất nhiều:" },
        {
          ul: [
            "Phần trăm tính trên giá nào: giá trên bảng, giá sau khi giảm, hay giá chưa có thuế?",
            "Vật liệu trừ trước hay tiệm chịu?",
            "Khách làm lại vì bong móng thì ai chịu công?",
            "Tiền tip có thuộc trọn về thợ không?",
            "Trả lương ngày nào, xem sổ ở đâu, sai thì báo trong bao lâu?",
            "Muốn đổi cách tính thì báo trước bao nhiêu ngày?",
          ],
        },
        { note: "“Chị tính thử cho em xem hai tháng: tháng đông em nhận khoảng này, tháng vắng khoảng này. Em xem có chỗ nào chưa rõ thì hỏi chị luôn, rồi mình cùng ghi ra giấy nhé.”", kind: "tip", title: "Câu nói sẵn khi bàn với thợ" },
        { p: "Muốn tính đúng thì phải đếm đúng. Trên VaraaAi, mỗi người có lịch riêng khi bạn [thêm nhân viên](lesson:nhan-vien), và mục [doanh thu theo nhân viên](lesson:doanh-thu-nhan-vien) cho biết mỗi người thu bao nhiêu trong kỳ, tip ghi riêng. Dùng miễn phí. Tiền công cuối cùng thì bạn vẫn tự tính theo thỏa thuận của tiệm." },
      ],
    },
  ],
  howTo: {
    title: "Chọn cách trả lương cho tiệm bạn trong 5 bước",
    id: "cac-buoc-chon",
    after: "luong-co-ban-cong-phan-tram",
    lead: "Cần sổ lịch vài tháng gần nhất, máy tính và khoảng một tiếng yên tĩnh.",
    steps: [
      { name: "Tìm tháng đông nhất và vắng nhất", text: "Lật sổ, đếm số bộ mỗi thợ làm trong hai tháng đó. Đừng ước chừng, hai con số này quyết định cả bài tính." },
      { name: "Tính ba cách cho cả hai tháng", text: "Lương cứng, ăn chia, và lương cơ bản cộng phần trăm. Viết cạnh nhau như bảng ở trên, thêm một cột số tiền tiệm còn lại." },
      { name: "Tìm điểm hòa", text: "Lấy lương cứng chia cho tiền công một bộ. So với số bộ thợ thật sự làm, bạn biết ai đang có lợi." },
      { name: "Hỏi kế toán và hỏi thợ", text: "Kế toán nói về luật lao động, bảo hiểm, thuế. Thợ nói điều họ cần hơn: chắc chắn, hay được làm nhiều hưởng nhiều." },
      { name: "Ghi ra giấy, hẹn ngày xem lại", text: "Hai bên cùng ký. Hẹn sau khoảng ba tháng ngồi xem lại, có số thật trong tay thì dễ nói chuyện." },
    ],
  },
  faq: [
    { q: "Ăn chia bao nhiêu phần trăm cho thợ nail là hợp lý?", a: "Không có một con số đúng cho mọi tiệm. Video lấy 40% làm ví dụ. Bạn cần trừ mặt bằng, vật liệu, thuế rồi xem tiệm còn lại bao nhiêu trên một bộ, sau đó so với mức các tiệm quanh mình đang trả." },
    { q: "Thợ mới chưa có khách thì nên trả lương kiểu nào?", a: "Nếu chỉ ăn chia, thợ mới gần như chắc chắn nhận ít trong những tháng đầu và dễ nản. Một phần lương cơ bản giúp họ trụ lại để học và gây khách. Khi đã đều khách, hai bên có thể ngồi tính lại." },
    { q: "Cho thuê ghế có phải là trả lương không?", a: "Không. Người thuê trả tiền cho tiệm, tự lo khách và giá. Nhưng cách gọi trên giấy chưa chắc quyết định được hết, luật mỗi nước xét khác nhau, nên hãy hỏi kế toán hoặc cơ quan thuế trước." },
    { q: "Làm sao biết lương cứng hay ăn chia lợi hơn cho thợ?", a: "Lấy lương cứng chia cho tiền công một bộ. Trong ví dụ, 8 triệu chia 160 nghìn là 50 bộ. Làm nhiều hơn 50 bộ một tháng thì ăn chia cao hơn, ít hơn thì lương cứng cao hơn." },
    { q: "Đang trả lương cứng, muốn đổi sang ăn chia thì làm sao cho êm?", a: "Đừng đổi ngay từ tháng sau. Tính cho thợ xem cả tháng đông lẫn tháng vắng, hỏi ý họ, kiểm tra hợp đồng đang có và ghi thỏa thuận mới ra giấy. Đổi lương là chuyện có luật, hỏi kế toán trước khi làm." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "tho-gioi-muon-nghi", "chia-khach-cho-tho", "doanh-thu-nhan-vien"],
};

export default article;
