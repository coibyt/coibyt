/** Every text of "Nhận trang này" (src/lib/claims), in the languages of the salon directory. */
import type { Lang } from "@/lib/listings";

type Mail = { subject: string; title: string; text: string; button: string };

export interface ClaimStrings {
  form: {
    title: string;
    intro: string;
    steps: [string, string, string];
    taken: string;
    name: string;
    role: string;
    roles: { OWNER: string; MANAGER: string; AGENT: string };
    email: string;
    emailHint: (domain: string) => string;
    emailHintAny: string;
    phone: string;
    note: string;
    noteHint: string;
    proof: string;
    proofHint: string;
    remove: string;
    privacy: string;
    send: string;
    sentTitle: string;
    sentText: (email: string) => string;
    badFile: string;
    tooMany: string;
    failed: string;
    back: string;
  };
  status: {
    title: string;
    code: string;
    confirmTitle: string;
    confirmText: string;
    confirm: string;
    pendingTitle: string;
    pendingText: string;
    askedTitle: string;
    reply: string;
    sendReply: string;
    rejectedTitle: string;
    rejectedText: string;
    revokedTitle: string;
    revokedText: string;
    approvedTitle: string;
    approvedText: string;
    failed: string;
    view: string;
  };
  link: {
    title: string;
    text: string;
    signIn: string;
    open: string;
    openText: string;
    signedInAs: (email: string) => string;
    choose: string;
    waiting: string;
    link: string;
    linkedTo: (name: string) => string;
    ready: string;
    notReady: string;
    missing: { address: string; hours: string; services: string };
    dashboard: string;
    unlink: string;
    taken: string;
  };
  page: {
    badge: string;
    onVaraaai: string;
    book: string;
    services: string;
    all: string;
    minutes: (n: number) => string;
    dispute: string;
  };
  mail: { confirm: Mail; asked: Mail; approved: Mail; rejected: Mail; revoked: Mail; conflict: Mail };
}

/** `{salon}` in the mail texts is the salon's name in the directory. */
export const CLAIM: Record<Lang, ClaimStrings> = {
  vi: {
    form: {
      title: "Nhận trang của tiệm",
      intro: "Dành cho chủ tiệm và người quản lý. Miễn phí.",
      steps: ["Gửi thông tin và xác nhận email", "VaraaAi kiểm tra bạn đúng là người của tiệm", "Gắn gian hàng của bạn để nhận lịch hẹn trên trang này"],
      taken: "Trang này đã có chủ tiệm xác nhận. Nếu bạn mới là chủ tiệm, hãy gửi thông tin, chúng tôi sẽ kiểm tra lại.",
      name: "Họ và tên",
      role: "Bạn là",
      roles: { OWNER: "Chủ tiệm", MANAGER: "Quản lý", AGENT: "Người được chủ ủy quyền" },
      email: "Email",
      emailHint: (d) => `Nếu có, hãy dùng email đuôi @${d}. Đơn sẽ được duyệt nhanh hơn.`,
      emailHintAny: "Chúng tôi gửi đường link xác nhận tới email này.",
      phone: "Số điện thoại",
      note: "Lời nhắn (không bắt buộc)",
      noteHint: "Ví dụ: giờ nào gọi cho bạn thì tiện.",
      proof: "Giấy đăng ký kinh doanh (không bắt buộc)",
      proofHint: "Ảnh hoặc PDF, tối đa 4 MB. Chỉ người duyệt xem được, và sẽ bị xóa khi duyệt xong.",
      remove: "Bỏ tệp",
      privacy: "Tên, email và số điện thoại chỉ dùng để kiểm tra và liên hệ về trang này, không hiện công khai. Đơn bị từ chối được xóa sau 90 ngày.",
      send: "Gửi đơn",
      sentTitle: "Hãy mở email để xác nhận",
      sentText: (e) => `Chúng tôi đã gửi đường link tới ${e}. Bấm vào đó thì đơn mới được chuyển đi. Nếu không thấy, hãy xem thư mục Spam.`,
      badFile: "Không dùng được tệp này. Hãy chọn ảnh hoặc PDF dưới 4 MB.",
      tooMany: "Bạn đã gửi nhiều lần. Hãy thử lại sau.",
      failed: "Chưa gửi được. Hãy thử lại.",
      back: "Quay lại trang tiệm",
    },
    status: {
      title: "Đơn nhận trang",
      code: "Mã đơn",
      confirmTitle: "Xác nhận email của bạn",
      confirmText: "Bấm nút dưới đây để chuyển đơn tới VaraaAi.",
      confirm: "Xác nhận và gửi đơn",
      pendingTitle: "Đơn đang chờ duyệt",
      pendingText: "Chúng tôi có thể gọi vào số điện thoại công khai của tiệm để kiểm tra và hỏi mã đơn. Kết quả sẽ được gửi qua email.",
      askedTitle: "VaraaAi cần hỏi thêm",
      reply: "Trả lời của bạn",
      sendReply: "Gửi trả lời",
      rejectedTitle: "Đơn chưa được duyệt",
      rejectedText: "Nếu có thêm giấy tờ chứng minh, bạn có thể gửi đơn mới.",
      revokedTitle: "Quyền quản lý trang đã được gỡ",
      revokedText: "Nếu bạn thấy đây là nhầm lẫn, hãy liên hệ phần Hỗ trợ.",
      approvedTitle: "Bạn đã được xác nhận là người của tiệm",
      approvedText: "Hãy giữ email có đường link này. Bạn dùng nó để quay lại trang quản lý.",
      failed: "Chưa lưu được. Hãy thử lại.",
      view: "Xem trang tiệm",
    },
    link: {
      title: "Gắn gian hàng VaraaAi",
      text: "Dịch vụ, giá và nút đặt lịch của gian hàng sẽ hiện trên trang này.",
      signIn: "Đăng nhập",
      open: "Mở gian hàng miễn phí",
      openText: "Chưa có gian hàng? Hãy mở một gian hàng, rồi quay lại đây bằng đường link trong email.",
      signedInAs: (e) => `Đang đăng nhập: ${e}`,
      choose: "Chọn gian hàng của tiệm này",
      waiting: "Gian hàng của bạn chưa được kích hoạt. Hãy xác minh email đăng ký, rồi mở lại trang này.",
      link: "Gắn vào trang",
      linkedTo: (n) => `Đã gắn: ${n}`,
      ready: "Gian hàng đã đủ thông tin. Trang tiệm sẽ đổi trong vòng một giờ.",
      notReady: "Gian hàng sẽ hiện trên trang tiệm khi bạn điền thêm:",
      missing: { address: "Địa chỉ", hours: "Giờ mở cửa", services: "Ít nhất một dịch vụ có giá" },
      dashboard: "Mở trang quản lý gian hàng",
      unlink: "Bỏ gắn",
      taken: "Gian hàng này đã gắn vào trang của một tiệm khác.",
    },
    page: {
      badge: "Chủ tiệm đã xác nhận",
      onVaraaai: "Tiệm nhận lịch hẹn trực tiếp qua VaraaAi.",
      book: "Đặt lịch",
      services: "Dịch vụ và giá",
      all: "Xem tất cả dịch vụ",
      minutes: (n) => `${n} phút`,
      dispute: "Bạn mới là chủ tiệm này? Hãy báo cho chúng tôi",
    },
    mail: {
      confirm: { subject: "Xác nhận đơn nhận trang {salon}", title: "Xác nhận email của bạn", text: "Có người dùng email này để xin nhận trang của {salon} trên VaraaAi. Nếu đó là bạn, hãy bấm nút dưới đây để gửi đơn. Nếu không phải, hãy bỏ qua email này.", button: "Mở đơn của tôi" },
      asked: { subject: "VaraaAi cần hỏi thêm về {salon}", title: "Chúng tôi cần hỏi thêm", text: "Về đơn nhận trang {salon}:", button: "Trả lời" },
      approved: { subject: "Đơn nhận trang {salon} đã được duyệt", title: "Đơn đã được duyệt", text: "Bạn đã được xác nhận là người của {salon}. Bước tiếp theo là gắn gian hàng VaraaAi để nhận lịch hẹn ngay trên trang. Hãy giữ email này để quay lại trang quản lý.", button: "Gắn gian hàng" },
      rejected: { subject: "Đơn nhận trang {salon} chưa được duyệt", title: "Đơn chưa được duyệt", text: "Chúng tôi chưa xác minh được bạn là người của {salon}.", button: "Xem đơn" },
      revoked: { subject: "Quyền quản lý trang {salon} đã được gỡ", title: "Quyền quản lý đã được gỡ", text: "Bạn không còn quản lý trang của {salon} trên VaraaAi.", button: "Xem chi tiết" },
      conflict: { subject: "Có người khác xin nhận trang {salon}", title: "Có người khác xin nhận trang", text: "Một người khác vừa xin nhận trang của {salon}. Chưa có gì thay đổi. Chúng tôi sẽ kiểm tra và có thể liên hệ với bạn.", button: "Xem trang của tôi" },
    },
  },
  en: {
    form: {
      title: "Claim your salon's page",
      intro: "For salon owners and managers. Free of charge.",
      steps: ["Send your details and confirm your email", "VaraaAi checks that you belong to the salon", "Link your VaraaAi salon and take bookings on this page"],
      taken: "This page already has a confirmed owner. If you are the real owner, send your details and we'll check again.",
      name: "Full name",
      role: "You are",
      roles: { OWNER: "The owner", MANAGER: "The manager", AGENT: "Authorised by the owner" },
      email: "Email",
      emailHint: (d) => `Use an address ending in @${d} if you have one. It makes the check quicker.`,
      emailHintAny: "We'll send a confirmation link to this address.",
      phone: "Phone number",
      note: "Message (optional)",
      noteHint: "For example, a good time to call you.",
      proof: "Business registration document (optional)",
      proofHint: "A photo or PDF, up to 4 MB. Only our reviewers see it, and it's deleted once we've decided.",
      remove: "Remove file",
      privacy: "We use your name, email and phone number only to check your request and contact you about this page. They are never shown publicly. Rejected requests are deleted after 90 days.",
      send: "Send request",
      sentTitle: "Check your email to confirm",
      sentText: (e) => `We've sent a link to ${e}. Your request reaches us only after you open it. If you can't see the email, check your spam folder.`,
      badFile: "This file can't be used. Choose a photo or PDF under 4 MB.",
      tooMany: "You've sent several requests. Please try again later.",
      failed: "Your request wasn't sent. Please try again.",
      back: "Back to the salon's page",
    },
    status: {
      title: "Page request",
      code: "Request code",
      confirmTitle: "Confirm your email",
      confirmText: "Press the button below to send your request to VaraaAi.",
      confirm: "Confirm and send",
      pendingTitle: "We're checking your request",
      pendingText: "We may call the salon's public phone number and ask for the request code. We'll email you the result.",
      askedTitle: "We need to ask you something",
      reply: "Your answer",
      sendReply: "Send answer",
      rejectedTitle: "Your request wasn't approved",
      rejectedText: "If you have more proof, you can send a new request.",
      revokedTitle: "Your access to this page has been removed",
      revokedText: "If you think this is a mistake, contact Support.",
      approvedTitle: "You're confirmed as part of the salon",
      approvedText: "Keep the email with this link. You'll need it to come back to this page.",
      failed: "That wasn't saved. Please try again.",
      view: "See the salon's page",
    },
    link: {
      title: "Link your VaraaAi salon",
      text: "Its services, prices and booking button will show on this page.",
      signIn: "Sign in",
      open: "Open a free VaraaAi salon",
      openText: "No VaraaAi salon yet? Open one, then come back here with the link in your email.",
      signedInAs: (e) => `Signed in as ${e}`,
      choose: "Choose this salon's VaraaAi page",
      waiting: "Your VaraaAi salon isn't active yet. Confirm the email you signed up with, then open this page again.",
      link: "Link to this page",
      linkedTo: (n) => `Linked: ${n}`,
      ready: "Your salon has everything it needs. The page will change within an hour.",
      notReady: "Your salon will show on the page once you've added:",
      missing: { address: "Address", hours: "Opening hours", services: "At least one service with a price" },
      dashboard: "Open your salon dashboard",
      unlink: "Unlink",
      taken: "This VaraaAi salon is already linked to another salon's page.",
    },
    page: {
      badge: "Confirmed by the owner",
      onVaraaai: "This salon takes bookings directly through VaraaAi.",
      book: "Book now",
      services: "Services and prices",
      all: "See all services",
      minutes: (n) => `${n} min`,
      dispute: "Are you the real owner? Let us know",
    },
    mail: {
      confirm: { subject: "Confirm your request for {salon}'s page", title: "Confirm your email", text: "Someone used this address to ask for {salon}'s page on VaraaAi. If it was you, press the button below to send the request. If not, ignore this email.", button: "Open my request" },
      asked: { subject: "A question about {salon}", title: "We need to ask you something", text: "About your request for {salon}'s page:", button: "Answer" },
      approved: { subject: "Your request for {salon}'s page is approved", title: "Your request is approved", text: "You're confirmed as part of {salon}. Next, link your VaraaAi salon to take bookings right on the page. Keep this email so you can come back.", button: "Link my salon" },
      rejected: { subject: "Your request for {salon}'s page wasn't approved", title: "Your request wasn't approved", text: "We couldn't confirm that you belong to {salon}.", button: "See my request" },
      revoked: { subject: "Your access to {salon}'s page has been removed", title: "Your access has been removed", text: "You no longer manage {salon}'s page on VaraaAi.", button: "See details" },
      conflict: { subject: "Someone else has asked for {salon}'s page", title: "Someone else has asked for your page", text: "Another person has asked for {salon}'s page. Nothing has changed. We'll check the request and may contact you.", button: "Open my page" },
    },
  },
  fi: {
    form: {
      title: "Ota salonkisi sivu haltuun",
      intro: "Salongin omistajille ja esihenkilöille. Maksuton.",
      steps: ["Lähetä tietosi ja vahvista sähköpostisi", "VaraaAi tarkistaa, että kuulut salonkiin", "Liitä VaraaAi-salonkisi ja ota varauksia vastaan tällä sivulla"],
      taken: "Tällä sivulla on jo vahvistettu omistaja. Jos olet salongin oikea omistaja, lähetä tietosi, niin tarkistamme asian uudelleen.",
      name: "Koko nimi",
      role: "Olet",
      roles: { OWNER: "Omistaja", MANAGER: "Esihenkilö", AGENT: "Omistajan valtuuttama" },
      email: "Sähköposti",
      emailHint: (d) => `Käytä @${d}-osoitetta, jos sinulla on sellainen. Se nopeuttaa tarkistusta.`,
      emailHintAny: "Lähetämme vahvistuslinkin tähän osoitteeseen.",
      phone: "Puhelinnumero",
      note: "Viesti (vapaaehtoinen)",
      noteHint: "Esimerkiksi milloin sinulle sopii soittaa.",
      proof: "Kaupparekisteriote tai vastaava (vapaaehtoinen)",
      proofHint: "Kuva tai PDF, enintään 4 Mt. Vain tarkistajat näkevät sen, ja se poistetaan päätöksen jälkeen.",
      remove: "Poista tiedosto",
      privacy: "Käytämme nimeäsi, sähköpostiasi ja puhelinnumeroasi vain pyynnön tarkistamiseen ja yhteydenpitoon tästä sivusta. Niitä ei näytetä julkisesti. Hylätyt pyynnöt poistetaan 90 päivän kuluttua.",
      send: "Lähetä pyyntö",
      sentTitle: "Vahvista pyyntö sähköpostistasi",
      sentText: (e) => `Lähetimme linkin osoitteeseen ${e}. Saamme pyyntösi vasta, kun avaat linkin. Jos viestiä ei näy, katso roskapostikansio.`,
      badFile: "Tiedostoa ei voi käyttää. Valitse alle 4 Mt:n kuva tai PDF.",
      tooMany: "Olet lähettänyt useita pyyntöjä. Yritä myöhemmin uudelleen.",
      failed: "Pyyntöä ei voitu lähettää. Yritä uudelleen.",
      back: "Takaisin salongin sivulle",
    },
    status: {
      title: "Sivun hallintapyyntö",
      code: "Pyynnön koodi",
      confirmTitle: "Vahvista sähköpostisi",
      confirmText: "Lähetä pyyntö VaraaAille painamalla alla olevaa painiketta.",
      confirm: "Vahvista ja lähetä",
      pendingTitle: "Tarkistamme pyyntöäsi",
      pendingText: "Voimme soittaa salongin julkiseen numeroon ja kysyä pyynnön koodia. Ilmoitamme tuloksen sähköpostitse.",
      askedTitle: "Tarvitsemme lisätietoja",
      reply: "Vastauksesi",
      sendReply: "Lähetä vastaus",
      rejectedTitle: "Pyyntöäsi ei hyväksytty",
      rejectedText: "Jos sinulla on lisää todisteita, voit lähettää uuden pyynnön.",
      revokedTitle: "Oikeutesi hallita sivua on poistettu",
      revokedText: "Jos tämä on mielestäsi virhe, ota yhteyttä tukeen.",
      approvedTitle: "Sinut on vahvistettu salongin edustajaksi",
      approvedText: "Säilytä sähköposti, jossa tämä linkki on. Tarvitset sitä, kun palaat tälle sivulle.",
      failed: "Tallennus ei onnistunut. Yritä uudelleen.",
      view: "Katso salongin sivu",
    },
    link: {
      title: "Liitä VaraaAi-salonkisi",
      text: "Sen palvelut, hinnat ja varauspainike näkyvät tällä sivulla.",
      signIn: "Kirjaudu sisään",
      open: "Avaa maksuton VaraaAi-salonki",
      openText: "Eikö sinulla ole vielä VaraaAi-salonkia? Avaa sellainen ja palaa tänne sähköpostin linkistä.",
      signedInAs: (e) => `Kirjautunut: ${e}`,
      choose: "Valitse tämän salongin VaraaAi-sivu",
      waiting: "VaraaAi-salonkisi ei ole vielä käytössä. Vahvista rekisteröitymisosoitteesi ja avaa tämä sivu uudelleen.",
      link: "Liitä sivuun",
      linkedTo: (n) => `Liitetty: ${n}`,
      ready: "Salongissasi on kaikki tarvittava. Sivu muuttuu tunnin kuluessa.",
      notReady: "Salonkisi näkyy sivulla, kun olet lisännyt:",
      missing: { address: "Osoite", hours: "Aukioloajat", services: "Vähintään yksi hinnoiteltu palvelu" },
      dashboard: "Avaa salongin hallinta",
      unlink: "Poista liitos",
      taken: "Tämä VaraaAi-salonki on jo liitetty toisen salongin sivuun.",
    },
    page: {
      badge: "Omistajan vahvistama",
      onVaraaai: "Salonki ottaa varauksia suoraan VaraaAin kautta.",
      book: "Varaa aika",
      services: "Palvelut ja hinnat",
      all: "Katso kaikki palvelut",
      minutes: (n) => `${n} min`,
      dispute: "Oletko salongin oikea omistaja? Ilmoita meille",
    },
    mail: {
      confirm: { subject: "Vahvista pyyntösi: {salon}", title: "Vahvista sähköpostisi", text: "Tällä osoitteella on pyydetty oikeutta hallita VaraaAi-sivua {salon}. Jos pyyntö on sinun, lähetä se alla olevalla painikkeella. Muussa tapauksessa voit ohittaa viestin.", button: "Avaa pyyntöni" },
      asked: { subject: "Kysymys salongista {salon}", title: "Tarvitsemme lisätietoja", text: "Pyyntösi koskee salonkia {salon}:", button: "Vastaa" },
      approved: { subject: "Pyyntösi on hyväksytty: {salon}", title: "Pyyntösi on hyväksytty", text: "Sinut on vahvistettu salongin {salon} edustajaksi. Liitä seuraavaksi VaraaAi-salonkisi, niin saat varauksia suoraan sivulta. Säilytä tämä viesti, jotta voit palata sivulle.", button: "Liitä salonkini" },
      rejected: { subject: "Pyyntöäsi ei hyväksytty: {salon}", title: "Pyyntöäsi ei hyväksytty", text: "Emme voineet vahvistaa, että kuulut salonkiin {salon}.", button: "Katso pyyntö" },
      revoked: { subject: "Oikeutesi on poistettu: {salon}", title: "Oikeutesi on poistettu", text: "Et enää hallitse VaraaAi-sivua {salon}.", button: "Katso tiedot" },
      conflict: { subject: "Toinen henkilö pyytää sivua {salon}", title: "Toinen henkilö pyytää sivuasi", text: "Toinen henkilö on pyytänyt oikeutta hallita sivua {salon}. Mikään ei ole muuttunut. Tarkistamme pyynnön ja voimme ottaa sinuun yhteyttä.", button: "Avaa sivuni" },
    },
  },
  de: {
    form: {
      title: "Seite Ihres Salons übernehmen",
      intro: "Für Inhaber und Salonleitungen. Kostenlos.",
      steps: ["Angaben senden und E-Mail bestätigen", "VaraaAi prüft, ob Sie zum Salon gehören", "VaraaAi-Salon verknüpfen und Buchungen auf dieser Seite annehmen"],
      taken: "Diese Seite hat bereits einen bestätigten Inhaber. Wenn der Salon Ihnen gehört, senden Sie uns Ihre Angaben. Wir prüfen es dann erneut.",
      name: "Vor- und Nachname",
      role: "Sie sind",
      roles: { OWNER: "Inhaber/in", MANAGER: "Salonleitung", AGENT: "Vom Inhaber bevollmächtigt" },
      email: "E-Mail",
      emailHint: (d) => `Nutzen Sie möglichst eine Adresse mit @${d}. Dann geht die Prüfung schneller.`,
      emailHintAny: "An diese Adresse senden wir einen Bestätigungslink.",
      phone: "Telefonnummer",
      note: "Nachricht (freiwillig)",
      noteHint: "Zum Beispiel, wann wir Sie gut erreichen.",
      proof: "Gewerbeanmeldung (freiwillig)",
      proofHint: "Foto oder PDF, höchstens 4 MB. Nur die Prüfer sehen das Dokument. Nach der Entscheidung wird es gelöscht.",
      remove: "Datei entfernen",
      privacy: "Name, E-Mail und Telefonnummer nutzen wir nur, um Ihre Anfrage zu prüfen und Sie zu dieser Seite zu kontaktieren. Sie werden nicht veröffentlicht. Abgelehnte Anfragen löschen wir nach 90 Tagen.",
      send: "Anfrage senden",
      sentTitle: "Bitte bestätigen Sie Ihre E-Mail",
      sentText: (e) => `Wir haben einen Link an ${e} gesendet. Ihre Anfrage erreicht uns erst, wenn Sie ihn öffnen. Schauen Sie sonst auch im Spam-Ordner nach.`,
      badFile: "Diese Datei geht nicht. Wählen Sie ein Foto oder PDF unter 4 MB.",
      tooMany: "Sie haben mehrere Anfragen gesendet. Bitte versuchen Sie es später noch einmal.",
      failed: "Die Anfrage wurde nicht gesendet. Bitte versuchen Sie es noch einmal.",
      back: "Zurück zur Seite des Salons",
    },
    status: {
      title: "Anfrage zur Seite",
      code: "Anfrage-Code",
      confirmTitle: "E-Mail bestätigen",
      confirmText: "Mit dem Button senden Sie Ihre Anfrage an VaraaAi.",
      confirm: "Bestätigen und senden",
      pendingTitle: "Wir prüfen Ihre Anfrage",
      pendingText: "Vielleicht rufen wir die öffentliche Nummer des Salons an und fragen nach dem Anfrage-Code. Das Ergebnis erhalten Sie per E-Mail.",
      askedTitle: "Wir haben eine Rückfrage",
      reply: "Ihre Antwort",
      sendReply: "Antwort senden",
      rejectedTitle: "Ihre Anfrage wurde nicht angenommen",
      rejectedText: "Wenn Sie weitere Nachweise haben, können Sie eine neue Anfrage senden.",
      revokedTitle: "Ihr Zugriff auf diese Seite wurde entfernt",
      revokedText: "Falls das ein Irrtum ist, wenden Sie sich an den Support.",
      approvedTitle: "Sie sind für den Salon bestätigt",
      approvedText: "Bewahren Sie die E-Mail mit diesem Link auf. Damit kommen Sie wieder auf diese Seite.",
      failed: "Das wurde nicht gespeichert. Bitte versuchen Sie es noch einmal.",
      view: "Seite des Salons ansehen",
    },
    link: {
      title: "VaraaAi-Salon verknüpfen",
      text: "Leistungen, Preise und Buchungsbutton erscheinen dann auf dieser Seite.",
      signIn: "Anmelden",
      open: "Kostenlosen VaraaAi-Salon eröffnen",
      openText: "Noch kein VaraaAi-Salon? Eröffnen Sie einen und kommen Sie über den Link in Ihrer E-Mail hierher zurück.",
      signedInAs: (e) => `Angemeldet als ${e}`,
      choose: "VaraaAi-Seite dieses Salons wählen",
      waiting: "Ihr VaraaAi-Salon ist noch nicht aktiv. Bestätigen Sie die E-Mail Ihrer Registrierung und öffnen Sie diese Seite dann erneut.",
      link: "Mit der Seite verknüpfen",
      linkedTo: (n) => `Verknüpft: ${n}`,
      ready: "Ihr Salon ist vollständig. Die Seite ändert sich innerhalb einer Stunde.",
      notReady: "Ihr Salon erscheint auf der Seite, sobald Sie Folgendes ergänzt haben:",
      missing: { address: "Adresse", hours: "Öffnungszeiten", services: "Mindestens eine Leistung mit Preis" },
      dashboard: "Salonverwaltung öffnen",
      unlink: "Verknüpfung aufheben",
      taken: "Dieser VaraaAi-Salon ist schon mit der Seite eines anderen Salons verknüpft.",
    },
    page: {
      badge: "Vom Inhaber bestätigt",
      onVaraaai: "Der Salon nimmt Buchungen direkt über VaraaAi an.",
      book: "Termin buchen",
      services: "Leistungen und Preise",
      all: "Alle Leistungen ansehen",
      minutes: (n) => `${n} Min.`,
      dispute: "Gehört der Salon Ihnen? Sagen Sie uns Bescheid",
    },
    mail: {
      confirm: { subject: "Bitte bestätigen: Seite von {salon}", title: "E-Mail bestätigen", text: "Mit dieser Adresse wurde die Seite von {salon} auf VaraaAi angefragt. Wenn Sie das waren, senden Sie die Anfrage über den Button ab. Wenn nicht, ignorieren Sie diese E-Mail.", button: "Meine Anfrage öffnen" },
      asked: { subject: "Rückfrage zu {salon}", title: "Wir haben eine Rückfrage", text: "Zu Ihrer Anfrage für die Seite von {salon}:", button: "Antworten" },
      approved: { subject: "Ihre Anfrage zu {salon} ist angenommen", title: "Ihre Anfrage ist angenommen", text: "Sie sind für {salon} bestätigt. Verknüpfen Sie jetzt Ihren VaraaAi-Salon, um Buchungen direkt auf der Seite anzunehmen. Bewahren Sie diese E-Mail auf, um später zurückzukommen.", button: "Salon verknüpfen" },
      rejected: { subject: "Ihre Anfrage zu {salon} wurde nicht angenommen", title: "Ihre Anfrage wurde nicht angenommen", text: "Wir konnten nicht bestätigen, dass Sie zu {salon} gehören.", button: "Anfrage ansehen" },
      revoked: { subject: "Ihr Zugriff auf die Seite von {salon} wurde entfernt", title: "Ihr Zugriff wurde entfernt", text: "Sie verwalten die Seite von {salon} auf VaraaAi nicht mehr.", button: "Details ansehen" },
      conflict: { subject: "Weitere Anfrage zur Seite von {salon}", title: "Jemand anderes möchte Ihre Seite übernehmen", text: "Eine andere Person hat die Seite von {salon} angefragt. Es hat sich nichts geändert. Wir prüfen die Anfrage und melden uns vielleicht bei Ihnen.", button: "Meine Seite öffnen" },
    },
  },
  pl: {
    form: {
      title: "Przejmij stronę swojego salonu",
      intro: "Dla właścicieli i menedżerów salonów. Bezpłatnie.",
      steps: ["Wyślij dane i potwierdź adres e-mail", "VaraaAi sprawdzi, czy reprezentujesz salon", "Połącz swój salon w VaraaAi i przyjmuj rezerwacje na tej stronie"],
      taken: "Ta strona ma już potwierdzonego właściciela. Jeśli salon należy do Ciebie, wyślij dane, a sprawdzimy to ponownie.",
      name: "Imię i nazwisko",
      role: "Twoja rola",
      roles: { OWNER: "Właściciel", MANAGER: "Menedżer", AGENT: "Osoba upoważniona przez właściciela" },
      email: "E-mail",
      emailHint: (d) => `Jeśli możesz, użyj adresu z końcówką @${d}. Sprawdzenie potrwa krócej.`,
      emailHintAny: "Na ten adres wyślemy link potwierdzający.",
      phone: "Numer telefonu",
      note: "Wiadomość (opcjonalnie)",
      noteHint: "Na przykład kiedy najlepiej do Ciebie zadzwonić.",
      proof: "Dokument rejestracji firmy (opcjonalnie)",
      proofHint: "Zdjęcie lub PDF do 4 MB. Widzą go tylko osoby sprawdzające. Po podjęciu decyzji zostanie usunięty.",
      remove: "Usuń plik",
      privacy: "Imię i nazwisko, e-mail i telefon służą tylko do sprawdzenia zgłoszenia i kontaktu w sprawie tej strony. Nie pokazujemy ich publicznie. Odrzucone zgłoszenia usuwamy po 90 dniach.",
      send: "Wyślij zgłoszenie",
      sentTitle: "Potwierdź zgłoszenie w e-mailu",
      sentText: (e) => `Wysłaliśmy link na adres ${e}. Zgłoszenie dotrze do nas dopiero po jego otwarciu. Jeśli nie widzisz wiadomości, sprawdź folder ze spamem.`,
      badFile: "Nie można użyć tego pliku. Wybierz zdjęcie lub PDF poniżej 4 MB.",
      tooMany: "Wysłano już kilka zgłoszeń. Spróbuj ponownie później.",
      failed: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.",
      back: "Wróć na stronę salonu",
    },
    status: {
      title: "Zgłoszenie dotyczące strony",
      code: "Kod zgłoszenia",
      confirmTitle: "Potwierdź adres e-mail",
      confirmText: "Naciśnij przycisk poniżej, aby wysłać zgłoszenie do VaraaAi.",
      confirm: "Potwierdź i wyślij",
      pendingTitle: "Sprawdzamy Twoje zgłoszenie",
      pendingText: "Możemy zadzwonić pod publiczny numer salonu i zapytać o kod zgłoszenia. Wynik wyślemy e-mailem.",
      askedTitle: "Mamy pytanie",
      reply: "Twoja odpowiedź",
      sendReply: "Wyślij odpowiedź",
      rejectedTitle: "Zgłoszenie nie zostało przyjęte",
      rejectedText: "Jeśli masz dodatkowe dokumenty, możesz wysłać nowe zgłoszenie.",
      revokedTitle: "Odebrano Ci dostęp do tej strony",
      revokedText: "Jeśli to pomyłka, skontaktuj się z pomocą.",
      approvedTitle: "Potwierdziliśmy, że reprezentujesz salon",
      approvedText: "Zachowaj e-mail z tym linkiem. Dzięki niemu wrócisz na tę stronę.",
      failed: "Nie udało się zapisać. Spróbuj ponownie.",
      view: "Zobacz stronę salonu",
    },
    link: {
      title: "Połącz swój salon w VaraaAi",
      text: "Na tej stronie pojawią się jego usługi, ceny i przycisk rezerwacji.",
      signIn: "Zaloguj się",
      open: "Otwórz bezpłatny salon w VaraaAi",
      openText: "Nie masz jeszcze salonu w VaraaAi? Otwórz go i wróć tutaj przez link z e-maila.",
      signedInAs: (e) => `Zalogowano jako ${e}`,
      choose: "Wybierz stronę tego salonu w VaraaAi",
      waiting: "Twój salon w VaraaAi nie jest jeszcze aktywny. Potwierdź e-mail podany przy rejestracji i otwórz tę stronę ponownie.",
      link: "Połącz ze stroną",
      linkedTo: (n) => `Połączono: ${n}`,
      ready: "Salon ma wszystkie potrzebne dane. Strona zmieni się w ciągu godziny.",
      notReady: "Salon pojawi się na stronie, gdy dodasz:",
      missing: { address: "Adres", hours: "Godziny otwarcia", services: "Co najmniej jedną usługę z ceną" },
      dashboard: "Otwórz panel salonu",
      unlink: "Odłącz",
      taken: "Ten salon w VaraaAi jest już połączony ze stroną innego salonu.",
    },
    page: {
      badge: "Potwierdzone przez właściciela",
      onVaraaai: "Salon przyjmuje rezerwacje bezpośrednio przez VaraaAi.",
      book: "Zarezerwuj",
      services: "Usługi i ceny",
      all: "Zobacz wszystkie usługi",
      minutes: (n) => `${n} min`,
      dispute: "Salon należy do Ciebie? Daj nam znać",
    },
    mail: {
      confirm: { subject: "Potwierdź zgłoszenie: {salon}", title: "Potwierdź adres e-mail", text: "Ktoś użył tego adresu, aby przejąć stronę {salon} w VaraaAi. Jeśli to Ty, wyślij zgłoszenie przyciskiem poniżej. Jeśli nie, zignoruj tę wiadomość.", button: "Otwórz moje zgłoszenie" },
      asked: { subject: "Pytanie o {salon}", title: "Mamy pytanie", text: "Dotyczy zgłoszenia strony {salon}:", button: "Odpowiedz" },
      approved: { subject: "Zgłoszenie przyjęte: {salon}", title: "Zgłoszenie zostało przyjęte", text: "Potwierdziliśmy, że reprezentujesz {salon}. Teraz połącz swój salon w VaraaAi, aby przyjmować rezerwacje na tej stronie. Zachowaj tę wiadomość, aby móc tu wrócić.", button: "Połącz salon" },
      rejected: { subject: "Zgłoszenie nieprzyjęte: {salon}", title: "Zgłoszenie nie zostało przyjęte", text: "Nie udało nam się potwierdzić, że reprezentujesz {salon}.", button: "Zobacz zgłoszenie" },
      revoked: { subject: "Odebrano dostęp do strony: {salon}", title: "Odebrano dostęp", text: "Nie zarządzasz już stroną {salon} w VaraaAi.", button: "Zobacz szczegóły" },
      conflict: { subject: "Inna osoba prosi o stronę: {salon}", title: "Inna osoba prosi o Twoją stronę", text: "Inna osoba chce przejąć stronę {salon}. Nic się nie zmieniło. Sprawdzimy zgłoszenie i możemy się z Tobą skontaktować.", button: "Otwórz moją stronę" },
    },
  },
  cs: {
    form: {
      title: "Převzít stránku svého salonu",
      intro: "Pro majitele a vedoucí salonů. Zdarma.",
      steps: ["Pošlete údaje a potvrďte e-mail", "VaraaAi ověří, že k salonu patříte", "Propojte svůj salon na VaraaAi a přijímejte rezervace na této stránce"],
      taken: "Tato stránka už má potvrzeného majitele. Pokud salon patří vám, pošlete nám údaje a znovu to prověříme.",
      name: "Jméno a příjmení",
      role: "Vaše role",
      roles: { OWNER: "Majitel", MANAGER: "Vedoucí", AGENT: "Osoba pověřená majitelem" },
      email: "E-mail",
      emailHint: (d) => `Pokud můžete, použijte adresu končící na @${d}. Ověření bude rychlejší.`,
      emailHintAny: "Na tuto adresu pošleme potvrzovací odkaz.",
      phone: "Telefonní číslo",
      note: "Zpráva (nepovinné)",
      noteHint: "Například kdy se vám hodí zavolat.",
      proof: "Doklad o registraci firmy (nepovinné)",
      proofHint: "Fotka nebo PDF do 4 MB. Uvidí ho jen ověřovatelé a po rozhodnutí ho smažeme.",
      remove: "Odebrat soubor",
      privacy: "Jméno, e-mail a telefon používáme jen k ověření žádosti a ke kontaktu ohledně této stránky. Nikde je nezveřejníme. Zamítnuté žádosti mažeme po 90 dnech.",
      send: "Odeslat žádost",
      sentTitle: "Potvrďte žádost v e-mailu",
      sentText: (e) => `Na adresu ${e} jsme poslali odkaz. Žádost dostaneme, až ho otevřete. Pokud e-mail nevidíte, zkontrolujte spam.`,
      badFile: "Tento soubor nelze použít. Vyberte fotku nebo PDF do 4 MB.",
      tooMany: "Odeslali jste několik žádostí. Zkuste to prosím později.",
      failed: "Žádost se nepodařilo odeslat. Zkuste to znovu.",
      back: "Zpět na stránku salonu",
    },
    status: {
      title: "Žádost o stránku",
      code: "Kód žádosti",
      confirmTitle: "Potvrďte svůj e-mail",
      confirmText: "Tlačítkem níže odešlete žádost do VaraaAi.",
      confirm: "Potvrdit a odeslat",
      pendingTitle: "Vaši žádost ověřujeme",
      pendingText: "Můžeme zavolat na veřejné číslo salonu a zeptat se na kód žádosti. Výsledek vám pošleme e-mailem.",
      askedTitle: "Máme na vás dotaz",
      reply: "Vaše odpověď",
      sendReply: "Odeslat odpověď",
      rejectedTitle: "Žádost nebyla schválena",
      rejectedText: "Pokud máte další doklady, můžete poslat novou žádost.",
      revokedTitle: "Váš přístup ke stránce byl odebrán",
      revokedText: "Pokud jde o omyl, obraťte se na podporu.",
      approvedTitle: "Potvrdili jsme, že k salonu patříte",
      approvedText: "E-mail s tímto odkazem si uschovejte. Dostanete se díky němu zpět na tuto stránku.",
      failed: "Nepodařilo se uložit. Zkuste to znovu.",
      view: "Zobrazit stránku salonu",
    },
    link: {
      title: "Propojte svůj salon na VaraaAi",
      text: "Na této stránce se zobrazí jeho služby, ceny a tlačítko pro rezervaci.",
      signIn: "Přihlásit se",
      open: "Otevřít salon na VaraaAi zdarma",
      openText: "Ještě nemáte salon na VaraaAi? Otevřete si ho a vraťte se sem přes odkaz v e-mailu.",
      signedInAs: (e) => `Přihlášen: ${e}`,
      choose: "Vyberte stránku tohoto salonu na VaraaAi",
      waiting: "Váš salon na VaraaAi ještě není aktivní. Potvrďte registrační e-mail a otevřete tuto stránku znovu.",
      link: "Propojit se stránkou",
      linkedTo: (n) => `Propojeno: ${n}`,
      ready: "Salon má vše potřebné. Stránka se změní do hodiny.",
      notReady: "Salon se na stránce zobrazí, až doplníte:",
      missing: { address: "Adresa", hours: "Otevírací doba", services: "Alespoň jedna služba s cenou" },
      dashboard: "Otevřít správu salonu",
      unlink: "Zrušit propojení",
      taken: "Tento salon na VaraaAi už je propojen se stránkou jiného salonu.",
    },
    page: {
      badge: "Potvrzeno majitelem",
      onVaraaai: "Salon přijímá rezervace přímo přes VaraaAi.",
      book: "Objednat se",
      services: "Služby a ceny",
      all: "Zobrazit všechny služby",
      minutes: (n) => `${n} min`,
      dispute: "Patří salon vám? Dejte nám vědět",
    },
    mail: {
      confirm: { subject: "Potvrďte žádost: {salon}", title: "Potvrďte svůj e-mail", text: "Někdo použil tuto adresu v žádosti o stránku {salon} na VaraaAi. Pokud jste to vy, odešlete žádost tlačítkem níže. Pokud ne, e-mail ignorujte.", button: "Otevřít mou žádost" },
      asked: { subject: "Dotaz k salonu {salon}", title: "Máme na vás dotaz", text: "K vaší žádosti o stránku {salon}:", button: "Odpovědět" },
      approved: { subject: "Žádost schválena: {salon}", title: "Vaše žádost je schválena", text: "Potvrdili jsme, že patříte k salonu {salon}. Teď propojte svůj salon na VaraaAi a přijímejte rezervace přímo na stránce. E-mail si uschovejte, abyste se mohli vrátit.", button: "Propojit salon" },
      rejected: { subject: "Žádost nebyla schválena: {salon}", title: "Žádost nebyla schválena", text: "Nepodařilo se nám ověřit, že patříte k salonu {salon}.", button: "Zobrazit žádost" },
      revoked: { subject: "Přístup ke stránce odebrán: {salon}", title: "Váš přístup byl odebrán", text: "Stránku {salon} na VaraaAi už nespravujete.", button: "Zobrazit podrobnosti" },
      conflict: { subject: "O stránku {salon} žádá někdo jiný", title: "O vaši stránku žádá někdo jiný", text: "O stránku {salon} požádala jiná osoba. Nic se nezměnilo. Žádost ověříme a možná se vám ozveme.", button: "Otevřít mou stránku" },
    },
  },
};
