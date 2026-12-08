/** Guide pages of VaraaAi Life: /guide (customers) and /guide/business, in vi/en/fi. */
import type { LifeLocale } from "./strings";

export type GuideAudience = "customers" | "business";

export type Guide = {
  metaTitle: string;
  metaDescription: string;
  tab: string;
  title: string;
  intro: string;
  sections: { title: string; text: string; points?: string[] }[];
  note: string;
};

type Guides = Record<GuideAudience, Guide>;

const vi: Guides = {
  customers: {
    metaTitle: "Hướng dẫn đặt chỗ cho khách · VaraaAi Life",
    metaDescription: "Cách đặt bàn, đặt sân, gửi thú cưng, vào lớp nhóm và đặt dịch vụ tại nhà trên VaraaAi Life.",
    tab: "Cho khách",
    title: "Hướng dẫn đặt chỗ trên VaraaAi Life",
    intro: "Những điều bạn cần biết để đặt bàn, đặt sân, gửi thú cưng, vào lớp hay gọi dịch vụ tại nhà.",
    sections: [
      {
        title: "Tạo tài khoản VaraaAi",
        text: "Một tài khoản dùng chung cho Life và đặt lịch làm đẹp. Bạn đăng ký bằng email trên varaaai.com.",
      },
      {
        title: "Tìm nơi phù hợp",
        text: "Chọn ngành trên trang chủ Life, rồi xem dịch vụ, giá và vị trí của từng nơi.",
      },
      {
        title: "Mỗi ngành đặt theo một cách",
        text: "Bạn chỉ thấy những lựa chọn còn trống thật:",
        points: [
          "Nhà hàng: chọn số người và giờ.",
          "Sân và phòng: chọn sân hoặc phòng, giờ bắt đầu và thời lượng.",
          "Khách sạn thú cưng: chọn ngày gửi và ngày đón.",
          "Lớp nhóm: chọn buổi học, xem còn mấy chỗ.",
          "Dịch vụ tại nhà: nhập địa chỉ, rồi chọn giờ.",
        ],
      },
      {
        title: "Xác nhận và nhắc lịch",
        text: "Bạn nhận email xác nhận ngay sau khi đặt, và email nhắc trước giờ hẹn.",
      },
      {
        title: "Đổi hoặc hủy",
        text: "Vào tài khoản trên varaaai.com để xem, đổi hoặc hủy, theo quy định hủy của từng nơi.",
      },
    ],
    note: "Life đang mở dần từng ngành. Ngành nào chưa mở sẽ có nhãn \"Sắp mở\".",
  },
  business: {
    metaTitle: "Hướng dẫn cho doanh nghiệp · VaraaAi Life",
    metaDescription: "Cách đưa nhà hàng, sân thể thao, khách sạn thú cưng, lớp nhóm hoặc dịch vụ tại nhà của bạn lên VaraaAi Life.",
    tab: "Cho doanh nghiệp",
    title: "Hướng dẫn cho doanh nghiệp",
    intro: "Các bước để nhận khách đặt chỗ online trên VaraaAi Life.",
    sections: [
      {
        title: "Đăng ký sớm",
        text: "Điền form đăng ký doanh nghiệp trên varaaai.com và ghi rõ ngành của bạn. Chúng tôi liên hệ lại khi ngành của bạn sẵn sàng.",
      },
      {
        title: "Thêm chỗ của bạn",
        text: "Thêm bàn, sân, phòng hoặc chuồng, và số chỗ của mỗi cái. Lịch được chia theo từng chỗ, nên không bao giờ bị đặt trùng.",
      },
      {
        title: "Dịch vụ và giá",
        text: "Đặt giá theo cách phù hợp với ngành:",
        points: ["Theo lượt hoặc theo người", "Theo giờ cho sân và phòng", "Theo đêm cho khách sạn thú cưng"],
      },
      {
        title: "Website riêng",
        text: "Chọn một mẫu website theo ngành. Website có sẵn nút đặt chỗ và dùng được tên miền riêng.",
      },
      {
        title: "Nhận và quản lý lịch",
        text: "Xem lịch theo từng chỗ, danh sách khách mỗi ngày, và để hệ thống tự nhắc lịch cho khách.",
      },
    ],
    note: "Tài khoản doanh nghiệp, lịch và website đều quản lý trên varaaai.com, giống các tiệm làm đẹp.",
  },
};

const en: Guides = {
  customers: {
    metaTitle: "Booking guide for customers · VaraaAi Life",
    metaDescription: "How to book tables, courts, pet boarding, group classes and at-home services on VaraaAi Life.",
    tab: "For customers",
    title: "How to book on VaraaAi Life",
    intro: "What you need to know to book a table, a court, pet boarding, a class or a service at home.",
    sections: [
      {
        title: "Create a VaraaAi account",
        text: "One account works for both Life and beauty bookings. Sign up with your email on varaaai.com.",
      },
      {
        title: "Find the right place",
        text: "Choose a category on the Life home page, then see each place's services, prices and location.",
      },
      {
        title: "Each category books its own way",
        text: "You only see options that are really free:",
        points: [
          "Restaurants: pick the party size and time.",
          "Courts and rooms: pick the court or room, start time and duration.",
          "Pet hotels: pick drop-off and pick-up dates.",
          "Group classes: pick a session and see the places left.",
          "At-home services: enter your address, then pick a time.",
        ],
      },
      {
        title: "Confirmation and reminders",
        text: "You get an email confirmation right after booking, and a reminder before your appointment.",
      },
      {
        title: "Change or cancel",
        text: "Go to your account on varaaai.com to see, change or cancel, following each place's cancellation policy.",
      },
    ],
    note: "Life is opening one category at a time. Categories not open yet are marked \"Coming soon\".",
  },
  business: {
    metaTitle: "Guide for businesses · VaraaAi Life",
    metaDescription: "How to bring your restaurant, sports venue, pet hotel, group classes or at-home service to VaraaAi Life.",
    tab: "For businesses",
    title: "Guide for businesses",
    intro: "The steps to take online bookings on VaraaAi Life.",
    sections: [
      {
        title: "Join early",
        text: "Fill in the business form on varaaai.com and tell us your category. We get in touch when your category is ready.",
      },
      {
        title: "Add your places",
        text: "Add your tables, courts, rooms or kennels and how many each holds. Every place has its own calendar, so there are no double bookings.",
      },
      {
        title: "Services and prices",
        text: "Price the way your business works:",
        points: ["Per visit or per person", "Per hour for courts and rooms", "Per night for pet hotels"],
      },
      {
        title: "Your own website",
        text: "Pick a website template for your industry. It comes with a booking button and works with your own domain.",
      },
      {
        title: "Take and manage bookings",
        text: "See calendars per place and the daily guest list, and let the system remind your customers.",
      },
    ],
    note: "Business accounts, calendars and websites are managed on varaaai.com, just like beauty salons.",
  },
};

const fi: Guides = {
  customers: {
    metaTitle: "Varausohjeet asiakkaille · VaraaAi Life",
    metaDescription: "Näin varaat pöydän, kentän, lemmikkihoidon, ryhmätunnin tai kotipalvelun VaraaAi Lifessa.",
    tab: "Asiakkaille",
    title: "Näin varaat VaraaAi Lifessa",
    intro: "Kaikki, mitä tarvitset pöydän, kentän, lemmikkihoidon, tunnin tai kotipalvelun varaamiseen.",
    sections: [
      {
        title: "Luo VaraaAi-tili",
        text: "Sama tili toimii sekä Lifessa että kauneuspalveluissa. Rekisteröidy sähköpostilla varaaai.comissa.",
      },
      {
        title: "Löydä sopiva paikka",
        text: "Valitse kategoria Life-etusivulta ja katso kunkin paikan palvelut, hinnat ja sijainti.",
      },
      {
        title: "Jokainen kategoria varataan omalla tavallaan",
        text: "Näet vain oikeasti vapaat vaihtoehdot:",
        points: [
          "Ravintolat: valitse henkilömäärä ja aika.",
          "Kentät ja tilat: valitse kenttä tai tila, alkuaika ja kesto.",
          "Lemmikkihoitolat: valitse tuonti- ja hakupäivä.",
          "Ryhmätunnit: valitse tunti ja näe vapaat paikat.",
          "Kotipalvelut: anna osoitteesi ja valitse aika.",
        ],
      },
      {
        title: "Vahvistus ja muistutukset",
        text: "Saat vahvistuksen sähköpostiin heti varauksen jälkeen ja muistutuksen ennen aikaasi.",
      },
      {
        title: "Muuta tai peru",
        text: "Tililläsi varaaai.comissa näet, muutat tai perut varauksen paikan peruutusehtojen mukaan.",
      },
    ],
    note: "Lifea avataan kategoria kerrallaan. Vielä avautumattomissa on merkintä \"Tulossa\".",
  },
  business: {
    metaTitle: "Ohjeet yrityksille · VaraaAi Life",
    metaDescription: "Näin tuot ravintolasi, urheilupaikkasi, lemmikkihoitolasi, ryhmätuntisi tai kotipalvelusi VaraaAi Lifeen.",
    tab: "Yrityksille",
    title: "Ohjeet yrityksille",
    intro: "Askeleet nettivarausten vastaanottamiseen VaraaAi Lifessa.",
    sections: [
      {
        title: "Liity ajoissa",
        text: "Täytä yrityslomake varaaai.comissa ja kerro toimialasi. Otamme yhteyttä, kun kategoriasi on valmis.",
      },
      {
        title: "Lisää paikkasi",
        text: "Lisää pöydät, kentät, tilat tai hoitopaikat ja montako kuhunkin mahtuu. Jokaisella paikalla on oma kalenteri, joten päällekkäisiä varauksia ei tule.",
      },
      {
        title: "Palvelut ja hinnat",
        text: "Hinnoittele niin kuin yrityksesi toimii:",
        points: ["Per käynti tai per henkilö", "Tuntihinta kentille ja tiloille", "Hinta per yö lemmikkihoitoloille"],
      },
      {
        title: "Oma verkkosivu",
        text: "Valitse toimialasi sivupohja. Siinä on valmiina varauspainike, ja se toimii omalla verkkotunnuksellasi.",
      },
      {
        title: "Ota varaukset vastaan",
        text: "Näe kalenterit paikoittain ja päivän asiakaslista, ja anna järjestelmän muistuttaa asiakkaita.",
      },
    ],
    note: "Yritystili, kalenterit ja verkkosivut hallitaan varaaai.comissa, kuten kauneussalongeillakin.",
  },
};

export function lifeGuide(locale: LifeLocale, audience: GuideAudience): Guide {
  return (locale === "vi" ? vi : locale === "fi" ? fi : en)[audience];
}
