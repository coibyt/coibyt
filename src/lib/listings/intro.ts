// The text under the heading of a directory page, which Google also shows as the
// page's description (owner, 2026-12-04: write it for search, like Timma does).
// It names the service and the place the way people search for them.
import type { Lang, ServiceSlug } from "./index";
import { CS_IN } from "./cs-in";
import { PL_IN } from "./pl-in";

/** "in Helsinki" in Finnish: every place has its own ending. */
const FI_IN: Record<string, string> = {
  helsinki: "Helsingissä", kamppi: "Kampissa", hakaniemi: "Hakaniemessä", sornainen: "Sörnäisissä", kallio: "Kalliossa", toolo: "Töölössä", itakeskus: "Itäkeskuksessa", pasila: "Pasilassa",
  espoo: "Espoossa", tapiola: "Tapiolassa", leppavaara: "Leppävaarassa", matinkyla: "Matinkylässä",
  vantaa: "Vantaalla", tikkurila: "Tikkurilassa", myyrmaki: "Myyrmäessä",
  tampere: "Tampereella", "tampere-keskusta": "Tampereen keskustassa", kaleva: "Kalevassa", lielahti: "Lielahdessa",
  turku: "Turussa", "turku-keskusta": "Turun keskustassa", kupittaa: "Kupittaalla",
  oulu: "Oulussa", "oulu-keskusta": "Oulun keskustassa", haukipudas: "Haukiputaalla",
  lahti: "Lahdessa", kuopio: "Kuopiossa", jyvaskyla: "Jyväskylässä", pori: "Porissa", hameenlinna: "Hämeenlinnassa", rovaniemi: "Rovaniemellä", joensuu: "Joensuussa", seinajoki: "Seinäjoella", vaasa: "Vaasassa",
  kokkola: "Kokkolassa", kouvola: "Kouvolassa", porvoo: "Porvoossa", lappeenranta: "Lappeenrannassa", jarvenpaa: "Järvenpäässä", hyvinkaa: "Hyvinkäällä", lohja: "Lohjalla", salo: "Salossa", rauma: "Raumalla",
  mikkeli: "Mikkelissä", kotka: "Kotkassa", kerava: "Keravalla", kirkkonummi: "Kirkkonummella", tuusula: "Tuusulassa", nurmijarvi: "Nurmijärvellä", vihti: "Vihdissä", riihimaki: "Riihimäellä", nokia: "Nokialla",
  ylojarvi: "Ylöjärvellä", kangasala: "Kangasalla", sastamala: "Sastamalassa", raisio: "Raisiossa", forssa: "Forssassa", imatra: "Imatralla", savonlinna: "Savonlinnassa", kajaani: "Kajaanissa", iisalmi: "Iisalmessa",
  kemi: "Kemissä", tornio: "Torniossa",
};
export function fiIn(place: string, name: string) {
  return FI_IN[place] ?? `alueella ${name}`;
}
/** "Kampissa, Helsingissä"; a city and its centre already say which city. */
function fiWhere(place: string, city: string, name: string) {
  const own = fiIn(place, name);
  return place === city || place.startsWith(`${city}-`) || !FI_IN[place] || !FI_IN[city] ? own : `${own}, ${FI_IN[city]}`;
}

/** "w Warszawie, na Mokotowie" in Polish: every place has its own ending. Places
 * outside Poland keep their name: "– Berlin". */
export function plWhere(place: string, city: string, name: string) {
  const own = PL_IN[place];
  if (!own) return `– ${name}`;
  return place === city ? own : `${PL_IN[city]}, ${own}`;
}

/** 1 salon, 2 salony, 5 salonów, 22 salony. */
export function plSalons(n: number) {
  if (n === 1) return "salon";
  return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "salony" : "salonów";
}

/** "v Praze 5" in Czech: every place has its own ending. Places outside the
 * Czech Republic keep their name: "– Berlin". */
export function csWhere(place: string, name: string) {
  return CS_IN[place] ?? `– ${name}`;
}

/** 1 salon, 2 salony, 5 salonů, 22 salonů. */
export function csSalons(n: number) {
  return n === 1 ? "salon" : n >= 2 && n <= 4 ? "salony" : "salonů";
}

/** [what to book or look for, the variants people search for]. */
const WORDS: Record<ServiceSlug, Record<Lang, [string, string]>> = {
  ripsienpidennykset: {
    fi: ["Varaa ripsienpidennykset", "Klassiset ripset, hybridiripset, volyymiripset vai ripsihuolto?"],
    en: ["Book eyelash extensions", "Classic, hybrid or volume lashes, or a refill?"],
    vi: ["tiệm nối mi", "Cần nối mi classic, hybrid, volume hay dặm mi?"],
    de: ["Wimpernverlängerung", "1:1-Technik, Hybrid, Volumenwimpern oder Auffüllen?"],
    pl: ["Przedłużanie rzęs", "Metoda 1:1, rzęsy objętościowe, hybrydowe czy uzupełnienie?"], cs: ["Prodloužení řas", "Řasa na řasu, objemové řasy, hybridní set nebo doplnění?"], th: ["ต่อขนตา", "แบบคลาสสิก ไฮบริด วอลลุ่ม หรือเติมขนตา"], ja: ["まつげエクステ", "シングル、ボリュームラッシュ、つけ足しなど。"],
  },
  geelikynnet: {
    fi: ["Varaa geelikynnet", "Geelilakkaus, rakennekynnet vai kynsihuolto?"],
    en: ["Book gel nails", "Gel polish, nail extensions or a manicure?"],
    vi: ["tiệm nail", "Cần sơn gel, đắp móng hay chăm sóc móng?"],
    de: ["Nagelstudio", "Maniküre, Shellac, Gelnägel oder Auffüllen?"],
    pl: ["Paznokcie", "Manicure hybrydowy, przedłużanie żelem, pedicure czy uzupełnienie?"], cs: ["Manikúra", "Gel lak, gelové nehty, P-Shine nebo pedikúra?"], th: ["ร้านทำเล็บ", "ทาสีเจล ต่อเล็บ เพ้นท์เล็บ หรือทำเล็บเท้า"], ja: ["ネイルサロン", "ジェルネイル、長さ出し、ネイルアート、フットネイルなど。"],
  },
  hieronta: {
    fi: ["Varaa hieronta", "Klassinen hieronta, urheiluhieronta vai rentouttava hieronta?"],
    en: ["Book a massage", "Classic, sports or relaxing massage?"],
    vi: ["tiệm massage", "Cần massage thư giãn, massage body hay massage thể thao?"],
    de: ["Massage", "Klassische Massage, Sportmassage oder Entspannungsmassage?"],
    pl: ["Masaż", "Masaż klasyczny, relaksacyjny, sportowy czy tajski?"], cs: ["Masáže", "Klasická, relaxační, sportovní nebo thajská masáž?"], th: ["นวด", "นวดแผนไทย นวดน้ำมัน หรือนวดผ่อนคลาย"], ja: ["マッサージ", "オイル、ボディケア、リラクゼーションなど。"],
  },
  kasvohoidot: {
    fi: ["Varaa kasvohoito", "Syväpuhdistus, kosteuttava hoito vai anti-age-hoito?"],
    en: ["Book a facial", "Deep cleansing, a hydrating facial or anti-ageing care?"],
    vi: ["spa chăm sóc da mặt", "Cần làm sạch sâu, cấp ẩm hay chăm sóc da mụn?"],
    de: ["Kosmetikstudio", "Ausreinigung, Feuchtigkeitspflege oder Anti-Aging-Behandlung?"],
    pl: ["Salon kosmetyczny", "Oczyszczanie twarzy, nawilżanie czy zabieg przeciwstarzeniowy?"], cs: ["Kosmetika", "Čištění pleti, hydratace nebo omlazující ošetření?"], th: ["ทรีตเมนต์ผิวหน้า", "ทำความสะอาดผิว เติมความชุ่มชื้น หรือดูแลผิวลดริ้วรอย"], ja: ["フェイシャル", "毛穴ケア、保湿、エイジングケアなど。"],
  },
  kampaamo: {
    fi: ["Varaa aika kampaamoon", "Hiustenleikkuu, hiusten värjäys, raidat vai balayage?"],
    en: ["Book a hair appointment", "Haircut, hair colour, highlights or balayage?"],
    vi: ["salon tóc", "Cần cắt, nhuộm, uốn hay tạo kiểu tóc?"],
    de: ["Friseur", "Haarschnitt, Farbe, Strähnen oder Balayage?"],
    pl: ["Fryzjer", "Strzyżenie, koloryzacja, pasemka czy balayage?"], cs: ["Kadeřnictví", "Střih, barvení, melír nebo balayage?"], th: ["ร้านทำผม", "ตัดผม ทำสี ไฮไลต์ หรือบาลายาจ"], ja: ["ヘアサロン", "カット、カラー、ハイライト、バレイヤージュなど。"],
  },
  parturi: {
    fi: ["Varaa aika parturiin", "Miesten hiustenleikkuu, fade vai parran muotoilu?"],
    en: ["Book a barber appointment", "Men's haircut, fade or beard trim?"],
    vi: ["tiệm cắt tóc nam", "Cần cắt tóc nam, fade hay tỉa râu?"],
    de: ["Barbershop", "Herrenhaarschnitt, Fade oder Bartpflege?"],
    pl: ["Barber shop", "Strzyżenie męskie, fade czy broda?"], cs: ["Barber shop", "Pánský střih, fade nebo úprava vousů?"], th: ["บาร์เบอร์", "ตัดผมชาย เฟด หรือโกนหนวด"], ja: ["バーバー", "メンズカット、フェード、シェービングなど。"],
  },
  meikkaus: {
    fi: ["Varaa meikkaus", "Juhlameikki, häämeikki vai koemeikki?"],
    en: ["Book a make-up artist", "Party make-up, bridal make-up or a trial?"],
    vi: ["nơi trang điểm", "Cần trang điểm dự tiệc, cô dâu hay trang điểm thử?"],
    de: ["Make-up-Artist", "Abend-Make-up, Braut-Make-up oder Probetermin?"],
    pl: ["Makijaż", "Makijaż wieczorowy, ślubny czy próbny?"], cs: ["Líčení", "Večerní, svatební nebo zkušební líčení?"], th: ["แต่งหน้า", "แต่งหน้าไปงาน แต่งหน้าเจ้าสาว หรือลองแต่งก่อน"], ja: ["メイク", "パーティー、ブライダル、リハーサルメイクなど。"],
  },
};

/** English wording of the pages about the UK. */
const WORDS_GB: Record<ServiceSlug, [string, string]> = {
  ripsienpidennykset: ["Book eyelash extensions", "Classic, hybrid or Russian volume lashes, or infills?"],
  geelikynnet: ["Find a nail salon", "Gel polish, BIAB, acrylics or a manicure?"],
  hieronta: ["Book a massage", "Swedish, deep tissue, sports or Thai massage?"],
  kasvohoidot: ["Find a beauty salon", "A facial, waxing, threading or dermaplaning?"],
  kampaamo: ["Find a hairdresser", "Cut and blow-dry, colour, highlights or balayage?"],
  parturi: ["Find a barber", "Haircut, skin fade, beard trim or a hot towel shave?"],
  meikkaus: ["Book a make-up artist", "Bridal, party or occasion make-up, or a trial?"],
};

/** "in Sydney", but "on the Gold Coast" and "in the Sutherland Shire", as people there say. */
export const enIn = (name: string) =>
  /^((Gold|Sunshine|Central) Coast|Mornington Peninsula|Northern Beaches)/.test(name) ? `on the ${name}` : /^Sutherland Shire/.test(name) ? `in the ${name}` : `in ${name}`;

/** English wording of the pages about Australia, which has nail salons only. */
const NAILS_AU: [string, string] = ["Find a nail salon", "Shellac, SNS, BIAB, acrylics or a mani-pedi?"];

/** `lead` is also the page's description on Google; `more` follows it on the page. */
export function listingIntro(x: { kind: ServiceSlug; lang: Lang; place: string; city: string; name: string; fullName: string; total: number; english?: "GB" | "AU" }): { lead: string; more: string } {
  const [what, kinds] = x.lang === "en" && x.english === "GB" ? WORDS_GB[x.kind] : x.lang === "en" && x.english === "AU" && x.kind === "geelikynnet" ? NAILS_AU : WORDS[x.kind][x.lang];
  const n = x.total > 1 ? x.total : null;
  if (x.lang === "fi")
    return {
      lead: `${what} ${fiWhere(x.place, x.city, x.name)}. Vertaa ${n ? `${n} salongin` : "salonkien"} hintoja ja sijaintia ja varaa sinulle sopiva aika.`,
      more: `${kinds} Katso palvelut ja hinnat salonkien sivuilta.`,
    };
  if (x.lang === "en")
    return {
      lead: `${what} ${enIn(x.fullName)}. Compare the prices and locations of ${n ? `${n} salons` : "salons"} and book a time that suits you.`,
      more: `${kinds} See services and prices on each salon's page.`,
    };
  if (x.lang === "de")
    return {
      lead: `${what} in ${x.fullName} gesucht? Vergleichen Sie Preise und Lage ${n ? `von ${n} Salons` : "der Salons"} und buchen Sie Ihren Wunschtermin.`,
      more: `${kinds} Leistungen und Preise stehen auf der Seite des Salons.`,
    };
  if (x.lang === "pl")
    return {
      lead: `${what} ${plWhere(x.place, x.city, x.fullName)}. Porównaj ceny i lokalizację ${n === 1 ? "salonu" : n ? `${n} salonów` : "salonów"} i umów wizytę w dogodnym terminie.`,
      more: `${kinds} Usługi i ceny znajdziesz na stronie salonu.`,
    };
  if (x.lang === "cs")
    return {
      lead: `${what} ${csWhere(x.place, x.fullName)}. Srovnejte ceny a polohu ${n ? `${n} ` : ""}salonů a objednejte se na čas, který vám vyhovuje.`,
      more: `${kinds} Služby a ceny najdete na stránce salonu.`,
    };
  if (x.lang === "ja")
    return {
      lead: `${x.fullName}の${what}${n ? `${n}件` : ""}を、場所と料金で比較できます。`,
      more: `${kinds}メニューと連絡先は各サロンのページでご確認ください。`,
    };
  if (x.lang === "th")
    return {
      lead: `${what} ${x.fullName}: เปรียบเทียบที่ตั้งและราคาของ${n ? ` ${n} ร้าน` : "ร้าน"} แล้วเลือกเวลาที่สะดวกสำหรับคุณ`,
      more: `${kinds} ดูบริการและช่องทางติดต่อได้ในหน้าของแต่ละร้าน`,
    };
  return {
    lead: `Tìm ${what} ở ${x.fullName}? So sánh giá và vị trí của ${n ? `${n} tiệm` : "các tiệm"}, rồi đặt lịch giờ bạn muốn.`,
    more: `${kinds} Xem dịch vụ và bảng giá trên trang của từng tiệm.`,
  };
}
