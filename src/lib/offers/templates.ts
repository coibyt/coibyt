// Industry templates ("kho mẫu theo ngành") for the salon website and for
// offer pages: a colour theme, real-looking photos (public/templates/<key>/)
// and starting text in several languages. Placeholders filled per salon:
// {name} salon name, {city}, {service} the offer's service, {pct} discount.

import type { OfferContent } from "./types";
import type { SiteThemeKey } from "@/lib/site-theme";

export const TEMPLATE_KEYS = ["NAIL", "HAIR", "LASH", "SPA", "MASSAGE", "GENERAL"] as const;
export type TemplateKey = (typeof TEMPLATE_KEYS)[number];

export function isTemplateKey(v: unknown): v is TemplateKey {
  return typeof v === "string" && (TEMPLATE_KEYS as readonly string[]).includes(v);
}

export interface SiteTemplateText {
  eyebrow: string;
  heroTitle: string;
  heroText: string;
  introTitle: string;
  introText: string;
  highlights: { title: string; description: string }[];
}

interface Template {
  theme: SiteThemeKey;
  name: Record<string, string>;
  hero: string;
  gallery: string[];
  site: Record<string, SiteTemplateText>;
  offer: Record<string, OfferContent>;
}

const img = (key: string, file: string) => `/templates/${key.toLowerCase()}/${file}`;

export const TEMPLATES: Record<TemplateKey, Template> = {
  NAIL: {
    theme: "ROSE",
    name: { vi: "Tiệm nail", en: "Nail salon", fi: "Kynsistudio", de: "Nagelstudio" },
    hero: img("NAIL", "hero.jpg"),
    gallery: [img("NAIL", "g1.jpg"), img("NAIL", "g2.jpg"), img("NAIL", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Nail studio · {city}",
        heroTitle: "Bộ móng đẹp, bền và đúng ý bạn",
        heroText: "{name} làm gel, đắp móng và vẽ móng với dụng cụ được tiệt trùng cho từng khách. Chọn giờ trống và đặt lịch online trong một phút.",
        introTitle: "Làm kỹ từng chi tiết",
        introText: "Thợ của {name} chăm phần da quanh móng trước, rồi mới sơn. Nhờ vậy lớp gel bám lâu và móng mọc ra vẫn gọn.",
        highlights: [
          { title: "Dụng cụ tiệt trùng", description: "Mỗi khách một bộ dụng cụ sạch, dũa và buffer dùng một lần." },
          { title: "Gel bền 3–4 tuần", description: "Dùng sơn gel chính hãng, không bong mép sau vài ngày." },
          { title: "Đặt lịch 24/7", description: "Xem giờ trống của từng thợ và đặt ngay trên điện thoại." },
        ],
      },
      en: {
        eyebrow: "Nail studio · {city}",
        heroTitle: "Beautiful nails that last",
        heroText: "{name} does gel, extensions and nail art with tools sterilised for every client. Pick a free time and book online in a minute.",
        introTitle: "Care in every detail",
        introText: "At {name} we prepare the cuticles before any colour goes on, so the gel holds longer and grows out neatly.",
        highlights: [
          { title: "Sterilised tools", description: "A clean set for every client, single-use files and buffers." },
          { title: "Gel that lasts 3–4 weeks", description: "Professional gel polish that doesn't lift after a few days." },
          { title: "Book 24/7", description: "See each technician's free times and book from your phone." },
        ],
      },
      fi: {
        eyebrow: "Kynsistudio · {city}",
        heroTitle: "Kauniit kynnet, jotka kestävät",
        heroText: "{name} tekee geelilakkaukset, rakennekynnet ja kynsitaiteen jokaiselle asiakkaalle steriloiduilla välineillä. Valitse vapaa aika ja varaa netissä minuutissa.",
        introTitle: "Huolellisuutta joka yksityiskohdassa",
        introText: "{name} hoitaa kynsinauhat ennen värin laittoa, joten geeli pysyy pidempään ja kasvaa siististi.",
        highlights: [
          { title: "Steriloidut välineet", description: "Jokaiselle asiakkaalle puhtaat välineet ja kertakäyttöiset viilat." },
          { title: "Geeli kestää 3–4 viikkoa", description: "Ammattilaisgeeli, joka ei irtoa reunoista muutamassa päivässä." },
          { title: "Varaa 24/7", description: "Näet jokaisen tekijän vapaat ajat ja varaat puhelimella." },
        ],
      },
      de: {
        eyebrow: "Nagelstudio · {city}",
        heroTitle: "Schöne Nägel, die halten",
        heroText: "{name} macht Gel, Modellage und Nail Art mit sterilisierten Instrumenten für jede Kundin. Freien Termin wählen und in einer Minute online buchen.",
        introTitle: "Sorgfalt im Detail",
        introText: "Bei {name} wird die Nagelhaut vorbereitet, bevor Farbe aufgetragen wird. So hält das Gel länger und wächst sauber heraus.",
        highlights: [
          { title: "Sterile Instrumente", description: "Für jede Kundin ein sauberes Set, Feilen zum Einmalgebrauch." },
          { title: "Gel hält 3–4 Wochen", description: "Professioneller Gellack, der sich nicht nach ein paar Tagen löst." },
          { title: "Rund um die Uhr buchen", description: "Freie Zeiten jeder Mitarbeiterin sehen und am Handy buchen." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}% tuần này", subtitle: "Ưu đãi có hạn tại {name}, {city}. Đặt giờ ngay trên trang này, không cần gọi điện.", bullets: ["Dụng cụ tiệt trùng cho từng khách", "Gel chính hãng, bền 3–4 tuần", "Chọn thợ và giờ bạn muốn"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off this week", subtitle: "Limited offer at {name}, {city}. Book your time right here, no phone call needed.", bullets: ["Sterilised tools for every client", "Professional gel that lasts 3–4 weeks", "Choose your technician and time"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}% tällä viikolla", subtitle: "Rajoitettu tarjous: {name}, {city}. Varaa aika suoraan tältä sivulta.", bullets: ["Steriloidut välineet jokaiselle", "Ammattilaisgeeli kestää 3–4 viikkoa", "Valitse tekijä ja aika itse"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt diese Woche", subtitle: "Begrenztes Angebot bei {name}, {city}. Termin direkt hier buchen, ohne Anruf.", bullets: ["Sterile Instrumente für jede Kundin", "Profi-Gel hält 3–4 Wochen", "Mitarbeiterin und Uhrzeit selbst wählen"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
  HAIR: {
    theme: "CHAMPAGNE",
    name: { vi: "Tiệm tóc", en: "Hair salon", fi: "Kampaamo", de: "Friseursalon" },
    hero: img("HAIR", "hero.jpg"),
    gallery: [img("HAIR", "g1.jpg"), img("HAIR", "g2.jpg"), img("HAIR", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Hair salon · {city}",
        heroTitle: "Kiểu tóc hợp với bạn, dễ chăm mỗi ngày",
        heroText: "{name} cắt, nhuộm và uốn theo khuôn mặt và nếp tóc của bạn. Xem giờ trống và đặt lịch online.",
        introTitle: "Tư vấn trước, cắt sau",
        introText: "Thợ của {name} hỏi bạn thường để tóc thế nào, rồi mới đề xuất kiểu. Bạn về nhà vẫn tự sấy được như ở tiệm.",
        highlights: [
          { title: "Tư vấn miễn phí", description: "Nói chuyện về kiểu tóc và màu trước khi bắt đầu." },
          { title: "Thuốc nhuộm chuyên nghiệp", description: "Sản phẩm của hãng uy tín, giữ tóc mềm và bóng." },
          { title: "Đặt lịch 24/7", description: "Chọn thợ quen và giờ phù hợp ngay trên điện thoại." },
        ],
      },
      en: {
        eyebrow: "Hair salon · {city}",
        heroTitle: "A cut that suits you and is easy to style",
        heroText: "{name} cuts, colours and perms to suit your face and your hair. See free times and book online.",
        introTitle: "We listen first",
        introText: "Your stylist at {name} asks how you wear your hair day to day before suggesting a style, so it looks right at home too.",
        highlights: [
          { title: "Free consultation", description: "Talk through the cut and colour before we start." },
          { title: "Professional colour", description: "Trusted salon brands that keep hair soft and shiny." },
          { title: "Book 24/7", description: "Pick your stylist and a time that suits you." },
        ],
      },
      fi: {
        eyebrow: "Kampaamo · {city}",
        heroTitle: "Sinulle sopiva leikkaus, helppo laittaa",
        heroText: "{name} leikkaa, värjää ja permanenttaa kasvoillesi ja hiuksillesi sopivasti. Katso vapaat ajat ja varaa netissä.",
        introTitle: "Kuuntelemme ensin",
        introText: "{name}n kampaaja kysyy, miten pidät hiuksiasi arjessa, ennen kuin ehdottaa mallia. Näin ne näyttävät hyviltä kotonakin.",
        highlights: [
          { title: "Maksuton konsultaatio", description: "Käydään leikkaus ja väri läpi ennen aloitusta." },
          { title: "Ammattilaisvärit", description: "Luotettavat merkit pitävät hiukset pehmeinä ja kiiltävinä." },
          { title: "Varaa 24/7", description: "Valitse oma kampaaja ja sopiva aika." },
        ],
      },
      de: {
        eyebrow: "Friseursalon · {city}",
        heroTitle: "Ein Schnitt, der passt und leicht zu stylen ist",
        heroText: "{name} schneidet, färbt und macht Dauerwellen passend zu Gesicht und Haar. Freie Termine ansehen und online buchen.",
        introTitle: "Erst zuhören, dann schneiden",
        introText: "Bei {name} fragen wir, wie du dein Haar im Alltag trägst, bevor wir einen Schnitt vorschlagen.",
        highlights: [
          { title: "Kostenlose Beratung", description: "Schnitt und Farbe vorher in Ruhe besprechen." },
          { title: "Profi-Farben", description: "Bewährte Salonmarken für weiches, glänzendes Haar." },
          { title: "Rund um die Uhr buchen", description: "Lieblingsfriseurin und passende Zeit wählen." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}%", subtitle: "Ưu đãi có hạn tại {name}, {city}. Chọn thợ và giờ, đặt ngay trên trang này.", bullets: ["Tư vấn kiểu tóc miễn phí", "Sản phẩm chuyên nghiệp", "Đặt online, không phải chờ"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off", subtitle: "Limited offer at {name}, {city}. Pick your stylist and time right here.", bullets: ["Free style consultation", "Professional salon products", "Book online, no waiting"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}%", subtitle: "Rajoitettu tarjous: {name}, {city}. Valitse kampaaja ja aika tältä sivulta.", bullets: ["Maksuton konsultaatio", "Ammattilaistuotteet", "Varaa netissä ilman jonotusta"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt", subtitle: "Begrenztes Angebot bei {name}, {city}. Friseurin und Zeit direkt hier wählen.", bullets: ["Kostenlose Beratung", "Professionelle Produkte", "Online buchen, ohne Wartezeit"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
  LASH: {
    theme: "NOIR",
    name: { vi: "Nối mi", en: "Lash studio", fi: "Ripsistudio", de: "Wimpernstudio" },
    hero: img("LASH", "hero.jpg"),
    gallery: [img("LASH", "g1.jpg"), img("LASH", "g2.jpg"), img("LASH", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Lash studio · {city}",
        heroTitle: "Hàng mi tự nhiên, nhẹ và bền",
        heroText: "{name} nối mi classic, volume và uốn mi với keo dành cho mắt nhạy cảm. Đặt lịch online, chọn giờ bạn rảnh.",
        introTitle: "An toàn cho mắt là trên hết",
        introText: "Mỗi sợi mi được gắn riêng lên một sợi mi thật, không dính chùm. Mi thật của bạn vẫn khỏe sau nhiều lần dặm.",
        highlights: [
          { title: "Keo cho mắt nhạy cảm", description: "Ít mùi, không cay mắt, có giấy chứng nhận." },
          { title: "Bền 3–5 tuần", description: "Dặm mi sau 2–3 tuần để hàng mi luôn đều." },
          { title: "Nằm thư giãn", description: "Giường êm, phòng yên tĩnh, nhiều khách ngủ quên." },
        ],
      },
      en: {
        eyebrow: "Lash studio · {city}",
        heroTitle: "Natural, light lashes that last",
        heroText: "{name} does classic and volume extensions and lash lifts with glue made for sensitive eyes. Book online at a time that suits you.",
        introTitle: "Your eyes come first",
        introText: "Every extension goes on one natural lash, never in clumps, so your own lashes stay healthy fill after fill.",
        highlights: [
          { title: "Glue for sensitive eyes", description: "Low fumes, no stinging, certified products." },
          { title: "Lasts 3–5 weeks", description: "A fill every 2–3 weeks keeps the set full." },
          { title: "Lie back and relax", description: "A soft bed in a quiet room; many clients fall asleep." },
        ],
      },
      fi: {
        eyebrow: "Ripsistudio · {city}",
        heroTitle: "Luonnolliset, kevyet ripset, jotka kestävät",
        heroText: "{name} tekee klassiset ja volyymiripsienpidennykset sekä ripsien kestotaivutukset herkille silmille sopivalla liimalla. Varaa netissä.",
        introTitle: "Silmät ensin",
        introText: "Jokainen pidennys kiinnitetään yhteen omaan ripseen, ei koskaan nippuina, joten omat ripsesi pysyvät terveinä.",
        highlights: [
          { title: "Liima herkille silmille", description: "Vähän höyryjä, ei kirvele, sertifioidut tuotteet." },
          { title: "Kestää 3–5 viikkoa", description: "Huolto 2–3 viikon välein pitää ripset tuuheina." },
          { title: "Rentoudu", description: "Pehmeä sänky ja hiljainen huone." },
        ],
      },
      de: {
        eyebrow: "Wimpernstudio · {city}",
        heroTitle: "Natürliche, leichte Wimpern, die halten",
        heroText: "{name} macht Classic- und Volumen-Extensions und Lash Lifting mit Kleber für empfindliche Augen. Online buchen.",
        introTitle: "Deine Augen zuerst",
        introText: "Jede Extension sitzt auf einer eigenen Naturwimper, nie verklebt, damit deine Wimpern gesund bleiben.",
        highlights: [
          { title: "Kleber für empfindliche Augen", description: "Wenig Dämpfe, kein Brennen, zertifiziert." },
          { title: "Hält 3–5 Wochen", description: "Auffüllen alle 2–3 Wochen hält das Set voll." },
          { title: "Zurücklehnen", description: "Weiche Liege, ruhiger Raum." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}% tuần này", subtitle: "Ưu đãi có hạn tại {name}, {city}. Chọn giờ và đặt ngay, không cần nhắn tin hỏi.", bullets: ["Keo dành cho mắt nhạy cảm", "Mi tự nhiên, bền 3–5 tuần", "Nối từng sợi, không dính chùm"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off this week", subtitle: "Limited offer at {name}, {city}. Pick a time and book right here.", bullets: ["Glue for sensitive eyes", "Natural look, lasts 3–5 weeks", "One extension per lash, no clumps"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}% tällä viikolla", subtitle: "Rajoitettu tarjous: {name}, {city}. Valitse aika ja varaa tästä.", bullets: ["Liima herkille silmille", "Luonnollinen, kestää 3–5 viikkoa", "Yksi pidennys per ripsi"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt diese Woche", subtitle: "Begrenztes Angebot bei {name}, {city}. Zeit wählen und direkt buchen.", bullets: ["Kleber für empfindliche Augen", "Natürlich, hält 3–5 Wochen", "Eine Extension pro Wimper"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
  SPA: {
    theme: "EMERALD",
    name: { vi: "Spa", en: "Spa", fi: "Spa", de: "Spa" },
    hero: img("SPA", "hero.jpg"),
    gallery: [img("SPA", "g1.jpg"), img("SPA", "g2.jpg"), img("SPA", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Spa · {city}",
        heroTitle: "Một giờ cho riêng bạn",
        heroText: "{name} chăm sóc da mặt, gội đầu dưỡng sinh và thư giãn toàn thân trong không gian yên tĩnh. Đặt lịch online.",
        introTitle: "Chăm da theo đúng loại da",
        introText: "Kỹ thuật viên của {name} soi da trước khi làm, rồi chọn sản phẩm hợp với da bạn chứ không dùng một quy trình cho tất cả.",
        highlights: [
          { title: "Soi da miễn phí", description: "Biết da mình cần gì trước khi chọn liệu trình." },
          { title: "Sản phẩm dịu nhẹ", description: "Phù hợp da nhạy cảm, không gây kích ứng." },
          { title: "Không gian yên tĩnh", description: "Phòng riêng, nhạc nhẹ, trà thảo mộc." },
        ],
      },
      en: {
        eyebrow: "Spa · {city}",
        heroTitle: "An hour just for you",
        heroText: "{name} offers facials, head spa and full-body relaxation in a calm, quiet space. Book online.",
        introTitle: "Care that fits your skin",
        introText: "Our therapists at {name} look at your skin first and choose products for it, not one routine for everyone.",
        highlights: [
          { title: "Free skin check", description: "Know what your skin needs before choosing a treatment." },
          { title: "Gentle products", description: "Suitable for sensitive skin." },
          { title: "A quiet space", description: "Private rooms, soft music, herbal tea." },
        ],
      },
      fi: {
        eyebrow: "Spa · {city}",
        heroTitle: "Tunti vain sinulle",
        heroText: "{name} tarjoaa kasvohoidot, head spa -hoidot ja kokovartalorentoutuksen rauhallisessa tilassa. Varaa netissä.",
        introTitle: "Hoito ihollesi sopivaksi",
        introText: "{name}n hoitaja katsoo ensin ihosi ja valitsee tuotteet sen mukaan, ei samaa hoitoa kaikille.",
        highlights: [
          { title: "Maksuton ihoanalyysi", description: "Tiedä, mitä ihosi tarvitsee ennen hoidon valintaa." },
          { title: "Hellävaraiset tuotteet", description: "Sopivat myös herkälle iholle." },
          { title: "Rauhallinen tila", description: "Omat huoneet, hiljainen musiikki, yrttitee." },
        ],
      },
      de: {
        eyebrow: "Spa · {city}",
        heroTitle: "Eine Stunde nur für dich",
        heroText: "{name} bietet Gesichtsbehandlungen, Head Spa und Ganzkörper-Entspannung in ruhiger Atmosphäre. Online buchen.",
        introTitle: "Pflege, die zu deiner Haut passt",
        introText: "Bei {name} schauen wir uns zuerst deine Haut an und wählen die Produkte danach aus.",
        highlights: [
          { title: "Kostenlose Hautanalyse", description: "Wissen, was die Haut braucht, bevor du wählst." },
          { title: "Sanfte Produkte", description: "Auch für empfindliche Haut." },
          { title: "Ruhige Räume", description: "Eigene Räume, leise Musik, Kräutertee." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}%", subtitle: "Ưu đãi có hạn tại {name}, {city}. Đặt giờ ngay trên trang này.", bullets: ["Soi da miễn phí trước khi làm", "Sản phẩm dịu nhẹ cho da nhạy cảm", "Phòng riêng, yên tĩnh"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off", subtitle: "Limited offer at {name}, {city}. Book your time right here.", bullets: ["Free skin check first", "Gentle products for sensitive skin", "Private, quiet rooms"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}%", subtitle: "Rajoitettu tarjous: {name}, {city}. Varaa aika tältä sivulta.", bullets: ["Maksuton ihoanalyysi", "Hellävaraiset tuotteet", "Omat, rauhalliset huoneet"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt", subtitle: "Begrenztes Angebot bei {name}, {city}. Termin direkt hier buchen.", bullets: ["Kostenlose Hautanalyse", "Sanfte Produkte", "Eigene, ruhige Räume"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
  MASSAGE: {
    theme: "LAVENDER",
    name: { vi: "Massage", en: "Massage", fi: "Hieronta", de: "Massage" },
    hero: img("MASSAGE", "hero.jpg"),
    gallery: [img("MASSAGE", "g1.jpg"), img("MASSAGE", "g2.jpg"), img("MASSAGE", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Massage · {city}",
        heroTitle: "Hết mỏi vai gáy sau một buổi",
        heroText: "{name} massage cổ vai gáy, massage chân và toàn thân với kỹ thuật viên có tay nghề. Chọn giờ và đặt lịch online.",
        introTitle: "Lực tay theo ý bạn",
        introText: "Trước khi bắt đầu, kỹ thuật viên của {name} hỏi chỗ nào đau mỏi và bạn thích lực nhẹ hay mạnh.",
        highlights: [
          { title: "Kỹ thuật viên có kinh nghiệm", description: "Biết chỗ cần làm kỹ, chỗ cần nhẹ tay." },
          { title: "Khăn và tinh dầu sạch", description: "Thay mới cho từng khách." },
          { title: "Đặt lịch 24/7", description: "Đặt giờ sau giờ làm ngay trên điện thoại." },
        ],
      },
      en: {
        eyebrow: "Massage · {city}",
        heroTitle: "Leave the tension behind",
        heroText: "{name} offers neck and shoulder, foot and full-body massage by skilled therapists. Choose a time and book online.",
        introTitle: "Pressure the way you like it",
        introText: "Before we start, your therapist at {name} asks where it hurts and whether you like light or firm pressure.",
        highlights: [
          { title: "Experienced therapists", description: "They know where to work deep and where to go gently." },
          { title: "Fresh towels and oils", description: "Changed for every client." },
          { title: "Book 24/7", description: "Book an after-work time from your phone." },
        ],
      },
      fi: {
        eyebrow: "Hieronta · {city}",
        heroTitle: "Jännitykset pois yhdellä käynnillä",
        heroText: "{name} tarjoaa niska-hartiahierontaa, jalkahierontaa ja kokovartalohierontaa kokeneilta hierojilta. Valitse aika ja varaa netissä.",
        introTitle: "Paine juuri sinulle sopivaksi",
        introText: "Ennen aloitusta {name}n hieroja kysyy, missä kiristää ja haluatko kevyen vai voimakkaan otteen.",
        highlights: [
          { title: "Kokeneet hierojat", description: "Tietävät, missä tarvitaan syvää ja missä kevyttä otetta." },
          { title: "Puhtaat pyyhkeet ja öljyt", description: "Vaihdetaan jokaiselle asiakkaalle." },
          { title: "Varaa 24/7", description: "Varaa aika töiden jälkeen puhelimella." },
        ],
      },
      de: {
        eyebrow: "Massage · {city}",
        heroTitle: "Verspannungen einfach loswerden",
        heroText: "{name} bietet Nacken-, Fuß- und Ganzkörpermassage von erfahrenen Therapeutinnen. Zeit wählen und online buchen.",
        introTitle: "Druck, wie du ihn magst",
        introText: "Vor dem Start fragt dich deine Therapeutin bei {name}, wo es zieht und ob du leichten oder festen Druck magst.",
        highlights: [
          { title: "Erfahrene Therapeutinnen", description: "Wissen, wo es tief und wo es sanft sein muss." },
          { title: "Frische Tücher und Öle", description: "Für jeden Gast neu." },
          { title: "Rund um die Uhr buchen", description: "Feierabendtermin bequem am Handy buchen." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}%", subtitle: "Ưu đãi có hạn tại {name}, {city}. Chọn giờ và đặt ngay trên trang này.", bullets: ["Kỹ thuật viên có kinh nghiệm", "Lực tay theo ý bạn", "Khăn và tinh dầu thay mới cho từng khách"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off", subtitle: "Limited offer at {name}, {city}. Pick a time and book right here.", bullets: ["Experienced therapists", "Pressure the way you like it", "Fresh towels and oils every time"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}%", subtitle: "Rajoitettu tarjous: {name}, {city}. Valitse aika ja varaa tästä.", bullets: ["Kokeneet hierojat", "Paine toiveesi mukaan", "Puhtaat pyyhkeet ja öljyt"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt", subtitle: "Begrenztes Angebot bei {name}, {city}. Zeit wählen und direkt buchen.", bullets: ["Erfahrene Therapeutinnen", "Druck nach Wunsch", "Frische Tücher und Öle"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
  GENERAL: {
    theme: "ROSE",
    name: { vi: "Salon làm đẹp", en: "Beauty salon", fi: "Kauneushoitola", de: "Beautysalon" },
    hero: img("GENERAL", "hero.jpg"),
    gallery: [img("GENERAL", "g1.jpg"), img("GENERAL", "g2.jpg"), img("GENERAL", "g3.jpg")],
    site: {
      vi: {
        eyebrow: "Beauty salon · {city}",
        heroTitle: "Làm đẹp không cần chờ đợi",
        heroText: "{name} ở {city}. Xem dịch vụ, giá và giờ trống của từng thợ, rồi đặt lịch online trong một phút.",
        introTitle: "Chào mừng bạn đến {name}",
        introText: "Chúng tôi làm việc cẩn thận, dụng cụ sạch và giá rõ ràng. Bạn biết trước mình trả bao nhiêu.",
        highlights: [
          { title: "Giá rõ ràng", description: "Giá nào cũng ghi sẵn, không phát sinh." },
          { title: "Thợ tay nghề", description: "Chọn thợ quen hoặc để chúng tôi xếp." },
          { title: "Đặt lịch 24/7", description: "Đặt, đổi hoặc hủy lịch ngay trên điện thoại." },
        ],
      },
      en: {
        eyebrow: "Beauty salon · {city}",
        heroTitle: "Beauty without the wait",
        heroText: "{name} in {city}. See services, prices and each stylist's free times, then book online in a minute.",
        introTitle: "Welcome to {name}",
        introText: "Careful work, clean tools and clear prices. You know what you pay before you come.",
        highlights: [
          { title: "Clear prices", description: "Every price listed, no surprises." },
          { title: "Skilled team", description: "Choose your favourite or let us pick." },
          { title: "Book 24/7", description: "Book, move or cancel from your phone." },
        ],
      },
      fi: {
        eyebrow: "Kauneushoitola · {city}",
        heroTitle: "Kauneutta ilman jonottamista",
        heroText: "{name}, {city}. Katso palvelut, hinnat ja tekijöiden vapaat ajat ja varaa netissä minuutissa.",
        introTitle: "Tervetuloa: {name}",
        introText: "Huolellista työtä, puhtaat välineet ja selkeät hinnat. Tiedät hinnan ennen kuin tulet.",
        highlights: [
          { title: "Selkeät hinnat", description: "Kaikki hinnat näkyvillä, ei yllätyksiä." },
          { title: "Taitava tiimi", description: "Valitse oma suosikkisi tai anna meidän valita." },
          { title: "Varaa 24/7", description: "Varaa, siirrä tai peru puhelimella." },
        ],
      },
      de: {
        eyebrow: "Beautysalon · {city}",
        heroTitle: "Schönheit ohne Wartezeit",
        heroText: "{name} in {city}. Leistungen, Preise und freie Zeiten ansehen und in einer Minute online buchen.",
        introTitle: "Willkommen bei {name}",
        introText: "Sorgfältige Arbeit, saubere Instrumente und klare Preise.",
        highlights: [
          { title: "Klare Preise", description: "Alle Preise sichtbar, keine Überraschungen." },
          { title: "Erfahrenes Team", description: "Wunschmitarbeiterin wählen oder uns entscheiden lassen." },
          { title: "Rund um die Uhr buchen", description: "Buchen, verschieben oder absagen am Handy." },
        ],
      },
    },
    offer: {
      vi: { title: "{service} giảm {pct}%", subtitle: "Ưu đãi có hạn tại {name}, {city}. Đặt giờ ngay trên trang này.", bullets: ["Giá rõ ràng, không phát sinh", "Chọn thợ và giờ bạn muốn", "Nhắc lịch tự động trước buổi hẹn"], cta: "Đặt lịch ngay", terms: "Áp dụng khi đặt online qua trang này." },
      en: { title: "{service}: {pct}% off", subtitle: "Limited offer at {name}, {city}. Book your time right here.", bullets: ["Clear prices, no surprises", "Choose your stylist and time", "Automatic reminder before your visit"], cta: "Book now", terms: "Valid when booked online on this page." },
      fi: { title: "{service} -{pct}%", subtitle: "Rajoitettu tarjous: {name}, {city}. Varaa aika tältä sivulta.", bullets: ["Selkeät hinnat", "Valitse tekijä ja aika", "Automaattinen muistutus ennen käyntiä"], cta: "Varaa nyt", terms: "Voimassa, kun varaat tämän sivun kautta." },
      de: { title: "{service}: {pct}% Rabatt", subtitle: "Begrenztes Angebot bei {name}, {city}. Termin direkt hier buchen.", bullets: ["Klare Preise", "Mitarbeiterin und Zeit wählen", "Automatische Erinnerung vor dem Termin"], cta: "Jetzt buchen", terms: "Gilt bei Online-Buchung über diese Seite." },
    },
  },
};

export function fillPlaceholders(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== "" ? String(vars[k]) : m === "{city}" ? "" : m)).replace(/\s+·\s*$/, "").replace(/,\s*\./g, ".").trim();
}

/** Starting text for an offer in one language (English when the template has none). */
export function templateOffer(key: TemplateKey, locale: string, vars: Record<string, string | number>): OfferContent {
  const t = TEMPLATES[key].offer[locale] ?? TEMPLATES[key].offer.en;
  return {
    title: fillPlaceholders(t.title, vars),
    subtitle: fillPlaceholders(t.subtitle, vars),
    bullets: t.bullets.map((b) => fillPlaceholders(b, vars)),
    cta: t.cta,
    terms: t.terms,
  };
}

export function templateSite(key: TemplateKey, locale: string, vars: Record<string, string | number>): SiteTemplateText {
  const t = TEMPLATES[key].site[locale] ?? TEMPLATES[key].site.en;
  const f = (s: string) => fillPlaceholders(s, vars);
  return {
    eyebrow: f(t.eyebrow),
    heroTitle: f(t.heroTitle),
    heroText: f(t.heroText),
    introTitle: f(t.introTitle),
    introText: f(t.introText),
    highlights: t.highlights.map((h) => ({ title: f(h.title), description: f(h.description) })),
  };
}

/** Best template guess from a salon's category / service names. */
export function guessTemplate(text: string): TemplateKey {
  const s = text.toLowerCase();
  if (/nail|kynsi|nagel|móng|manicure|gel/.test(s)) return "NAIL";
  if (/lash|ripsi|wimper|\bmi\b|nối mi|brow|kulma/.test(s)) return "LASH";
  if (/massage|hieronta|mát xa|mát-xa/.test(s)) return "MASSAGE";
  if (/spa|facial|kasvohoito|da mặt|kosmetik/.test(s)) return "SPA";
  if (/hair|kampaamo|parturi|friseur|tóc|barber/.test(s)) return "HAIR";
  return "GENERAL";
}
