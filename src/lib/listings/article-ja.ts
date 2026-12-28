// The written introduction of a nail salon in Japan (/japan/salon/<id>), in Vietnamese, English, Finnish
// and Japanese. Same rule as article.ts: every sentence comes from what is known about that salon (its own
// website, its public Facebook page, open map data). A part nothing is known about is left out, so a salon
// with little public information gets a short text.
import { branchesOf, directionsUrl } from "./article-th";
import { fmtDate, fmtMoney, fullPrices, pagePath, placeInCity, profilePath, type JapanFacts, type JapanOffer, type Lang, type Listing, type Market } from "./index";
import type { ArticleFaq, ArticleSection } from "./article";

export type JapaneseArticleLang = Extract<Lang, "vi" | "en" | "fi" | "ja">;
type AL = JapaneseArticleLang;

/** What a salon says it does, in its name or on its website. */
export const JAPAN_OFFER: Record<JapanOffer, Record<AL, string>> = {
  gel: { vi: "sơn gel", en: "gel nails", fi: "geelikynnet", ja: "ジェルネイル" },
  paragel: { vi: "Paragel (gel nền không cần mài móng)", en: "Paragel (a base gel applied without filing the nail)", fi: "Paragel (pohjageeli ilman kynnen viilausta)", ja: "パラジェル" },
  fillin: { vi: "fill-in (dặm gel, giữ lại lớp gel nền)", en: "fill-in (the base gel stays on and only the grown part is refilled)", fi: "fill-in-huolto (pohjageeli jätetään ja vain tyvi täytetään)", ja: "フィルイン" },
  extensions: { vi: "nối móng", en: "nail extensions", fi: "kynsien pidennykset", ja: "長さ出し・スカルプ" },
  art: { vi: "vẽ và trang trí móng", en: "nail art", fi: "kynsikoristelu", ja: "ネイルアート" },
  care: { vi: "chăm sóc móng và da quanh móng", en: "nail and cuticle care", fi: "kynsien ja kynsinauhojen hoito", ja: "ネイルケア" },
  foot: { vi: "chăm sóc móng chân, bàn chân", en: "foot and toenail care", fi: "jalkojen ja varpaankynsien hoito", ja: "フットネイル・フットケア" },
  ingrown: { vi: "chăm sóc móng quặp, móng cắn ngắn", en: "care for ingrown or bitten nails", fi: "sisäänkasvaneiden tai pureskeltujen kynsien hoito", ja: "巻き爪・深爪のケア" },
  men: { vi: "nail cho nam", en: "nail care for men", fi: "miesten kynsienhoito", ja: "メンズネイル" },
  bridal: { vi: "nail cô dâu", en: "bridal nails", fi: "hääkynnet", ja: "ブライダルネイル" },
  kids: { vi: "nhận khách đi cùng trẻ nhỏ", en: "visits with children", fi: "asiointi lasten kanssa", ja: "お子さま連れの来店" },
  lashes: { vi: "nối mi, uốn mi", en: "eyelash treatments", fi: "ripsihoidot", ja: "まつげメニュー" },
  brows: { vi: "làm chân mày", en: "eyebrow treatments", fi: "kulmien käsittely", ja: "眉毛メニュー" },
  wax: { vi: "tẩy lông", en: "hair removal", fi: "ihokarvojen poisto", ja: "脱毛・ワックス" },
  hair: { vi: "làm tóc", en: "hair services", fi: "hiuspalvelut", ja: "ヘアメニュー" },
  facial: { vi: "chăm sóc da mặt", en: "facials", fi: "kasvohoidot", ja: "エステ・フェイシャル" },
};
const AND: Record<AL, string> = { vi: " và ", en: " and ", fi: " ja ", ja: "、" };
const COMMA: Record<AL, string> = { vi: ", ", en: ", ", fi: ", ", ja: "、" };
const list = (xs: string[], lang: AL) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(COMMA[lang])}${AND[lang]}${xs[xs.length - 1]}`);

const DAY: Record<string, Record<AL, string>> = {
  mo: { vi: "thứ Hai", en: "Monday", fi: "maanantai", ja: "月曜日" },
  tu: { vi: "thứ Ba", en: "Tuesday", fi: "tiistai", ja: "火曜日" },
  we: { vi: "thứ Tư", en: "Wednesday", fi: "keskiviikko", ja: "水曜日" },
  th: { vi: "thứ Năm", en: "Thursday", fi: "torstai", ja: "木曜日" },
  fr: { vi: "thứ Sáu", en: "Friday", fi: "perjantai", ja: "金曜日" },
  sa: { vi: "thứ Bảy", en: "Saturday", fi: "lauantai", ja: "土曜日" },
  su: { vi: "Chủ nhật", en: "Sunday", fi: "sunnuntai", ja: "日曜日" },
};

type Words = {
  about: (n: string) => string;
  intro: ((n: string, w: string, a: string) => string)[];
  offers: (n: string, o: string) => string;
  others: (count: number, w: string, href: string) => string;
  source: (fb: boolean, date: string) => string;
  prices: (n: string) => string;
  priceNote: (date: string) => string;
  tax: Record<"incl" | "excl" | "unknown", string>;
  noPrices: string;
  branches: (n: string) => string;
  branchText: (count: number) => string;
  way: (n: string) => string;
  wayText: (a: string) => string;
  station: (s: string, min: number) => string;
  stations: (xs: string) => string;
  directions: (href: string) => string;
  parking: string;
  near: (xs: string) => string;
  open: (n: string) => string;
  hours: (from: string, to: string) => string;
  closedDays: (d: string) => string;
  noClosed: string;
  irregular: string;
  holiday: string;
  book: (n: string) => string;
  reserve: string;
  bookOnline: string;
  bookPhone: (p: string) => string;
  bookOther: string;
  card: string;
  ask: string;
  reviews: (n: string) => string;
  reviewed: (count: number, avg: string) => string;
  notReviewed: (n: string) => string;
  km: (n: string, d: string) => string;
  q: { where: (n: string) => string; what: (n: string) => string; price: (n: string) => string; open: (n: string) => string; book: (n: string) => string; branches: (n: string) => string };
  a: { where: (n: string, a: string) => string; from: (label: string, p: string, date: string) => string; noPrice: string; branches: (count: number, xs: string) => string };
};

const W: Record<AL, Words> = {
  vi: {
    about: (n) => `Giới thiệu ${n}`,
    intro: [
      (n, w, a) => `**${n}** là tiệm nail ở ${w}, Nhật Bản. Địa chỉ: ${a}.`,
      (n, w, a) => `Bạn đang tìm chỗ làm nail ở ${w}? **${n}** nằm tại ${a}.`,
      (n, w, a) => `Tiệm nail **${n}** có địa chỉ tại ${a}, thuộc ${w}, Nhật Bản.`,
    ],
    offers: (n, o) => `Website của ${n} có nhắc đến: ${o}.`,
    others: (c, w, h) => `Danh bạ VaraaAi có thêm ${c} tiệm nail khác trong khu vực này. Xem [các tiệm nail ở ${w}](${h}) để so sánh.`,
    source: (f, d) => `Thông tin lấy từ website của tiệm${f ? ", trang Facebook của tiệm" : ""} và dữ liệu bản đồ mở Overture Maps, kiểm tra ngày ${d}.`,
    prices: (n) => `Bảng giá ${n}`,
    priceNote: (d) => `Giá do tiệm tự công bố trên website, VaraaAi đọc ngày ${d}. Tên dịch vụ được giữ nguyên tiếng Nhật để bạn dễ đưa cho tiệm xem. Giá có thể đã thay đổi, bạn hãy hỏi lại tiệm.`,
    tax: { incl: "Tiệm ghi là giá đã gồm thuế.", excl: "Tiệm ghi là giá chưa gồm thuế, nên số tiền phải trả sẽ cao hơn.", unknown: "Tiệm không ghi rõ giá đã gồm thuế hay chưa." },
    noPrices: "Chúng tôi chưa đọc được bảng giá rõ ràng trên website của tiệm, nên trang này không đoán giá thay tiệm. Bạn hãy hỏi tiệm trước khi đến.",
    branches: (n) => `Các chi nhánh cùng hệ thống với ${n}`,
    branchText: (c) => `Danh bạ có thêm ${c} tiệm dùng chung website với tiệm này:`,
    way: (n) => `Đường đến ${n}`,
    wayText: (a) => `Địa chỉ của tiệm là ${a}.`,
    station: (s, m) => `ga ${s} (${m} phút đi bộ)`,
    stations: (x) => `Theo website của tiệm, ga gần đó là ${x}.`,
    directions: (h) => `Bấm [chỉ đường bằng Google Maps](${h}) để xem đường đi từ chỗ bạn.`,
    parking: "Website của tiệm có nhắc đến chỗ đậu xe. Bạn nên hỏi trước cách đậu.",
    near: (x) => `Tiệm nail gần nhất trong danh bạ: ${x}, tính theo đường chim bay.`,
    open: (n) => `Giờ mở cửa của ${n}`,
    hours: (a, b) => `Website của tiệm ghi giờ mở cửa từ ${a} đến ${b}.`,
    closedDays: (d) => `Ngày nghỉ hằng tuần: ${d}.`,
    noClosed: "Tiệm ghi là không có ngày nghỉ cố định.",
    irregular: "Tiệm nghỉ vào những ngày không cố định, nên hãy kiểm tra trước khi đến.",
    holiday: "Giờ làm có thể khác vào ngày lễ và dịp Tết dương lịch.",
    book: (n) => `Đặt lịch ở ${n}`,
    reserve: "Tiệm nhận khách theo lịch hẹn, nên bạn cần đặt trước.",
    bookOnline: "Trên website, tiệm có dẫn đến một trang đặt lịch hoặc nhắn tin. Bạn mở được từ trang này.",
    bookPhone: (p) => `Bạn có thể gọi số ${p}.`,
    bookOther: "Bạn liên hệ tiệm qua website hoặc trang Facebook của tiệm.",
    card: "Website của tiệm có nhắc đến thanh toán bằng thẻ hoặc không dùng tiền mặt.",
    ask: "Trước khi đến, nên gửi ảnh mẫu móng bạn thích và hỏi giá, thời gian làm, phí tháo gel cũ (オフ). Nếu bạn không nói tiếng Nhật, hãy hỏi trước xem tiệm có hỗ trợ ngôn ngữ khác không.",
    reviews: (n) => `Đánh giá của khách về ${n}`,
    reviewed: (c, a) => `Tiệm có ${c} đánh giá của khách trên VaraaAi, trung bình ${a} trên 5 sao.`,
    notReviewed: (n) => `Chưa có đánh giá nào trên VaraaAi. Nếu bạn đã đến ${n}, hãy viết vài dòng ở cuối trang cho người đến sau.`,
    km: (n, d) => `${n} (khoảng ${d} km)`,
    q: { where: (n) => `${n} ở đâu?`, what: (n) => `${n} có những dịch vụ gì?`, price: (n) => `Làm nail ở ${n} giá bao nhiêu?`, open: (n) => `${n} mở cửa mấy giờ?`, book: (n) => `Đặt lịch ở ${n} thế nào?`, branches: (n) => `${n} có chi nhánh nào khác?` },
    a: { where: (n, a) => `${n} ở ${a}, Nhật Bản.`, from: (x, p, d) => `Trong bảng giá chúng tôi đọc ngày ${d}, mục “${x}” có giá ${p}.`, noPrice: "Chúng tôi chưa đọc được bảng giá rõ ràng trên website của tiệm. Bạn hãy hỏi trực tiếp tiệm.", branches: (c, x) => `Danh bạ có ${c} tiệm cùng hệ thống: ${x}.` },
  },
  en: {
    about: (n) => `About ${n}`,
    intro: [
      (n, w, a) => `**${n}** is a nail salon in ${w}, Japan. The address is ${a}.`,
      (n, w, a) => `Looking for a nail salon in ${w}? You'll find **${n}** at ${a}.`,
      (n, w, a) => `**${n}** does nails at ${a}, in ${w}, Japan.`,
    ],
    offers: (n, o) => `The website of ${n} mentions ${o}.`,
    others: (c, w, h) => `VaraaAi's directory has ${c} more nail salon${c > 1 ? "s" : ""} in this area. Compare the [nail salons in ${w}](${h}).`,
    source: (f, d) => `The details come from the salon's website${f ? ", its Facebook page" : ""} and Overture Maps open data, checked on ${d}.`,
    prices: (n) => `Prices at ${n}`,
    priceNote: (d) => `The salon published these prices on its website, and VaraaAi read them on ${d}. Service names are kept in Japanese so you can show them at the salon. Prices may have changed, so check first.`,
    tax: { incl: "The salon says these prices include tax.", excl: "The salon says tax is not included, so you will pay more than the price shown.", unknown: "The salon doesn't clearly say whether tax is included." },
    noPrices: "We couldn't read a clear price list on the salon's website, so this page doesn't guess prices. Ask the salon before you go.",
    branches: (n) => `Salons in the same group as ${n}`,
    branchText: (c) => `The directory has ${c} other salon${c > 1 ? "s" : ""} on the same website:`,
    way: (n) => `How to get to ${n}`,
    wayText: (a) => `The salon's address is ${a}.`,
    station: (s, m) => `${s} Station (${m} min on foot)`,
    stations: (x) => `According to the salon's website, it can be reached from ${x}.`,
    directions: (h) => `Open [directions in Google Maps](${h}) to see the way from where you are.`,
    parking: "The salon's website mentions parking. Ask beforehand how it works.",
    near: (x) => `The nearest other nail salons in the directory are ${x}, in a straight line.`,
    open: (n) => `Opening hours of ${n}`,
    hours: (a, b) => `The salon's website gives its hours as ${a} to ${b}.`,
    closedDays: (d) => `Weekly closing day: ${d}.`,
    noClosed: "The salon says it has no regular closing day.",
    irregular: "The salon closes on irregular days, so check before you go.",
    holiday: "Hours can differ on public holidays and around New Year.",
    book: (n) => `How to book at ${n}`,
    reserve: "The salon works by appointment, so book ahead.",
    bookOnline: "The salon's website links to a booking or chat page, which you can open from here.",
    bookPhone: (p) => `You can call ${p}.`,
    bookOther: "Contact the salon through its website or Facebook page.",
    card: "The salon's website mentions card or cashless payment.",
    ask: "Before you go, send a picture of the design you like and ask about the price, how long it takes and the fee for removing old gel (オフ). If you don't speak Japanese, ask whether the salon can help in another language.",
    reviews: (n) => `Reviews of ${n}`,
    reviewed: (c, a) => `The salon has ${c} visitor review${c > 1 ? "s" : ""} on VaraaAi, ${a} stars out of 5 on average.`,
    notReviewed: (n) => `There are no reviews on VaraaAi yet. If you've been to ${n}, leave a few lines at the bottom of the page for the next visitor.`,
    km: (n, d) => `${n} (about ${d} km)`,
    q: { where: (n) => `Where is ${n}?`, what: (n) => `What does ${n} offer?`, price: (n) => `How much does ${n} charge?`, open: (n) => `When is ${n} open?`, book: (n) => `How do I book at ${n}?`, branches: (n) => `Does ${n} have other branches?` },
    a: { where: (n, a) => `${n} is at ${a}, Japan.`, from: (x, p, d) => `In the price list we read on ${d}, “${x}” costs ${p}.`, noPrice: "We couldn't read a clear price list on the salon's website. Ask the salon directly.", branches: (c, x) => `The directory lists ${c} salons in the same group: ${x}.` },
  },
  fi: {
    about: (n) => `Tietoa: ${n}`,
    intro: [
      (n, w, a) => `**${n}** on kynsistudio Japanissa (${w}). Osoite on ${a}.`,
      (n, w, a) => `Etsitkö kynsistudiota Japanista (${w})? **${n}** löytyy osoitteesta ${a}.`,
      (n, w, a) => `Kynsistudio **${n}** sijaitsee osoitteessa ${a}. Alue: ${w}, Japani.`,
    ],
    offers: (n, o) => `Salongin verkkosivuilla mainitaan seuraavat palvelut: ${o}.`,
    others: (c, w, h) => `VaraaAin hakemistossa on tällä alueella muita kynsistudioita ${c}. Vertaa: [kynsistudiot, ${w}](${h}).`,
    source: (f, d) => `Tietojen lähteet: salongin verkkosivut${f ? ", salongin Facebook-sivu" : ""} ja avoin Overture Maps -aineisto. Tarkistettu ${d}.`,
    prices: (n) => `Hinnat: ${n}`,
    priceNote: (d) => `Salonki on julkaissut hinnat verkkosivuillaan, ja VaraaAi luki ne ${d}. Palvelujen nimet ovat japaniksi, jotta voit näyttää ne salongissa. Hinnat ovat voineet muuttua, joten tarkista ne salongilta.`,
    tax: { incl: "Salongin mukaan hinnat sisältävät veron.", excl: "Salongin mukaan vero ei sisälly hintoihin, joten maksat näytettyä enemmän.", unknown: "Salonki ei kerro selvästi, sisältyykö vero hintoihin." },
    noPrices: "Emme pystyneet lukemaan salongin verkkosivuilta selvää hinnastoa, joten emme arvaa hintoja. Kysy hinta salongilta etukäteen.",
    branches: (n) => `Saman ketjun salongit: ${n}`,
    branchText: (c) => `Hakemistossa on samalla verkkosivustolla muita salonkeja ${c}:`,
    way: (n) => `Näin löydät perille: ${n}`,
    wayText: (a) => `Salongin osoite on ${a}.`,
    station: (s, m) => `${s} (${m} min kävellen)`,
    stations: (x) => `Lähellä olevat asemat salongin verkkosivujen mukaan: ${x}.`,
    directions: (h) => `Avaa [reittiohjeet Google Mapsissa](${h}), niin näet reitin omasta sijainnistasi.`,
    parking: "Salongin verkkosivuilla mainitaan pysäköinti. Kysy ohjeet etukäteen.",
    near: (x) => `Lähimmät muut kynsistudiot hakemistossa linnuntietä: ${x}.`,
    open: (n) => `Aukioloajat: ${n}`,
    hours: (a, b) => `Salongin verkkosivujen mukaan se on avoinna klo ${a}–${b}.`,
    closedDays: (d) => `Viikoittainen vapaapäivä: ${d}.`,
    noClosed: "Salongin mukaan sillä ei ole säännöllistä vapaapäivää.",
    irregular: "Salongin vapaapäivät vaihtelevat, joten tarkista aukiolo ennen käyntiä.",
    holiday: "Aukioloajat voivat poiketa pyhäpäivinä ja vuodenvaihteessa.",
    book: (n) => `Ajanvaraus: ${n}`,
    reserve: "Salonki palvelee ajanvarauksella, joten varaa aika etukäteen.",
    bookOnline: "Salongin verkkosivuilla on linkki varaus- tai viestisivulle, jonka voit avata tältä sivulta.",
    bookPhone: (p) => `Voit soittaa numeroon ${p}.`,
    bookOther: "Ota yhteyttä salonkiin sen verkkosivujen tai Facebook-sivun kautta.",
    card: "Salongin verkkosivuilla mainitaan kortti- tai muu käteisetön maksu.",
    ask: "Lähetä etukäteen kuva mallista, josta pidät, ja kysy hinta, kesto ja vanhan geelin poiston hinta (オフ). Jos et puhu japania, kysy, palveleeko salonki muilla kielillä.",
    reviews: (n) => `Arviot: ${n}`,
    reviewed: (c, a) => `Salongilla on VaraaAissa kävijöiden arvioita ${c}, keskiarvo ${a}/5 tähteä.`,
    notReviewed: () => "VaraaAissa ei ole vielä arvioita tästä salongista. Jos olet käynyt siellä, kirjoita muutama rivi sivun alaosaan.",
    km: (n, d) => `${n} (noin ${d} km)`,
    q: { where: (n) => `Missä ${n} on?`, what: (n) => `Mitä palveluja ${n} tarjoaa?`, price: (n) => `${n}: paljonko palvelut maksavat?`, open: (n) => `${n}: milloin salonki on auki?`, book: (n) => `${n}: miten varaan ajan?`, branches: (n) => `${n}: onko muita toimipisteitä?` },
    a: { where: (n, a) => `${n}, osoite: ${a}, Japani.`, from: (x, p, d) => `Hinnastossa, jonka luimme ${d}, palvelun ”${x}” hinta on ${p}.`, noPrice: "Emme pystyneet lukemaan salongin verkkosivuilta selvää hinnastoa. Kysy hinta suoraan salongilta.", branches: (c, x) => `Hakemistossa on saman ketjun salonkeja ${c}: ${x}.` },
  },
  ja: {
    about: (n) => `${n}について`,
    intro: [
      (n, w, a) => `**${n}**は${w}にあるネイルサロンです。住所は${a}です。`,
      (n, w, a) => `${w}でネイルサロンをお探しの方へ。**${n}**の所在地は${a}です。`,
      (n, w, a) => `${n.includes("ネイルサロン") ? "" : "ネイルサロン"}**${n}**は、${w}(${a})にあります。`,
    ],
    offers: (n, o) => `${n}の公式サイトには、次のメニューや案内が掲載されています:${o}。`,
    others: (c, w, h) => `VaraaAiには、このエリアのネイルサロンがほかに${c}件掲載されています。[${w}のネイルサロン](${h})もあわせてご覧ください。`,
    source: (f, d) => `掲載情報は、サロンの公式サイト${f ? "、公式Facebookページ" : ""}、およびオープンデータ(Overture Maps)に基づきます。確認日:${d}。`,
    prices: (n) => `${n}の料金`,
    priceNote: (d) => `サロンが公式サイトで公開している料金を、VaraaAiが${d}に確認したものです。料金は変更されている場合がありますので、ご予約の際にサロンへご確認ください。`,
    tax: { incl: "サロンの表記では税込価格です。", excl: "サロンの表記では税抜価格です。お支払い額には消費税が加算されます。", unknown: "税込か税抜かは、公式サイトではっきり確認できませんでした。" },
    noPrices: "公式サイトで料金をはっきり確認できなかったため、このページには掲載していません。ご予約の前にサロンへお問い合わせください。",
    branches: (n) => `${n}の系列店`,
    branchText: (c) => `同じ公式サイトに掲載されている系列店が、ほかに${c}件あります。`,
    way: (n) => `${n}へのアクセス`,
    wayText: (a) => `住所:${a}`,
    station: (s, m) => `${s}から徒歩${m}分`,
    stations: (x) => `公式サイトの案内では、${x}です。`,
    directions: (h) => `現在地からの行き方は[Googleマップの経路案内](${h})でご確認いただけます。`,
    parking: "公式サイトに駐車場の案内があります。ご利用方法は事前にサロンへご確認ください。",
    near: (x) => `VaraaAiに掲載中の近くのネイルサロン(直線距離):${x}。`,
    open: (n) => `${n}の営業時間`,
    hours: (a, b) => `公式サイトに記載の営業時間は${a}〜${b}です。`,
    closedDays: (d) => `定休日は${d}です。`,
    noClosed: "定休日はないと案内されています。",
    irregular: "お休みは不定休です。ご来店前にご確認ください。",
    holiday: "祝日や年末年始は営業時間が異なる場合があります。",
    book: (n) => `${n}の予約方法`,
    reserve: "予約制のサロンです。事前にご予約ください。",
    bookOnline: "公式サイトに予約ページまたはメッセージの案内があり、このページから開くことができます。",
    bookPhone: (p) => `お電話でのお問い合わせは${p}へどうぞ。`,
    bookOther: "公式サイトまたはFacebookページからサロンへお問い合わせください。",
    card: "公式サイトにカード決済またはキャッシュレス決済の案内があります。",
    ask: "ご来店前に、希望のデザインの写真を用意し、料金、所要時間、ジェルオフの料金を確認しておくと安心です。",
    reviews: (n) => `${n}の口コミ`,
    reviewed: (c, a) => `VaraaAiには${c}件の口コミがあり、平均は5点満点中${a}点です。`,
    notReviewed: (n) => `VaraaAiにはまだ口コミがありません。${n}を利用されたことがある方は、ページ下部からご感想をお寄せください。`,
    km: (n, d) => `${n}(約${d}km)`,
    q: { where: (n) => `${n}はどこにありますか?`, what: (n) => `${n}にはどのようなメニューがありますか?`, price: (n) => `${n}の料金はいくらですか?`, open: (n) => `${n}の営業時間は?`, book: (n) => `${n}の予約方法は?`, branches: (n) => `${n}に系列店はありますか?` },
    a: { where: (n, a) => `${n}の住所は${a}です。`, from: (x, p, d) => `「${x}」は${p}です(${d}に公式サイトで確認)。`, noPrice: "公式サイトで料金をはっきり確認できませんでした。サロンへ直接お問い合わせください。", branches: (c, x) => `VaraaAiには系列店を含めて${c}件掲載されています:${x}。` },
  },
};

/** A steady choice per salon, so that pages don't all begin the same way. */
function pick<T>(id: string, xs: T[]): T {
  let h = 7;
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0;
  return xs[h % xs.length];
}

function kilometres(a: Listing, b: Listing) {
  const r = Math.PI / 180;
  const [la, lo, lb, lp] = [a.lat as number, a.lng as number, b.lat as number, b.lng as number];
  const x = Math.sin(((lb - la) * r) / 2) ** 2 + Math.cos(la * r) * Math.cos(lb * r) * Math.sin(((lp - lo) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}

/** The opening hours and closing days as sentences; empty when the salon's website doesn't say. */
function opening(w: Words, f: JapanFacts, lang: AL): string[] {
  const [from, to] = (f.hours ?? "").split("-");
  const out: string[] = [];
  if (from && to) out.push(w.hours(from, to));
  if (f.closed === "none") out.push(w.noClosed);
  else if (f.closed === "irregular") out.push(w.irregular);
  else if (f.closed) out.push(w.closedDays(list(f.closed.split(",").map((d) => DAY[d]?.[lang] ?? "").filter(Boolean), lang)));
  return out;
}

export function japaneseSalonArticle(m: Market, l: Listing, lang: AL, reviews: { count: number; average: number }): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const w = W[lang];
  const f: JapanFacts = l.japan ?? {};
  const gap = lang === "ja" ? "" : " ";
  const where = placeInCity(m, l.area, lang);
  const date = fmtDate(l.checkedAt, lang);
  const money = (n: number) => fmtMoney(n, m.currency, lang);
  const dot = lang === "vi" || lang === "fi" ? "," : ".";
  const offers = list((f.offers ?? []).map((o) => JAPAN_OFFER[o][lang]), lang);
  const branches = branchesOf(m, l);
  const here = l.area === m.city ? m.listings : m.listings.filter((x) => x.area === l.area);
  const others = here.filter((x) => x.id !== l.id).length;
  const near =
    typeof l.lat === "number" && !l.approx
      ? m.listings
          .filter((x) => x.id !== l.id && typeof x.lat === "number" && !x.approx)
          .map((x) => ({ n: x.name, km: kilometres(l, x) }))
          .filter((x) => x.km < 15)
          .sort((a, b) => a.km - b.km)
          .slice(0, 3)
          .map((x) => w.km(x.n, Math.max(0.1, x.km).toFixed(1).replace(".", dot)))
      : [];
  // Station names stay in Japanese, as on the signs; the word for "station" is only cut where the sentence adds it.
  const stations = (f.stations ?? []).map(([s, min]) => w.station(lang === "vi" || lang === "en" ? s.replace(/駅$/, "") : s, min));
  const open = opening(w, f, lang);
  const booking = [f.reserve && w.reserve, l.bookingUrl && w.bookOnline, l.phone && w.bookPhone(l.phone), !l.bookingUrl && !l.phone && w.bookOther].filter(Boolean).join(gap);
  // The cheapest full set; a list of extras only gives its first line.
  const cheapest = fullPrices(l).reduce<(typeof l.prices)[number] | null>((a, b) => (a && a.amount <= b.amount ? a : b), null) ?? l.prices[0] ?? null;

  const s: ArticleSection[] = [
    {
      id: "gioi-thieu",
      title: w.about(l.name),
      paragraphs: [
        pick(l.id, w.intro)(l.name, where, l.address),
        ...(offers ? [w.offers(l.name, offers)] : []),
        ...(others ? [w.others(others, where, pagePath(m, l.services[0], l.area))] : []),
        w.source(!!l.facebook, date),
      ],
    },
    {
      id: "gia",
      title: w.prices(l.name),
      paragraphs: [cheapest === null ? w.noPrices : `${w.priceNote(date)}${gap}${w.tax[f.tax ?? "unknown"]}`],
      ...(cheapest === null ? {} : { list: l.prices.slice(0, 16).map((p) => `**${p.label}:** ${money(p.amount)}${p.from ? "〜" : ""}`) }),
    },
  ];
  if (branches.length)
    s.push({
      id: "chi-nhanh",
      title: w.branches(l.name),
      paragraphs: [w.branchText(branches.length)],
      list: branches.slice(0, 40).map((b) => `[${b.l.name.replace(/[[\]]/g, "")}](${profilePath(b.m, b.l.id)}): ${b.l.address}`),
    });
  s.push({
    id: "vi-tri",
    title: w.way(l.name),
    paragraphs: [`${w.wayText(l.address)}${lang === "ja" ? "。" : " "}${w.directions(directionsUrl(l))}`, ...(stations.length ? [w.stations(list(stations, lang))] : []), ...(f.parking ? [w.parking] : []), ...(near.length ? [w.near(list(near, lang))] : [])],
  });
  if (open.length) s.push({ id: "gio-mo-cua", title: w.open(l.name), paragraphs: [[...open, w.holiday].join(gap)] });
  s.push({ id: "dat-lich", title: w.book(l.name), paragraphs: [booking, ...(f.card ? [w.card] : []), w.ask] });
  s.push({ id: "danh-gia-tom-tat", title: w.reviews(l.name), paragraphs: [reviews.count ? w.reviewed(reviews.count, reviews.average.toFixed(1).replace(".", dot)) : w.notReviewed(l.name)] });

  const faq: ArticleFaq[] = [
    { q: w.q.where(l.name), a: [w.a.where(l.name, l.address), ...(stations.length ? [w.stations(list(stations, lang))] : [])].join(gap) },
    ...(offers ? [{ q: w.q.what(l.name), a: w.offers(l.name, offers) }] : []),
    { q: w.q.price(l.name), a: cheapest === null ? w.a.noPrice : `${w.a.from(cheapest.label, `${money(cheapest.amount)}${cheapest.from ? "〜" : ""}`, date)}${gap}${w.tax[f.tax ?? "unknown"]}` },
    ...(open.length ? [{ q: w.q.open(l.name), a: open.join(gap) }] : []),
    { q: w.q.book(l.name), a: booking },
    ...(branches.length ? [{ q: w.q.branches(l.name), a: w.a.branches(branches.length + 1, list([l, ...branches.map((b) => b.l)].slice(0, 12).map((x) => x.name), lang)) }] : []),
  ];
  return { sections: s, faq };
}
