import type { Country } from "./calc";
import type { ToolkitLang } from "./paths";

/** Templates and guides from authorities and chambers. We link to them, so the reader always gets the current version. */
export interface OfficialDoc { url: string; from: string; what: Record<ToolkitLang, string> }

export const OFFICIAL: Partial<Record<Country, OfficialDoc[]>> = {
  FI: [
    { url: "https://tyosuojelu.fi/tyosuhde/tyosopimus", from: "Työsuojeluviranomainen", what: { vi: "Mẫu hợp đồng lao động", en: "Employment contract", fi: "Työsopimuksen malli" } },
  ],
  DE: [
    { url: "https://www.gesunde.sachsen.de/download/Rahmenhygieneplan-Tatoo-Kosmetik-Fusspflege.pdf", from: "Sachsen", what: { vi: "Kế hoạch vệ sinh cho tiệm mỹ phẩm, chăm sóc chân và xăm (PDF)", en: "Hygiene plan for beauty, foot care and tattoo studios (PDF)", fi: "Hygieniasuunnitelma kauneus-, jalkahoito- ja tatuointiyrityksille (PDF)" } },
    { url: "https://www.bgw-online.de/resource/blob/20170/bb87a802fee25dc3620fe5369b66fddb/bgw06-13-081-hautschutzplan-kosmetik-data.pdf", from: "BGW", what: { vi: "Kế hoạch bảo vệ da tay cho thợ (PDF)", en: "Skin protection plan for beauty staff (PDF)", fi: "Ihonsuojelusuunnitelma kauneusalan työntekijöille (PDF)" } },
    { url: "https://www.ihk-muenchen.de/ratgeber/recht/vertragsrecht/mustervertraege/", from: "IHK München", what: { vi: "Hợp đồng lao động, bán thời gian, minijob và thuê mặt bằng", en: "Employment, part-time, minijob and commercial lease contracts", fi: "Työsopimus, osa-aikatyö, minijob ja liiketilan vuokrasopimus" } },
  ],
  PL: [
    { url: "https://www.gov.pl/web/psse-lowicz/podstawowe-wymagania-dotyczace-zakladu-fryzjerskiego-kosmetycznego-tatuazu-odnowy-biologicznej", from: "PSSE Łowicz", what: { vi: "Kế hoạch vệ sinh cho tiệm mỹ phẩm, tóc và xăm", en: "Hygiene plans for beauty, hair and tattoo salons", fi: "Hygieniasuunnitelmat kauneushoitoloille, kampaamoille ja tatuointistudioille" } },
    { url: "https://www.gov.pl/web/rodzina/bip-pomocnicze-wzory-dokumentow-zwiazanych-z-ubieganiem-sie-o-zatrudnienie-nawiazaniem-zmiana-oraz-ustaniem-stosunku-pracy", from: "Ministerstwo Rodziny, Pracy i Polityki Społecznej", what: { vi: "Hợp đồng lao động và giấy tờ khi nhận hoặc cho nghỉ việc", en: "Employment contract and papers for hiring and ending a job", fi: "Työsopimus sekä palkkaamisen ja työsuhteen päättämisen asiakirjat" } },
  ],
  CZ: [
    { url: "https://mzd.gov.cz/wp-content/uploads/2025/12/PROVOZNI-RAD-VZOR_Pedikura-manikura.doc", from: "Ministerstvo zdravotnictví", what: { vi: "Provozní řád cho tiệm nail (Word)", en: "Provozní řád for nail salons (Word)", fi: "Provozní řád kynsistudiolle (Word)" } },
    { url: "https://mzd.gov.cz/wp-content/uploads/2025/12/PROVOZNI-RAD-VZOR_Holicstvi-kadernictvi.doc", from: "Ministerstvo zdravotnictví", what: { vi: "Provozní řád cho tiệm tóc và barber (Word)", en: "Provozní řád for hair salons and barbers (Word)", fi: "Provozní řád kampaamolle ja parturille (Word)" } },
    { url: "https://mzd.gov.cz/wp-content/uploads/2025/12/PROVOZNI-RAD-VZOR_Kosmeticke-sluzby.doc", from: "Ministerstvo zdravotnictví", what: { vi: "Provozní řád cho tiệm mỹ phẩm (Word)", en: "Provozní řád for beauty salons (Word)", fi: "Provozní řád kauneushoitolalle (Word)" } },
    { url: "https://www.businessinfo.cz/navody/vzor-ppbi-pracovni-smlouva/", from: "BusinessInfo.cz", what: { vi: "Mẫu hợp đồng lao động, bản năm 2021", en: "Employment contract, 2021 version", fi: "Työsopimuksen malli, vuoden 2021 versio" } },
  ],
  GB: [
    { url: "https://www.acas.org.uk/templates-for-employers", from: "Acas", what: { vi: "Bản điều kiện làm việc và thư mẫu cho chủ tiệm", en: "Written terms of employment and letters for employers", fi: "Työehdot kirjallisina ja mallikirjeitä työnantajalle" } },
    { url: "https://www.hse.gov.uk/simple-health-safety/risk/risk-assessment-template-and-examples.htm", from: "HSE", what: { vi: "Mẫu đánh giá rủi ro", en: "Risk assessment template", fi: "Riskinarvioinnin malli" } },
  ],
};
