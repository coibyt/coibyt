import type { LibraryCategory } from "@/lib/website-library";

/** SEO copy for the template detail pages (/website/mau/<demo-slug>) and the
 * industry pages (/website/mau/<industry-slug>). Search terms follow what a
 * salon owner types ("mẫu website spa", "thiết kế website nail"), not
 * "source code": these are ready-made sites, not code to download. */

type Lang = "vi" | "en" | "fi";
export type IndustryCopy = {
  /** Search term, used in titles: "mẫu website spa". */
  kw: string;
  /** Short label for chips and breadcrumbs: "Spa". */
  label: string;
  /** <title> of the industry page (without "| VaraaAi"). */
  title: string;
  /** Meta description of the industry page. */
  desc: string;
  h1: string;
  intro: string;
  /** "What a website for this trade needs": five points. */
  needs: string[];
};

type Industry = { slug: string; emoji: string; copy: Record<Lang, IndustryCopy> };

const Y = 2027;

export const INDUSTRIES: Partial<Record<LibraryCategory, Industry>> = {
  spa: {
    slug: "spa",
    emoji: "🌿",
    copy: {
      vi: {
        kw: "mẫu website spa",
        label: "Spa",
        title: `Mẫu website spa đẹp, có đặt lịch online ${Y}`,
        desc: "Mẫu website spa, massage, gội đầu dưỡng sinh: đặt lịch online, bảng giá liệu trình, ưu đãi đếm ngược, bán mỹ phẩm. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website spa sang trọng, khách vào là đặt lịch",
        intro: "Khách tìm spa thường xem ảnh không gian và bảng giá trước, rồi mới đặt lịch. Các mẫu dưới đây có sẵn ảnh lớn, bảng giá liệu trình, đặt lịch theo giờ trống của từng kỹ thuật viên và trang ưu đãi để kéo khách mới.",
        needs: [
          "Ảnh không gian thật, giường, phòng xông: khách chọn spa bằng mắt",
          "Bảng giá liệu trình rõ thời gian (60, 90 phút) và giá",
          "Đặt lịch theo giờ trống của từng kỹ thuật viên, kể cả ban đêm",
          "Trang ưu đãi có hạn để lấp giờ vắng đầu tuần",
          "Bán mỹ phẩm, tinh dầu và thẻ quà tặng ngay trên web",
        ],
      },
      en: {
        kw: "spa website template",
        label: "Spa",
        title: `Spa website templates with online booking (${Y})`,
        desc: "Spa and massage website templates with online booking, treatment price lists, countdown offers and a product shop. Free to use, ready in 5 minutes.",
        h1: "Spa website templates that turn visitors into bookings",
        intro: "Spa guests look at the rooms and the price list first, then book. These templates come with large photos, treatment menus, booking by each therapist's free times and an offers page for new guests.",
        needs: [
          "Real photos of the rooms: guests choose a spa with their eyes",
          "A treatment menu with length (60, 90 min) and price",
          "Booking by each therapist's free times, day and night",
          "Time-limited offers to fill quiet weekday hours",
          "Skincare, oils and gift cards sold on the site",
        ],
      },
      fi: {
        kw: "kylpylän kotisivupohja",
        label: "Spa",
        title: `Spa- ja hierontasivupohjat ajanvarauksella ${Y}`,
        desc: "Valmiit kotisivupohjat spalle ja hierontaan: ajanvaraus, hoitohinnasto, tarjoukset ja verkkokauppa. Ilmainen, valmis 5 minuutissa.",
        h1: "Spa-kotisivupohjat, joista asiakas varaa heti",
        intro: "Asiakas katsoo ensin tilat ja hinnaston, sitten varaa. Pohjissa on isot kuvat, hoitolista, ajanvaraus hoitajien vapaisiin aikoihin ja tarjoussivu.",
        needs: ["Oikeat kuvat tiloista", "Hoitolista kestoineen ja hintoineen", "Ajanvaraus hoitajien vapaisiin aikoihin", "Määräaikaiset tarjoukset hiljaisiin aikoihin", "Tuotteet ja lahjakortit verkossa"],
      },
    },
  },
  nails: {
    slug: "nail",
    emoji: "💅",
    copy: {
      vi: {
        kw: "mẫu website tiệm nail",
        label: "Nail",
        title: `Mẫu website tiệm nail đẹp, miễn phí ${Y}`,
        desc: "Mẫu website tiệm nail có đặt lịch online, bảng giá sơn gel, đắp bột, ảnh mẫu móng, ưu đãi và bán sản phẩm. Dùng miễn phí, sửa ngay trên điện thoại.",
        h1: "Mẫu website tiệm nail: khoe mẫu móng, nhận lịch 24/7",
        intro: "Khách nail chọn tiệm qua ảnh mẫu móng và giá. Các mẫu website nail có sẵn bảng giá theo nhóm (sơn gel, đắp bột, chăm sóc móng), nhiều ảnh cho từng dịch vụ và đặt lịch theo thợ.",
        needs: [
          "Ảnh mẫu móng cho từng dịch vụ, khách chọn theo ảnh",
          "Bảng giá theo nhóm: sơn gel, đắp bột, úp móng, chăm sóc",
          "Khách chọn thợ quen và giờ còn trống",
          "Dịch vụ thêm (vẽ, đính đá) trong cùng một lịch hẹn",
          "Ưu đãi khách mới và thẻ tích điểm khách quen",
        ],
      },
      en: {
        kw: "nail salon website template",
        label: "Nails",
        title: `Nail salon website templates, free (${Y})`,
        desc: "Nail salon website templates with online booking, gel and acrylic price lists, nail art photos, offers and a shop. Free, edited from your phone.",
        h1: "Nail salon website templates: show your sets, take bookings 24/7",
        intro: "Clients pick a nail salon by photos and price. These templates have price lists by group (gel, acrylic, care), several photos per service and booking by technician.",
        needs: ["Photos for every service", "Prices grouped by gel, acrylic, extensions, care", "Clients pick their technician and a free time", "Add-ons like art or stones in the same booking", "New-client offers and loyalty cards"],
      },
      fi: {
        kw: "kynsistudion kotisivupohja",
        label: "Kynnet",
        title: `Kynsistudion kotisivupohjat ajanvarauksella ${Y}`,
        desc: "Valmiit kotisivupohjat kynsistudiolle: ajanvaraus, geeli- ja rakennekynsihinnasto, kuvat, tarjoukset ja verkkokauppa. Ilmainen.",
        h1: "Kynsistudion kotisivupohjat",
        intro: "Asiakas valitsee kynsistudion kuvien ja hintojen perusteella. Pohjissa on ryhmitelty hinnasto, kuvat jokaiseen palveluun ja varaus tekijän mukaan.",
        needs: ["Kuvat jokaiseen palveluun", "Hinnasto ryhmittäin", "Oma tekijä ja vapaa aika", "Lisäpalvelut samaan varaukseen", "Tarjoukset ja kanta-asiakaskortit"],
      },
    },
  },
  hair: {
    slug: "salon-toc",
    emoji: "💇",
    copy: {
      vi: {
        kw: "mẫu website salon tóc",
        label: "Salon tóc & Barber",
        title: `Mẫu website salon tóc, barber shop có đặt lịch ${Y}`,
        desc: "Mẫu website salon tóc và barber shop: đặt lịch theo thợ, bảng giá cắt, nhuộm, uốn, ảnh tác phẩm, bán sản phẩm tạo kiểu. Miễn phí, xong trong 5 phút.",
        h1: "Mẫu website salon tóc và barber shop",
        intro: "Khách cắt tóc thường đặt theo thợ quen. Các mẫu salon tóc có trang đội ngũ, bảng giá cắt, nhuộm, uốn rõ ràng, ảnh tác phẩm và đặt lịch theo lịch làm của từng thợ.",
        needs: ["Trang đội ngũ: ảnh và thế mạnh từng thợ", "Bảng giá cắt, nhuộm, uốn, phục hồi theo độ dài tóc", "Đặt lịch theo thợ, tự trừ giờ đã kín", "Ảnh tác phẩm trước và sau", "Bán sáp, dầu gội, sản phẩm tạo kiểu"],
      },
      en: {
        kw: "hair salon website template",
        label: "Hair & Barber",
        title: `Hair salon and barber website templates (${Y})`,
        desc: "Hair salon and barber shop website templates: booking by stylist, cut and colour price lists, work photos and a styling product shop. Free.",
        h1: "Hair salon and barber shop website templates",
        intro: "Haircut clients book their own stylist. These templates have a team page, clear cut and colour prices, work photos and booking by each stylist's hours.",
        needs: ["A team page with each stylist", "Cut, colour and treatment prices", "Booking by stylist", "Before-and-after photos", "Styling products in a shop"],
      },
      fi: {
        kw: "kampaamon kotisivupohja",
        label: "Kampaamo & Parturi",
        title: `Kampaamon ja parturin kotisivupohjat ${Y}`,
        desc: "Valmiit kotisivupohjat kampaamolle ja parturille: varaus kampaajan mukaan, hinnasto, työkuvat ja tuotteet. Ilmainen.",
        h1: "Kampaamon ja parturin kotisivupohjat",
        intro: "Asiakas varaa oman kampaajansa. Pohjissa on tiimisivu, selkeä hinnasto, työkuvat ja varaus kampaajan työaikoihin.",
        needs: ["Tiimisivu", "Leikkaus- ja värihinnasto", "Varaus kampaajan mukaan", "Ennen–jälkeen-kuvat", "Muotoilutuotteet verkossa"],
      },
    },
  },
  beauty: {
    slug: "lam-dep",
    emoji: "✨",
    copy: {
      vi: {
        kw: "mẫu website làm đẹp",
        label: "Mi, mày, makeup",
        title: `Mẫu website làm đẹp: nối mi, phun mày, makeup ${Y}`,
        desc: "Mẫu website cho tiệm nối mi, phun xăm chân mày, makeup cô dâu, triệt lông, tattoo: đặt lịch online, đặt cọc, ảnh trước sau, ưu đãi. Dùng miễn phí.",
        h1: "Mẫu website làm đẹp cho tiệm mi, mày, makeup, tattoo",
        intro: "Nối mi, phun mày hay makeup cô dâu đều là dịch vụ khách cần xem kỹ ảnh và hỏi giá trước khi đặt. Các mẫu này có ảnh trước sau, bảng giá theo kiểu, đặt cọc giữ lịch và trang ưu đãi.",
        needs: ["Ảnh trước và sau cho từng kiểu", "Bảng giá theo kiểu mi, kiểu mày, gói cô dâu", "Đặt cọc online để giữ lịch, giảm khách bỏ hẹn", "Lịch dặm lại, bảo hành", "Lưu ý chăm sóc sau khi làm"],
      },
      en: {
        kw: "beauty salon website template",
        label: "Lashes, brows, makeup",
        title: `Beauty website templates: lashes, brows, makeup (${Y})`,
        desc: "Website templates for lash, brow, bridal makeup, waxing and tattoo studios: online booking, deposits, before-and-after photos and offers. Free.",
        h1: "Beauty website templates for lash, brow, makeup and tattoo studios",
        intro: "Lashes, brows and bridal makeup are booked after a close look at photos and prices. These templates have before-and-after photos, prices by style, deposits and offers.",
        needs: ["Before-and-after photos", "Prices by style or package", "Online deposits against no-shows", "Infill and touch-up visits", "Aftercare notes"],
      },
      fi: {
        kw: "kauneushoitolan kotisivupohja",
        label: "Ripset, kulmat, meikki",
        title: `Kauneushoitolan kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat ripsi-, kulma-, meikki- ja tatuointistudioille: ajanvaraus, ennakkomaksu, kuvat ja tarjoukset. Ilmainen.",
        h1: "Kauneushoitolan kotisivupohjat",
        intro: "Ripsiä ja kulmia varataan kuvien ja hintojen perusteella. Pohjissa on ennen–jälkeen-kuvat, hinnat tyyleittäin ja ennakkomaksu.",
        needs: ["Ennen–jälkeen-kuvat", "Hinnat tyyleittäin", "Ennakkomaksu", "Huoltokäynnit", "Jälkihoito-ohjeet"],
      },
    },
  },
  health: {
    slug: "phong-kham",
    emoji: "🩺",
    copy: {
      vi: {
        kw: "mẫu website phòng khám",
        label: "Phòng khám & Sức khỏe",
        title: `Mẫu website phòng khám, nha khoa, vật lý trị liệu ${Y}`,
        desc: "Mẫu website phòng khám nha khoa, châm cứu, vật lý trị liệu, tâm lý, dinh dưỡng, mẹ và bé: đặt lịch khám online, giới thiệu bác sĩ, bảng giá. Miễn phí.",
        h1: "Mẫu website phòng khám và dịch vụ sức khỏe",
        intro: "Bệnh nhân cần tin tưởng trước khi đặt khám. Các mẫu này giới thiệu bác sĩ, chuyên môn, bảng giá dịch vụ minh bạch và cho đặt lịch khám online, nhắc lịch qua email.",
        needs: ["Giới thiệu bác sĩ, chứng chỉ, kinh nghiệm", "Bảng giá dịch vụ minh bạch", "Đặt lịch khám theo bác sĩ và giờ trống", "Email xác nhận và nhắc lịch", "Câu hỏi thường gặp trước khi khám"],
      },
      en: {
        kw: "clinic website template",
        label: "Clinics & health",
        title: `Clinic, dental and physio website templates (${Y})`,
        desc: "Website templates for dental, acupuncture, physio, therapy, nutrition and mother-and-baby clinics: online appointments, practitioner profiles, prices. Free.",
        h1: "Website templates for clinics and health services",
        intro: "Patients need trust before they book. These templates present your practitioners, clear prices, online appointments and email reminders.",
        needs: ["Practitioner profiles", "Clear prices", "Appointments by practitioner", "Confirmation and reminder emails", "FAQ before the visit"],
      },
      fi: {
        kw: "vastaanoton kotisivupohja",
        label: "Klinikat & terveys",
        title: `Klinikan, hammaslääkärin ja fysioterapian kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat hammas-, fysio-, akupunktio-, terapia- ja ravitsemusvastaanotoille: ajanvaraus, esittelyt, hinnat. Ilmainen.",
        h1: "Klinikoiden ja terveyspalveluiden kotisivupohjat",
        intro: "Asiakas tarvitsee luottamusta ennen varausta. Pohjissa on esittelyt, selkeät hinnat, ajanvaraus ja muistutukset.",
        needs: ["Ammattilaisten esittelyt", "Selkeät hinnat", "Ajanvaraus", "Vahvistus- ja muistutusviestit", "UKK"],
      },
    },
  },
  fitness: {
    slug: "gym-yoga",
    emoji: "🧘",
    copy: {
      vi: {
        kw: "mẫu website phòng gym, yoga",
        label: "Gym, Yoga, Dance",
        title: `Mẫu website phòng gym, yoga, boxing, dance ${Y}`,
        desc: "Mẫu website phòng gym, PT cá nhân, yoga, boxing, dance: lịch lớp theo tuần, đặt chỗ lớp, gói tập, bán thẻ quà tặng. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website phòng gym, yoga, boxing và dance",
        intro: "Học viên muốn xem lịch lớp và còn chỗ hay không. Các mẫu này có lịch lớp theo tuần, đặt chỗ từng buổi với số chỗ giới hạn, buổi PT 1-1 và giới thiệu huấn luyện viên.",
        needs: ["Lịch lớp theo tuần, còn bao nhiêu chỗ", "Đặt chỗ từng buổi hoặc PT 1-1", "Giới thiệu huấn luyện viên", "Gói tập, buổi học thử", "Ưu đãi tháng đầu cho học viên mới"],
      },
      en: {
        kw: "gym and yoga website template",
        label: "Gym, yoga, dance",
        title: `Gym, yoga, boxing and dance website templates (${Y})`,
        desc: "Website templates for gyms, personal trainers, yoga, boxing and dance studios: weekly class timetable, class booking, packages and gift cards. Free.",
        h1: "Gym, yoga, boxing and dance website templates",
        intro: "Members want the timetable and free spots. These templates have a weekly timetable, class booking with capacity, 1-to-1 sessions and coach profiles.",
        needs: ["Weekly timetable with free spots", "Class or 1-to-1 booking", "Coach profiles", "Packages and trial classes", "First-month offers"],
      },
      fi: {
        kw: "kuntosalin kotisivupohja",
        label: "Sali, jooga, tanssi",
        title: `Kuntosalin, joogan ja tanssin kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat kuntosaleille, PT:lle, joogalle, nyrkkeilylle ja tanssille: viikkolukujärjestys, tuntivaraus, paketit. Ilmainen.",
        h1: "Kuntosalin, joogan ja tanssin kotisivupohjat",
        intro: "Asiakas haluaa nähdä lukujärjestyksen ja vapaat paikat. Pohjissa on viikkolukujärjestys, tuntivaraus ja valmentajat.",
        needs: ["Lukujärjestys ja vapaat paikat", "Tunti- tai PT-varaus", "Valmentajat", "Paketit ja kokeilutunnit", "Tarjoukset uusille"],
      },
    },
  },
  sports: {
    slug: "san-the-thao",
    emoji: "🎾",
    copy: {
      vi: {
        kw: "mẫu website sân thể thao",
        label: "Sân thể thao",
        title: `Mẫu website sân pickleball, cầu lông, golf, bơi ${Y}`,
        desc: "Mẫu website cho sân pickleball, cầu lông, tennis, padel, golf, trường dạy bơi: đặt sân theo giờ, xem sân trống, giá theo khung giờ. Dùng miễn phí.",
        h1: "Mẫu website đặt sân thể thao theo giờ",
        intro: "Người chơi chỉ muốn biết sân nào còn trống lúc mấy giờ. Các mẫu này cho đặt sân theo giờ, chọn sân, xem giờ còn trống và đăng ký lớp học bơi, học golf.",
        needs: ["Đặt sân theo giờ, chọn sân cụ thể", "Xem giờ còn trống ngay", "Giá theo khung giờ", "Lớp học và huấn luyện viên", "Cho thuê dụng cụ, bán đồ"],
      },
      en: {
        kw: "sports court booking website template",
        label: "Courts & sports",
        title: `Court booking website templates: padel, golf, swim (${Y})`,
        desc: "Website templates for padel, pickleball, tennis and badminton courts, golf and swim schools: book a court by the hour, see free courts. Free.",
        h1: "Court booking website templates",
        intro: "Players just want to know which court is free and when. These templates take court bookings by the hour and class sign-ups.",
        needs: ["Booking by court and hour", "Free times at a glance", "Prices by time of day", "Classes and coaches", "Rentals and shop"],
      },
      fi: {
        kw: "kenttävarauksen kotisivupohja",
        label: "Kentät & urheilu",
        title: `Kenttävarauksen kotisivupohjat: padel, golf, uinti ${Y}`,
        desc: "Kotisivupohjat padel-, sulkapallo- ja tenniskentille, golfiin ja uimakouluun: kenttävaraus tunneittain. Ilmainen.",
        h1: "Kenttävarauksen kotisivupohjat",
        intro: "Pelaaja haluaa tietää, mikä kenttä on vapaana. Pohjissa on kenttävaraus tunneittain ja kurssit.",
        needs: ["Varaus kentittäin", "Vapaat ajat heti", "Hinnat ajan mukaan", "Kurssit ja valmentajat", "Vuokravälineet"],
      },
    },
  },
  dining: {
    slug: "nha-hang",
    emoji: "🍽️",
    copy: {
      vi: {
        kw: "mẫu website nhà hàng",
        label: "Nhà hàng, Cafe & Karaoke",
        title: `Mẫu website nhà hàng, quán cafe, karaoke có đặt bàn ${Y}`,
        desc: "Mẫu website nhà hàng, bistro, quán cafe, karaoke và lounge bar: đặt bàn, đặt phòng online theo số khách, thực đơn có ảnh và giá, ưu đãi, thẻ quà tặng. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website nhà hàng và quán cafe có đặt bàn online",
        intro: "Khách chọn nhà hàng qua ảnh món và không gian, rồi muốn đặt bàn ngay. Các mẫu này có thực đơn có ảnh, đặt bàn theo số khách và giờ, trang ưu đãi và thẻ quà tặng.",
        needs: ["Thực đơn có ảnh và giá", "Đặt bàn theo số khách và giờ", "Ảnh không gian, món đặc biệt", "Ưu đãi giờ vắng, set menu", "Thẻ quà tặng, đặt tiệc"],
      },
      en: {
        kw: "restaurant website template",
        label: "Restaurants, cafés & bars",
        title: `Restaurant, café and karaoke bar website templates with booking (${Y})`,
        desc: "Restaurant, bistro, café and karaoke lounge website templates: online table or room booking by party size, a menu with photos and prices, offers and gift cards. Free.",
        h1: "Restaurant and café website templates with table booking",
        intro: "Guests choose by photos of dishes and the room, then want a table. These templates have a photo menu, table booking by party size and offers.",
        needs: ["Menu with photos and prices", "Table booking by party size", "Room and signature dishes", "Set menus and quiet-hour offers", "Gift cards and events"],
      },
      fi: {
        kw: "ravintolan kotisivupohja",
        label: "Ravintolat & kahvilat",
        title: `Ravintolan ja kahvilan kotisivupohjat pöytävarauksella ${Y}`,
        desc: "Kotisivupohjat ravintolalle ja kahvilalle: pöytävaraus seurueen koon mukaan, kuvallinen menu, tarjoukset ja lahjakortit. Ilmainen.",
        h1: "Ravintolan ja kahvilan kotisivupohjat",
        intro: "Asiakas valitsee ruokakuvien perusteella ja haluaa pöydän heti. Pohjissa on kuvallinen menu ja pöytävaraus.",
        needs: ["Kuvallinen menu", "Pöytävaraus", "Tilat ja erikoisuudet", "Tarjoukset", "Lahjakortit"],
      },
    },
  },
  pets: {
    slug: "thu-cung",
    emoji: "🐾",
    copy: {
      vi: {
        kw: "mẫu website thú cưng",
        label: "Thú cưng",
        title: `Mẫu website pet shop, spa thú cưng, thú y ${Y}`,
        desc: "Mẫu website cho pet shop, spa và khách sạn thú cưng, phòng khám thú y, trường huấn luyện chó: đặt lịch online, bán đồ cho thú cưng. Dùng miễn phí.",
        h1: "Mẫu website thú cưng: spa, khách sạn, thú y, pet shop",
        intro: "Chủ thú cưng muốn biết giá theo cân nặng và đặt lịch nhanh. Các mẫu này có bảng giá theo kích cỡ, đặt lịch tắm, cắt tỉa, gửi khách sạn và cửa hàng đồ cho thú cưng.",
        needs: ["Giá theo cân nặng, kích cỡ", "Đặt lịch tắm, cắt tỉa, khám", "Gửi khách sạn thú cưng theo ngày", "Cửa hàng thức ăn, phụ kiện", "Ảnh các bé sau khi làm đẹp"],
      },
      en: {
        kw: "pet business website template",
        label: "Pets",
        title: `Pet grooming, vet and pet shop website templates (${Y})`,
        desc: "Website templates for pet grooming, pet hotels, vets, dog schools and pet shops: online booking and a shop. Free, ready in 5 minutes.",
        h1: "Pet website templates: grooming, hotel, vet, shop",
        intro: "Owners want prices by size and quick booking. These templates have size-based prices, grooming and stay bookings and a pet shop.",
        needs: ["Prices by size", "Grooming and vet booking", "Pet hotel stays", "Food and accessories shop", "Photos of happy pets"],
      },
      fi: {
        kw: "lemmikkiyrityksen kotisivupohja",
        label: "Lemmikit",
        title: `Lemmikkialan kotisivupohjat: trimmaus, eläinlääkäri, kauppa ${Y}`,
        desc: "Kotisivupohjat trimmaamolle, lemmikkihotellille, eläinlääkärille ja lemmikkikaupalle: ajanvaraus ja verkkokauppa. Ilmainen.",
        h1: "Lemmikkialan kotisivupohjat",
        intro: "Omistaja haluaa hinnat koon mukaan ja nopean varauksen. Pohjissa on hinnat koon mukaan, varaukset ja kauppa.",
        needs: ["Hinnat koon mukaan", "Trimmaus- ja lääkärivaraus", "Hoitolapaikat", "Verkkokauppa", "Kuvat lemmikeistä"],
      },
    },
  },
  home: {
    slug: "dich-vu-tai-nha",
    emoji: "🧽",
    copy: {
      vi: {
        kw: "mẫu website dịch vụ vệ sinh",
        label: "Dịch vụ tại nhà",
        title: `Mẫu website dịch vụ vệ sinh, dọn nhà tận nơi ${Y}`,
        desc: "Mẫu website dịch vụ vệ sinh nhà, giặt sofa, dọn nhà tận nơi: khách đặt lịch kèm địa chỉ, bảng giá theo diện tích, ưu đãi định kỳ. Dùng miễn phí.",
        h1: "Mẫu website dịch vụ làm tại nhà khách",
        intro: "Khách cần biết giá theo diện tích và giờ nhân viên đến được. Các mẫu này cho đặt lịch kèm địa chỉ, bảng giá theo gói và ưu đãi cho khách đặt định kỳ.",
        needs: ["Đặt lịch kèm địa chỉ nhà khách", "Giá theo diện tích, theo gói", "Giờ nhân viên còn trống", "Ưu đãi đặt định kỳ", "Đánh giá của khách cũ"],
      },
      en: {
        kw: "cleaning service website template",
        label: "At-home services",
        title: `Cleaning and home service website templates (${Y})`,
        desc: "Website templates for home cleaning and at-home services: bookings with the customer's address, prices by size, recurring offers. Free.",
        h1: "Website templates for at-home services",
        intro: "Customers need prices by home size and when you can come. These templates take bookings with an address and offer recurring plans.",
        needs: ["Booking with address", "Prices by size or package", "Free staff times", "Recurring offers", "Reviews"],
      },
      fi: {
        kw: "siivouspalvelun kotisivupohja",
        label: "Kotipalvelut",
        title: `Siivous- ja kotipalvelun kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat siivous- ja kotipalveluille: varaus osoitteella, hinnat koon mukaan, säännölliset tarjoukset. Ilmainen.",
        h1: "Kotipalveluiden kotisivupohjat",
        intro: "Asiakas haluaa hinnan asunnon koon mukaan. Pohjissa on varaus osoitteella ja säännölliset paketit.",
        needs: ["Varaus osoitteella", "Hinnat koon mukaan", "Vapaat ajat", "Säännölliset tarjoukset", "Arvostelut"],
      },
    },
  },
  education: {
    slug: "dao-tao",
    emoji: "🎓",
    copy: {
      vi: {
        kw: "mẫu website trung tâm đào tạo",
        label: "Đào tạo",
        title: `Mẫu website trung tâm đào tạo, học viện làm đẹp ${Y}`,
        desc: "Mẫu website trung tâm đào tạo, học viện nail, mi, makeup: lịch khai giảng, đăng ký khóa học online, học phí, giới thiệu giảng viên. Dùng miễn phí.",
        h1: "Mẫu website trung tâm đào tạo và học viện",
        intro: "Học viên xem lịch khai giảng, học phí và giảng viên trước khi đăng ký. Các mẫu này có danh sách khóa học, lịch lớp, đăng ký giữ chỗ và đặt cọc online.",
        needs: ["Danh sách khóa học, học phí", "Lịch khai giảng và số chỗ", "Giới thiệu giảng viên", "Đăng ký và đặt cọc online", "Ảnh lớp học, chứng chỉ"],
      },
      en: {
        kw: "training centre website template",
        label: "Training",
        title: `Training centre and academy website templates (${Y})`,
        desc: "Website templates for training centres and beauty academies: course dates, online enrolment, fees and teacher profiles. Free.",
        h1: "Training centre and academy website templates",
        intro: "Students check start dates, fees and teachers before they enrol. These templates list courses, dates and take enrolments with deposits.",
        needs: ["Courses and fees", "Start dates and seats", "Teacher profiles", "Online enrolment and deposit", "Class photos"],
      },
      fi: {
        kw: "koulutuskeskuksen kotisivupohja",
        label: "Koulutus",
        title: `Koulutuskeskuksen ja akatemian kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat koulutuskeskuksille ja kauneusakatemioille: kurssit, alkamispäivät, ilmoittautuminen. Ilmainen.",
        h1: "Koulutuskeskuksen kotisivupohjat",
        intro: "Opiskelija katsoo päivät, hinnan ja opettajat. Pohjissa on kurssit ja ilmoittautuminen.",
        needs: ["Kurssit ja hinnat", "Alkamispäivät", "Opettajat", "Ilmoittautuminen", "Kuvat"],
      },
    },
  },
  consulting: {
    slug: "tu-van",
    emoji: "💼",
    copy: {
      vi: {
        kw: "mẫu website công ty tư vấn",
        label: "Tư vấn",
        title: `Mẫu website công ty tư vấn, du học, định cư ${Y}`,
        desc: "Mẫu website công ty tư vấn du học, định cư, pháp lý, kế toán: đặt lịch tư vấn online, gói dịch vụ, giới thiệu chuyên gia, câu hỏi thường gặp. Miễn phí.",
        h1: "Mẫu website công ty tư vấn",
        intro: "Khách cần tin chuyên gia trước khi trả tiền tư vấn. Các mẫu này giới thiệu chuyên gia, gói dịch vụ rõ ràng và cho đặt lịch tư vấn online hoặc gặp trực tiếp.",
        needs: ["Giới thiệu chuyên gia và kinh nghiệm", "Gói dịch vụ, phí tư vấn", "Đặt lịch tư vấn online hoặc tại văn phòng", "Câu chuyện khách đã thành công", "Câu hỏi thường gặp"],
      },
      en: {
        kw: "consulting website template",
        label: "Consulting",
        title: `Consulting firm website templates (${Y})`,
        desc: "Website templates for study-abroad, immigration, legal and accounting consultants: online consultation booking, packages, expert profiles. Free.",
        h1: "Consulting firm website templates",
        intro: "Clients must trust the expert before paying. These templates present experts, clear packages and online consultation booking.",
        needs: ["Expert profiles", "Packages and fees", "Online or office consultations", "Client stories", "FAQ"],
      },
      fi: {
        kw: "konsulttiyrityksen kotisivupohja",
        label: "Konsultointi",
        title: `Konsulttiyrityksen kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat konsulteille: neuvonta-ajan varaus, paketit, asiantuntijat. Ilmainen.",
        h1: "Konsulttiyrityksen kotisivupohjat",
        intro: "Asiakas tarvitsee luottamusta asiantuntijaan. Pohjissa on esittelyt, paketit ja varaus.",
        needs: ["Asiantuntijat", "Paketit", "Neuvonta-ajan varaus", "Asiakastarinat", "UKK"],
      },
    },
  },
  workshop: {
    slug: "workshop",
    emoji: "🏺",
    copy: {
      vi: {
        kw: "mẫu website workshop",
        label: "Workshop",
        title: `Mẫu website workshop, lớp gốm, nến thơm ${Y}`,
        desc: "Mẫu website cho workshop làm gốm, nến thơm, vẽ tranh, thủ công: lịch buổi học, đặt chỗ theo nhóm, thẻ quà tặng. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website workshop và lớp thủ công",
        intro: "Khách đi workshop thường đặt theo nhóm và tặng nhau. Các mẫu này có lịch buổi học, đặt chỗ nhiều người, thẻ quà tặng và ảnh tác phẩm.",
        needs: ["Lịch buổi học và số chỗ", "Đặt chỗ cho nhóm", "Thẻ quà tặng", "Ảnh tác phẩm của khách", "Workshop riêng cho công ty"],
      },
      en: {
        kw: "workshop website template",
        label: "Workshops",
        title: `Workshop and craft class website templates (${Y})`,
        desc: "Website templates for pottery, candle, painting and craft workshops: session dates, group booking and gift cards. Free.",
        h1: "Workshop and craft class website templates",
        intro: "Workshops are booked in groups and given as gifts. These templates have session dates, group booking and gift cards.",
        needs: ["Session dates and seats", "Group booking", "Gift cards", "Photos of work", "Private company events"],
      },
      fi: {
        kw: "työpajan kotisivupohja",
        label: "Työpajat",
        title: `Työpajojen ja kurssien kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat keramiikka-, kynttilä- ja maalaustyöpajoille: päivät, ryhmävaraus, lahjakortit. Ilmainen.",
        h1: "Työpajojen kotisivupohjat",
        intro: "Työpajat varataan ryhmissä ja lahjaksi. Pohjissa on päivät, ryhmävaraus ja lahjakortit.",
        needs: ["Päivät ja paikat", "Ryhmävaraus", "Lahjakortit", "Kuvat töistä", "Yritystilaisuudet"],
      },
    },
  },
  auto: {
    slug: "o-to",
    emoji: "🚗",
    copy: {
      vi: {
        kw: "mẫu website chăm sóc xe",
        label: "Ô tô & sửa chữa",
        title: `Mẫu website garage ô tô, rửa xe, sửa điện thoại ${Y}`,
        desc: "Mẫu website garage sửa ô tô, thay dầu, lốp, rửa xe, detailing và tiệm sửa điện thoại, laptop: đặt lịch online, bảng giá rõ ràng, bán phụ kiện. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website garage ô tô, chăm sóc xe và tiệm sửa chữa",
        intro: "Khách muốn biết giá trước và đặt giờ mang xe hay máy tới. Các mẫu này có bảng giá theo dịch vụ, đặt lịch theo giờ, ảnh xưởng và trang bán phụ kiện.",
        needs: ["Giá theo loại xe và gói", "Đặt giờ đưa xe", "Ảnh trước và sau", "Gói định kỳ", "Bán sản phẩm chăm sóc xe"],
      },
      en: {
        kw: "car detailing website template",
        label: "Car & repair",
        title: `Garage, car care and repair shop website templates (${Y})`,
        desc: "Website templates for car service garages, tires and oil, car wash, detailing and phone or laptop repair: online booking, clear prices and an accessories shop. Free.",
        h1: "Garage, car care and repair shop website templates",
        intro: "Customers want a price first and a time to drop off their car or device. These templates have service prices, time booking, workshop photos and a parts shop.",
        needs: ["Prices by car and package", "Drop-off booking", "Before-and-after photos", "Recurring plans", "Car care shop"],
      },
      fi: {
        kw: "autopesulan kotisivupohja",
        label: "Autot & korjaamot",
        title: `Autokorjaamon, autopesulan ja korjaamon kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat autokorjaamolle, rengashotellille, autopesulalle ja puhelinkorjaamolle: ajanvaraus, selkeät hinnat ja tarvikekauppa. Ilmainen.",
        h1: "Autokorjaamon ja korjaamon kotisivupohjat",
        intro: "Autoilija haluaa hinnan autotyypin mukaan. Pohjissa on pakettihinnat ja varaus.",
        needs: ["Hinnat autotyypin mukaan", "Varaus", "Ennen–jälkeen", "Kausipaketit", "Tuotteet"],
      },
    },
  },
  creative: {
    slug: "studio-anh",
    emoji: "📸",
    copy: {
      vi: {
        kw: "mẫu website studio chụp ảnh",
        label: "Studio ảnh",
        title: `Mẫu website studio chụp ảnh, có đặt lịch chụp ${Y}`,
        desc: "Mẫu website studio chụp ảnh cưới, gia đình, sản phẩm, thẻ: đặt lịch chụp online, bảng giá gói, bộ ảnh mẫu, đặt cọc. Dùng miễn phí, xong trong 5 phút.",
        h1: "Mẫu website studio chụp ảnh",
        intro: "Khách chọn studio qua bộ ảnh mẫu và giá gói. Các mẫu này có thư viện ảnh lớn, bảng giá gói chụp, đặt lịch và đặt cọc online.",
        needs: ["Thư viện ảnh theo chủ đề", "Bảng giá gói chụp", "Đặt lịch và đặt cọc", "Giới thiệu nhiếp ảnh gia", "Thẻ quà tặng buổi chụp"],
      },
      en: {
        kw: "photo studio website template",
        label: "Photo studios",
        title: `Photo studio website templates with booking (${Y})`,
        desc: "Website templates for wedding, family, product and portrait studios: online shoot booking, package prices, galleries and deposits. Free.",
        h1: "Photo studio website templates",
        intro: "Clients pick a studio by its galleries and package prices. These templates have large galleries, packages, booking and deposits.",
        needs: ["Galleries by theme", "Package prices", "Booking and deposit", "Photographer profiles", "Gift cards"],
      },
      fi: {
        kw: "valokuvastudion kotisivupohja",
        label: "Valokuvastudiot",
        title: `Valokuvastudion kotisivupohjat ajanvarauksella ${Y}`,
        desc: "Kotisivupohjat hää-, perhe- ja tuotekuvaukseen: kuvausvaraus, paketit, galleriat. Ilmainen.",
        h1: "Valokuvastudion kotisivupohjat",
        intro: "Asiakas valitsee studion gallerian ja pakettien perusteella. Pohjissa on galleriat ja varaus.",
        needs: ["Galleriat", "Paketit", "Varaus ja ennakkomaksu", "Kuvaajat", "Lahjakortit"],
      },
    },
  },
  fashion: {
    slug: "thoi-trang",
    emoji: "👜",
    copy: {
      vi: {
        kw: "mẫu website thời trang",
        label: "Thời trang & Phụ kiện",
        title: `Mẫu website bán thời trang, phụ kiện có giỏ hàng ${Y}`,
        desc: "Mẫu website shop thời trang, trang sức, phụ kiện: cửa hàng có giỏ hàng, giá gốc giá giảm, sản phẩm nổi bật, đặt lịch tư vấn. Dùng miễn phí.",
        h1: "Mẫu website shop thời trang và phụ kiện",
        intro: "Khách mua phụ kiện xem ảnh và giá rồi đặt luôn. Các mẫu này có cửa hàng nhiều ảnh mỗi sản phẩm, giá gốc giá giảm, sản phẩm nổi bật và đặt lịch tư vấn tại shop.",
        needs: ["Nhiều ảnh cho mỗi sản phẩm", "Giá gốc và giá giảm", "Sản phẩm nổi bật, hết hàng", "Giỏ hàng và đơn hàng", "Đặt lịch tư vấn, thử đồ"],
      },
      en: {
        kw: "fashion shop website template",
        label: "Fashion & accessories",
        title: `Fashion and accessories shop website templates (${Y})`,
        desc: "Website templates for fashion, jewellery and accessories shops: a cart, sale prices, featured products and styling appointments. Free.",
        h1: "Fashion and accessories shop website templates",
        intro: "Shoppers look at photos and prices and buy. These templates have a shop with several photos per product, sale prices and styling appointments.",
        needs: ["Several photos per product", "Regular and sale prices", "Featured and sold-out", "Cart and orders", "Styling appointments"],
      },
      fi: {
        kw: "muotiliikkeen kotisivupohja",
        label: "Muoti & asusteet",
        title: `Muoti- ja asusteliikkeen kotisivupohjat ${Y}`,
        desc: "Kotisivupohjat muoti-, koru- ja asusteliikkeille: ostoskori, alennushinnat, suositellut tuotteet. Ilmainen.",
        h1: "Muotiliikkeen kotisivupohjat",
        intro: "Asiakas katsoo kuvat ja hinnat ja ostaa. Pohjissa on verkkokauppa ja stailausajat.",
        needs: ["Useita kuvia", "Alennushinnat", "Suositellut tuotteet", "Ostoskori", "Stailausajat"],
      },
    },
  },
};

export function industryBySlug(slug: string): LibraryCategory | null {
  const hit = Object.entries(INDUSTRIES).find(([, v]) => v?.slug === slug);
  return hit ? (hit[0] as LibraryCategory) : null;
}

export function industryCopy(cat: LibraryCategory, locale: string): (IndustryCopy & { slug: string; emoji: string }) | null {
  const i = INDUSTRIES[cat];
  if (!i) return null;
  const l: Lang = locale === "en" || locale === "fi" ? locale : "vi";
  return { ...i.copy[l], slug: i.slug, emoji: i.emoji };
}

/** Screenshots of the VaraaAi back office (from the help wiki), per language. */
export const ADMIN_SHOTS: { vi: string; en: string; fi: string; caption: Record<Lang, string> }[] = [
  {
    vi: "lich-hen/xem-lich-hen-salon-theo-tuan.webp",
    en: "lich-hen/en/bookings-week-view.webp",
    fi: "lich-hen/fi/varausten-viikkonakyma.webp",
    caption: { vi: "Lịch hẹn theo tuần: mỗi nhân viên một màu, lịch khách tự đặt online có biểu tượng địa cầu", en: "Week calendar: one colour per staff member, online bookings marked with a globe", fi: "Viikkonäkymä: oma väri jokaiselle tekijälle, verkkovaraukset maapallolla" },
  },
  {
    vi: "website-salon/chon-bo-mau-cua-website-salon.webp",
    en: "website-salon/en/choose-website-colours-champagne.webp",
    fi: "website-salon/fi/sivun-varit-samppanja.webp",
    caption: { vi: "Đổi bộ màu cả website chỉ với một chạm", en: "Change the whole site's colours in one tap", fi: "Koko sivun värit yhdellä napautuksella" },
  },
  {
    vi: "website-salon/bat-tat-cac-phan-tren-trang-chu-website.webp",
    en: "website-salon/en/switch-home-page-sections-on-or-off.webp",
    fi: "website-salon/fi/etusivun-osiot-kytkimilla.webp",
    caption: { vi: "Bật, tắt từng phần trên trang chủ ngay trên điện thoại", en: "Switch home page sections on or off from your phone", fi: "Etusivun osiot päälle tai pois puhelimella" },
  },
  {
    vi: "khach-hang/bon-con-so-chinh-cua-so-khach-hang.webp",
    en: "khach-hang/en/customer-book-key-numbers.webp",
    fi: "khach-hang/fi/asiakasrekisterin-tarkeimmat-luvut.webp",
    caption: { vi: "Sổ khách hàng: khách mới, tỉ lệ quay lại, chi tiêu trung bình", en: "Customer book: new customers, return rate, average spend", fi: "Asiakasrekisteri: uudet, palaavat, keskiostos" },
  },
  {
    vi: "san-pham-don-hang/danh-sach-san-pham-cua-salon.webp",
    en: "san-pham-don-hang/en/salon-product-list.webp",
    fi: "san-pham-don-hang/fi/salongin-tuotelista.webp",
    caption: { vi: "Quản lý sản phẩm và đơn hàng của cửa hàng online", en: "Products and orders of the online shop", fi: "Verkkokaupan tuotteet ja tilaukset" },
  },
  {
    vi: "doanh-thu-nhan-vien/doanh-thu-theo-nhan-vien-trong-ky.webp",
    en: "doanh-thu-nhan-vien/en/income-by-staff-member.webp",
    fi: "doanh-thu-nhan-vien/fi/tulot-tyontekijoittain.webp",
    caption: { vi: "Doanh thu theo từng nhân viên trong kỳ", en: "Income by staff member for the period", fi: "Tulot työntekijöittäin" },
  },
  {
    vi: "the-khach-quen/danh-sach-the-trong-muc-khach-hang.webp",
    en: "the-khach-quen/en/customers-list-search-cards.webp",
    fi: "the-khach-quen/fi/asiakkaat-korttien-haku.webp",
    caption: { vi: "Thẻ tích điểm khách quen có mã QR", en: "Loyalty cards with QR codes", fi: "Kanta-asiakaskortit QR-koodilla" },
  },
];

export function adminShots(locale: string) {
  const l: Lang = locale === "en" || locale === "fi" ? locale : "vi";
  return ADMIN_SHOTS.map((s) => ({ src: `/wiki/${s[l]}`, caption: s.caption[l] }));
}
