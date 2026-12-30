/** Texts for what follows an approval: the account made with the request, the email
 * saying the salon is ready, and the how-to email. `{salon}` is the salon's name. */
import type { Lang } from "@/lib/listings";

type Step = [title: string, text: string];
export interface WelcomeStrings {
  account: { title: string; text: string; password: string; hint: string; create: string; have: string; missing: string };
  ready: { subject: string; title: string; text: string; signIn: string; button: string; page: string };
  guide: { subject: string; title: string; text: string; signIn: Step; hours: Step; services: Step; staff: Step; bookings: Step; share: Step; dashboard: string; videos: string };
}

export const WELCOME: Record<Lang, WelcomeStrings> = {
  vi: {
    account: { title: "Tạo tài khoản và gửi đơn", text: "Bạn chọn một mật khẩu. Tài khoản này dùng để quản lý lịch hẹn khi đơn được duyệt.", password: "Mật khẩu", hint: "Ít nhất 8 ký tự.", create: "Tạo tài khoản và gửi đơn", have: "Email này đã có tài khoản VaraaAi. Khi đơn được duyệt, trang tiệm sẽ nằm trong tài khoản đó.", missing: "Tạo tài khoản để quản lý trang và nhận lịch hẹn." },
    ready: { subject: "{salon}: trang của tiệm đã được duyệt", title: "Trang tiệm đã thuộc về bạn", text: "VaraaAi đã duyệt đơn và gắn phần đặt lịch của bạn vào trang của {salon}.", signIn: "Đăng nhập bằng email", button: "Mở trang quản lý", page: "Xem trang tiệm" },
    guide: {
      subject: "Hướng dẫn nhận lịch hẹn cho {salon}", title: "Bắt đầu nhận lịch hẹn", text: "Làm theo các bước dưới đây, khách sẽ đặt được lịch ngay trên trang của {salon}.",
      signIn: ["Đăng nhập", "Dùng email này. Quên mật khẩu thì bấm “Quên mật khẩu” ở trang đăng nhập."],
      hours: ["Đặt giờ mở cửa", "Khách chỉ đặt được trong giờ này."],
      services: ["Thêm dịch vụ", "Ghi tên, giá và thời gian làm. Cần ít nhất một dịch vụ có giá thì phần đặt lịch mới hiện trên trang tiệm."],
      staff: ["Thêm nhân viên", "Thêm người làm và chọn dịch vụ của họ. Bạn làm một mình thì thêm chính bạn, vì chưa có ai thì khách không thấy giờ trống."],
      bookings: ["Xem lịch hẹn", "Lịch khách đặt và lịch bạn tự thêm đều nằm ở đây."],
      share: ["Hoàn thiện hồ sơ", "Thêm logo, ảnh bìa và cách liên hệ. Ở đây cũng có link đặt lịch để bạn gửi khách."],
      dashboard: "Mở trang quản lý", videos: "Xem video hướng dẫn",
    },
  },
  en: {
    account: { title: "Create your account and send the request", text: "Choose a password. You'll use this account to manage bookings once your request is approved.", password: "Password", hint: "At least 8 characters.", create: "Create account and send", have: "This email already has a VaraaAi account. Once approved, the salon's page will be in that account.", missing: "Create an account to manage the page and take bookings." },
    ready: { subject: "{salon}: your page is approved", title: "The salon's page is yours", text: "VaraaAi has approved your request and linked your booking page to {salon}.", signIn: "Sign in with", button: "Open the dashboard", page: "See the salon's page" },
    guide: {
      subject: "How to take bookings for {salon}", title: "Start taking bookings", text: "Follow these steps and customers can book on {salon}'s page.",
      signIn: ["Sign in", "Use this email address. If you've forgotten your password, you can reset it on the sign-in page."],
      hours: ["Set your opening hours", "Customers can only book within these hours."],
      services: ["Add your services", "Enter the name, price and duration. Booking shows on the salon's page once at least one service has a price."],
      staff: ["Add your staff", "Add each person and choose their services. If you work alone, add yourself: customers see no free times until someone is added."],
      bookings: ["See your bookings", "Online bookings and the ones you add yourself are all here."],
      share: ["Complete your profile", "Add a logo, cover photo and contact details. You'll also find a booking link to send to customers."],
      dashboard: "Open the dashboard", videos: "Watch the how-to videos",
    },
  },
  fi: {
    account: { title: "Luo tili ja lähetä pyyntö", text: "Valitse salasana. Hallitset varauksia tällä tilillä, kun pyyntösi on hyväksytty.", password: "Salasana", hint: "Vähintään 8 merkkiä.", create: "Luo tili ja lähetä", have: "Tällä sähköpostilla on jo VaraaAi-tili. Kun pyyntö hyväksytään, salongin sivu liitetään siihen.", missing: "Luo tili, niin voit hallita sivua ja ottaa varauksia vastaan." },
    ready: { subject: "{salon}: sivusi on hyväksytty", title: "Salongin sivu on nyt sinun", text: "VaraaAi on hyväksynyt pyyntösi ja liittänyt ajanvarauksesi sivuun {salon}.", signIn: "Kirjaudu osoitteella", button: "Avaa salongin hallinta", page: "Katso salongin sivu" },
    guide: {
      subject: "Näin otat varauksia vastaan: {salon}", title: "Aloita varausten vastaanotto", text: "Kun teet nämä vaiheet, asiakkaat voivat varata ajan suoraan sivulta {salon}.",
      signIn: ["Kirjaudu sisään", "Käytä tätä sähköpostiosoitetta. Jos unohdit salasanan, voit vaihtaa sen kirjautumissivulla."],
      hours: ["Aseta aukioloajat", "Asiakkaat voivat varata vain näille ajoille."],
      services: ["Lisää palvelut", "Kirjoita nimi, hinta ja kesto. Ajanvaraus näkyy salongin sivulla, kun vähintään yhdellä palvelulla on hinta."],
      staff: ["Lisää työntekijät", "Lisää tekijät ja valitse heidän palvelunsa. Jos työskentelet yksin, lisää itsesi: vapaita aikoja ei näy ennen kuin tekijä on lisätty."],
      bookings: ["Katso varaukset", "Täällä ovat sekä verkkovaraukset että itse lisäämäsi ajat."],
      share: ["Täydennä profiili", "Lisää logo, kansikuva ja yhteystiedot. Täältä löydät myös varauslinkin asiakkaille."],
      dashboard: "Avaa salongin hallinta", videos: "Katso ohjevideot",
    },
  },
  de: {
    account: { title: "Konto erstellen und Anfrage senden", text: "Wählen Sie ein Passwort. Mit diesem Konto verwalten Sie Ihre Termine, sobald die Anfrage angenommen ist.", password: "Passwort", hint: "Mindestens 8 Zeichen.", create: "Konto erstellen und senden", have: "Für diese E-Mail gibt es schon ein VaraaAi-Konto. Nach der Freigabe gehört die Salonseite zu diesem Konto.", missing: "Erstellen Sie ein Konto, um die Seite zu verwalten und Buchungen anzunehmen." },
    ready: { subject: "{salon}: Ihre Seite ist freigegeben", title: "Die Salonseite gehört jetzt Ihnen", text: "VaraaAi hat Ihre Anfrage angenommen und Ihre Terminbuchung mit der Seite von {salon} verknüpft.", signIn: "Anmelden mit", button: "Salonverwaltung öffnen", page: "Salonseite ansehen" },
    guide: {
      subject: "So nehmen Sie Buchungen für {salon} an", title: "Buchungen annehmen", text: "Nach diesen Schritten können Kunden direkt auf der Seite von {salon} buchen.",
      signIn: ["Anmelden", "Verwenden Sie diese E-Mail-Adresse. Ein vergessenes Passwort können Sie auf der Anmeldeseite zurücksetzen."],
      hours: ["Öffnungszeiten eintragen", "Kunden können nur innerhalb dieser Zeiten buchen."],
      services: ["Leistungen hinzufügen", "Tragen Sie Name, Preis und Dauer ein. Die Buchung erscheint auf der Salonseite, sobald mindestens eine Leistung einen Preis hat."],
      staff: ["Mitarbeiter hinzufügen", "Tragen Sie alle Personen und ihre Leistungen ein. Arbeiten Sie allein, tragen Sie sich selbst ein: Ohne Person sehen Kunden keine freien Zeiten."],
      bookings: ["Termine ansehen", "Hier stehen Online-Buchungen und Termine, die Sie selbst eintragen."],
      share: ["Profil vervollständigen", "Fügen Sie Logo, Titelbild und Kontaktdaten hinzu. Hier finden Sie auch den Buchungslink für Ihre Kunden."],
      dashboard: "Salonverwaltung öffnen", videos: "Anleitungsvideos ansehen",
    },
  },
  pl: {
    account: { title: "Utwórz konto i wyślij zgłoszenie", text: "Wybierz hasło. Na tym koncie będziesz zarządzać rezerwacjami, gdy przyjmiemy zgłoszenie.", password: "Hasło", hint: "Co najmniej 8 znaków.", create: "Utwórz konto i wyślij", have: "Ten e-mail ma już konto w VaraaAi. Po akceptacji strona salonu trafi na to konto.", missing: "Utwórz konto, aby zarządzać stroną i przyjmować rezerwacje." },
    ready: { subject: "{salon}: strona została przyznana", title: "Strona salonu należy do Ciebie", text: "VaraaAi przyjęło zgłoszenie i połączyło Twoje rezerwacje ze stroną {salon}.", signIn: "Zaloguj się adresem", button: "Otwórz panel salonu", page: "Zobacz stronę salonu" },
    guide: {
      subject: "Jak przyjmować rezerwacje: {salon}", title: "Zacznij przyjmować rezerwacje", text: "Po wykonaniu tych kroków klienci będą mogli rezerwować na stronie {salon}.",
      signIn: ["Zaloguj się", "Użyj tego adresu e-mail. Zapomniane hasło możesz zmienić na stronie logowania."],
      hours: ["Ustaw godziny otwarcia", "Klienci mogą rezerwować tylko w tych godzinach."],
      services: ["Dodaj usługi", "Wpisz nazwę, cenę i czas trwania. Rezerwacja pojawi się na stronie salonu, gdy co najmniej jedna usługa będzie miała cenę."],
      staff: ["Dodaj pracowników", "Dodaj osoby i wybierz ich usługi. Jeśli pracujesz solo, dodaj siebie: bez tego klienci nie zobaczą wolnych terminów."],
      bookings: ["Sprawdź rezerwacje", "Są tu rezerwacje online i te, które dodasz samodzielnie."],
      share: ["Uzupełnij profil", "Dodaj logo, zdjęcie w tle i dane kontaktowe. Znajdziesz tu też link do rezerwacji dla klientów."],
      dashboard: "Otwórz panel salonu", videos: "Obejrzyj filmy instruktażowe",
    },
  },
  cs: {
    account: { title: "Vytvořte si účet a odešlete žádost", text: "Zvolte si heslo. Po schválení žádosti budete přes tento účet spravovat rezervace.", password: "Heslo", hint: "Alespoň 8 znaků.", create: "Vytvořit účet a odeslat", have: "Tento e-mail už má účet na VaraaAi. Po schválení bude stránka salonu v tomto účtu.", missing: "Vytvořte si účet, abyste mohli spravovat stránku a přijímat rezervace." },
    ready: { subject: "{salon}: vaše stránka je schválena", title: "Stránka salonu je vaše", text: "VaraaAi schválilo vaši žádost a propojilo vaše rezervace se stránkou {salon}.", signIn: "Přihlaste se e-mailem", button: "Otevřít správu salonu", page: "Zobrazit stránku salonu" },
    guide: {
      subject: "Jak přijímat rezervace: {salon}", title: "Začněte přijímat rezervace", text: "Po těchto krocích se zákazníci mohou objednat přímo na stránce {salon}.",
      signIn: ["Přihlaste se", "Použijte tuto e-mailovou adresu. Zapomenuté heslo změníte na přihlašovací stránce."],
      hours: ["Nastavte otevírací dobu", "Zákazníci se mohou objednat jen v těchto hodinách."],
      services: ["Přidejte služby", "Vyplňte název, cenu a délku. Rezervace se na stránce salonu zobrazí, až bude mít cenu alespoň jedna služba."],
      staff: ["Přidejte zaměstnance", "Přidejte lidi a vyberte jejich služby. Pracujete-li sami, přidejte sebe: jinak zákazníci neuvidí volné termíny."],
      bookings: ["Podívejte se na rezervace", "Najdete tu online rezervace i ty, které přidáte sami."],
      share: ["Doplňte profil", "Přidejte logo, úvodní fotku a kontakty. Najdete tu i rezervační odkaz pro zákazníky."],
      dashboard: "Otevřít správu salonu", videos: "Přehrát video návody",
    },
  },
  th: {
    account: { title: "สร้างบัญชีและส่งคำขอ", text: "ตั้งรหัสผ่านของคุณ เมื่อคำขอผ่านแล้ว คุณจะใช้บัญชีนี้จัดการการจอง", password: "รหัสผ่าน", hint: "อย่างน้อย 8 ตัวอักษร", create: "สร้างบัญชีและส่ง", have: "อีเมลนี้มีบัญชี VaraaAi อยู่แล้ว เมื่อคำขอผ่าน หน้าร้านจะอยู่ในบัญชีนั้น", missing: "สร้างบัญชีเพื่อจัดการหน้าร้านและรับจอง" },
    ready: { subject: "{salon}: หน้าร้านของคุณผ่านการอนุมัติแล้ว", title: "หน้าร้านเป็นของคุณแล้ว", text: "VaraaAi อนุมัติคำขอและเชื่อมระบบจองของคุณกับหน้าของ {salon} แล้ว", signIn: "เข้าสู่ระบบด้วย", button: "เปิดหน้าจัดการร้าน", page: "ดูหน้าร้าน" },
    guide: {
      subject: "วิธีรับจองสำหรับ {salon}", title: "เริ่มรับจอง", text: "ทำตามขั้นตอนนี้ แล้วลูกค้าจะจองได้ในหน้าของ {salon}",
      signIn: ["เข้าสู่ระบบ", "ใช้อีเมลนี้ หากลืมรหัสผ่าน ตั้งใหม่ได้ที่หน้าเข้าสู่ระบบ"],
      hours: ["ตั้งเวลาเปิดทำการ", "ลูกค้าจองได้เฉพาะในเวลานี้"],
      services: ["เพิ่มบริการ", "ใส่ชื่อ ราคา และระยะเวลา ระบบจองจะแสดงในหน้าร้านเมื่อมีบริการที่มีราคาอย่างน้อยหนึ่งรายการ"],
      staff: ["เพิ่มพนักงาน", "เพิ่มแต่ละคนและเลือกบริการที่ทำ หากทำงานคนเดียวให้เพิ่มตัวเอง ถ้ายังไม่มีใคร ลูกค้าจะไม่เห็นเวลาว่าง"],
      bookings: ["ดูการจอง", "การจองออนไลน์และรายการที่คุณเพิ่มเองอยู่ที่นี่ทั้งหมด"],
      share: ["เติมข้อมูลร้านให้ครบ", "เพิ่มโลโก้ ภาพปก และช่องทางติดต่อ ที่นี่มีลิงก์จองสำหรับส่งให้ลูกค้าด้วย"],
      dashboard: "เปิดหน้าจัดการร้าน", videos: "ดูวิดีโอสอนใช้งาน",
    },
  },
  ja: {
    account: { title: "アカウントを作成して申請を送信", text: "パスワードを設定してください。承認後、このアカウントで予約を管理します。", password: "パスワード", hint: "8文字以上", create: "アカウントを作成して送信", have: "このメールアドレスにはVaraaAiのアカウントがあります。承認後、サロンのページはそのアカウントに追加されます。", missing: "アカウントを作成すると、ページの管理と予約の受付ができます。" },
    ready: { subject: "{salon}:ページの申請が承認されました", title: "サロンのページを管理できます", text: "申請を承認し、予約機能を{salon}のページと連携しました。", signIn: "ログイン用メールアドレス:", button: "管理画面を開く", page: "サロンのページを見る" },
    guide: {
      subject: "{salon}の予約受付の始め方", title: "予約の受付を始める", text: "次の手順を終えると、お客様が{salon}のページから予約できるようになります。",
      signIn: ["ログインする", "このメールアドレスをお使いください。パスワードを忘れた場合は、ログイン画面から再設定できます。"],
      hours: ["営業時間を設定する", "お客様はこの時間内だけ予約できます。"],
      services: ["メニューを追加する", "名前、料金、所要時間を入力します。料金のあるメニューが1つ以上あると、予約機能がサロンのページに表示されます。"],
      staff: ["スタッフを追加する", "スタッフと担当メニューを追加します。お一人の場合はご自身を追加してください。追加するまで空き時間は表示されません。"],
      bookings: ["予約を確認する", "オンライン予約と、ご自身で追加した予約がすべて表示されます。"],
      share: ["プロフィールを完成させる", "ロゴ、カバー写真、連絡先を追加します。お客様に送る予約リンクもここにあります。"],
      dashboard: "管理画面を開く", videos: "使い方の動画を見る",
    },
  },
};
