// Texts of the "before you go", booking message and reminder blocks of a directory salon.
import type { Lang } from "./index";
import type { StopKind } from "./visit";

export interface VisitStrings {
  title: string;
  hours: string;
  open: string;
  shut: string;
  closed: string;
  parkingFree: string;
  parkingNear: string;
  pay: (x: string) => string;
  noCash: string;
  walkIn: string;
  gift: string;
  stepFree: string;
  langs: (x: string) => string;
  source: (date: string) => string;
  way: string;
  stop: Record<StopKind, string>;
  walk: (min: number) => string;
  wayNote: string;
  priceChange: string;
  msgTitle: string;
  msgHint: (language: string) => string;
  service: string;
  day: string;
  time: string;
  yourName: string;
  message: string;
  copy: string;
  copied: string;
  copyOpen: (app: string) => string;
  sms: string;
  msgNote: string;
  remindTitle: string;
  remindHint: string;
  weeks: (n: number) => string;
  addCalendar: string;
  google: string;
  remindEvent: (salon: string) => string;
  compare: string;
  compareHint: string;
  from: string;
  noPrice: string;
  up: (was: string, now: string) => string;
  down: (was: string, now: string) => string;
  sinceSaved: string;
}

export const VISIT: Record<Lang, VisitStrings> = {
  vi: {
    title: "Trước khi bạn đến", hours: "Giờ mở cửa", open: "Đang mở cửa", shut: "Đang đóng cửa", closed: "Nghỉ",
    parkingFree: "Có chỗ đậu xe miễn phí", parkingNear: "Có chỗ đậu xe gần tiệm", pay: (x) => `Nhận ${x}`, noCash: "Không nhận tiền mặt", walkIn: "Nhận khách không hẹn trước", gift: "Có bán thẻ quà tặng", stepFree: "Lối vào không bậc thềm", langs: (x) => `Phục vụ bằng ${x}`,
    source: (d) => `Theo website của tiệm, đọc ngày ${d}. Ngày lễ có thể khác, bạn nên hỏi lại tiệm.`,
    way: "Đường đến", stop: { metro: "Ga metro", train: "Ga tàu", tram: "Trạm tàu điện", bus: "Trạm xe buýt", park: "Bãi đậu xe" }, walk: (n) => `khoảng ${n} phút đi bộ`, wayNote: "Thời gian ước tính từ khoảng cách trên bản đồ.",
    priceChange: "Giá đã đổi",
    msgTitle: "Soạn tin nhắn đặt lịch", msgHint: (x) => `Chọn dịch vụ và giờ, tin nhắn được viết sẵn bằng ${x}. Bạn tự gửi cho tiệm.`, service: "Dịch vụ", day: "Ngày", time: "Giờ", yourName: "Tên của bạn", message: "Tin nhắn", copy: "Chép tin nhắn", copied: "Đã chép", copyOpen: (a) => `Chép và mở ${a}`, sms: "Gửi SMS", msgNote: "Đây mới là lời hỏi. Lịch chỉ chắc chắn khi tiệm trả lời đồng ý.",
    remindTitle: "Nhắc tôi làm lại", remindHint: "Chọn sau bao lâu, lời nhắc được thêm vào lịch trên điện thoại của bạn.", weeks: (n) => `${n} tuần`, addCalendar: "Thêm vào lịch", google: "Google Lịch", remindEvent: (s) => `Đặt lịch lại tại ${s}`,
    compare: "So sánh các tiệm đã lưu", compareHint: "Giá thấp nhất của từng dịch vụ.", from: "từ", noPrice: "chưa có giá", up: (a, b) => `Giá tăng: ${a} → ${b}`, down: (a, b) => `Giá giảm: ${a} → ${b}`, sinceSaved: "so với lúc bạn lưu",
  },
  en: {
    title: "Before you go", hours: "Opening hours", open: "Open now", shut: "Closed now", closed: "Closed",
    parkingFree: "Free parking", parkingNear: "Parking near the salon", pay: (x) => `Accepts ${x}`, noCash: "No cash", walkIn: "Walk-ins welcome", gift: "Sells gift cards", stepFree: "Step-free access", langs: (x) => `Service in ${x}`,
    source: (d) => `From the salon's website, read on ${d}. Holidays can differ, so check with the salon.`,
    way: "Getting there", stop: { metro: "Metro station", train: "Train station", tram: "Tram stop", bus: "Bus stop", park: "Car park" }, walk: (n) => `about ${n} min walk`, wayNote: "Times are estimated from the distance on the map.",
    priceChange: "Price changes",
    msgTitle: "Write a booking message", msgHint: (x) => `Choose a service and a time, and the message is written for you in ${x}. You send it to the salon yourself.`, service: "Service", day: "Day", time: "Time", yourName: "Your name", message: "Message", copy: "Copy message", copied: "Copied", copyOpen: (a) => `Copy and open ${a}`, sms: "Send SMS", msgNote: "This is only a request. The booking is certain once the salon has said yes.",
    remindTitle: "Remind me to book again", remindHint: "Choose how long, and the reminder goes into the calendar on your phone.", weeks: (n) => `${n} weeks`, addCalendar: "Add to calendar", google: "Google Calendar", remindEvent: (s) => `Book again at ${s}`,
    compare: "Compare saved salons", compareHint: "The lowest price of each service.", from: "from", noPrice: "no price yet", up: (a, b) => `Price up: ${a} → ${b}`, down: (a, b) => `Price down: ${a} → ${b}`, sinceSaved: "since you saved it",
  },
  fi: {
    title: "Ennen käyntiä", hours: "Aukioloajat", open: "Avoinna nyt", shut: "Suljettu nyt", closed: "Suljettu",
    parkingFree: "Ilmainen pysäköinti", parkingNear: "Pysäköinti salongin lähellä", pay: (x) => `Maksutapoja: ${x}`, noCash: "Ei käteistä", walkIn: "Myös ilman ajanvarausta", gift: "Lahjakortteja myynnissä", stepFree: "Esteetön kulku", langs: (x) => `Palvelukieliä: ${x}`,
    source: (d) => `Salongin verkkosivuilta, luettu ${d}. Pyhinä ajat voivat poiketa, joten varmista salongista.`,
    way: "Näin pääset perille", stop: { metro: "Metroasema", train: "Juna-asema", tram: "Raitiovaunupysäkki", bus: "Bussipysäkki", park: "Pysäköintialue" }, walk: (n) => `noin ${n} min kävellen`, wayNote: "Ajat on arvioitu kartan etäisyydestä.",
    priceChange: "Hinnat muuttuneet",
    msgTitle: "Kirjoita varausviesti", msgHint: (x) => `Valitse palvelu ja aika, niin viesti kirjoitetaan valmiiksi. Viestin kieli: ${x}. Lähetät sen salongille itse.`, service: "Palvelu", day: "Päivä", time: "Kellonaika", yourName: "Nimesi", message: "Viesti", copy: "Kopioi viesti", copied: "Kopioitu", copyOpen: (a) => `Kopioi ja avaa ${a}`, sms: "Lähetä tekstiviesti", msgNote: "Tämä on vasta kysely. Aika on varma, kun salonki on vahvistanut sen.",
    remindTitle: "Muistuta varaamaan uudelleen", remindHint: "Valitse aika, niin muistutus lisätään puhelimesi kalenteriin.", weeks: (n) => `${n} viikkoa`, addCalendar: "Lisää kalenteriin", google: "Google Kalenteri", remindEvent: (s) => `Varaa uusi aika: ${s}`,
    compare: "Vertaa tallennettuja salonkeja", compareHint: "Kunkin palvelun edullisin hinta.", from: "alk.", noPrice: "ei hintaa", up: (a, b) => `Hinta noussut: ${a} → ${b}`, down: (a, b) => `Hinta laskenut: ${a} → ${b}`, sinceSaved: "tallennuksesi jälkeen",
  },
  de: {
    title: "Vor Ihrem Besuch", hours: "Öffnungszeiten", open: "Jetzt geöffnet", shut: "Jetzt geschlossen", closed: "Geschlossen",
    parkingFree: "Kostenlose Parkplätze", parkingNear: "Parkplätze in der Nähe", pay: (x) => `Akzeptiert ${x}`, noCash: "Keine Barzahlung", walkIn: "Auch ohne Termin", gift: "Gutscheine erhältlich", stepFree: "Stufenloser Zugang", langs: (x) => `Sprachen: ${x}`,
    source: (d) => `Von der Website des Salons, gelesen am ${d}. An Feiertagen kann es abweichen, bitte fragen Sie im Salon nach.`,
    way: "Anfahrt", stop: { metro: "U-Bahn-Station", train: "Bahnhof", tram: "Straßenbahnhaltestelle", bus: "Bushaltestelle", park: "Parkplatz" }, walk: (n) => `etwa ${n} Min. zu Fuß`, wayNote: "Die Zeiten sind aus der Entfernung auf der Karte geschätzt.",
    priceChange: "Geänderte Preise",
    msgTitle: "Terminanfrage schreiben", msgHint: (x) => `Wählen Sie Leistung und Zeit, die Nachricht wird fertig geschrieben. Sprache: ${x}. Sie senden sie selbst an den Salon.`, service: "Leistung", day: "Tag", time: "Uhrzeit", yourName: "Ihr Name", message: "Nachricht", copy: "Nachricht kopieren", copied: "Kopiert", copyOpen: (a) => `Kopieren und ${a} öffnen`, sms: "SMS senden", msgNote: "Das ist nur eine Anfrage. Der Termin steht erst, wenn der Salon zugesagt hat.",
    remindTitle: "An den nächsten Termin erinnern", remindHint: "Wählen Sie den Abstand, die Erinnerung kommt in den Kalender Ihres Handys.", weeks: (n) => `${n} Wochen`, addCalendar: "In den Kalender", google: "Google Kalender", remindEvent: (s) => `Neuen Termin buchen: ${s}`,
    compare: "Gemerkte Salons vergleichen", compareHint: "Der niedrigste Preis jeder Leistung.", from: "ab", noPrice: "kein Preis", up: (a, b) => `Preis gestiegen: ${a} → ${b}`, down: (a, b) => `Preis gesunken: ${a} → ${b}`, sinceSaved: "seit Sie ihn gemerkt haben",
  },
  pl: {
    title: "Przed wizytą", hours: "Godziny otwarcia", open: "Teraz otwarte", shut: "Teraz zamknięte", closed: "Zamknięte",
    parkingFree: "Bezpłatny parking", parkingNear: "Parking w pobliżu salonu", pay: (x) => `Przyjmuje ${x}`, noCash: "Bez gotówki", walkIn: "Także bez umawiania", gift: "Karty podarunkowe", stepFree: "Wejście bez schodów", langs: (x) => `Obsługa w językach: ${x}`,
    source: (d) => `Ze strony salonu, odczytano ${d}. W święta może być inaczej, więc zapytaj w salonie.`,
    way: "Dojazd", stop: { metro: "Stacja metra", train: "Stacja kolejowa", tram: "Przystanek tramwajowy", bus: "Przystanek autobusowy", park: "Parking" }, walk: (n) => `około ${n} min pieszo`, wayNote: "Czas oszacowano na podstawie odległości na mapie.",
    priceChange: "Zmiany cen",
    msgTitle: "Napisz wiadomość z prośbą o wizytę", msgHint: (x) => `Wybierz usługę i termin, a wiadomość napisze się sama. Język: ${x}. Do salonu wysyłasz ją samodzielnie.`, service: "Usługa", day: "Dzień", time: "Godzina", yourName: "Twoje imię", message: "Wiadomość", copy: "Kopiuj wiadomość", copied: "Skopiowano", copyOpen: (a) => `Kopiuj i otwórz ${a}`, sms: "Wyślij SMS", msgNote: "To tylko zapytanie. Wizyta jest pewna, gdy salon ją potwierdzi.",
    remindTitle: "Przypomnij o kolejnej wizycie", remindHint: "Wybierz odstęp, a przypomnienie trafi do kalendarza w telefonie.", weeks: (n) => (n < 5 ? `${n} tygodnie` : `${n} tygodni`), addCalendar: "Dodaj do kalendarza", google: "Kalendarz Google", remindEvent: (s) => `Umów kolejną wizytę: ${s}`,
    compare: "Porównaj zapisane salony", compareHint: "Najniższa cena każdej usługi.", from: "od", noPrice: "brak ceny", up: (a, b) => `Cena wzrosła: ${a} → ${b}`, down: (a, b) => `Cena spadła: ${a} → ${b}`, sinceSaved: "od czasu zapisania",
  },
  cs: {
    title: "Před návštěvou", hours: "Otevírací doba", open: "Právě otevřeno", shut: "Právě zavřeno", closed: "Zavřeno",
    parkingFree: "Parkování zdarma", parkingNear: "Parkování poblíž salonu", pay: (x) => `Přijímá ${x}`, noCash: "Bez hotovosti", walkIn: "I bez objednání", gift: "Dárkové poukazy", stepFree: "Bezbariérový vstup", langs: (x) => `Domluvíte se: ${x}`,
    source: (d) => `Z webu salonu, načteno ${d}. O svátcích se může lišit, ověřte si to v salonu.`,
    way: "Jak se tam dostanete", stop: { metro: "Stanice metra", train: "Vlaková stanice", tram: "Zastávka tramvaje", bus: "Zastávka autobusu", park: "Parkoviště" }, walk: (n) => `asi ${n} min pěšky`, wayNote: "Časy jsou odhadnuté podle vzdálenosti na mapě.",
    priceChange: "Změny cen",
    msgTitle: "Napsat zprávu s objednávkou", msgHint: (x) => `Vyberte službu a čas a zpráva se napíše sama. Jazyk: ${x}. Salonu ji pošlete vy.`, service: "Služba", day: "Den", time: "Čas", yourName: "Vaše jméno", message: "Zpráva", copy: "Kopírovat zprávu", copied: "Zkopírováno", copyOpen: (a) => `Kopírovat a otevřít ${a}`, sms: "Poslat SMS", msgNote: "Je to jen dotaz. Termín platí, až ho salon potvrdí.",
    remindTitle: "Připomenout další návštěvu", remindHint: "Vyberte odstup a připomínka se uloží do kalendáře v telefonu.", weeks: (n) => (n < 5 ? `${n} týdny` : `${n} týdnů`), addCalendar: "Přidat do kalendáře", google: "Kalendář Google", remindEvent: (s) => `Znovu se objednat: ${s}`,
    compare: "Porovnat uložené salony", compareHint: "Nejnižší cena každé služby.", from: "od", noPrice: "cena chybí", up: (a, b) => `Cena vzrostla: ${a} → ${b}`, down: (a, b) => `Cena klesla: ${a} → ${b}`, sinceSaved: "od uložení",
  },
  th: {
    title: "ก่อนไปที่ร้าน", hours: "เวลาเปิดทำการ", open: "เปิดอยู่ตอนนี้", shut: "ปิดอยู่ตอนนี้", closed: "ปิด",
    parkingFree: "จอดรถฟรี", parkingNear: "มีที่จอดรถใกล้ร้าน", pay: (x) => `รับ ${x}`, noCash: "ไม่รับเงินสด", walkIn: "ไม่ต้องจองก็เข้าได้", gift: "มีบัตรของขวัญ", stepFree: "ทางเข้าไม่มีขั้นบันได", langs: (x) => `ให้บริการเป็นภาษา ${x}`,
    source: (d) => `จากเว็บไซต์ของร้าน อ่านเมื่อ ${d} วันหยุดอาจต่างไป กรุณาสอบถามร้าน`,
    way: "การเดินทาง", stop: { metro: "สถานีรถไฟฟ้า", train: "สถานีรถไฟ", tram: "ป้ายรถราง", bus: "ป้ายรถเมล์", park: "ที่จอดรถ" }, walk: (n) => `เดินประมาณ ${n} นาที`, wayNote: "เวลาโดยประมาณจากระยะทางบนแผนที่",
    priceChange: "ราคาที่เปลี่ยน",
    msgTitle: "เขียนข้อความจองคิว", msgHint: (x) => `เลือกบริการและเวลา ระบบจะเขียนข้อความให้เป็นภาษา${x} แล้วคุณส่งให้ร้านเอง`, service: "บริการ", day: "วัน", time: "เวลา", yourName: "ชื่อของคุณ", message: "ข้อความ", copy: "คัดลอกข้อความ", copied: "คัดลอกแล้ว", copyOpen: (a) => `คัดลอกแล้วเปิด ${a}`, sms: "ส่ง SMS", msgNote: "นี่เป็นเพียงการสอบถาม คิวจะแน่นอนเมื่อร้านตอบตกลง",
    remindTitle: "เตือนให้จองอีกครั้ง", remindHint: "เลือกระยะเวลา แล้วเพิ่มการเตือนลงในปฏิทินบนมือถือของคุณ", weeks: (n) => `${n} สัปดาห์`, addCalendar: "เพิ่มลงปฏิทิน", google: "Google ปฏิทิน", remindEvent: (s) => `จองคิวอีกครั้งที่ ${s}`,
    compare: "เปรียบเทียบร้านที่บันทึกไว้", compareHint: "ราคาต่ำสุดของแต่ละบริการ", from: "เริ่มต้น", noPrice: "ยังไม่มีราคา", up: (a, b) => `ราคาขึ้น: ${a} → ${b}`, down: (a, b) => `ราคาลง: ${a} → ${b}`, sinceSaved: "ตั้งแต่ที่คุณบันทึก",
  },
  ja: {
    title: "ご来店の前に", hours: "営業時間", open: "営業中", shut: "営業時間外", closed: "定休日",
    parkingFree: "無料駐車場あり", parkingNear: "近くに駐車場あり", pay: (x) => `${x}が使えます`, noCash: "現金不可", walkIn: "予約なしでも可", gift: "ギフトカードあり", stepFree: "段差のない入口", langs: (x) => `対応言語:${x}`,
    source: (d) => `サロンの公式サイトの情報です(${d}確認)。祝日は異なる場合がありますので、サロンにご確認ください。`,
    way: "アクセス", stop: { metro: "地下鉄駅", train: "駅", tram: "路面電車の停留所", bus: "バス停", park: "駐車場" }, walk: (n) => `徒歩約${n}分`, wayNote: "時間は地図上の距離から計算した目安です。",
    priceChange: "料金の変更",
    msgTitle: "予約メッセージを作成", msgHint: (x) => `メニューと日時を選ぶと、${x}のメッセージができます。送信はご自身でお願いします。`, service: "メニュー", day: "日付", time: "時間", yourName: "お名前", message: "メッセージ", copy: "メッセージをコピー", copied: "コピーしました", copyOpen: (a) => `コピーして${a}を開く`, sms: "SMSを送る", msgNote: "これは予約のお問い合わせです。サロンの返事をもって予約が確定します。",
    remindTitle: "次の予約をリマインド", remindHint: "時期を選ぶと、スマートフォンのカレンダーに登録できます。", weeks: (n) => `${n}週間後`, addCalendar: "カレンダーに追加", google: "Googleカレンダー", remindEvent: (s) => `${s}を予約する`,
    compare: "保存したサロンを比較", compareHint: "各メニューの最安料金です。", from: "最安", noPrice: "料金情報なし", up: (a, b) => `値上がり:${a} → ${b}`, down: (a, b) => `値下がり:${a} → ${b}`, sinceSaved: "保存時との比較",
  },
};

/** The booking message, in the salon's language. */
export const MESSAGE: Record<Lang, (x: { salon: string; service: string; day: string; time: string; name: string }) => string> = {
  vi: (x) => `Chào ${x.salon}, tôi muốn đặt lịch ${x.service} vào ${x.day} lúc ${x.time}. Tiệm còn chỗ không ạ?${x.name ? ` Tôi tên là ${x.name}.` : ""} Cảm ơn!`,
  en: (x) => `Hello ${x.salon}, I'd like to book: ${x.service}. Is ${x.day} at ${x.time} available?${x.name ? ` My name is ${x.name}.` : ""} Thank you!`,
  fi: (x) => `Hei ${x.salon}! Haluaisin varata ajan: ${x.service}. Sopisiko ${x.day} klo ${x.time.replace(":", ".")}?${x.name ? ` Nimeni on ${x.name}.` : ""} Kiitos!`,
  de: (x) => `Hallo ${x.salon}, ich möchte gern einen Termin vereinbaren: ${x.service}. Ist am ${x.day} um ${x.time} Uhr etwas frei?${x.name ? ` Mein Name ist ${x.name}.` : ""} Vielen Dank!`,
  pl: (x) => `Dzień dobry, chcę umówić wizytę w ${x.salon}. Usługa: ${x.service}. Czy pasuje termin: ${x.day}, godz. ${x.time}?${x.name ? ` Mam na imię ${x.name}.` : ""} Dziękuję!`,
  cs: (x) => `Dobrý den, chci se objednat do ${x.salon}. Služba: ${x.service}. Hodí se termín ${x.day} v ${x.time}?${x.name ? ` Jmenuji se ${x.name}.` : ""} Děkuji!`,
  th: (x) => `สวัสดี ${x.salon} ต้องการจองคิว: ${x.service} วันที่ ${x.day} เวลา ${x.time} น. ว่างไหม${x.name ? ` ชื่อ ${x.name}` : ""} ขอบคุณ`,
  ja: (x) => `${x.salon}様 ${x.service}の予約をお願いしたいのですが、${x.day} ${x.time}は空いていますか。${x.name ? `名前は${x.name}です。` : ""}よろしくお願いいたします。`,
};
