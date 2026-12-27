import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/quy-trinh-mot-trang/${name}.webp`;

const article: WikiArticle = {
  locale: "vi",
  slug: "quy-trinh-don-khach-tiem-nail-mot-trang",
  lesson: "quy-trinh-mot-trang",
  category: "salon",
  title: "Quy trình đón khách tiệm nail chỉ bốn dòng: mẫu một trang cho cả hai tiệm",
  metaTitle: "Quy trình đón khách tiệm nail: mẫu một trang, 4 dòng",
  metaDescription:
    "Quy trình đón khách tiệm nail gói trong bốn dòng: chào tên, hỏi dị ứng, nhắc giá và giờ xong, mời nước. Có mẫu một trang để chép và cách viết cho người đọc.",
  keyword: "quy trình đón khách",
  keywords: ["mẫu quy trình tiệm nail", "quy trình làm việc salon", "hỏi khách dị ứng trước khi làm móng", "checklist đón khách salon", "quản lý hai tiệm nail"],
  excerpt: "Chị Thu viết hai mươi trang quy trình, một tuần sau không ai đọc. Vy viết lại bốn dòng, dán ngay chỗ làm, cả hai tiệm làm giống nhau.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-quy-trinh-mot-trang"),
    alt: "Tranh minh họa: bên trái chủ tiệm và thợ ghim một tờ danh sách lên bảng, bên phải chủ tiệm bối rối trước tủ sơn lộn xộn",
  },
  takeaways: [
    "Mỗi lần chỉ viết **một việc**, bắt đầu từ việc hay bị quên nhất.",
    "**Người làm việc đó hằng ngày** viết, chủ tiệm chỉ góp ý.",
    "Đón khách gói trong bốn dòng: chào tên, hỏi dị ứng, nhắc giá và giờ xong, mời nước.",
    "Cho **người mới làm thử**. Kẹt dòng nào thì sửa dòng đó.",
    "Dán ngay chỗ làm, giống nhau ở cả hai tiệm, có ngày sửa ở góc.",
  ],
  intro: [
    "Quy trình đón khách của chị Thu tưởng ai cũng thuộc, cho tới khi một khách quen qua tiệm hai và hỏi: “Sao bên này không ai hỏi em dị ứng gì?” Tiệm cũ có hỏi, tiệm mới quên. Linh đề nghị viết quy trình. Chị viết ra hai mươi trang, và một tuần sau cả hai mươi trang nằm trong tủ.",
    "Bài viết này đi cùng bài học video “Quy trình một trang: hai tiệm, một cách làm” của khóa “Sổ tay chủ tiệm” trong VaraaAi Academy. Nhân vật là minh họa. Mẫu một trang để chép, mẫu dọn bàn cuối ngày và phần giữ thông tin dị ứng của khách là phần viết thêm.",
  ],
  sections: [
    {
      id: "vi-sao-khong-ai-doc",
      title: "Vì sao hai mươi trang thì không ai đọc?",
      blocks: [
        { img: { src: img("sao-khong-ai-hoi-di-ung"), w: 900, h: 980, alt: "Khung hình video: tin nhắn của khách “Sao bên này không ai hỏi dị ứng?”", caption: "Khách nhận ra hai tiệm khác nhau trước cả chủ." } },
        { p: "Hai mươi trang của chị Thu không sai chữ nào. Nhưng khách đang đứng ở cửa, không ai chạy vào tủ mở trang mười bốn. Tờ giấy chỉ có ích khi người ta liếc một cái, trong lúc tay đang làm, là biết việc kế tiếp." },
        { p: "Còn một lý do nữa. Hai mươi trang đó do chủ viết một mình buổi tối. Có những bước chị nhớ từ hồi còn tự đón khách, giờ không ai làm vậy nữa. Thợ đọc thấy không giống việc của mình thì cất đi." },
        { p: "Vậy nên lần này chị đi đường khác: một việc, một trang, và người làm tự viết." },
      ],
    },
    {
      id: "chon-mot-viec",
      title: "Bước 1 và 2: chọn một việc, để người làm viết",
      blocks: [
        { img: { src: img("chon-mot-viec-thoi"), w: 900, h: 980, alt: "Khung hình video “Chọn 1 việc thôi”: việc hay quên nhất", caption: "Chị Thu chọn việc đón khách." } },
        { p: "Chọn việc nào hay bị quên nhất. Không chắc thì một tuần này kẻ một tờ giấy ở quầy, mỗi lần có chuyện quên là gạch một nét. Ví dụ cuối tuần ra như vầy:" },
        {
          table: {
            head: ["Việc bị quên", "Số lần trong tuần (ví dụ)", "Khách có thấy không?"],
            rows: [
              ["Không hỏi dị ứng", "6", "Có, và có thể gây hại"],
              ["Không nhắc giá trước khi làm", "4", "Có, tới quầy mới biết"],
              ["Không đậy hũ gel", "3", "Không, nhưng tốn tiền"],
              ["Quên tắt đèn bảng hiệu", "1", "Không"],
            ],
          },
        },
        { p: "Hai dòng đầu đều nằm ở lúc đón khách, vậy viết việc đón khách trước. Mấy việc còn lại để tháng sau." },
        { p: "Vy đón khách mỗi ngày, nên Vy viết. Chủ ngồi cạnh và chỉ hỏi: “Rồi sao nữa em?” Mười lăm phút là có bản đầu. Vy viết bằng chữ của Vy, thợ khác đọc thấy quen. Chủ sửa chỗ nào liên quan tới an toàn hoặc tiền, còn lại để nguyên." },
      ],
    },
    {
      id: "mau-bon-dong",
      title: "Mẫu một trang: bốn dòng đón khách",
      blocks: [
        { img: { src: img("don-khach-bon-dong"), w: 900, h: 980, alt: "Khung hình video “Đón khách: 4 dòng”: 1 chào bằng tên, mở lịch xem trước; 2 hỏi dị ứng, ghi vào sổ khách; 3 nhắc giá, giờ xong, trước khi bắt đầu; 4 mời nước, chỉ chỗ ngồi, khách đỡ ngại", caption: "Cả trang chỉ có bốn dòng này." } },
        { p: "Chép bảng này ra giấy, thay chữ cho hợp tiệm bạn. Cột bên phải là câu nói mẫu cho người mới, thuộc rồi thì bỏ cũng được:" },
        {
          table: {
            head: ["ĐÓN KHÁCH", "Làm gì", "Nói gì"],
            rows: [
              ["1. Chào bằng tên", "Mở lịch xem trước khi khách tới", "“Dạ chào chị Lan, em Vy đây. Hôm nay chị sơn gel phải không chị?”"],
              ["2. Hỏi dị ứng", "Ghi vào sổ khách, có thì báo thợ trước khi làm", "“Chị có dị ứng với keo, sơn, hay thứ gì bên em dùng không chị?”"],
              ["3. Nhắc giá và giờ xong", "Nói trước khi bắt đầu", "“Dạ sơn gel 250 nghìn, khoảng 40 phút, 10 giờ 40 là xong.”"],
              ["4. Mời nước, chỉ chỗ ngồi", "Chỉ chỗ treo áo, chỗ để túi", "“Chị ngồi đây nha, em lấy trà cho chị.”"],
            ],
          },
        },
        { p: "Góc dưới ghi hai dòng nhỏ: **Người viết: Vy. Sửa ngày: 27/12.** Có ngày thì ai cũng biết tờ nào mới." },
        { p: "Khách quen có cần hỏi lại dị ứng không? Có, mà hỏi ngắn hơn: “Từ lần trước tới giờ chị có bị ngứa hay dị ứng gì thêm không?” Khách nói có thì dừng lại hỏi thợ hoặc chủ trước khi làm, đừng đoán." },
      ],
    },
    {
      id: "nguoi-moi-lam-thu",
      title: "Bước 3 và 4: người mới làm thử, rồi dán chỗ làm",
      blocks: [
        { img: { src: img("nguoi-moi-lam-thu"), w: 900, h: 980, alt: "Khung hình video “Người mới làm thử”: kẹt dòng nào, sửa dòng đó", caption: "Người mới thấy ngay chỗ người cũ tưởng là hiển nhiên." } },
        { p: "Đưa tờ giấy cho Ngọc, đừng giải thích thêm. Nhìn Ngọc đón khách ba lần. Ngọc khựng ở dòng nào thì dòng đó viết chưa rõ. Ví dụ dòng “ghi vào sổ khách”, Ngọc không biết ghi ở đâu. Vậy thì viết rõ thêm: ghi vào ô ghi chú trong hồ sơ khách." },
        { p: "Lỗi nằm ở tờ giấy, không nằm ở Ngọc. Nói câu đó ra trước để người mới dám chỉ chỗ khó." },
        { p: "Sửa xong, dán tờ giấy ngay nơi làm việc đó: cạnh quầy, ngang tầm mắt, phía khách không đọc được. Cả hai tiệm dán cùng một bản. Có sửa thì in hai tờ, gỡ hai tờ cũ. Khách ghé tiệm nào cũng được đón như nhau." },
        { p: "Tháng sau, chị Thu viết trang thứ hai: dọn bàn cuối ngày. Mỗi tháng một trang thôi. Mẫu gợi ý cho trang đó:" },
        {
          ul: [
            "Bỏ đồ dùng một lần, gom dụng cụ đem rửa và khử trùng.",
            "Lau bàn, đèn và tay ghế.",
            "Đậy hũ, vặn chặt nắp, cất chai để đứng.",
            "Món gì sắp hết thì ghi lên tờ đặt hàng.",
          ],
        },
        { p: "Cách rửa và khử trùng chi tiết thì làm theo bài [vệ sinh dụng cụ](lesson:ve-sinh-dung-cu), vì dán bốn dòng lên tường không thay được phần đó." },
      ],
    },
    {
      id: "giu-thong-tin-di-ung",
      title: "Ghi dị ứng của khách ở đâu cho đúng?",
      blocks: [
        { p: "Dị ứng là thông tin sức khỏe. Chỉ hỏi điều buổi làm hôm đó cần biết, và đừng hỏi lớn giữa tiệm. Ghi vào sổ khách, đừng ghi lên giấy dán ở quầy hay nhóm chat chung." },
        { p: "Trên VaraaAi, mỗi khách trong [sổ khách hàng](lesson:khach-hang) có ô ghi chú nội bộ, chỉ tiệm thấy. Viết ngắn, đúng sự việc: “Dị ứng keo nối mi, khách tự báo ngày 27/12.” Mỗi chi nhánh có sổ riêng, vậy nên khách quen qua tiệm kia lần đầu thì vẫn phải hỏi lại. Đó cũng là lý do dòng số hai phải có ở cả hai nơi." },
        { note: "Nhiều nước có luật riêng về việc giữ thông tin sức khỏe của khách. Ở Liên minh châu Âu, luật GDPR bảo vệ loại thông tin này chặt hơn. Hỏi cơ quan bảo vệ dữ liệu hoặc người có chuyên môn xem tiệm bạn cần xin phép khách thế nào và được giữ bao lâu.", kind: "warn", title: "Kiểm tra luật nơi bạn ở" },
        { p: "Hỏi dị ứng không có nghĩa là chắc chắn không có chuyện gì. Khách bị ngứa, sưng sau khi làm thì xem bài [khách nối mi bị ngứa mắt](lesson:noi-mi-bi-ngua-mat). Còn cho người mới, tờ giấy này đi cùng [năm câu đứng quầy](lesson:nguoi-moi-dung-quay) là đủ cho tuần đầu." },
      ],
    },
  ],
  howTo: {
    title: "Viết trang đầu tiên trong một tuần",
    id: "viet-trang-dau-tien",
    after: "giu-thong-tin-di-ung",
    steps: [
      { name: "Thứ Hai: chọn một việc", text: "Việc hay quên nhất, hoặc việc quên thì khách khó chịu nhất." },
      { name: "Thứ Ba: người làm viết", text: "Người làm việc đó hằng ngày viết ra, tối đa một trang, mỗi dòng một việc." },
      { name: "Thứ Tư: bỏ bớt", text: "Đọc lớn lên. Dòng nào ai cũng tự làm thì bỏ. Cố giữ từ bốn tới sáu dòng." },
      { name: "Thứ Năm: người mới làm thử", text: "Không giải thích thêm. Kẹt ở đâu thì sửa ở đó." },
      { name: "Thứ Sáu: dán và ghi ngày", text: "Dán ở chỗ làm, cả hai tiệm cùng một bản. Hẹn một tháng sau xem lại." },
    ],
  },
  faq: [
    { q: "Quy trình đón khách tiệm nail gồm những bước nào?", a: "Trong video là bốn dòng: chào khách bằng tên, hỏi dị ứng, nhắc lại giá và giờ xong, mời nước và chỉ chỗ ngồi. Tiệm bạn có thể đổi, nhưng nên giữ trong một trang." },
    { q: "Chủ viết hay thợ viết?", a: "Người làm việc đó hằng ngày viết. Chủ đọc lại phần an toàn, giá và luật. Tờ giấy do người trong nhóm viết thì cả nhóm dễ làm theo hơn." },
    { q: "Nên viết bao nhiêu quy trình?", a: "Mỗi tháng một trang. Trang đầu chạy rồi mới viết trang sau. Viết một lúc mười trang thì dễ lại nằm trong tủ." },
    { q: "Thợ không làm theo tờ giấy thì sao?", a: "Hỏi trước khi trách: dòng nào khó làm, lúc nào hay quên. Có khi tờ giấy dán sai chỗ hoặc có dòng thừa. Sửa xong mà vẫn vậy thì nói riêng với từng người." },
    { q: "Bao lâu thì sửa lại một lần?", a: "Mỗi khi đổi giá, đổi dịch vụ hoặc có khách than phiền về đúng việc đó. Không có gì thì vài tháng đọc lại một lần. Sửa rồi nhớ đổi ngày ở góc và thay ở cả hai tiệm." },
  ],
  related: ["nguoi-moi-dung-quay", "tuan-dau-cua-tho-moi", "khach-hang", "ve-sinh-dung-cu"],
};

export default article;
