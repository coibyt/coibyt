/** Sector pages of VaraaAi Life (life.varaaai.com/<slug>), in vi/en/fi. */
import type { LifeLocale, LifeSectorKey } from "./strings";

export const SECTOR_SLUG: Record<LifeSectorKey, string> = {
  dining: "restaurants",
  courts: "courts",
  petHotel: "pet-hotels",
  classes: "classes",
  atHome: "at-home",
};

export function sectorForSlug(slug: string): LifeSectorKey | null {
  const hit = (Object.keys(SECTOR_SLUG) as LifeSectorKey[]).find((k) => SECTOR_SLUG[k] === slug);
  return hit ?? null;
}

export type SectorPage = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  accent: string;
  intro: string;
  book: [string, string][];
  steps: [string, string][];
  biz: string[];
  faq: [string, string][];
};

type Sectors = Record<LifeSectorKey, SectorPage>;

const vi: Sectors = {
  dining: {
    metaTitle: "Đặt bàn nhà hàng online theo số người · VaraaAi Life",
    metaDescription: "Chọn ngày, giờ và số người, nhà hàng giữ bàn cho bạn. Đặt bàn nhà hàng, quán cà phê và quán bar trên VaraaAi Life.",
    title: "Đặt bàn nhà hàng",
    accent: "theo số người, đúng giờ",
    intro: "Chọn ngày, giờ và số người. Nhà hàng biết trước bạn đến mấy người và giữ bàn cho bạn.",
    book: [
      ["Bàn cho nhóm nhỏ", "Từ 1 đến 8 người, chọn giờ còn trống."],
      ["Tiệc và nhóm đông", "Gửi yêu cầu cho nhóm lớn, nhà hàng xác nhận lại."],
      ["Ghi chú đặc biệt", "Sinh nhật, ghế trẻ em, dị ứng thức ăn."],
    ],
    steps: [
      ["Chọn nhà hàng", "Xem món, giá và vị trí trên bản đồ."],
      ["Chọn số người và giờ", "Chỉ hiện những giờ còn đủ chỗ cho nhóm của bạn."],
      ["Nhận xác nhận", "Email xác nhận ngay và nhắc lịch trước giờ đến."],
    ],
    biz: [
      "Giới hạn số khách cho mỗi khung giờ",
      "Tự đặt thời gian giữ bàn cho mỗi lượt khách",
      "Danh sách khách đặt bàn theo ngày",
      "Nhắc lịch tự động, giảm bàn bị bỏ trống",
    ],
    faq: [
      ["Khách có mất phí đặt bàn không?", "Không. Khách đặt bàn trên VaraaAi Life miễn phí."],
      ["Tôi đổi số người được không?", "Được, bạn đổi trong tài khoản nếu nhà hàng còn chỗ."],
      ["Khi nào đặt bàn được?", "Ngành nhà hàng đang mở dần. Nhà hàng đăng ký sớm sẽ lên trước."],
    ],
  },
  courts: {
    metaTitle: "Đặt sân cầu lông, tennis, pickleball và phòng họp theo giờ · VaraaAi Life",
    metaDescription: "Xem sân hoặc phòng nào còn trống và đặt theo giờ. Cầu lông, tennis, pickleball, padel, phòng họp trên VaraaAi Life.",
    title: "Đặt sân và phòng",
    accent: "theo giờ, chọn đúng chỗ",
    intro: "Xem sân cầu lông, sân tennis, pickleball hay phòng họp nào còn trống, rồi đặt theo giờ.",
    book: [
      ["Sân thể thao", "Cầu lông, tennis, pickleball, padel, bóng đá mini."],
      ["Phòng họp và studio", "Phòng họp, phòng thu, phòng tập theo giờ."],
      ["Chọn đúng sân", "Thích sân số 2? Chọn sân cụ thể khi đặt."],
    ],
    steps: [
      ["Chọn địa điểm", "Xem giá theo giờ và tiện ích."],
      ["Chọn sân và giờ", "Lịch hiện riêng từng sân, ô trống là đặt được."],
      ["Đến chơi", "Email xác nhận và nhắc trước giờ."],
    ],
    biz: [
      "Lịch riêng cho từng sân hoặc phòng",
      "Đặt theo khung 30, 60 hoặc 90 phút",
      "Không bao giờ bị đặt trùng sân",
      "Nhắc lịch tự động cho khách",
    ],
    faq: [
      ["Tôi đặt nhiều giờ liền được không?", "Được, chọn giờ bắt đầu và thời lượng."],
      ["Hủy sân thế nào?", "Hủy trong tài khoản VaraaAi, theo quy định hủy của từng nơi."],
      ["Khi nào đặt sân được?", "Ngành sân và phòng đang mở dần. Nơi đăng ký sớm sẽ lên trước."],
    ],
  },
  petHotel: {
    metaTitle: "Khách sạn thú cưng: gửi chó mèo theo ngày · VaraaAi Life",
    metaDescription: "Chọn ngày gửi và ngày đón, biết ngay còn chỗ và tổng giá. Đặt chỗ gửi chó mèo trên VaraaAi Life.",
    title: "Gửi thú cưng",
    accent: "theo ngày, biết ngay còn chỗ",
    intro: "Chọn ngày gửi và ngày đón. Bạn thấy ngay còn chỗ cho bé không và tổng giá cho cả kỳ gửi.",
    book: [
      ["Lưu trú qua đêm", "Chó, mèo ở lại nhiều ngày khi bạn đi xa."],
      ["Trông theo ngày", "Gửi buổi sáng, đón buổi chiều."],
      ["Thông tin của bé", "Ghi chú giống, cân nặng, thức ăn và thuốc."],
    ],
    steps: [
      ["Chọn nơi gửi", "Xem loại phòng và giá mỗi đêm."],
      ["Chọn ngày gửi và ngày đón", "Chỉ hiện những ngày còn chỗ."],
      ["Nhận xác nhận", "Biết tổng giá trước khi đặt."],
    ],
    biz: [
      "Quản lý chuồng, phòng theo từng đêm",
      "Giá theo đêm, tự tính tổng",
      "Lịch nhận và trả thú cưng mỗi ngày",
      "Ghi chú chăm sóc cho từng bé",
    ],
    faq: [
      ["Tôi gửi nhiều bé cùng lúc được không?", "Được, ghi rõ trong ghi chú, nơi gửi sẽ xác nhận."],
      ["Có cần tiêm phòng không?", "Tùy từng nơi. Yêu cầu hiện rõ trước khi bạn đặt."],
      ["Khi nào đặt được?", "Ngành khách sạn thú cưng đang mở dần. Nơi đăng ký sớm sẽ lên trước."],
    ],
  },
  classes: {
    metaTitle: "Đặt chỗ lớp Yoga, Zumba, Pilates và workshop · VaraaAi Life",
    metaDescription: "Xem lịch lớp, số chỗ còn lại và giữ chỗ cho mình. Yoga, Zumba, Pilates và workshop trên VaraaAi Life.",
    title: "Đặt chỗ lớp nhóm",
    accent: "biết còn bao nhiêu chỗ",
    intro: "Yoga, Zumba, Pilates hay workshop gốm. Xem lịch lớp, số chỗ còn lại và giữ chỗ cho mình.",
    book: [
      ["Lớp thể dục", "Yoga, Zumba, Pilates, spinning."],
      ["Workshop", "Gốm, làm nến, vẽ, nấu ăn."],
      ["Danh sách chờ", "Lớp đầy? Vào danh sách chờ, có chỗ là được báo."],
    ],
    steps: [
      ["Chọn lớp", "Xem lịch theo tuần và người dạy."],
      ["Giữ chỗ", "Thấy ngay lớp còn mấy chỗ."],
      ["Đến lớp", "Nhắc lịch trước giờ học."],
    ],
    biz: [
      "Giới hạn số người cho mỗi buổi",
      "Danh sách học viên theo buổi",
      "Danh sách chờ tự động",
      "Nhắc lịch, giảm người bỏ buổi",
    ],
    faq: [
      ["Tôi đặt thêm chỗ cho bạn được không?", "Được, chọn số chỗ khi đặt nếu lớp còn đủ."],
      ["Lớp đầy thì sao?", "Vào danh sách chờ. Có người hủy, bạn được báo ngay."],
      ["Khi nào đặt được?", "Lớp nhóm đang mở dần. Nơi đăng ký sớm sẽ lên trước."],
    ],
  },
  atHome: {
    metaTitle: "Đặt dịch vụ tại nhà: dọn nhà, sửa chữa, nail, massage · VaraaAi Life",
    metaDescription: "Nhập địa chỉ, chọn giờ, người làm đến tận nơi. Đặt dọn nhà, sửa chữa và làm đẹp tại nhà trên VaraaAi Life.",
    title: "Dịch vụ tại nhà",
    accent: "người làm đến tận nơi",
    intro: "Dọn nhà, sửa chữa, nail hay massage tại nhà. Nhập địa chỉ, chọn giờ, người làm đến đúng hẹn.",
    book: [
      ["Dọn dẹp", "Dọn định kỳ, tổng vệ sinh, dọn sau khi chuyển nhà."],
      ["Sửa chữa", "Điện, nước, lắp đồ nội thất."],
      ["Làm đẹp tại nhà", "Nail, massage, trang điểm tại nhà."],
    ],
    steps: [
      ["Nhập địa chỉ", "Chỉ hiện những nơi phục vụ khu vực của bạn."],
      ["Chọn dịch vụ và giờ", "Thời gian di chuyển đã được tính sẵn."],
      ["Người làm đến", "Email xác nhận và nhắc lịch."],
    ],
    biz: [
      "Khu vực phục vụ theo quận hoặc mã bưu điện",
      "Tự tính thời gian di chuyển giữa các lịch",
      "Địa chỉ khách hiện rõ trên lịch hẹn",
      "Nhắc lịch tự động",
    ],
    faq: [
      ["Địa chỉ của tôi có an toàn không?", "Chỉ nơi bạn đặt mới thấy địa chỉ của bạn."],
      ["Nhà tôi ngoài khu vực phục vụ thì sao?", "Nơi đó sẽ không hiện khi bạn tìm, để tránh đặt nhầm."],
      ["Khi nào đặt được?", "Dịch vụ tại nhà đang mở dần. Nơi đăng ký sớm sẽ lên trước."],
    ],
  },
};

const en: Sectors = {
  dining: {
    metaTitle: "Book a restaurant table online by party size · VaraaAi Life",
    metaDescription: "Pick the date, time and party size, and the restaurant holds your table. Book restaurants, cafés and bars on VaraaAi Life.",
    title: "Book a table",
    accent: "for your party, on time",
    intro: "Pick the date, time and party size. The restaurant knows how many are coming and keeps your table.",
    book: [
      ["Tables for small groups", "1 to 8 guests, at any free time."],
      ["Parties and large groups", "Send a request for a big group and the restaurant confirms."],
      ["Special notes", "Birthdays, high chairs, food allergies."],
    ],
    steps: [
      ["Choose a restaurant", "See dishes, prices and the location on the map."],
      ["Pick party size and time", "Only times with room for your group are shown."],
      ["Get confirmed", "Instant email confirmation and a reminder before you go."],
    ],
    biz: [
      "Guest limits for each time slot",
      "Set how long each table is held",
      "Daily list of reservations",
      "Automatic reminders that cut empty tables",
    ],
    faq: [
      ["Do guests pay to book?", "No. Booking a table on VaraaAi Life is free for guests."],
      ["Can I change the party size?", "Yes, in your account, if the restaurant has room."],
      ["When can I book?", "Restaurants are opening step by step. Those that join early go live first."],
    ],
  },
  courts: {
    metaTitle: "Book badminton, tennis, padel courts and meeting rooms by the hour · VaraaAi Life",
    metaDescription: "See which court or room is free and book by the hour. Badminton, tennis, pickleball, padel and meeting rooms on VaraaAi Life.",
    title: "Book courts and rooms",
    accent: "by the hour, the exact one you want",
    intro: "See which badminton or tennis court, padel court or meeting room is free, then book it by the hour.",
    book: [
      ["Sports courts", "Badminton, tennis, pickleball, padel, five-a-side."],
      ["Meeting rooms and studios", "Meeting rooms, recording and practice rooms by the hour."],
      ["The exact court", "Prefer court 2? Choose it when you book."],
    ],
    steps: [
      ["Choose a venue", "See hourly prices and facilities."],
      ["Pick court and time", "Each court has its own calendar; empty slots are free."],
      ["Play", "Email confirmation and a reminder before you start."],
    ],
    biz: [
      "A calendar for each court or room",
      "Bookings in 30, 60 or 90 minute slots",
      "No double bookings, ever",
      "Automatic reminders for customers",
    ],
    faq: [
      ["Can I book several hours in a row?", "Yes, pick a start time and a duration."],
      ["How do I cancel?", "In your VaraaAi account, following each venue's cancellation policy."],
      ["When can I book?", "Courts and rooms are opening step by step. Venues that join early go live first."],
    ],
  },
  petHotel: {
    metaTitle: "Pet hotels: book dog and cat boarding by date · VaraaAi Life",
    metaDescription: "Choose drop-off and pick-up dates and see free places and the total price instantly. Book pet boarding on VaraaAi Life.",
    title: "Pet boarding",
    accent: "by date, free places shown instantly",
    intro: "Choose the drop-off and pick-up dates. You see right away if there is room for your pet and what the whole stay costs.",
    book: [
      ["Overnight stays", "Dogs and cats stay while you travel."],
      ["Day care", "Drop off in the morning, pick up in the afternoon."],
      ["About your pet", "Notes on breed, weight, food and medicine."],
    ],
    steps: [
      ["Choose a pet hotel", "See room types and the price per night."],
      ["Pick drop-off and pick-up dates", "Only dates with free places are shown."],
      ["Get confirmed", "See the total price before you book."],
    ],
    biz: [
      "Kennels and rooms managed night by night",
      "Price per night, totals calculated for you",
      "Daily list of arrivals and departures",
      "Care notes for every pet",
    ],
    faq: [
      ["Can I board several pets at once?", "Yes, add a note and the pet hotel confirms."],
      ["Are vaccinations required?", "It depends on the place. Requirements are shown before you book."],
      ["When can I book?", "Pet hotels are opening step by step. Those that join early go live first."],
    ],
  },
  classes: {
    metaTitle: "Book Yoga, Zumba, Pilates classes and workshops · VaraaAi Life",
    metaDescription: "See the class schedule and places left, and save your spot. Yoga, Zumba, Pilates and workshops on VaraaAi Life.",
    title: "Book group classes",
    accent: "see how many places are left",
    intro: "Yoga, Zumba, Pilates or a pottery workshop. See the schedule and places left, and save your spot.",
    book: [
      ["Fitness classes", "Yoga, Zumba, Pilates, spinning."],
      ["Workshops", "Pottery, candle making, painting, cooking."],
      ["Waitlist", "Class full? Join the waitlist and hear when a place opens."],
    ],
    steps: [
      ["Choose a class", "See the weekly schedule and instructors."],
      ["Save your spot", "See instantly how many places are left."],
      ["Join the class", "A reminder before it starts."],
    ],
    biz: [
      "A place limit for every session",
      "Attendee list per session",
      "Automatic waitlist",
      "Reminders that cut no-shows",
    ],
    faq: [
      ["Can I book a spot for a friend?", "Yes, choose the number of places if the class has room."],
      ["What if the class is full?", "Join the waitlist. If someone cancels, you hear right away."],
      ["When can I book?", "Group classes are opening step by step. Studios that join early go live first."],
    ],
  },
  atHome: {
    metaTitle: "Book at-home services: cleaning, repairs, nails, massage · VaraaAi Life",
    metaDescription: "Enter your address, pick a time and the pro comes to you. Book cleaning, repairs and beauty at home on VaraaAi Life.",
    title: "At-home services",
    accent: "the pro comes to you",
    intro: "Cleaning, repairs, nails or massage at home. Enter your address, pick a time, and the pro arrives on time.",
    book: [
      ["Cleaning", "Regular cleaning, deep cleaning, move-out cleaning."],
      ["Repairs", "Electrical, plumbing, furniture assembly."],
      ["Beauty at home", "Nails, massage and make-up at home."],
    ],
    steps: [
      ["Enter your address", "Only pros who serve your area are shown."],
      ["Pick a service and time", "Travel time is already counted in."],
      ["The pro arrives", "Email confirmation and a reminder."],
    ],
    biz: [
      "Service area by district or postcode",
      "Travel time between bookings calculated for you",
      "The customer's address on every booking",
      "Automatic reminders",
    ],
    faq: [
      ["Is my address safe?", "Only the business you book can see it."],
      ["What if I live outside the area?", "That business won't show up in your search, so you can't book by mistake."],
      ["When can I book?", "At-home services are opening step by step. Businesses that join early go live first."],
    ],
  },
};

const fi: Sectors = {
  dining: {
    metaTitle: "Varaa ravintolapöytä netissä henkilömäärän mukaan · VaraaAi Life",
    metaDescription: "Valitse päivä, aika ja henkilömäärä, ja ravintola pitää pöydän sinulle. Varaa ravintolat, kahvilat ja baarit VaraaAi Lifessa.",
    title: "Varaa pöytä",
    accent: "seurueellesi, oikeaan aikaan",
    intro: "Valitse päivä, aika ja henkilömäärä. Ravintola tietää, montako teitä tulee, ja pitää pöydän valmiina.",
    book: [
      ["Pöydät pienille seurueille", "1–8 henkeä, mihin tahansa vapaaseen aikaan."],
      ["Juhlat ja isot ryhmät", "Lähetä pyyntö isolle ryhmälle, ravintola vahvistaa."],
      ["Erityistoiveet", "Syntymäpäivät, syöttötuolit, ruoka-allergiat."],
    ],
    steps: [
      ["Valitse ravintola", "Näe annokset, hinnat ja sijainti kartalla."],
      ["Valitse henkilömäärä ja aika", "Näet vain ajat, joihin seurueesi mahtuu."],
      ["Saat vahvistuksen", "Vahvistus sähköpostiin heti ja muistutus ennen tuloa."],
    ],
    biz: [
      "Asiakasrajat jokaiselle aikavälille",
      "Päätä itse, kauanko pöytä on varattuna",
      "Päivän varauslista",
      "Automaattiset muistutukset vähentävät tyhjiä pöytiä",
    ],
    faq: [
      ["Maksaako varaus asiakkaalle?", "Ei. Pöydän varaaminen VaraaAi Lifessa on asiakkaille ilmaista."],
      ["Voinko muuttaa henkilömäärää?", "Kyllä, tililläsi, jos ravintolassa on tilaa."],
      ["Milloin voin varata?", "Ravintoloita avataan vähitellen. Ajoissa liittyneet avautuvat ensin."],
    ],
  },
  courts: {
    metaTitle: "Varaa sulkapallo-, tennis- ja padelkenttä tai kokoustila tunneittain · VaraaAi Life",
    metaDescription: "Näe vapaat kentät ja tilat ja varaa tunneittain. Sulkapallo, tennis, pickleball, padel ja kokoustilat VaraaAi Lifessa.",
    title: "Varaa kenttä tai tila",
    accent: "tunneittain, juuri se jonka haluat",
    intro: "Näe, mikä sulkapallo-, tennis- tai padelkenttä tai kokoustila on vapaana, ja varaa se tunneittain.",
    book: [
      ["Urheilukentät", "Sulkapallo, tennis, pickleball, padel, futsal."],
      ["Kokoustilat ja studiot", "Kokoustilat, äänitys- ja harjoitustilat tunneittain."],
      ["Juuri oikea kenttä", "Haluatko kentän 2? Valitse se varatessa."],
    ],
    steps: [
      ["Valitse paikka", "Näe tuntihinnat ja palvelut."],
      ["Valitse kenttä ja aika", "Jokaisella kentällä on oma kalenteri, tyhjät ajat ovat vapaita."],
      ["Pelaa", "Vahvistus sähköpostiin ja muistutus ennen alkua."],
    ],
    biz: [
      "Oma kalenteri jokaiselle kentälle tai tilalle",
      "Varaukset 30, 60 tai 90 minuutin jaksoissa",
      "Ei koskaan päällekkäisiä varauksia",
      "Automaattiset muistutukset asiakkaille",
    ],
    faq: [
      ["Voinko varata useamman tunnin peräkkäin?", "Kyllä, valitse alkuaika ja kesto."],
      ["Miten peruutan?", "VaraaAi-tililläsi, paikan peruutusehtojen mukaan."],
      ["Milloin voin varata?", "Kenttiä ja tiloja avataan vähitellen. Ajoissa liittyneet avautuvat ensin."],
    ],
  },
  petHotel: {
    metaTitle: "Lemmikkihoitolat: varaa koiran ja kissan hoito päivien mukaan · VaraaAi Life",
    metaDescription: "Valitse tuonti- ja hakupäivä ja näe vapaat paikat ja kokonaishinta heti. Varaa lemmikkihoito VaraaAi Lifessa.",
    title: "Lemmikkihoito",
    accent: "päivien mukaan, vapaat paikat heti",
    intro: "Valitse tuonti- ja hakupäivä. Näet heti, onko lemmikillesi tilaa ja mitä koko hoitojakso maksaa.",
    book: [
      ["Yöhoito", "Koira tai kissa hoidossa matkasi ajan."],
      ["Päivähoito", "Tuo aamulla, hae iltapäivällä."],
      ["Lemmikkisi tiedot", "Rotu, paino, ruoka ja lääkkeet lisätietoihin."],
    ],
    steps: [
      ["Valitse hoitola", "Näe huonetyypit ja hinta per yö."],
      ["Valitse tuonti- ja hakupäivä", "Näet vain päivät, joina on tilaa."],
      ["Saat vahvistuksen", "Näet kokonaishinnan ennen varausta."],
    ],
    biz: [
      "Hoitopaikat ja huoneet yö kerrallaan",
      "Hinta per yö, kokonaissumma lasketaan puolestasi",
      "Päivän tuonnit ja haut listana",
      "Hoito-ohjeet jokaiselle lemmikille",
    ],
    faq: [
      ["Voinko tuoda useamman lemmikin?", "Kyllä, kerro lisätiedoissa, niin hoitola vahvistaa."],
      ["Vaaditaanko rokotukset?", "Riippuu paikasta. Vaatimukset näkyvät ennen varausta."],
      ["Milloin voin varata?", "Lemmikkihoitoloita avataan vähitellen. Ajoissa liittyneet avautuvat ensin."],
    ],
  },
  classes: {
    metaTitle: "Varaa jooga-, zumba- ja pilatestunnit sekä työpajat · VaraaAi Life",
    metaDescription: "Näe tuntien aikataulu ja vapaat paikat ja varaa omasi. Jooga, zumba, pilates ja työpajat VaraaAi Lifessa.",
    title: "Varaa ryhmätunti",
    accent: "näet montako paikkaa on jäljellä",
    intro: "Jooga, zumba, pilates tai keramiikkapaja. Näe aikataulu ja vapaat paikat ja varaa omasi.",
    book: [
      ["Liikuntatunnit", "Jooga, zumba, pilates, spinning."],
      ["Työpajat", "Keramiikka, kynttilät, maalaus, ruoanlaitto."],
      ["Jonotuslista", "Tunti täynnä? Liity jonoon ja saat viestin, kun paikka vapautuu."],
    ],
    steps: [
      ["Valitse tunti", "Näe viikon aikataulu ja ohjaajat."],
      ["Varaa paikkasi", "Näet heti, montako paikkaa on jäljellä."],
      ["Tule tunnille", "Muistutus ennen alkua."],
    ],
    biz: [
      "Paikkaraja jokaiselle tunnille",
      "Osallistujalista tunneittain",
      "Automaattinen jonotuslista",
      "Muistutukset vähentävät poisjääntejä",
    ],
    faq: [
      ["Voinko varata paikan myös ystävälle?", "Kyllä, valitse paikkojen määrä, jos tunnilla on tilaa."],
      ["Entä jos tunti on täynnä?", "Liity jonotuslistalle. Jos joku peruu, saat tiedon heti."],
      ["Milloin voin varata?", "Ryhmätunteja avataan vähitellen. Ajoissa liittyneet avautuvat ensin."],
    ],
  },
  atHome: {
    metaTitle: "Varaa kotipalvelut: siivous, korjaukset, kynnet, hieronta · VaraaAi Life",
    metaDescription: "Anna osoitteesi, valitse aika, ja tekijä tulee luoksesi. Varaa siivous, korjaukset ja kauneuspalvelut kotiin VaraaAi Lifessa.",
    title: "Kotipalvelut",
    accent: "tekijä tulee luoksesi",
    intro: "Siivous, korjaukset, kynnet tai hieronta kotona. Anna osoitteesi, valitse aika, ja tekijä saapuu ajallaan.",
    book: [
      ["Siivous", "Ylläpitosiivous, suursiivous, muuttosiivous."],
      ["Korjaukset", "Sähkö, putkityöt, huonekalujen kokoaminen."],
      ["Kauneus kotona", "Kynnet, hieronta ja meikki kotona."],
    ],
    steps: [
      ["Anna osoitteesi", "Näet vain tekijät, jotka palvelevat aluettasi."],
      ["Valitse palvelu ja aika", "Matka-aika on jo laskettu mukaan."],
      ["Tekijä saapuu", "Vahvistus ja muistutus sähköpostiin."],
    ],
    biz: [
      "Palvelualue kaupunginosan tai postinumeron mukaan",
      "Matka-aika varausten välillä lasketaan puolestasi",
      "Asiakkaan osoite näkyy jokaisessa varauksessa",
      "Automaattiset muistutukset",
    ],
    faq: [
      ["Onko osoitteeni turvassa?", "Vain yritys, jolta varaat, näkee sen."],
      ["Entä jos asun alueen ulkopuolella?", "Yritys ei näy hauissasi, joten et voi varata vahingossa."],
      ["Milloin voin varata?", "Kotipalveluja avataan vähitellen. Ajoissa liittyneet avautuvat ensin."],
    ],
  },
};

export function sectorPage(locale: LifeLocale, key: LifeSectorKey): SectorPage {
  return (locale === "vi" ? vi : locale === "fi" ? fi : en)[key];
}
