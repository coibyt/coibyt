/**
 * Writes "Làm đẹp theo khu vực" posts into the queue (WikiAreaPost), from the
 * salon directory's real prices. Already written topics are skipped, so the
 * script can be run again to add the next batch.
 *
 *   npx esbuild scripts/wiki-areas/write-posts.ts --bundle --format=esm --platform=node \
 *     --packages=external --alias:@=./src --outfile=scripts/wiki-areas/out.mjs && node scripts/wiki-areas/out.mjs [count] [--dry]
 *
 * The salons themselves are not written into the text: the page lists them
 * live from the directory, so a closed salon never stays in an article.
 */
import { prisma } from "@/lib/prisma";
import { MARKETS, fmtMoney, kindOf, listingsFor, pagePath, places, placeName, serviceName, serviceSlugs, varaaaiSlugsFor, type Market, type MarketId, type ServiceSlug } from "@/lib/listings";
import { fiIn } from "@/lib/listings/intro";
import { retimeQueue } from "@/lib/wiki-areas/schedule";
import type { WikiBlock, WikiSection } from "@/lib/wiki/types";
import type { WikiAreaBody } from "@/lib/wiki-areas/types";

type L = "fi" | "vi";
const MONTH: Record<L, string> = { fi: "joulukuu 2026", vi: "tháng 12/2026" };

/* ---------- prices ---------- */

interface Sub { re: RegExp; fi: string; vi: string }
const SUBS: Record<ServiceSlug, Sub[]> = {
  geelikynnet: [
    { re: /geelilakk|gel ?polish|gel colou?r|gel manicure|kestolakk|sơn gel|son gel|shellac/i, fi: "Geelilakkaus", vi: "Sơn gel" },
    { re: /rakenne|pidenn|extension|akryyl|acryl|builder|úp|nối|đắp|biab/i, fi: "Rakennekynnet ja pidennykset", vi: "Úp, nối, đắp móng" },
    { re: /manikyyri|manicure|pedikyyri|pedicure|cắt da|sửa móng/i, fi: "Manikyyri tai pedikyyri", vi: "Cắt da, sửa móng" },
  ],
  ripsienpidennykset: [
    { re: /klassi|classic|cơ bản|1d|1:1/i, fi: "Klassiset ripset", vi: "Mi classic (cơ bản)" },
    { re: /volyymi|volume|russian|mega|hybrid|katana|wispy|2d|3d|4d/i, fi: "Hybridi- ja volyymiripset", vi: "Mi volume, hybrid" },
    { re: /huolto|täyttö|refill|fill|dặm|bổ sung/i, fi: "Ripsihuolto", vi: "Dặm mi" },
    { re: /kestotaivu|lash lift|lifting|uốn mi|lami/i, fi: "Ripsien kestotaivutus", vi: "Uốn mi, lash lift" },
  ],
  kampaamo: [
    { re: /leikkaus|haircut|cut|cắt/i, fi: "Hiustenleikkaus", vi: "Cắt tóc" },
    { re: /värjäys|väri|colou?r|nhuộm/i, fi: "Värjäys", vi: "Nhuộm tóc" },
    { re: /raidat|balayage|highlight|ombre|tẩy|light/i, fi: "Raidat ja balayage", vi: "Highlight, balayage, tẩy" },
    { re: /permanentti|perm|uốn|duỗi|keratin|kemiallinen/i, fi: "Permanentti ja suoristus", vi: "Uốn, duỗi, keratin" },
  ],
  parturi: [
    { re: /hiustenleikkaus|leikkaus|haircut|cut|cắt/i, fi: "Hiustenleikkaus", vi: "Cắt tóc" },
    { re: /parta|beard|râu/i, fi: "Parran muotoilu", vi: "Cạo, tỉa râu" },
    { re: /combo|gội|wash|pesu|shave|cạo mặt/i, fi: "Leikkaus ja pesu tai ajo", vi: "Combo cắt, gội, cạo" },
  ],
  hieronta: [
    { re: /\b30\s*(min|phút|p\b)|30min/i, fi: "Hieronta 30 min", vi: "Massage 30 phút" },
    { re: /\b(45|50)\s*(min|phút|p\b)/i, fi: "Hieronta 45 min", vi: "Massage 45 phút" },
    { re: /\b60\s*(min|phút|p\b)|60min|1\s*h\b|1 giờ|1 tiếng/i, fi: "Hieronta 60 min", vi: "Massage 60 phút" },
    { re: /\b90\s*(min|phút|p\b)|90min|1,5\s*h|1\.5\s*h/i, fi: "Hieronta 90 min", vi: "Massage 90 phút" },
  ],
  kasvohoidot: [
    { re: /syväpuhdistus|deep|lấy nhân|nặn mụn|mụn|acne|puhdistava/i, fi: "Syväpuhdistava kasvohoito", vi: "Lấy nhân mụn, làm sạch sâu" },
    { re: /hydra|kuorinta|peel|microneed|dermapen|mesot|meso/i, fi: "Kuorinta ja laitehoidot", vi: "Peel, hydrafacial, công nghệ" },
    { re: /kasvohoito|facial|chăm sóc da|cơ bản|basic|klassi/i, fi: "Kasvohoito", vi: "Chăm sóc da cơ bản" },
  ],
  meikkaus: [
    { re: /hää|bridal|morsi|cô dâu/i, fi: "Häämeikki", vi: "Trang điểm cô dâu" },
    { re: /juhla|party|ilta|event|tiệc|meikki/i, fi: "Juhlameikki", vi: "Trang điểm dự tiệc" },
  ],
};

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : 0;
};
const round = (n: number, cur: Market["currency"]) => (cur === "VND" ? Math.round(n / 10000) * 10000 : Math.round(n));

function stats(m: Market, service: string, place: string) {
  const list = listingsFor(m, service, place);
  const kind = kindOf(m, service);
  // One price per salon name: chains list the same price at every branch.
  const lowest = new Map<string, number>();
  const bySub = SUBS[kind].map(() => new Map<string, number>());
  for (const l of list)
    for (const p of l.prices.filter((x) => x.service === service && x.amount > 0)) {
      const key = l.name.trim().toLowerCase();
      lowest.set(key, Math.min(lowest.get(key) ?? Infinity, p.amount));
      const i = SUBS[kind].findIndex((s) => s.re.test(p.label));
      if (i >= 0) bySub[i].set(key, Math.min(bySub[i].get(key) ?? Infinity, p.amount));
    }
  const entry = [...lowest.values()];
  return {
    kind,
    total: list.length,
    priced: entry.length,
    online: list.filter((l) => l.bookingUrl).length,
    low: entry.length ? Math.min(...entry) : 0,
    mid: round(median(entry), m.currency),
    high: entry.length ? Math.max(...entry) : 0,
    subs: SUBS[kind]
      .map((s, i) => ({ s, xs: [...bySub[i].values()] }))
      .filter((x) => x.xs.length >= 2)
      .map(({ s, xs }) => ({ s, n: xs.length, low: Math.min(...xs), mid: round(median(xs), m.currency), high: Math.max(...xs) })),
    varaaai: varaaaiSlugsFor(m, place).length > 0,
  };
}

/* ---------- what to know, per kind of service ---------- */

const KNOW: Record<ServiceSlug, Record<L, { about: string[]; choose: string[]; care: { title: string; text: string[] }; q: [string, string] }>> = {
  geelikynnet: {
    fi: {
      about: [
        "Geelikynnet voivat tarkoittaa kahta eri palvelua. **Geelilakkaus** tehdään omien kynsien päälle: väri kovetetaan UV- tai LED-lampussa ja kestää yleensä kaksi–kolme viikkoa ilman lohkeilua. **Rakennekynnet** taas tehdään rakennegeelillä tai akryylillä, ja niillä kynttä voi myös pidentää. Ne ovat vahvemmat, mutta vaativat huollon noin kolmen–neljän viikon välein.",
        "Hinnassa kannattaa katsoa, sisältyykö siihen vanhan geelin poisto ja kynsinauhojen hoito. Moni salonki hinnoittelee ne erikseen, jolloin halvin hinta ei aina ole lopulta halvin.",
      ],
      choose: [
        "Katso salongin omia kuvia tai Instagramia: siistit kynsinauhat ja tasainen pinta kertovat enemmän kuin hinta.",
        "Kysy, poistetaanko vanha geeli viilaamalla vai liottamalla. Liian kova viilaus ohentaa omaa kynttä.",
        "Jos haluat pidennykset ensimmäistä kertaa, varaa pidempi aika ja kerro toiveistasi pituudesta jo varatessa.",
        "Hyvä salonki käyttää jokaiselle asiakkaalle puhdistettuja tai kertakäyttöisiä välineitä.",
      ],
      care: { title: "Näin geelikynnet kestävät pidempään", text: ["Käytä hanskoja siivotessa ja tiskatessa.", "Älä revi irtoavaa geeliä, vaan varaa poisto tai huolto.", "Rasvaa kynsinauhat muutaman kerran viikossa kynsiöljyllä."] },
      q: ["Kauanko geelikynnet kestävät?", "Geelilakkaus kestää yleensä 2–3 viikkoa ja rakennekynnet 3–4 viikkoa, minkä jälkeen ne huolletaan tai poistetaan. Kesto riippuu omien kynsien kunnosta ja siitä, kuinka paljon käytät käsiäsi."],
    },
    vi: {
      about: [
        "Làm nail ở tiệm thường gồm hai nhóm dịch vụ. **Sơn gel** sơn trên móng thật, được hơ khô bằng đèn UV hoặc LED và thường giữ màu 2–3 tuần. **Úp móng, nối móng, đắp gel hoặc bột** giúp móng dài và cứng hơn, nhưng cần dặm lại sau khoảng 3–4 tuần.",
        "Khi so giá, hãy xem giá đã gồm cắt da, phá gel cũ hay chưa. Nhiều tiệm tính riêng các bước này, nên giá rẻ nhất trên bảng chưa chắc là rẻ nhất khi thanh toán.",
      ],
      choose: [
        "Xem ảnh thật của tiệm trên Facebook, TikTok hoặc Instagram: viền da gọn và mặt sơn đều quan trọng hơn giá.",
        "Hỏi tiệm phá gel cũ bằng cách ngâm hay mài. Mài quá mạnh làm móng thật mỏng và yếu.",
        "Lần đầu úp hoặc nối móng, nên đặt lịch dài hơn và nói trước độ dài, dáng móng mong muốn.",
        "Tiệm tốt dùng dụng cụ đã khử trùng hoặc dùng một lần cho từng khách.",
      ],
      care: { title: "Giữ móng gel bền lâu", text: ["Đeo găng tay khi rửa chén, lau dọn.", "Không tự cạy lớp gel bị bong, hãy quay lại tiệm để phá hoặc dặm.", "Thoa dầu dưỡng viền móng vài lần mỗi tuần."] },
      q: ["Sơn gel giữ được bao lâu?", "Sơn gel thường bền 2–3 tuần, móng úp hoặc đắp gel khoảng 3–4 tuần rồi cần dặm hoặc tháo. Độ bền phụ thuộc vào móng thật và mức độ bạn dùng tay hằng ngày."],
    },
  },
  ripsienpidennykset: {
    fi: {
      about: [
        "Ripsienpidennyksissä jokaiseen omaan ripseen liimataan pidennys. **Klassisissa ripsissä** yksi pidennys tulee yhteen ripseen, ja tulos on luonnollinen. **Hybridi- ja volyymiripsissä** yhteen ripseen kiinnitetään ohuiden ripsien viuhka, jolloin ilme on tuuheampi.",
        "Omat ripset vaihtuvat jatkuvasti, joten pidennykset tarvitsevat **huollon 2–4 viikon välein**. Ensimmäinen laitto kestää yleensä 1,5–2,5 tuntia ja huolto noin tunnin.",
      ],
      choose: [
        "Kysy, kuinka pitkiä ja paksuja ripsiä salonki käyttää. Liian painavat pidennykset rasittavat omia ripsiä.",
        "Hyvä stylisti kysyy ennen laittoa allergioista ja silmien herkkyydestä.",
        "Katso salongin kuvia läheltä: ripsien pitää olla erillään toisistaan, ei liimattuna nipuiksi.",
        "Jos varaat huollon, tarkista kuinka monta prosenttia ripsistä pitää olla jäljellä. Muuten huolto voi muuttua kalliimmaksi uudeksi laitoksi.",
      ],
      care: { title: "Näin ripset pysyvät kauniina", text: ["Älä kastele ripsiä ensimmäiseen vuorokauteen.", "Käytä öljytöntä meikinpoistoainetta.", "Harjaa ripset päivittäin puhtaalla ripsiharjalla."] },
      q: ["Kuinka usein ripsienpidennykset huolletaan?", "Useimmat käyvät huollossa 2–4 viikon välein. Jos väli venyy pidemmäksi, ripsiä on jäljellä niin vähän, että salonki tekee usein uuden laiton."],
    },
    vi: {
      about: [
        "Nối mi là gắn sợi mi giả lên từng sợi mi thật. **Mi classic** gắn một sợi cho mỗi sợi mi thật, cho vẻ tự nhiên. **Mi volume và hybrid** gắn một chùm sợi mảnh lên mỗi sợi mi, cho mắt dày và rõ hơn.",
        "Mi thật rụng và mọc lại liên tục, nên mi nối cần **dặm sau 2–4 tuần**. Lần nối đầu thường mất 1,5–2,5 giờ, lần dặm khoảng 1 giờ.",
      ],
      choose: [
        "Hỏi tiệm dùng sợi mi dài và dày bao nhiêu. Mi quá nặng làm mi thật yếu và rụng nhiều.",
        "Thợ có tay nghề sẽ hỏi trước về dị ứng và độ nhạy cảm của mắt.",
        "Xem ảnh cận cảnh: từng sợi mi phải tách rời, không dính thành chùm.",
        "Khi đặt lịch dặm, hỏi rõ cần còn bao nhiêu mi thì được tính giá dặm, nếu không có thể bị tính như nối mới.",
      ],
      care: { title: "Giữ mi nối đẹp lâu", text: ["Không để mi dính nước trong 24 giờ đầu.", "Dùng nước tẩy trang không chứa dầu.", "Chải mi mỗi ngày bằng cọ chải mi sạch."] },
      q: ["Bao lâu thì cần dặm mi?", "Phần lớn khách dặm mi sau 2–4 tuần. Nếu để lâu hơn, mi còn lại quá ít và tiệm thường phải nối mới."],
    },
  },
  kampaamo: {
    fi: {
      about: [
        "Kampaamon hinnat riippuvat ennen kaikkea **hiusten pituudesta ja palvelun kestosta**. Lyhyiden hiusten leikkaus on nopea, mutta pitkien hiusten värjäys tai raidat voivat kestää kolme tuntia tai enemmän.",
        "Monella kampaamolla hinnasto on muotoa ”alkaen”, ja lopullinen hinta tarkentuu käynnillä. Jos haluat tietää hinnan etukäteen, kerro hiustesi pituus ja nykyinen väri jo varatessa.",
      ],
      choose: [
        "Etsi kampaamo, jonka töissä näkyy sinun hiustyyppisi: kiharat, ohuet tai paksut hiukset vaativat eri osaamista.",
        "Isoissa värimuutoksissa kannattaa varata ensin konsultaatio.",
        "Kysy, sisältyykö pesu ja föönaus hintaan.",
        "Kanta-asiakkuus samalle kampaajalle helpottaa: hän tuntee hiuksesi ja aiemmat värit.",
      ],
      care: { title: "Hyvä tietää ennen käyntiä", text: ["Tuo kuva toivomastasi tuloksesta.", "Kerro aiemmista värjäyksistä ja kotivärjäyksistä.", "Varaa värjäykselle reilusti aikaa."] },
      q: ["Mikä vaikuttaa kampaamon hintaan eniten?", "Hiusten pituus, palvelun kesto ja kampaajan kokemus. Värjäys ja raidat ovat pitkillä hiuksilla selvästi kalliimpia kuin lyhyillä."],
    },
    vi: {
      about: [
        "Giá làm tóc phụ thuộc nhiều nhất vào **độ dài tóc và thời gian làm**. Cắt tóc ngắn nhanh và rẻ, còn nhuộm, uốn hoặc highlight cho tóc dài có thể mất 3 giờ trở lên.",
        "Nhiều salon ghi giá “từ”, giá cuối cùng tùy tóc thật. Muốn biết trước, hãy gửi ảnh tóc và nói độ dài, màu hiện tại khi đặt lịch.",
      ],
      choose: [
        "Chọn salon có ảnh làm tóc giống loại tóc của bạn: tóc xoăn, mỏng hay dày cần tay nghề khác nhau.",
        "Muốn đổi màu nhiều, nên hẹn tư vấn trước.",
        "Hỏi giá đã gồm gội, sấy, hấp dưỡng hay chưa.",
        "Đi lại với một thợ quen giúp giữ kiểu và màu tóc ổn định hơn.",
      ],
      care: { title: "Nên biết trước khi đi", text: ["Mang theo ảnh kiểu tóc mong muốn.", "Nói với thợ về các lần nhuộm, tẩy trước đó.", "Dành đủ thời gian cho nhuộm hoặc uốn."] },
      q: ["Điều gì làm giá làm tóc chênh lệch nhiều?", "Độ dài tóc, thời gian làm và tay nghề thợ. Nhuộm, uốn hay highlight cho tóc dài đắt hơn hẳn so với tóc ngắn."],
    },
  },
  parturi: {
    fi: {
      about: [
        "Parturissa tavallinen hiustenleikkaus kestää yleensä **30–45 minuuttia**. Parran muotoilu ja ajo veitsellä ovat monessa paikassa omia palveluitaan tai yhdistelmiä leikkauksen kanssa.",
        "Hintaerot syntyvät palvelun sisällöstä: pelkkä koneleikkaus on nopea, mutta saksileikkaus, pesu, viimeistely ja kuuma pyyhe nostavat hintaa.",
      ],
      choose: [
        "Katso parturin kuvia tyylistä, jota haluat: häivytykset (fade) ja saksileikkaukset vaativat eri osaamista.",
        "Jos käyt usein, kysy kanta-asiakasetua tai sarjakorttia.",
        "Netissä varaamalla välttää jonottamisen, varsinkin iltaisin ja lauantaisin.",
      ],
      care: { title: "Kuinka usein leikkaukseen?", text: ["Lyhyt häivytys pysyy siistinä noin 2–3 viikkoa.", "Pidempi malli kestää 4–6 viikkoa.", "Parta kannattaa muotoilla 1–2 viikon välein."] },
      q: ["Kuinka kauan parturikäynti kestää?", "Tavallinen leikkaus kestää noin 30–45 minuuttia. Leikkaus ja parta yhdessä vievät yleensä noin tunnin."],
    },
    vi: {
      about: [
        "Cắt tóc nam thường mất **30–45 phút**. Nhiều tiệm có combo cắt, gội, cạo mặt hoặc chăm sóc da, giá cao hơn nhưng tiện hơn.",
        "Giá chênh nhau chủ yếu do dịch vụ đi kèm: cắt tông đơ nhanh và rẻ, còn cắt kéo, gội, tạo kiểu và khăn nóng làm giá tăng.",
      ],
      choose: [
        "Xem ảnh của tiệm với kiểu bạn muốn: fade, undercut hay cắt kéo cần tay nghề khác nhau.",
        "Nếu cắt thường xuyên, hỏi tiệm có thẻ thành viên hoặc ưu đãi khách quen không.",
        "Đặt lịch online để không phải chờ, nhất là buổi tối và cuối tuần.",
      ],
      care: { title: "Bao lâu nên cắt lại?", text: ["Kiểu fade ngắn giữ gọn khoảng 2–3 tuần.", "Kiểu dài hơn giữ được 4–6 tuần.", "Râu nên tỉa lại sau 1–2 tuần."] },
      q: ["Cắt tóc nam mất bao lâu?", "Cắt thường mất khoảng 30–45 phút. Combo cắt, gội và cạo mặt thường khoảng 1 giờ."],
    },
  },
  hieronta: {
    fi: {
      about: [
        "Hieronnan hinta riippuu ennen kaikkea **kestosta**: 30 minuuttia riittää esimerkiksi niskaan ja hartioihin, 60 minuuttia koko kehoon. Lisäksi hieronnan tyyppi vaikuttaa: klassinen hieronta, urheiluhieronta, aromaterapia tai kuumakivihieronta.",
        "Koulutetun hierojan (esim. koulutettu hieroja tai fysioterapeutti) palveluun voi joskus saada työnantajan liikunta- tai hyvinvointietua. Tarkista hyväksytyt maksutavat salongilta.",
      ],
      choose: [
        "Kerro varatessa, mihin kohtaan haluat hoitoa ja kuinka voimakasta painetta toivot.",
        "Jos sinulla on vamma tai sairaus, valitse koulutettu hieroja tai fysioterapeutti.",
        "Kysy, käyvätkö liikunta- ja hyvinvointiedut (esim. ePassi, Smartum) maksuksi.",
      ],
      care: { title: "Hieronnan jälkeen", text: ["Juo vettä.", "Vältä raskasta treeniä samana päivänä.", "Lievä arkuus seuraavana päivänä on tavallista."] },
      q: ["Kuinka pitkä hieronta kannattaa varata?", "Niskaan ja hartioihin riittää usein 30–45 minuuttia. Koko kehon hierontaan kannattaa varata 60–90 minuuttia."],
    },
    vi: {
      about: [
        "Giá massage phụ thuộc nhiều nhất vào **thời gian**: 30 phút đủ cho cổ vai gáy, 60–90 phút cho toàn thân. Loại massage cũng ảnh hưởng: massage body, massage chân, đá nóng hay tinh dầu.",
        "Nhiều spa có giá khác nhau giữa ngày thường và cuối tuần, hoặc khuyến mãi theo khung giờ. Đặt lịch trước giúp chọn giờ vắng và giá tốt hơn.",
      ],
      choose: [
        "Nói trước vùng cần massage và lực mạnh hay nhẹ bạn muốn.",
        "Nếu đang có chấn thương hoặc bệnh, nên chọn nơi có kỹ thuật viên được đào tạo bài bản.",
        "Chọn spa có phòng riêng, khăn sạch thay cho từng khách.",
      ],
      care: { title: "Sau khi massage", text: ["Uống nhiều nước.", "Tránh tập nặng trong ngày.", "Hơi đau nhẹ vào ngày hôm sau là bình thường."] },
      q: ["Nên đặt massage bao lâu?", "Cổ vai gáy thường 30–45 phút là đủ. Massage toàn thân nên đặt 60–90 phút."],
    },
  },
  kasvohoidot: {
    fi: {
      about: [
        "Kasvohoito on yleensä 60–90 minuutin hoito, johon kuuluu puhdistus, kuorinta, naamio ja hieronta. **Syväpuhdistava hoito** sopii epäpuhtaalle iholle, ja **laitehoidot** kuten mikroneulaus tai hydrafacial ovat yleensä kalliimpia.",
        "Kosmetologi arvioi ihosi ensimmäisellä käynnillä. Säännöllisesti, esimerkiksi 4–6 viikon välein, tehtynä hoidon vaikutus näkyy parhaiten.",
      ],
      choose: [
        "Kerro ihotyypistäsi ja ongelmista varatessa, niin hoito valitaan oikein.",
        "Valitse koulutettu kosmetologi varsinkin laitehoidoissa.",
        "Kysy, mitä tuotteita salongissa käytetään ja voiko niitä ostaa kotihoitoon.",
      ],
      care: { title: "Hoidon jälkeen", text: ["Vältä meikkiä loppupäivän ajan.", "Käytä aurinkosuojaa, varsinkin kuorinnan jälkeen.", "Älä puristele epäpuhtauksia itse."] },
      q: ["Kuinka usein kasvohoidossa kannattaa käydä?", "Moni käy 4–6 viikon välein, jolloin ihon uusiutumissykli ehtii kiertää. Ensimmäisellä käynnillä kosmetologi suosittelee sopivan välin."],
    },
    vi: {
      about: [
        "Chăm sóc da mặt thường kéo dài 60–90 phút, gồm làm sạch, tẩy tế bào chết, đắp mặt nạ và massage. **Lấy nhân mụn, làm sạch sâu** dành cho da dầu mụn, còn các **liệu trình công nghệ** như hydrafacial, peel hay vi kim thường đắt hơn.",
        "Ở lần đầu, chuyên viên sẽ xem da và tư vấn liệu trình. Làm đều đặn khoảng 4–6 tuần một lần sẽ thấy hiệu quả rõ hơn.",
      ],
      choose: [
        "Nói trước loại da và vấn đề da của bạn để được chọn liệu trình đúng.",
        "Với liệu trình công nghệ, nên chọn spa có chuyên viên được đào tạo và máy móc rõ nguồn gốc.",
        "Hỏi spa dùng sản phẩm gì và có bán để chăm da tại nhà không.",
      ],
      care: { title: "Sau khi làm da", text: ["Hạn chế trang điểm trong ngày.", "Dùng kem chống nắng, nhất là sau khi peel.", "Không tự nặn mụn ở nhà."] },
      q: ["Bao lâu nên chăm sóc da mặt một lần?", "Nhiều người làm 4–6 tuần một lần, đúng chu kỳ tái tạo da. Ở lần đầu, chuyên viên sẽ tư vấn khoảng cách phù hợp với da bạn."],
    },
  },
  meikkaus: {
    fi: {
      about: [
        "Meikkauksen hinta riippuu tilaisuudesta: **juhlameikki** kestää yleensä 45–60 minuuttia, ja **hääpaketteihin** kuuluu usein koemeikki etukäteen.",
        "Suosituimmat meikkaajat varataan juhlakausina, kuten valmistujaisiin ja häihin, viikkoja etukäteen.",
      ],
      choose: [
        "Katso meikkaajan kuvia eri ihotyypeillä ja valaistuksessa.",
        "Hääpäivää varten varaa koemeikki pari viikkoa ennen.",
        "Kysy, sisältyvätkö irtoripset ja kampaus hintaan.",
      ],
      care: { title: "Ennen meikkausta", text: ["Tule paikalle puhtain kasvoin.", "Tuo kuva toivomastasi tyylistä.", "Kerro allergioista etukäteen."] },
      q: ["Pitääkö hääpäivän meikille varata koemeikki?", "Kyllä, useimmat meikkaajat suosittelevat koemeikkiä 1–3 viikkoa ennen häitä. Silloin tyyli ja sävyt sovitaan rauhassa."],
    },
    vi: {
      about: ["Giá trang điểm tùy dịp: **trang điểm dự tiệc** thường mất 45–60 phút, còn **gói cô dâu** thường có buổi trang điểm thử trước.", "Mùa cưới và lễ tốt nghiệp, chuyên viên trang điểm được đặt kín trước nhiều tuần."],
      choose: ["Xem ảnh thật của chuyên viên trên nhiều tông da và ánh sáng.", "Trang điểm cô dâu nên đặt thử trước vài tuần.", "Hỏi giá đã gồm mi giả và làm tóc hay chưa."],
      care: { title: "Trước khi trang điểm", text: ["Đến với gương mặt sạch.", "Mang ảnh phong cách bạn muốn.", "Báo trước nếu bị dị ứng mỹ phẩm."] },
      q: ["Có nên trang điểm thử trước ngày cưới?", "Có, hầu hết chuyên viên khuyên trang điểm thử 1–3 tuần trước ngày cưới để chốt phong cách và tông màu."],
    },
  },
};

/* ---------- one post ---------- */

/** The service as the subject of a Finnish sentence ("Paljonko … maksaa?"). */
const FI_NOUN: Record<ServiceSlug, string> = {
  geelikynnet: "geelikynsien teko",
  ripsienpidennykset: "ripsienpidennysten laitto",
  kampaamo: "kampaamokäynti",
  parturi: "parturikäynti",
  hieronta: "hieronta",
  kasvohoidot: "kasvohoito",
  meikkaus: "meikkaus",
};
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function writePost(m: Market, service: string, place: string, lang: L, variant: number) {
  const st = stats(m, service, place);
  const k = KNOW[st.kind][lang];
  const money = (n: number) => fmtMoney(n, m.currency, lang);
  const svc = serviceName(m, service, lang);
  const name = placeName(m, place, lang);
  const listPath = pagePath(m, service, place);
  const href = lang === "fi" ? `/fi${listPath}` : listPath;
  const sections: WikiSection[] = [];
  let title: string, metaTitle: string, description: string, intro: string;
  const faq: [string, string][] = [];

  if (lang === "fi") {
    const inP = fiIn(place, name);
    title = [
      `${svc} ${name}: hinnat ja salongit (${MONTH.fi})`,
      `${svc} ${inP}: hintavertailu ja vinkit salongin valintaan`,
      `${svc} ${name}: näin valitset salongin ja varaat ajan netissä`,
    ][variant % 3];
    metaTitle = `${svc} ${name}: hinnat alk. ${money(st.low)} | VaraaAi`;
    description = `${svc} ${inP}: ${st.total} salonkia, hinnat alk. ${money(st.low)}, tyypillisesti noin ${money(st.mid)}. Vertaa salonkeja ja varaa aika netissä.`;
    intro = `VaraaAi:n hakemistossa on ${inP} ${st.total} salonkia, joista ${st.priced} kertoo hintansa omilla sivuillaan. Edullisin hinta on **${money(st.low)}**, ja tavallisin aloitushinta on noin **${money(st.mid)}**. Alta löydät hintavertailun, vinkit salongin valintaan ja alueen salongit, joihin voit varata ajan heti.`;
    const priceBlocks: WikiBlock[] = [
      { p: `Salonkien aloitushinnat ${inP} vaihtelevat ${money(st.low)} ja ${money(st.high)} välillä. Puolet salongeista pyytää palvelusta alle ${money(st.mid)}, puolet enemmän.` },
    ];
    if (st.subs.length)
      priceBlocks.push({ table: { head: ["Palvelu", "Salonkeja", "Alkaen", "Tavallisesti"], rows: st.subs.map((x) => [x.s.fi, String(x.n), money(x.low), money(x.mid)]) } });
    priceBlocks.push({ note: "Hinnat on koottu salonkien omilta sivuilta ja hinnastoista. Tarkista lopullinen hinta aina salongilta ennen käyntiä.", kind: "info" });
    sections.push({ id: "hinnat", title: `Hinnat ${inP}`, blocks: priceBlocks });
    sections.push({ id: "hyva-tietaa", title: "Hyvä tietää", blocks: k.about.map((p) => ({ p })) });
    sections.push({ id: "valinta", title: "Näin valitset salongin", blocks: [{ ul: k.choose }] });
    sections.push({
      id: "varaa-netissa",
      title: "Varaa aika netissä",
      blocks: [
        { p: `${st.online} alueen ${st.total} salongista ottaa vastaan varauksia netissä. ${st.varaaai ? "Listan alussa olevat VaraaAi-salongit näyttävät vapaat ajat suoraan, ja varaus vahvistuu heti." : "Hakemistosta näet jokaisen salongin varaussivun yhdellä napautuksella."}` },
        { ol: ["Avaa alueen salonkilista.", "Vertaa hintoja, sijaintia ja palveluita.", "Valitse palvelu ja vapaa aika, ja vahvista varaus."] },
        { p: `[Katso kaikki salongit: ${svc} ${name}](${href})` },
      ],
    });
    sections.push({ id: "jalkeen", title: k.care.title, blocks: [{ ul: k.care.text }] });
    faq.push([`Paljonko ${FI_NOUN[st.kind]} maksaa ${inP}?`, `Hinnat alkavat ${money(st.low)}:sta, ja tavallinen aloitushinta on noin ${money(st.mid)}. Kalleimmat salongit pyytävät ${money(st.high)} tai enemmän.`]);
    faq.push([`Voiko ajan varata netissä ${inP}?`, `Kyllä. ${st.online} alueen salongista ottaa vastaan nettivarauksia. Näet ne kaikki [VaraaAi:n salonkilistasta](${href}).`]);
    faq.push(k.q);
  } else {
    const where = m.currency === "VND" ? name : `${name}`;
    title = [
      `${svc} ${where}: bảng giá và tiệm đặt lịch online (${MONTH.vi})`,
      `${svc} ở ${where} giá bao nhiêu? So sánh ${st.total} tiệm`,
      `Chọn tiệm ${lower(svc)} ở ${where}: kinh nghiệm và cách đặt lịch`,
    ][variant % 3];
    metaTitle = `${svc} ${where}: giá từ ${money(st.low)}, đặt lịch online | VaraaAi`;
    description = `${svc} ở ${where}: ${st.total} tiệm, giá từ ${money(st.low)}, phổ biến khoảng ${money(st.mid)}. So sánh giá và đặt lịch online trên VaraaAi.`;
    intro = `Chúng tôi đã xem ${st.total} tiệm ${lower(svc)} ở ${where}, trong đó ${st.priced} tiệm công khai bảng giá. Giá thấp nhất là **${money(st.low)}**, mức giá phổ biến khoảng **${money(st.mid)}**. Bên dưới là bảng so sánh giá, kinh nghiệm chọn tiệm và danh sách tiệm bạn có thể đặt lịch ngay.`;
    const priceBlocks: WikiBlock[] = [{ p: `Giá khởi điểm của các tiệm ở ${where} dao động từ ${money(st.low)} đến ${money(st.high)}. Một nửa số tiệm có giá dưới ${money(st.mid)}, nửa còn lại cao hơn.` }];
    if (st.subs.length) priceBlocks.push({ table: { head: ["Dịch vụ", "Số tiệm", "Giá từ", "Giá phổ biến"], rows: st.subs.map((x) => [x.s.vi, String(x.n), money(x.low), money(x.mid)]) } });
    priceBlocks.push({ note: "Giá được tổng hợp từ trang và bảng giá của từng tiệm. Hãy hỏi lại giá cuối cùng với tiệm trước khi làm.", kind: "info" });
    sections.push({ id: "bang-gia", title: `${svc} ở ${where} giá bao nhiêu?`, blocks: priceBlocks });
    sections.push({ id: "can-biet", title: "Những điều nên biết", blocks: k.about.map((p) => ({ p })) });
    sections.push({ id: "chon-tiem", title: "Kinh nghiệm chọn tiệm", blocks: [{ ul: k.choose }] });
    sections.push({
      id: "dat-lich",
      title: "Đặt lịch online",
      blocks: [
        { p: `${st.online} trong số ${st.total} tiệm ở khu vực này nhận đặt lịch online hoặc qua tin nhắn. ${st.varaaai ? "Các tiệm dùng VaraaAi ở đầu danh sách hiện giờ trống ngay, đặt xong là có xác nhận." : "Trong danh bạ, bạn mở trang đặt lịch hoặc nhắn tin cho tiệm chỉ với một lần chạm."}` },
        { ol: ["Mở danh sách tiệm của khu vực.", "So sánh giá, vị trí và dịch vụ.", "Chọn dịch vụ, giờ trống và xác nhận lịch hẹn."] },
        { p: `[Xem tất cả tiệm ${lower(svc)} ở ${where}](${href})` },
      ],
    });
    sections.push({ id: "luu-y", title: k.care.title, blocks: [{ ul: k.care.text }] });
    faq.push([`${svc} ở ${where} giá bao nhiêu?`, `Giá từ ${money(st.low)}, phổ biến khoảng ${money(st.mid)}. Tiệm cao cấp có giá từ ${money(st.high)} trở lên.`]);
    faq.push([`Có đặt lịch ${lower(svc)} online ở ${where} được không?`, `Được. ${st.online} tiệm trong khu vực nhận đặt lịch online hoặc qua tin nhắn. Xem tất cả trong [danh bạ salon của VaraaAi](${href}).`]);
    faq.push(k.q);
  }
  const body: WikiAreaBody = { intro, sections, faq };
  return { locale: lang, slug: `${service}-${place}`, marketId: m.id, service, place, title, metaTitle: metaTitle.slice(0, 255), description: description.slice(0, 400), body, priced: st.priced, subs: st.subs.length };
}

/* ---------- which topics, in which order ---------- */

function topics() {
  const fi: { m: Market; s: string; p: string; score: number }[] = [];
  const vi: typeof fi = [];
  for (const m of Object.values(MARKETS)) {
    const country = m.currency === "VND" ? "VN" : m.base === "/salons" ? "DE" : "FI";
    if (country === "DE") continue;
    for (const s of serviceSlugs(m))
      for (const p of places(m)) {
        const st = stats(m, s, p);
        if (st.priced < 5 || st.subs.length < 1) continue;
        const score = st.priced + (st.varaaai ? 40 : 0) + (p === m.city ? 5 : 0);
        (country === "FI" ? fi : vi).push({ m, s, p, score });
      }
  }
  fi.sort((a, b) => b.score - a.score);
  vi.sort((a, b) => b.score - a.score);
  const out: typeof fi = [];
  for (let i = 0; i < Math.max(fi.length, vi.length); i++) {
    if (vi[i]) out.push(vi[i]);
    if (fi[i]) out.push(fi[i]);
  }
  return out;
}

const want = Number(process.argv.find((a) => /^\d+$/.test(a)) ?? 30);
const dry = process.argv.includes("--dry");
const have = new Set((await prisma.wikiAreaPost.findMany({ select: { locale: true, slug: true } })).map((p) => `${p.locale}/${p.slug}`));
let position = ((await prisma.wikiAreaPost.aggregate({ _max: { position: true } }))._max.position ?? 0) + 1;
const made = [];
for (const [i, t] of topics().entries()) {
  if (made.length >= want) break;
  const lang: L = t.m.currency === "VND" ? "vi" : "fi";
  const post = writePost(t.m, t.s, t.p, lang, i);
  if (have.has(`${post.locale}/${post.slug}`)) continue;
  made.push(post);
}
if (dry) {
  for (const p of made) console.log(`${p.locale}  ${p.title}  [${p.priced} priced, ${p.subs} rows]`);
  console.log(JSON.stringify(made[0]?.body, null, 1).slice(0, 4000));
} else {
  for (const { priced: _p, subs: _s, body, ...p } of made) await prisma.wikiAreaPost.create({ data: { ...p, body: body as object, position: position++ } });
  await retimeQueue();
  console.log(`queued ${made.length}`);
}
await prisma.$disconnect();
export type { MarketId };
