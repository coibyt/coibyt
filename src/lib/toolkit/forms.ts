import type { Country } from "./calc";
import { TOOLKIT_PATH, type ToolkitLang } from "./paths";

/** Papers per trade (scripts/salon-forms.py) and contracts per country (scripts/salon-contracts.py), in public/salon-files. */

type L3 = Record<ToolkitLang, string>;
type Qa = [string, string][];

export const PAPER_LANGS = [
  ["vi", "Tiếng Việt"], ["en", "English"], ["fi", "Suomi"], ["de", "Deutsch"], ["pl", "Polski"], ["cs", "Čeština"],
] as const;

export const TRADES = ["nail", "hair", "lash", "spa"] as const;
export type Trade = (typeof TRADES)[number];

interface Paper { slug: string; title: L3; inside: L3 }

/** Papers that belong to one trade: the file is `<slug>-<trade>-<lang>.docx`. */
export const TRADE_PAPERS: Paper[] = [
  { slug: "client-card",
    title: { vi: "Phiếu khách và dị ứng", en: "Customer and allergy card", fi: "Asiakas- ja allergiakortti" },
    inside: { vi: "Câu hỏi sức khỏe, bảng thử dị ứng, chữ ký đồng ý và nhật ký từng lần làm.", en: "Health questions, allergy test table, signed consent and a log of every visit.", fi: "Terveyskysymykset, allergiatestitaulukko, suostumus ja käyntien kirjaus." } },
  { slug: "aftercare",
    title: { vi: "Tờ dặn khách sau khi làm", en: "Aftercare sheet for customers", fi: "Jälkihoito-ohje asiakkaalle" },
    inside: { vi: "Một trang để đưa cho khách: chăm sóc tại nhà và khi nào cần gọi tiệm hoặc đi khám.", en: "One page to hand over: care at home and when to call the salon or see a doctor.", fi: "Yksi sivu asiakkaalle: hoito kotona ja milloin ottaa yhteyttä salonkiin tai lääkäriin." } },
];
/** Papers every trade uses: the file is `<slug>-<lang>.docx`. */
export const SHARED_PAPERS: Paper[] = [
  { slug: "disinfection-log",
    title: { vi: "Sổ khử khuẩn dụng cụ", en: "Disinfection log", fi: "Desinfiointipäiväkirja" },
    inside: { vi: "Bốn bước làm sạch và bảng ghi ngày, dụng cụ, dung dịch, tiệt trùng, người làm.", en: "Four cleaning steps and a table for date, tool, disinfectant, steriliser and name.", fi: "Neljä puhdistusvaihetta ja taulukko: päivä, väline, aine, sterilointi ja tekijä." } },
  { slug: "incident-record",
    title: { vi: "Biên bản sự cố, khiếu nại", en: "Incident and complaint record", fi: "Tapahtuma- ja reklamaatiolomake" },
    inside: { vi: "Ghi lại chuyện đã xảy ra, sản phẩm, số lô và cách giải quyết hai bên đồng ý.", en: "What happened, products, batch numbers and the solution both sides agreed.", fi: "Mitä tapahtui, tuotteet, eränumerot ja yhdessä sovittu ratkaisu." } },
  { slug: "privacy-notice",
    title: { vi: "Thông báo về dữ liệu khách", en: "Privacy notice for customers", fi: "Tietosuojaseloste asiakkaille" },
    inside: { vi: "Tiệm giữ thông tin gì, để làm gì, giữ bao lâu và quyền của khách. Điền chỗ trống rồi dán ở quầy.", en: "What the salon keeps, why, for how long, and the customer's rights. Fill in the gaps and show it at the desk.", fi: "Mitä tietoja salonki säilyttää, miksi, kuinka kauan ja asiakkaan oikeudet. Täytä ja pidä nähtävillä." } },
];

export const FORMS_PATHS: Record<Trade, string> = {
  nail: `${TOOLKIT_PATH}/forms/nail`, hair: `${TOOLKIT_PATH}/forms/hair`, lash: `${TOOLKIT_PATH}/forms/lash`, spa: `${TOOLKIT_PATH}/forms/spa`,
};
export const CONTRACT_SLUGS: Record<Country, string> = { FI: "finland", DE: "germany", GB: "uk", PL: "poland", CZ: "czech-republic", VN: "vietnam" };
export const contractPath = (c: Country) => `${TOOLKIT_PATH}/contracts/${CONTRACT_SLUGS[c]}`;
export const FORMS_PAGES = [...Object.values(FORMS_PATHS), ...Object.values(CONTRACT_SLUGS).map((s) => `${TOOLKIT_PATH}/contracts/${s}`)];

interface TradeText { name: string; metaTitle: string; meta: string; title: string; lead: string; points: string[]; faqs: Qa }
export const TRADE_TEXT: Record<Trade, Record<ToolkitLang, TradeText>> = {
  nail: {
    vi: { name: "Giấy tờ cho tiệm nail", metaTitle: "Mẫu phiếu khách và giấy tờ cho tiệm nail (Word)", meta: "Tải miễn phí phiếu khách làm nail, phiếu dị ứng gel và acrylic, tờ dặn khách, sổ khử khuẩn. Có tiếng Việt, Anh, Phần Lan, Đức, Ba Lan, Séc.",
      title: "Giấy tờ dùng hằng ngày cho tiệm nail", lead: "Phiếu khách, tờ dặn sau khi làm, sổ khử khuẩn và biên bản sự cố. File Word, sửa được, có 6 thứ tiếng.",
      points: ["Hỏi khách từng bị ngứa hay nổi mẩn vì gel, bột hoặc keo chưa. Đã dị ứng acrylate thì thường lần sau vẫn bị.", "Ghi số lô sơn, gel vào phiếu. Khi có phản ứng, bạn biết ngay sản phẩm nào.", "EU cấm dùng sơn gel có TPO cho khách từ 1.9.2025, kể cả hàng còn tồn. Ghi tên sản phẩm giúp bạn chứng minh mình không dùng."],
      faqs: [["Tiệm nail có cần phiếu khách không?", "Phiếu giúp bạn hỏi đủ về dị ứng, bệnh móng và tiểu đường trước khi làm, và là bằng chứng khi khách khiếu nại. Có nước hoặc bảo hiểm còn yêu cầu, hãy hỏi cơ quan phụ trách và hãng bảo hiểm của bạn."], ["Khách bị ngứa sau khi làm gel thì làm gì?", "Tháo sản phẩm, ghi biên bản với tên và số lô, và khuyên khách đi khám. Không làm lại bằng sản phẩm cùng loại."], ["Nên đưa khách bản tiếng nào?", "Bản tiếng khách đọc được. Tiệm giữ thêm bản tiếng mình hiểu để hỏi cho đúng."]] },
    en: { name: "Papers for nail salons", metaTitle: "Nail salon client card and forms (free Word files)", meta: "Free nail client card with allergy questions, aftercare sheet, disinfection log and incident record in English, German, Polish, Czech, Finnish and Vietnamese.",
      title: "Everyday papers for a nail salon", lead: "Client card, aftercare sheet, disinfection log and incident record. Word files you can edit, in 6 languages.",
      points: ["Ask whether gel, acrylic or glue has ever caused itching or a rash. An acrylate allergy usually comes back with the next set.", "Write the batch number of gels and polishes on the card. If someone reacts, you know which product it was.", "In the EU, gels with TPO may not be used on customers since 1 September 2025, not even old stock. A note of the product shows that you did not use one."],
      faqs: [["Does a nail salon need a client card?", "It makes sure you ask about allergies, nail disease and diabetes before you start, and it is your record if a customer complains. Some authorities and insurers also expect one, so ask yours."], ["What if a customer itches after gel nails?", "Remove the product, fill in the incident record with the product and batch number, and advise the customer to see a doctor. Do not redo the nails with the same kind of product."], ["Which language should I give the customer?", "The one the customer reads. Keep a copy in your own language so that you ask the right questions."]] },
    fi: { name: "Lomakkeet kynsisalongille", metaTitle: "Kynsisalongin asiakaskortti ja lomakkeet (Word)", meta: "Maksuton kynsiasiakkaan kortti, allergiakysymykset, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake kuudella kielellä.",
      title: "Kynsisalongin päivittäiset lomakkeet", lead: "Asiakaskortti, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake. Muokattavat Word-tiedostot 6 kielellä.",
      points: ["Kysy, onko geeli, akryyli tai liima aiheuttanut kutinaa tai ihottumaa. Akrylaattiallergia palaa yleensä seuraavalla kerralla.", "Kirjaa geelien ja lakkojen eränumerot. Jos asiakas saa reaktion, tiedät heti tuotteen.", "EU:ssa TPO:ta sisältäviä geelejä ei ole saanut käyttää asiakkaille 1.9.2025 alkaen, ei edes vanhoja varastoja. Merkintä tuotteesta osoittaa, ettet käyttänyt sellaista."],
      faqs: [["Tarvitseeko kynsisalonki asiakaskortin?", "Kortti varmistaa, että kysyt allergioista, kynsisairauksista ja diabeteksesta ennen aloitusta, ja se on dokumentti reklamaatiotilanteessa. Kysy myös omalta vakuutusyhtiöltäsi, mitä se edellyttää."], ["Mitä teen, jos asiakkaan sormet kutiavat geelikynsien jälkeen?", "Poista tuote, täytä tapahtumalomake tuotteen ja eränumeron kanssa ja neuvo asiakasta kääntymään lääkärin puoleen. Älä tee kynsiä uudelleen samanlaisella tuotteella."], ["Minkä kielisen lomakkeen annan?", "Sen, jota asiakas lukee. Pidä itselläsi kopio omalla kielelläsi."]] },
  },
  hair: {
    vi: { name: "Giấy tờ cho tiệm tóc", metaTitle: "Mẫu phiếu khách và giấy tờ cho tiệm tóc (Word)", meta: "Tải miễn phí phiếu khách làm tóc, phiếu thử dị ứng thuốc nhuộm, tờ dặn khách và sổ khử khuẩn. Có 6 thứ tiếng.",
      title: "Giấy tờ dùng hằng ngày cho tiệm tóc và barber", lead: "Phiếu khách có phần thử thuốc nhuộm, tờ dặn sau khi làm, sổ khử khuẩn và biên bản sự cố. File Word, 6 thứ tiếng.",
      points: ["Hỏi về phản ứng với thuốc nhuộm và hình xăm henna đen. Henna đen có thể chứa PPD, chất cũng có trong nhiều thuốc nhuộm.", "Làm theo hướng dẫn của hãng về thử dị ứng. Cơ quan y tế Anh (NHS) khuyên thử ít nhất 48 giờ trước khi nhuộm.", "Ghi công thức màu và thời gian để thuốc. Lần sau thợ khác vẫn làm lại được đúng màu."],
      faqs: [["Khách không chịu thử dị ứng thì sao?", "Đừng nhuộm. Hãy đề nghị cách làm không chạm da đầu hoặc dịch vụ không dùng hóa chất. Chữ ký từ chối thử không bảo vệ được khách và có thể không bảo vệ được tiệm."], ["Khách dưới 16 tuổi có nhuộm tóc được không?", "Nhiều thuốc nhuộm ghi trên nhãn là không dùng cho người dưới 16 tuổi. Hãy đọc nhãn và làm theo."], ["Cần giữ phiếu khách bao lâu?", "Chỉ giữ khi còn cần. Hãy tự đặt một thời hạn, ghi vào thông báo dữ liệu và xóa khi hết hạn."]] },
    en: { name: "Papers for hair salons", metaTitle: "Hair salon client card and patch test form (free Word)", meta: "Free hair client card with colour allergy test, aftercare sheet, disinfection log and incident record in 6 languages.",
      title: "Everyday papers for hair salons and barbers", lead: "Client card with a colour allergy test, aftercare sheet, disinfection log and incident record. Word files in 6 languages.",
      points: ["Ask about reactions to hair dye and black henna tattoos. Black henna can contain PPD, which many hair dyes contain too.", "Follow the maker's instructions for the allergy test. The NHS advises testing at least 48 hours before colouring.", "Write down the colour formula and the time it was left on, so that any colleague can repeat it."],
      faqs: [["What if a customer refuses the allergy test?", "Do not colour. Offer a technique that does not touch the scalp or a service without chemicals. A signed refusal does not protect the customer, and it may not protect the salon."], ["Can I colour the hair of someone under 16?", "Many hair dyes say on the label that they are not for people under 16. Read the label and follow it."], ["How long do I keep client cards?", "Only as long as you need them. Set your own period, write it in the privacy notice and delete the card when it ends."]] },
    fi: { name: "Lomakkeet kampaamolle", metaTitle: "Kampaamon asiakaskortti ja allergiatesti (Word)", meta: "Maksuton hiusasiakkaan kortti väriallergiatestillä, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake kuudella kielellä.",
      title: "Kampaamon ja parturin päivittäiset lomakkeet", lead: "Asiakaskortti ja väriallergiatesti, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake. Word-tiedostot 6 kielellä.",
      points: ["Kysy reaktioista hiusväriin ja mustaan hennatatuointiin. Mustassa hennassa voi olla PPD:tä, jota on myös monissa hiusväreissä.", "Noudata valmistajan ohjetta allergiatestistä. Britannian NHS neuvoo testaamaan vähintään 48 tuntia ennen värjäystä.", "Kirjaa värikaava ja vaikutusaika, niin kuka tahansa kollega voi toistaa sävyn."],
      faqs: [["Mitä jos asiakas kieltäytyy allergiatestistä?", "Älä värjää. Tarjoa tekniikkaa, jossa väri ei kosketa päänahkaa, tai käsittelyä ilman kemikaaleja. Allekirjoitettu kieltäytyminen ei suojaa asiakasta eikä välttämättä salonkiakaan."], ["Saako alle 16-vuotiaan hiukset värjätä?", "Monen hiusvärin etiketissä lukee, ettei sitä ole tarkoitettu alle 16-vuotiaille. Lue etiketti ja noudata sitä."], ["Kuinka kauan asiakaskortteja säilytetään?", "Vain niin kauan kuin niitä tarvitaan. Päätä säilytysaika, kirjaa se tietosuojaselosteeseen ja poista kortti ajan päätyttyä."]] },
  },
  lash: {
    vi: { name: "Giấy tờ cho tiệm mi, mày", metaTitle: "Mẫu phiếu khách nối mi, uốn mi, làm mày (Word)", meta: "Tải miễn phí phiếu khách làm mi và mày, phiếu thử keo, tờ dặn khách sau nối mi, biên bản sự cố. Có 6 thứ tiếng.",
      title: "Giấy tờ dùng hằng ngày cho thợ mi, mày", lead: "Phiếu khách hỏi về mắt và keo, tờ dặn sau khi làm, sổ khử khuẩn và biên bản sự cố. File Word, 6 thứ tiếng.",
      points: ["Mắt đang đỏ, viêm hoặc có lẹo thì hẹn lại ngày khác.", "Ghi tên keo và số lô mỗi lần làm, vì keo là thứ hay gây phản ứng.", "Hỏi về kính áp tròng, hen và phẫu thuật mắt trước khi khách nằm xuống."],
      faqs: [["Có cần thử keo trước không?", "Hãy làm theo hướng dẫn của hãng keo và yêu cầu của hãng bảo hiểm. Thử keo nhất là khi khách làm lần đầu, đổi keo hoặc từng bị ngứa mắt."], ["Khách sưng mí mắt sau khi nối mi?", "Mời khách quay lại để tháo an toàn, ghi biên bản và khuyên đi khám. Nếu mắt đau hoặc nhìn mờ, khách cần đi khám ngay trong ngày."], ["Tờ dặn khách có cần ký không?", "Không bắt buộc. Chỉ cần đưa tờ giấy và nói những điểm chính."]] },
    en: { name: "Papers for lash and brow artists", metaTitle: "Lash and brow client card, consent form (free Word)", meta: "Free lash extension and brow client card with glue allergy test, aftercare sheet and incident record in 6 languages.",
      title: "Everyday papers for lash and brow artists", lead: "Client card with eye and glue questions, aftercare sheet, disinfection log and incident record. Word files in 6 languages.",
      points: ["If the eyes are red or inflamed, or there is a stye, book another day.", "Note the glue and its batch number each time, because glue is a common cause of reactions.", "Ask about contact lenses, asthma and eye surgery before the customer lies down."],
      faqs: [["Do I need to patch test the glue?", "Follow the glue maker's instructions and your insurer's terms. Test above all with a new customer, a new glue or someone whose eyes have itched before."], ["A customer's eyelids are swollen after extensions. What now?", "Ask them back so you can remove the lashes safely, fill in the incident record and advise a doctor. If the eye hurts or sight is blurred, they need a doctor the same day."], ["Does the customer have to sign the aftercare sheet?", "No. It is enough to hand it over and go through the main points."]] },
    fi: { name: "Lomakkeet ripsi- ja kulmatekijälle", metaTitle: "Ripsi- ja kulma-asiakkaan kortti (Word)", meta: "Maksuton ripsienpidennys- ja kulma-asiakkaan kortti, liimatesti, jälkihoito-ohje ja reklamaatiolomake kuudella kielellä.",
      title: "Ripsi- ja kulmatekijän päivittäiset lomakkeet", lead: "Asiakaskortti silmä- ja liimakysymyksillä, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake. Word-tiedostot 6 kielellä.",
      points: ["Jos silmät punoittavat, ovat tulehtuneet tai niissä on näärännäppy, varaa uusi aika.", "Kirjaa liima ja eränumero joka kerta, sillä liima on tavallinen reaktion aiheuttaja.", "Kysy piilolinsseistä, astmasta ja silmäleikkauksista ennen käsittelyä."],
      faqs: [["Pitääkö liima testata etukäteen?", "Noudata liiman valmistajan ohjetta ja vakuutuksesi ehtoja. Testaa varsinkin uuden asiakkaan, uuden liiman tai aiempien oireiden yhteydessä."], ["Asiakkaan luomet turposivat pidennysten jälkeen. Mitä teen?", "Pyydä asiakas takaisin, poista ripset turvallisesti, täytä tapahtumalomake ja neuvo lääkäriin. Jos silmä on kipeä tai näkö sumenee, lääkäriin on mentävä samana päivänä."], ["Pitääkö jälkihoito-ohje allekirjoittaa?", "Ei. Riittää, että annat ohjeen ja käyt pääkohdat läpi."]] },
  },
  spa: {
    vi: { name: "Giấy tờ cho spa, chăm sóc da, massage", metaTitle: "Mẫu phiếu khách spa, chăm sóc da, massage (Word)", meta: "Tải miễn phí phiếu tư vấn khách spa, chăm sóc da, wax và massage, tờ dặn khách, sổ khử khuẩn. Có 6 thứ tiếng.",
      title: "Giấy tờ dùng hằng ngày cho spa, chăm sóc da và massage", lead: "Phiếu khách hỏi về tim mạch, thuốc và da, tờ dặn sau khi làm, sổ khử khuẩn và biên bản sự cố. File Word, 6 thứ tiếng.",
      points: ["Khách từng có cục máu đông, bệnh tim hoặc đang điều trị ung thư nên hỏi bác sĩ trước khi massage.", "Khách đang dùng retinol hoặc isotretinoin: da dễ rách khi wax và lột da.", "Máy dùng điện và nhiệt: hỏi về máy tạo nhịp tim, kim loại trong người, rồi đọc hướng dẫn của máy."],
      faqs: [["Khách mang thai có massage được không?", "Hỏi khách đã trao đổi với bác sĩ hoặc nữ hộ sinh chưa, và chỉ nhận khi thợ được đào tạo cho việc này. Câu hỏi về thai kỳ là tự nguyện."], ["Lưu thông tin sức khỏe của khách có cần xin phép không?", "Ở EU và Anh, đó là dữ liệu nhạy cảm. Phiếu có sẵn ô để khách đồng ý rõ ràng. Hãy cất phiếu nơi có khóa và chỉ người cần mới xem."], ["Có cần bác sĩ duyệt phiếu không?", "Không bắt buộc. Nếu làm kỹ thuật xâm lấn như tiêm, đó là việc của cơ sở y tế và phiếu này không dùng được."]] },
    en: { name: "Papers for spa, skincare and massage", metaTitle: "Spa and massage consultation form (free Word files)", meta: "Free consultation card for facials, waxing and massage, aftercare sheet, disinfection log and incident record in 6 languages.",
      title: "Everyday papers for spas, skincare and massage", lead: "Client card with questions on heart, medicines and skin, aftercare sheet, disinfection log and incident record. Word files in 6 languages.",
      points: ["Customers with a past blood clot, heart disease or cancer treatment should ask a doctor before a massage.", "Skin tears easily during waxing or peels when a customer uses retinoids or isotretinoin.", "Electrical and heat devices: ask about pacemakers and metal implants, and read the device manual."],
      faqs: [["Can I massage a pregnant customer?", "Ask whether they have talked to a doctor or midwife, and accept only if you are trained for it. Answering the pregnancy question is voluntary."], ["Do I need consent to keep health details?", "In the EU and the UK they are sensitive data. The card has a box for explicit consent. Keep the cards locked and let only those who need them see them."], ["Does a doctor have to approve the card?", "No. But injections and other invasive treatments are medical work, and this card is not made for them."]] },
    fi: { name: "Lomakkeet kauneushoitolalle ja hierojalle", metaTitle: "Kauneushoitolan ja hieronnan esitietolomake (Word)", meta: "Maksuton esitietokortti kasvohoitoihin, vahaukseen ja hierontaan, jälkihoito-ohje ja desinfiointipäiväkirja kuudella kielellä.",
      title: "Kauneushoitolan ja hierojan päivittäiset lomakkeet", lead: "Esitietokortti sydämestä, lääkkeistä ja ihosta, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake. Word-tiedostot 6 kielellä.",
      points: ["Jos asiakkaalla on ollut veritulppa, sydänsairaus tai syöpähoito, hänen kannattaa kysyä lääkäriltä ennen hierontaa.", "Retinoideja tai isotretinoiinia käyttävän iho repeää helposti vahauksessa ja kuorinnassa.", "Sähkö- ja lämpölaitteet: kysy sydämentahdistimesta ja metalli-implanteista ja lue laitteen ohje."],
      faqs: [["Voiko raskaana olevaa hieroa?", "Kysy, onko asiakas puhunut asiasta lääkärin tai neuvolan kanssa, ja ota asiakas vain, jos sinulla on siihen koulutus. Raskauskysymykseen vastaaminen on vapaaehtoista."], ["Tarvitaanko terveystietojen säilyttämiseen suostumus?", "EU:ssa ja Britanniassa ne ovat arkaluonteisia tietoja. Kortissa on kohta nimenomaiselle suostumukselle. Säilytä kortit lukitussa paikassa ja rajaa pääsy."], ["Pitääkö lääkärin hyväksyä kortti?", "Ei. Injektiot ja muut kajoavat hoidot ovat kuitenkin terveydenhuoltoa, eikä korttia ole tehty niihin."]] },
  },
};

interface ContractText { metaTitle: string; meta: string; title: string; lead: string; facts: string[]; faqs: Qa }
export const CONTRACT_TEXT: Record<Country, Record<ToolkitLang, ContractText>> = {
  FI: {
    vi: { metaTitle: "Mẫu hợp đồng thuê ghế và lao động ở Phần Lan (Word)", meta: "Hợp đồng thuê ghế và hợp đồng lao động cho tiệm nail, tóc, spa ở Phần Lan, tiếng Phần Lan kèm tiếng Việt hoặc tiếng Anh. Kèm quy định về thử việc và báo trước.", title: "Hợp đồng cho tiệm ở Phần Lan", lead: "Hợp đồng thuê ghế và hợp đồng lao động bằng tiếng Phần Lan, bên cạnh là tiếng Việt hoặc tiếng Anh.",
      facts: ["Thử việc tối đa 6 tháng. Hợp đồng có thời hạn thì tối đa nửa thời hạn.", "Từ 1.6.2026, hợp đồng có thời hạn đầu tiên với một người được ký không cần lý do, tối đa 1 năm.", "Chủ tiệm cho nghỉ phải báo trước từ 14 ngày đến 6 tháng, tùy số năm làm. Thợ báo trước 14 ngày, sau 5 năm là 1 tháng.", "Có thỏa ước lao động ngành tóc do PAM ký. Hãy hỏi xem nó có áp dụng cho tiệm của bạn không."],
      faqs: [["Thợ thuê ghế có phải là nhân viên không?", "Tên hợp đồng không quyết định. Nếu tiệm xếp ca, đặt giá và chỉ đạo công việc, đó có thể là quan hệ lao động và tiệm phải trả lương, bảo hiểm."], ["Hợp đồng lao động ở Phần Lan có phải bằng văn bản không?", "Nói miệng vẫn có hiệu lực, nhưng chủ tiệm phải đưa các điều kiện chính bằng văn bản. Viết ra ngay từ đầu là dễ nhất."]] },
    en: { metaTitle: "Chair rental and employment contract, Finland (Word)", meta: "Chair rental agreement and employment contract for salons in Finland, in Finnish with English or Vietnamese. With the rules on trial periods and notice.", title: "Salon contracts for Finland", lead: "A chair rental agreement and an employment contract in Finnish, with English or Vietnamese beside it.",
      facts: ["A trial period may last 6 months, or half of a fixed-term contract.", "Since 1 June 2026 the first fixed-term contract with a person needs no reason, for up to 1 year.", "Notice by the employer runs from 14 days to 6 months, depending on years of service. Employees give 14 days, or 1 month after 5 years.", "The union PAM has a collective agreement for hairdressing. Ask whether it covers your salon."],
      faqs: [["Is a chair renter an employee?", "The name of the contract does not decide. If the salon sets the shifts and prices and directs the work, it may be employment, with wages and insurance to pay."], ["Must a Finnish employment contract be in writing?", "A spoken contract is valid, but the employer must give the main terms in writing. Writing them down from the start is easiest."]] },
    fi: { metaTitle: "Vuokratuolisopimus ja työsopimus salongille (Word)", meta: "Maksuton vuokratuolisopimuksen ja työsopimuksen luonnos kynsi-, hius- ja kauneussalongille, suomeksi sekä englanniksi tai vietnamiksi.", title: "Salongin sopimukset Suomessa", lead: "Vuokratuolisopimus ja työsopimus suomeksi, rinnalla englanti tai vietnam.",
      facts: ["Koeaika on enintään 6 kuukautta, määräaikaisessa enintään puolet kestosta.", "1.6.2026 alkaen ensimmäisen määräaikaisen työsopimuksen voi tehdä ilman perustetta enintään vuodeksi.", "Työnantajan irtisanomisaika on 14 päivästä 6 kuukauteen työsuhteen keston mukaan. Työntekijän 14 päivää, yli 5 vuoden jälkeen 1 kuukausi.", "PAMilla on hiusalan työehtosopimus. Tarkista, koskeeko se salonkiasi."],
      faqs: [["Onko vuokratuoliyrittäjä työntekijä?", "Sopimuksen nimi ei ratkaise. Jos salonki määrää työvuorot ja hinnat ja johtaa työtä, kyse voi olla työsuhteesta, johon kuuluvat palkka ja vakuutukset."], ["Pitääkö työsopimuksen olla kirjallinen?", "Suullinenkin sopimus pätee, mutta työnantajan on annettava keskeiset ehdot kirjallisesti. Helpointa on kirjata ne heti."]] },
  },
  DE: {
    vi: { metaTitle: "Mẫu hợp đồng thuê ghế và lao động ở Đức (Word)", meta: "Stuhlmietvertrag và Arbeitsvertrag cho tiệm nail, tóc, spa ở Đức, tiếng Đức kèm tiếng Việt hoặc tiếng Anh. Kèm quy định về Scheinselbständigkeit.", title: "Hợp đồng cho tiệm ở Đức", lead: "Stuhlmietvertrag và Arbeitsvertrag bằng tiếng Đức, bên cạnh là tiếng Việt hoặc tiếng Anh.",
      facts: ["Hợp đồng có thời hạn phải được ký tay trước ngày đầu làm, nếu không sẽ thành hợp đồng không thời hạn.", "Thử việc tối đa 6 tháng, báo trước 2 tuần. Sau đó báo trước ít nhất 4 tuần.", "Giấy cho nghỉ việc phải là giấy ký tay. Email và tin nhắn không có hiệu lực.", "Người thuê ghế làm tóc cần tự đăng ký trong Handwerksrolle. Hãy hỏi phòng nghề (Handwerkskammer) nơi có tiệm."],
      faqs: [["Scheinselbständigkeit là gì?", "Là khi một người mang danh tự kinh doanh nhưng làm việc như nhân viên. Tiệm có thể phải đóng bù bảo hiểm xã hội. Khi không chắc, hãy xin Deutsche Rentenversicherung xác định tình trạng."], ["Hợp đồng lao động có thể ký qua email không?", "Hợp đồng không thời hạn: các điều kiện chính có thể gửi bằng văn bản điện tử. Hợp đồng có thời hạn và giấy cho nghỉ việc thì phải ký tay trên giấy."]] },
    en: { metaTitle: "Chair rental and employment contract, Germany (Word)", meta: "Stuhlmietvertrag and Arbeitsvertrag for nail, hair and beauty salons in Germany, in German with English or Vietnamese. With the rules on false self-employment.", title: "Salon contracts for Germany", lead: "A Stuhlmietvertrag and an Arbeitsvertrag in German, with English or Vietnamese beside it.",
      facts: ["A fixed-term contract must be signed by hand before the first working day, or it counts as permanent.", "A trial period may last 6 months, with 2 weeks' notice. After that, notice is at least 4 weeks.", "A dismissal must be on paper with a handwritten signature. E-mails and messages are not valid.", "Someone who rents a chair for hairdressing needs their own entry in the Handwerksrolle. Ask the local Handwerkskammer."],
      faqs: [["What is Scheinselbständigkeit?", "A person is called self-employed but works like an employee. The salon may then owe social insurance for the past. If you are unsure, ask Deutsche Rentenversicherung to decide the status."], ["Can an employment contract be signed by e-mail?", "For a permanent job the main terms may be sent electronically. A fixed term and a dismissal need ink on paper."]] },
    fi: { metaTitle: "Tuolivuokra- ja työsopimus Saksassa (Word)", meta: "Stuhlmietvertrag ja Arbeitsvertrag kynsi-, hius- ja kauneussalongille Saksassa, saksaksi ja englanniksi tai vietnamiksi.", title: "Salongin sopimukset Saksassa", lead: "Stuhlmietvertrag ja Arbeitsvertrag saksaksi, rinnalla englanti tai vietnam.",
      facts: ["Määräaikainen sopimus on allekirjoitettava käsin ennen ensimmäistä työpäivää, muuten se on toistaiseksi voimassa.", "Koeaika on enintään 6 kuukautta ja irtisanomisaika silloin 2 viikkoa. Sen jälkeen vähintään 4 viikkoa.", "Irtisanomisen on oltava paperilla ja käsin allekirjoitettu. Sähköposti ei kelpaa.", "Kampaajana tuolin vuokraava tarvitsee oman merkinnän Handwerksrolle-rekisteriin. Kysy paikallisesta käsityökamarista."],
      faqs: [["Mikä on Scheinselbständigkeit?", "Henkilöä kutsutaan yrittäjäksi, mutta hän työskentelee kuin työntekijä. Salonki voi joutua maksamaan sosiaalivakuutusmaksut takautuvasti. Epäselvässä tilanteessa Deutsche Rentenversicherung ratkaisee aseman."], ["Voiko työsopimuksen allekirjoittaa sähköpostitse?", "Toistaiseksi voimassa olevan työsuhteen ehdot voi antaa sähköisesti. Määräaikaisuus ja irtisanominen vaativat allekirjoituksen paperille."]] },
  },
  GB: {
    vi: { metaTitle: "Mẫu hợp đồng thuê ghế và lao động ở Anh (Word)", meta: "Chair rental agreement và employment contract cho tiệm nail, tóc, spa ở Anh, tiếng Anh kèm tiếng Việt. Kèm quy định năm 2027 về cho nghỉ việc.", title: "Hợp đồng cho tiệm ở Anh", lead: "Hợp đồng thuê ghế và hợp đồng lao động bằng tiếng Anh, có bản kèm tiếng Việt.",
      facts: ["Người lao động phải nhận bản điều kiện làm việc chậm nhất vào ngày làm đầu tiên.", "Từ 1.1.2027, người làm đủ 6 tháng được bảo vệ trước việc bị cho nghỉ vô lý, trước đây là 2 năm.", "Nghỉ phép có lương ít nhất 5,6 tuần mỗi năm, tức 28 ngày nếu làm 5 ngày mỗi tuần.", "HMRC có hướng dẫn riêng về ai là nhân viên, ai là người tự kinh doanh trong ngành tóc và làm đẹp."],
      faqs: [["Thợ thuê ghế là tự kinh doanh hay nhân viên?", "Theo HMRC, người tự kinh doanh thường tự đặt giá, tự xếp lịch, giữ khách riêng và không có tiền nếu không có khách. Hãy xem cách làm thật và dùng công cụ CEST khi không chắc."], ["Dùng cho Scotland và Bắc Ireland được không?", "Mẫu có chỗ chọn luật áp dụng. Bắc Ireland có luật lao động riêng, nên hãy hỏi Labour Relations Agency trước khi dùng mẫu hợp đồng lao động."]] },
    en: { metaTitle: "Chair rental and employment contract, UK salons (Word)", meta: "Free chair rental agreement and employment contract for UK nail, hair and beauty salons, with the 2027 unfair dismissal change and HMRC status rules.", title: "Salon contracts for the UK", lead: "A chair rental agreement and an employment contract in English, with a Vietnamese version beside it if you need one.",
      facts: ["Employees must have their written statement of terms by the first day of work.", "From 1 January 2027 protection against unfair dismissal starts after 6 months of work instead of 2 years.", "Paid holiday is at least 5.6 weeks a year, which is 28 days for a 5-day week.", "HMRC has its own guidance on who is employed and who is self-employed in hair and beauty."],
      faqs: [["Is a chair renter self-employed or employed?", "According to HMRC, self-employed people usually set their own prices and hours, keep their own clients and earn nothing without appointments. Look at how the work is really done, and use the CEST tool if you are unsure."], ["Does this work in Scotland and Northern Ireland?", "You choose the law in the last section. Northern Ireland has its own employment law, so ask the Labour Relations Agency before you use the employment contract there."]] },
    fi: { metaTitle: "Tuolivuokra- ja työsopimus Britanniassa (Word)", meta: "Tuolivuokrasopimus ja työsopimus kynsi-, hius- ja kauneussalongille Britanniassa englanniksi. Mukana vuoden 2027 irtisanomissuojan muutos.", title: "Salongin sopimukset Britanniassa", lead: "Tuolivuokrasopimus ja työsopimus englanniksi, tarvittaessa vietnaminkielisellä rinnakkaistekstillä.",
      facts: ["Työntekijän on saatava kirjalliset työehdot viimeistään ensimmäisenä työpäivänä.", "1.1.2027 alkaen suoja perusteetonta irtisanomista vastaan alkaa 6 kuukauden työn jälkeen, aiemmin 2 vuoden.", "Palkallista lomaa on vähintään 5,6 viikkoa vuodessa eli 28 päivää viisipäiväisessä viikossa.", "HMRC:llä on oma ohje siitä, kuka on kauneusalalla työntekijä ja kuka yrittäjä."],
      faqs: [["Onko tuolin vuokraaja yrittäjä vai työntekijä?", "HMRC:n mukaan yrittäjä päättää yleensä itse hinnoista ja ajoista, pitää omat asiakkaansa eikä ansaitse ilman varauksia. Katso, miten työ todella tehdään, ja käytä tarvittaessa CEST-työkalua."], ["Sopiiko malli Skotlantiin ja Pohjois-Irlantiin?", "Sovellettava laki valitaan viimeisessä kohdassa. Pohjois-Irlannilla on oma työlainsäädäntö, joten kysy ensin Labour Relations Agencylta."]] },
  },
  PL: {
    vi: { metaTitle: "Mẫu hợp đồng thuê ghế và lao động ở Ba Lan (Word)", meta: "Umowa podnajmu stanowiska và umowa o pracę cho tiệm nail, tóc, spa ở Ba Lan, tiếng Ba Lan kèm tiếng Việt hoặc tiếng Anh.", title: "Hợp đồng cho tiệm ở Ba Lan", lead: "Hợp đồng thuê chỗ làm và hợp đồng lao động bằng tiếng Ba Lan, bên cạnh là tiếng Việt hoặc tiếng Anh.",
      facts: ["Thanh tra lao động (PIP) nay có thể ra quyết định rằng hợp đồng B2B hay thuê ghế thực chất là việc làm. Bên không đồng ý có thể kháng cáo ra tòa lao động.", "Thử việc tối đa 3 tháng, ngắn hơn nếu sau đó định ký hợp đồng ngắn.", "Hợp đồng có thời hạn với cùng một chủ: tổng cộng tối đa 33 tháng và 3 hợp đồng.", "Báo trước 2 tuần, 1 tháng hoặc 3 tháng, tùy đã làm bao lâu."],
      faqs: [["Khi nào thuê ghế bị coi là việc làm?", "Khi thợ làm dưới sự chỉ đạo của tiệm, ở nơi và giờ do tiệm định, và nhận tiền công từ tiệm. Tên hợp đồng không thay đổi điều đó."], ["Có cần đưa thêm giấy tờ ngoài hợp đồng lao động không?", "Có. Trong 7 ngày từ ngày đầu làm, chủ tiệm phải đưa thông tin về giờ làm, nghỉ giữa giờ, nghỉ phép và cách chấm dứt hợp đồng."]] },
    en: { metaTitle: "Chair rental and employment contract, Poland (Word)", meta: "Umowa podnajmu stanowiska and umowa o pracę for nail, hair and beauty salons in Poland, in Polish with English or Vietnamese.", title: "Salon contracts for Poland", lead: "A workstation sublease and an employment contract in Polish, with English or Vietnamese beside it.",
      facts: ["The labour inspectorate (PIP) can now decide that a B2B or chair rental contract is really employment. Either side can appeal to the labour court.", "A trial contract lasts at most 3 months, less if a short fixed term is planned after it.", "Fixed-term contracts with one employer: 33 months in total and 3 contracts at most.", "Notice is 2 weeks, 1 month or 3 months, depending on length of service."],
      faqs: [["When does chair rental count as employment?", "When the person works under the salon's direction, at the place and time the salon sets, and is paid by the salon. The name of the contract does not change that."], ["Do I have to give more than the contract?", "Yes. Within 7 days of the first day of work the employer must give information on working time, breaks, leave and how the contract ends."]] },
    fi: { metaTitle: "Tuolivuokra- ja työsopimus Puolassa (Word)", meta: "Umowa podnajmu stanowiska ja umowa o pracę kynsi-, hius- ja kauneussalongille Puolassa, puolaksi ja englanniksi tai vietnamiksi.", title: "Salongin sopimukset Puolassa", lead: "Työpisteen alivuokrasopimus ja työsopimus puolaksi, rinnalla englanti tai vietnam.",
      facts: ["Työsuojeluviranomainen (PIP) voi nyt päättää, että B2B- tai tuolivuokrasopimus on todellisuudessa työsuhde. Päätöksestä voi valittaa työtuomioistuimeen.", "Koeaikasopimus kestää enintään 3 kuukautta, lyhyemmän ajan, jos sen jälkeen on tulossa lyhyt määräaikaisuus.", "Määräaikaisia sopimuksia samalle työnantajalle: yhteensä enintään 33 kuukautta ja 3 sopimusta.", "Irtisanomisaika on 2 viikkoa, 1 kuukausi tai 3 kuukautta työsuhteen keston mukaan."],
      faqs: [["Milloin tuolivuokra on työsuhde?", "Kun henkilö työskentelee salongin johdolla sen määräämässä paikassa ja ajassa ja salonki maksaa hänelle. Sopimuksen nimi ei muuta asiaa."], ["Riittääkö pelkkä työsopimus?", "Ei. Työnantajan on 7 päivän kuluessa ensimmäisestä työpäivästä annettava tiedot työajasta, tauoista, lomista ja sopimuksen päättämisestä."]] },
  },
  CZ: {
    vi: { metaTitle: "Mẫu hợp đồng thuê ghế và lao động ở Séc (Word)", meta: "Smlouva o podnájmu và pracovní smlouva cho tiệm nail, tóc, spa ở Séc, tiếng Séc kèm tiếng Việt hoặc tiếng Anh. Kèm quy định về švarcsystém.", title: "Hợp đồng cho tiệm ở Séc", lead: "Hợp đồng thuê chỗ làm và pracovní smlouva bằng tiếng Séc, bên cạnh là tiếng Việt hoặc tiếng Anh.",
      facts: ["Thuê người có živnost nhưng làm như nhân viên (švarcsystém) là lao động trái phép. Tiệm có thể bị phạt từ 50.000 đến 10 triệu Kč.", "Thử việc tối đa 4 tháng, người quản lý 8 tháng, và phải ghi bằng văn bản.", "Báo trước ít nhất 2 tháng, tính từ ngày nhận giấy.", "Hợp đồng lao động phải bằng văn bản và ghi loại việc, nơi làm và ngày bắt đầu."],
      faqs: [["Làm sao để thuê ghế không thành švarcsystém?", "Người thuê tự đặt giá, tự xếp lịch, giữ khách riêng, nhận tiền bằng tên mình và trả tiền thuê cho tiệm. Nếu tiệm trả tiền công và xếp ca, hãy ký hợp đồng lao động."], ["Người thuê ghế có cần provozní řád riêng không?", "Hãy hỏi trạm vệ sinh (KHS) nơi có tiệm. Mẫu hợp đồng có chỗ ghi người thuê làm theo bản của tiệm hoặc có bản riêng."]] },
    en: { metaTitle: "Chair rental and employment contract, Czechia (Word)", meta: "Smlouva o podnájmu and pracovní smlouva for nail, hair and beauty salons in Czechia, in Czech with English or Vietnamese. With the švarcsystém rules.", title: "Salon contracts for Czechia", lead: "A workstation sublease and a pracovní smlouva in Czech, with English or Vietnamese beside it.",
      facts: ["Having a person with a trade licence work like an employee (švarcsystém) is illegal work. The salon can be fined from CZK 50,000 to 10 million.", "A trial period lasts at most 4 months, 8 for managers, and must be in writing.", "Notice is at least 2 months and runs from the day it is received.", "An employment contract must be in writing and name the type of work, the place and the start date."],
      faqs: [["How do I keep chair rental from being švarcsystém?", "The renter sets prices and hours, keeps their own customers, takes payments in their own name and pays rent to the salon. If the salon pays the person and plans the shifts, sign an employment contract."], ["Does a chair renter need their own provozní řád?", "Ask the hygiene station (KHS) where the salon is. The agreement has a line for either using the salon's or having their own."]] },
    fi: { metaTitle: "Tuolivuokra- ja työsopimus Tšekissä (Word)", meta: "Smlouva o podnájmu ja pracovní smlouva kynsi-, hius- ja kauneussalongille Tšekissä, tšekiksi ja englanniksi tai vietnamiksi.", title: "Salongin sopimukset Tšekissä", lead: "Työpisteen alivuokrasopimus ja pracovní smlouva tšekiksi, rinnalla englanti tai vietnam.",
      facts: ["Yrittäjäluvalla työntekijän tavoin työskentely (švarcsystém) on laitonta työtä. Salongin sakko voi olla 50 000 – 10 miljoonaa korunaa.", "Koeaika on enintään 4 kuukautta, esihenkilöillä 8, ja siitä on sovittava kirjallisesti.", "Irtisanomisaika on vähintään 2 kuukautta ja alkaa päivästä, jona ilmoitus on saatu.", "Työsopimus on tehtävä kirjallisesti, ja siinä on oltava työn laji, paikka ja aloituspäivä."],
      faqs: [["Miten tuolivuokra pysyy erossa švarcsystémistä?", "Vuokraaja päättää hinnat ja ajat, pitää omat asiakkaansa, ottaa maksut omissa nimissään ja maksaa vuokraa. Jos salonki maksaa henkilölle ja suunnittelee vuorot, tehkää työsopimus."], ["Tarvitseeko vuokraaja oman provozní řádin?", "Kysy paikalliselta hygieniaviranomaiselta (KHS). Sopimuksessa on kohta salongin tai oman asiakirjan käytölle."]] },
  },
  VN: {
    vi: { metaTitle: "Mẫu hợp đồng lao động và thuê ghế cho tiệm nail, tóc, spa", meta: "Tải miễn phí hợp đồng lao động cho thợ nail, tóc, mi, spa và hợp đồng thuê ghế tại Việt Nam, theo Bộ luật Lao động 2019. File Word, có bản kèm tiếng Anh.", title: "Hợp đồng cho tiệm ở Việt Nam", lead: "Hợp đồng lao động có phần hoa hồng, tiền tip và hợp đồng cho thợ thuê ghế. File Word, có bản kèm tiếng Anh.",
      facts: ["Hợp đồng có thời hạn tối đa 36 tháng.", "Thử việc một lần cho một việc: tối đa 60, 30 hoặc 6 ngày tùy trình độ công việc cần. Lương thử việc ít nhất 85%.", "Thợ xin nghỉ báo trước 45 ngày với hợp đồng không thời hạn, 30 ngày với hợp đồng từ 12 đến 36 tháng, 3 ngày làm việc với hợp đồng ngắn hơn.", "Thỏa thuận mang tên “hợp tác” hay “thuê ghế” vẫn là hợp đồng lao động nếu có trả lương và tiệm quản lý, giám sát công việc."],
      faqs: [["Thợ ăn chia phần trăm có cần hợp đồng lao động không?", "Nếu tiệm xếp ca, quản lý và trả tiền công cho thợ thì cần, dù cách trả là phần trăm. Mẫu có sẵn chỗ ghi lương cơ bản và hoa hồng."], ["Ghi “không đóng bảo hiểm” trong hợp đồng được không?", "Hai bên không thể tự thỏa thuận bỏ phần bảo hiểm mà luật bắt buộc. Hãy hỏi cơ quan bảo hiểm xã hội nơi có tiệm về trường hợp của bạn."]] },
    en: { metaTitle: "Employment and chair rental contract, Vietnam (Word)", meta: "Employment contract and chair rental agreement for nail, hair, lash and spa salons in Vietnam under the 2019 Labour Code, in Vietnamese and English.", title: "Salon contracts for Vietnam", lead: "An employment contract with commission and tips, and an agreement for chair renters. In Vietnamese, with English beside it.",
      facts: ["A fixed-term contract lasts at most 36 months.", "One trial period per job: at most 60, 30 or 6 days, depending on the skill the job needs. Trial pay is at least 85%.", "Employees give 45 days' notice on an open-ended contract, 30 days on one of 12 to 36 months and 3 working days on a shorter one.", "An agreement called “cooperation” or “chair rental” is still an employment contract if the salon pays wages and manages the work."],
      faqs: [["Do staff paid by percentage need an employment contract?", "Yes, if the salon plans the shifts, manages the work and pays the person, even when the pay is a percentage. The contract has room for base pay and commission."], ["May the contract say that no insurance is paid?", "The two sides cannot agree away insurance that the law requires. Ask the local social insurance office about your case."]] },
    fi: { metaTitle: "Työ- ja tuolivuokrasopimus Vietnamissa (Word)", meta: "Työsopimus ja tuolivuokrasopimus kynsi-, hius-, ripsi- ja kauneussalongille Vietnamissa vuoden 2019 työlain mukaan, vietnamiksi ja englanniksi.", title: "Salongin sopimukset Vietnamissa", lead: "Työsopimus provisioineen ja tippeineen sekä sopimus tuolin vuokraajalle. Vietnamiksi, rinnalla englanti.",
      facts: ["Määräaikainen sopimus kestää enintään 36 kuukautta.", "Yksi koeaika tehtävää kohti: enintään 60, 30 tai 6 päivää tehtävän vaatiman osaamisen mukaan. Koeajan palkka on vähintään 85 %.", "Työntekijän irtisanomisaika on 45 päivää toistaiseksi voimassa olevassa, 30 päivää 12–36 kuukauden ja 3 työpäivää lyhyemmässä sopimuksessa.", "Yhteistyöksi tai tuolivuokraksi nimetty sopimus on työsopimus, jos salonki maksaa palkkaa ja johtaa työtä."],
      faqs: [["Tarvitseeko prosenttipalkkainen työntekijä työsopimuksen?", "Kyllä, jos salonki suunnittelee vuorot, johtaa työtä ja maksaa henkilölle. Sopimuksessa on paikka peruspalkalle ja provisiolle."], ["Voiko sopia, ettei vakuutuksia makseta?", "Lain vaatimista vakuutuksista ei voi sopia toisin. Kysy paikallisesta sosiaalivakuutustoimistosta."]] },
  },
};

export const CONTRACT_SOURCES: Record<Country, { name: string; url: string }[]> = {
  FI: [
    { name: "Työsuojelu: Sopimuksen kesto", url: "https://tyosuojelu.fi/tyosuhde/tyosopimus/sopimuksen-kesto" },
    { name: "Työsuojelu: Koeaika", url: "https://tyosuojelu.fi/tyosuhde/tyosopimus/koeaika" },
    { name: "Työsuojelu: Irtisanomisajat", url: "https://tyosuojelu.fi/tyosuhde/tyosuhteen-paattyminen/sopimuksen-irtisanominen/irtisanomisajat" },
    { name: "Työsuojelu: Selvitys työnteon ehdoista", url: "https://tyosuojelu.fi/tyosuhde/tyosopimus/selvitys-tyonteon-ehdoista" },
    { name: "Työsuojelu: Työsuhteen tunnusmerkit", url: "https://tyosuojelu.fi/tyosuhde/tyosuhteen-tunnusmerkit" },
    { name: "PAM: työehtosopimukset", url: "https://www.pam.fi/tyoelama/tyoehtosopimukset/" },
  ],
  DE: [
    { name: "Nachweisgesetz § 2", url: "https://www.gesetze-im-internet.de/nachwg/__2.html" },
    { name: "BGB § 622", url: "https://www.gesetze-im-internet.de/bgb/__622.html" },
    { name: "BGB § 623", url: "https://www.gesetze-im-internet.de/bgb/__623.html" },
    { name: "TzBfG § 14", url: "https://www.gesetze-im-internet.de/tzbfg/__14.html" },
    { name: "Bundesurlaubsgesetz § 3", url: "https://www.gesetze-im-internet.de/burlg/__3.html" },
    { name: "Handwerksordnung, Anlage A", url: "https://www.gesetze-im-internet.de/hwo/anlage_a.html" },
    { name: "Handwerksordnung, Anlage B", url: "https://www.gesetze-im-internet.de/hwo/anlage_b.html" },
  ],
  GB: [
    { name: "GOV.UK: Written statement of employment particulars", url: "https://www.gov.uk/employment-contracts-and-conditions/written-statement-of-employment-particulars" },
    { name: "GOV.UK: Employment status in hair and beauty", url: "https://www.gov.uk/guidance/check-employment-status-if-you-work-in-hair-and-beauty" },
    { name: "GOV.UK: Unfair dismissal factsheet", url: "https://www.gov.uk/government/publications/employment-rights-bill-factsheets/unfair-dismissal" },
    { name: "Acas: Dismissal law changes", url: "https://www.acas.org.uk/dismissals/law-changes" },
    { name: "GOV.UK: Holiday entitlement", url: "https://www.gov.uk/holiday-entitlement-rights" },
    { name: "GOV.UK: Giving notice", url: "https://www.gov.uk/handing-in-your-notice/giving-notice" },
  ],
  PL: [
    { name: "Kodeks pracy, art. 22", url: "https://lexlege.pl/kp/art-22/" },
    { name: "Kodeks pracy, art. 25", url: "https://lexlege.pl/kp/art-25/" },
    { name: "Kodeks pracy, art. 29", url: "https://lexlege.pl/kp/art-29/" },
    { name: "Kodeks pracy, art. 36", url: "https://lexlege.pl/kp/art-36/" },
    { name: "Kodeks pracy, art. 154", url: "https://lexlege.pl/kp/art-154/" },
    { name: "gov.pl: Reforma PIP", url: "https://www.gov.pl/web/rodzina/Reforma-PIP-Odpowiedzi" },
  ],
  CZ: [
    { name: "Zákoník práce č. 262/2006 Sb.", url: "https://www.zakonyprolidi.cz/cs/2006-262" },
    { name: "Zákon o zaměstnanosti č. 435/2004 Sb.", url: "https://www.zakonyprolidi.cz/cs/2004-435" },
    { name: "MPSV: flexibilní novela zákoníku práce", url: "https://mpsv.gov.cz/jake-zmeny-prinasi-flexibilni-novela-zakoniku-prace-" },
  ],
  VN: [
    { name: "Bộ luật Lao động 2019, Điều 20", url: "https://hethongphapluat.com/bo-luat-lao-dong-2019/dieu-20" },
    { name: "Bộ luật Lao động 2019, Điều 21", url: "https://hethongphapluat.com/bo-luat-lao-dong-2019/dieu-21" },
    { name: "Bộ luật Lao động 2019, Điều 25", url: "https://hethongphapluat.com/bo-luat-lao-dong-2019/dieu-25" },
    { name: "Bộ luật Lao động 2019, Điều 35", url: "https://hethongphapluat.com/bo-luat-lao-dong-2019/dieu-35" },
    { name: "Bộ luật Lao động 2019, Điều 36", url: "https://hethongphapluat.com/bo-luat-lao-dong-2019/dieu-36" },
  ],
};
export const TRADE_SOURCES: Record<Trade, { name: string; url: string }[]> = {
  nail: [{ name: "European Commission: TPO in nail products", url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/tpo-nail-products-questions-answers_en" }, { name: "HSE: COSHH and beauticians", url: "https://www.hse.gov.uk/coshh/industry/beauty.htm" }],
  hair: [{ name: "NHS: Hair dye reactions", url: "https://www.nhs.uk/conditions/hair-dye-reactions/" }],
  lash: [], spa: [],
};

export interface FormsStrings {
  trades: Record<Trade, string>; tradeTitle: string; tradeBlurb: string; contractTitle: string; contractBlurb: string; contractName: (c: string) => string;
  choose: string; shared: string; points: string; chair: string; chairInside: string; job: string; jobInside: string; withVi: string; withEn: string; onlyVi: string; onlyEn: string;
  which: string; compare: [string, string, string][]; compareHead: [string, string]; facts: string; draft: string; health: string; other: string;
}
export const FORMS_STRINGS: Record<ToolkitLang, FormsStrings> = {
  vi: {
    trades: { nail: "Nail", hair: "Tóc, barber", lash: "Mi, mày", spa: "Spa, da, massage" },
    tradeTitle: "Giấy tờ theo nghề", tradeBlurb: "Phiếu khách và dị ứng, tờ dặn khách, sổ khử khuẩn, biên bản sự cố. Có 6 thứ tiếng.",
    contractTitle: "Hợp đồng theo nước", contractBlurb: "Hợp đồng thuê ghế và hợp đồng lao động, tiếng nước đó kèm tiếng Việt hoặc tiếng Anh.",
    contractName: (c) => `Hợp đồng cho tiệm ở ${c}`,
    choose: "Chọn thứ tiếng để tải", shared: "Dùng cho mọi nghề", points: "Cần nhớ khi dùng", chair: "Hợp đồng thuê ghế", chairInside: "Cho thợ tự kinh doanh: chỗ thuê, tiền thuê, khách riêng, thuế, vệ sinh và cách chấm dứt.",
    job: "Hợp đồng lao động", jobInside: "Cho nhân viên: thử việc, giờ làm, lương và hoa hồng, tiền tip, nghỉ phép, bảo hiểm và báo trước.",
    withVi: "Kèm tiếng Việt", withEn: "Kèm tiếng Anh", onlyVi: "Tiếng Việt", onlyEn: "Tiếng Anh",
    which: "Thuê ghế hay nhân viên?", compareHead: ["Thuê ghế", "Nhân viên"],
    compare: [["Ai đặt giá và giờ làm", "Người thuê", "Tiệm"], ["Khách trả tiền cho ai", "Người thuê", "Tiệm"], ["Ngày vắng khách", "Người thuê vẫn trả tiền thuê", "Tiệm vẫn trả lương"], ["Thuế và bảo hiểm", "Người thuê tự lo", "Tiệm khấu trừ và đóng theo luật"]],
    facts: "Quy định cần biết", draft: "Đây là bản nháp, chưa có luật sư đọc. Hãy nhờ luật sư hoặc kế toán ở nước đó xem trước khi ký.",
    health: "Đây là mẫu chung, không phải lời khuyên y tế. Hãy sửa theo dịch vụ của tiệm và theo yêu cầu của hãng bảo hiểm.", other: "Nghề khác",
  },
  en: {
    trades: { nail: "Nails", hair: "Hair, barber", lash: "Lashes, brows", spa: "Spa, skin, massage" },
    tradeTitle: "Papers for your trade", tradeBlurb: "Client and allergy card, aftercare sheet, disinfection log and incident record, in 6 languages.",
    contractTitle: "Contracts by country", contractBlurb: "Chair rental and employment contracts in the country's language, with English or Vietnamese beside it.",
    contractName: (c) => `Salon contracts, ${c}`,
    choose: "Choose a language to download", shared: "For every trade", points: "Good to remember", chair: "Chair rental agreement", chairInside: "For self-employed renters: the place, rent, own customers, tax, hygiene and how it ends.",
    job: "Employment contract", jobInside: "For staff: trial period, hours, pay and commission, tips, leave, insurance and notice.",
    withVi: "With Vietnamese", withEn: "With English", onlyVi: "Vietnamese", onlyEn: "English",
    which: "Chair renter or employee?", compareHead: ["Chair renter", "Employee"],
    compare: [["Who sets prices and hours", "The renter", "The salon"], ["Who the customer pays", "The renter", "The salon"], ["Quiet days", "The renter still pays rent", "The salon still pays wages"], ["Tax and insurance", "The renter handles their own", "The salon withholds and pays by law"]],
    facts: "Rules to know", draft: "These are drafts that no lawyer has read. Have a lawyer or accountant in the country check them before you sign.",
    health: "These are general forms, not medical advice. Adapt them to your services and to what your insurer asks for.", other: "Other trades",
  },
  fi: {
    trades: { nail: "Kynnet", hair: "Hiukset, parturi", lash: "Ripset, kulmat", spa: "Kauneushoito, hieronta" },
    tradeTitle: "Lomakkeet ammatin mukaan", tradeBlurb: "Asiakas- ja allergiakortti, jälkihoito-ohje, desinfiointipäiväkirja ja reklamaatiolomake 6 kielellä.",
    contractTitle: "Sopimukset maittain", contractBlurb: "Tuolivuokra- ja työsopimukset maan omalla kielellä, rinnalla englanti tai vietnam.",
    contractName: (c) => `Salongin sopimukset: ${c}`,
    choose: "Valitse ladattava kieli", shared: "Kaikille aloille", points: "Hyvä muistaa", chair: "Tuolivuokrasopimus", chairInside: "Itsenäiselle yrittäjälle: paikka, vuokra, omat asiakkaat, verot, hygienia ja päättäminen.",
    job: "Työsopimus", jobInside: "Työntekijälle: koeaika, työaika, palkka ja provisio, tipit, lomat, vakuutukset ja irtisanominen.",
    withVi: "Rinnalla vietnam", withEn: "Rinnalla englanti", onlyVi: "Vietnamiksi", onlyEn: "Englanniksi",
    which: "Tuolin vuokraaja vai työntekijä?", compareHead: ["Tuolin vuokraaja", "Työntekijä"],
    compare: [["Kuka päättää hinnat ja ajat", "Vuokraaja", "Salonki"], ["Kenelle asiakas maksaa", "Vuokraajalle", "Salongille"], ["Hiljaiset päivät", "Vuokraaja maksaa silti vuokran", "Salonki maksaa silti palkan"], ["Verot ja vakuutukset", "Vuokraaja hoitaa omansa", "Salonki pidättää ja maksaa lain mukaan"]],
    facts: "Tärkeät säännöt", draft: "Nämä ovat luonnoksia, joita juristi ei ole lukenut. Tarkistuta sopimus kyseisen maan juristilla tai kirjanpitäjällä ennen allekirjoitusta.",
    health: "Nämä ovat yleisiä lomakkeita, eivät lääketieteellisiä ohjeita. Muokkaa ne palveluihisi ja vakuutusyhtiösi vaatimuksiin sopiviksi.", other: "Muut alat",
  },
};
