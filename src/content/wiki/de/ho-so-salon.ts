import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ho-so-salon/${name}.webp`;
const shot = (name: string) => `/wiki/ho-so-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salonprofil-erstellen-beschreibung-logo-titelbild",
  lesson: "ho-so-salon",
  category: "salon",
  title: "Salonprofil erstellen: Beschreibung, Logo und Titelbild so vervollständigen, dass Kundinnen gern buchen",
  metaTitle: "Salonprofil erstellen: Beschreibung, Logo, Titelbild auf 85 %",
  metaDescription:
    "So vervollständigen Sie Ihr Salonprofil bei VaraaAi: Fortschrittskarte lesen, Beschreibung mit 80+ Zeichen schreiben, Titelbild und Logo hochladen, Links.",
  keyword: "Salonprofil erstellen",
  keywords: [
    "Salonbeschreibung schreiben",
    "Salonbeschreibung Beispiel Nagelstudio",
    "Titelbild und Logo für den Salon",
    "Salonprofil vervollständigen",
    "Treuekarten bei VaraaAi freischalten",
    "Kontaktdaten auf der Buchungsseite",
  ],
  excerpt: "Die Karte „Profile completeness“ zeigt jeden fehlenden Punkt. Beschreibung schreiben, Titelbild und Logo hochladen, Kontakte eintragen, und das Profil liegt über 85 %.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-salon-cam-may-tinh-bang-trong-tiem"),
    alt: "Eine Frau mit lockigem Haar in pflaumenfarbener Seidenbluse hält ein Tablet und lächelt neben einem Marmortresen in einem eleganten Salon",
  },
  takeaways: [
    "Die Karte **„Profile completeness“** oben in den Einstellungen zeigt Ihren Prozentwert und die Punkte, die noch fehlen.",
    "Ab **85 %** werden „Treuekarten“ und „Marketing“ freigeschaltet.",
    "Schreiben Sie die „Kurzbeschreibung“ mit mindestens **80 Zeichen**, denn die Beschreibung zählt zur Vollständigkeit.",
    "Das Titelbild sieht die Kundschaft auf Ihrer Buchungsseite zuerst. Nehmen Sie ein echtes, gut ausgeleuchtetes Foto des Salons.",
    "Die Schaltfläche „Add“ neben jedem fehlenden Punkt führt direkt zum richtigen Feld, Sie müssen nichts suchen.",
  ],
  intro: [
    "Wer ein Salonprofil erstellen will, das wirklich Buchungen bringt, ersetzt damit online das Ladenschild und die Rezeption. Eine Kundin, die noch nie bei Ihnen war, schaut sich das Titelbild an, liest ein paar Zeilen Beschreibung, prüft die Adresse und entscheidet dann, ob sie bucht. Ein leeres Profil ohne Foto und ohne Text gibt ihr wenig Grund, Ihnen einen Platz in ihrem Kalender zu geben.",
    "Diese Anleitung folgt der Lektion „Salon profile, logo and cover photo“ der VaraaAi Academy. Sie lernen, die Fortschrittskarte zu lesen, jeden Teil der Einstellungen auszufüllen und das Profil über 85 % zu bringen, damit die Werkzeuge freigeschaltet werden, die Kundschaft zurückholen.",
  ],
  sections: [
    {
      id: "was-ein-profil-bringt",
      title: "Was ein vollständiges Salonprofil für Ihr Geschäft tut",
      blocks: [
        { p: "VaraaAi nennt den Grund direkt auf der Karte: Ein vollständiges Profil fällt auf der Suchkarte auf und gibt der Kundschaft mehr Vertrauen beim Buchen. Beides hängt zusammen. Wer ein Nagelstudio oder einen Friseur in der Nähe sucht, sieht mehrere Ergebnisse auf einmal, und der Salon mit klarem Titelbild und konkreter Beschreibung bekommt den ersten Tipp." },
        { p: "Dazu kommt ein praktischer Grund. Erreicht das Profil 85 %, werden in der Verwaltung „Treuekarten“ und „Marketing“ freigeschaltet. Mit diesen Werkzeugen holen Sie frühere Kundinnen zurück, zum Beispiel mit einer [Treuekarte für Stammkundschaft](lesson:the-tich-diem). Unterhalb dieser Marke sind sie noch gesperrt." },
        { img: { src: shot("profile-completeness-card-92-percent"), alt: "Englische Fortschrittskarte des Profils bei 92 Prozent mit dem Hinweis, dass Treuekarten und Marketing freigeschaltet sind, darunter die Liste der Punkte", caption: "Die Karte steht oben in den Einstellungen. Mit jedem ausgefüllten Punkt steigt der Prozentwert." } },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. In den Einstellungen sind die Karten mit den Eingabefeldern auf Deutsch beschriftet, der Rahmen der Seite mit Fortschrittskarte und Abschnittsmenü erscheint noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-die-vollstaendigkeit-zaehlt",
      title: "Was der Prozentwert der Profilvollständigkeit zählt",
      blocks: [
        { p: "Die Karte hat zwei Gruppen. Oben, unter einer Zeile wie „1 items left to complete“, stehen die fehlenden Punkte, jeder mit einer Schaltfläche „Add“ rechts daneben. Darunter folgen die erledigten Punkte mit grünem Haken. Im Lektionsvideo führt die Karte diese Punkte auf:" },
        {
          table: {
            head: ["Punkt auf der Karte", "Wo Sie ihn ausfüllen"],
            rows: [
              ["Salon logo, Cover photo", "In den Einstellungen, mit „Logo hochladen“ und „Titelbild hochladen“"],
              ["Description (80+ characters)", "Feld „Kurzbeschreibung“ in der Karte „Salon-Informationen“"],
              ["Address and map location, Service categories", "Ebenfalls in „Salon-Informationen“"],
              ["Contact phone, Website or social media", "Karte „Kontakt & Social-Media-Links“"],
              ["Opening hours", "Bereich „Öffnungszeiten“ der Verwaltung"],
              ["At least 1 service, At least 1 staff member", "Bereiche „Dienstleistungen“ und „Mitarbeiter“ der Verwaltung"],
              ["Cancellation policy, Bank account, Invoicing details", "In den Einstellungen unter „Booking & policies“ und „Payments & invoices“"],
            ],
          },
        },
        { p: "Das Profil umfasst also mehr als Fotos und Text. Die Karte zählt auch Arbeit, die Sie an anderer Stelle erledigen, etwa [Dienstleistungen anlegen](lesson:dich-vu), [Öffnungszeiten festlegen](lesson:gio-mo-cua) oder [Stornierungsbedingungen schreiben](lesson:thanh-toan-chinh-sach). Wer die Lektionen des ersten Kurses der Reihe nach durcharbeitet, sieht den Prozentwert von selbst steigen." },
      ],
    },
    {
      id: "salonbeschreibung-schreiben",
      title: "Eine Salonbeschreibung schreiben, nach der Kundinnen buchen möchten",
      blocks: [
        { p: "Die „Kurzbeschreibung“ erscheint auf Ihrer öffentlichen Seite unter dem Salonnamen, sie ist also der erste Text, den eine Kundin über Sie liest. Die Lektion verlangt mindestens 80 Zeichen. Das ist die Untergrenze, damit der Punkt zählt, nicht die ideale Länge." },
        { p: "Eine gute Beschreibung beantwortet die Fragen, die sich die Kundin ohnehin stellt: worauf der Salon spezialisiert ist, wo er liegt und warum sie ihn dem Salon nebenan vorziehen sollte. Schreiben Sie mit echten Einzelheiten aus Ihrem eigenen Salon." },
        {
          ul: [
            "**Das lohnt sich:** Ihre stärksten Leistungen, das Viertel, die Sprachen Ihres Teams und ob Sie nur mit Termin arbeiten oder auch spontane Kundschaft annehmen.",
            "**Das lassen Sie besser weg:** Sätze, die jeder Salon schreiben könnte, etwa „beste Qualität zu fairen Preisen“. Die Kundin erfährt dadurch nichts über Sie.",
          ],
        },
        { note: "Zum Beispiel: „Kleines Nagelstudio nahe dem Hauptbahnhof, spezialisiert auf Gellack und Modellage auf Schablone. Nur mit Termin, wir sprechen Deutsch und Englisch.“ Zwei solche Sätze liegen über 80 Zeichen und geben der Kundin einen Grund, Ihre Leistungsliste anzusehen.", kind: "tip", title: "Ein Beispiel zum Anpassen" },
      ],
    },
    {
      id: "titelbild-und-logo",
      title: "Titelbild und Logo für den Salon auswählen",
      blocks: [
        { p: "In den Einstellungen sagt eine kurze Zeile unter jedem Bild, wo es verwendet wird. Das Titelbild „wird oben auf deiner Unternehmensseite und in Suchergebnissen angezeigt“. Das Logo ist „ein quadratisches Bild, das als Avatar deines Unternehmens verwendet wird“." },
        { p: "Weil das Titelbild auch in den Suchergebnissen erscheint, steht es direkt neben den Fotos anderer Salons. Ein helles, aufgeräumtes Foto Ihres echten Salons überzeugt mehr als ein Archivbild, denn die Kundin sieht beim Ankommen genau diesen Raum. Für das Logo wählen Sie ein schlichtes Zeichen, das auch klein im Quadrat noch erkennbar ist." },
        { note: "Gefällt Ihnen noch kein Foto, fotografieren Sie den Salon direkt nach der Reinigung bei Tageslicht und laden Sie dieses Bild zuerst hoch. Austauschen können Sie es jederzeit mit derselben Schaltfläche „Titelbild hochladen“.", kind: "tip", title: "Noch kein gutes Foto?" },
      ],
    },
    {
      id: "kontakt-und-social-media",
      title: "Kontaktdaten und Social-Media-Links des Salons",
      blocks: [
        { p: "Die Karte „Kontakt & Social-Media-Links“ „wird auf deiner öffentlichen Seite angezeigt, damit Kunden dich direkt erreichen können“. Die Lektion nennt diese Felder: Telefonnummer, E-Mail, Website, Facebook, Instagram und TikTok." },
        { img: { src: shot("facebook-instagram-tiktok-links"), alt: "Englische Ansicht der Felder für Facebook, Instagram und TikTok in der Karte für Kontakt und Social-Media-Links, golden umrandet", caption: "Fügen Sie in jedes Feld die vollständige Adresse der eigenen Seite Ihres Salons ein. Je mehr Sie ausfüllen, desto leichter findet man Sie." } },
        { p: "Tragen Sie nur die Kanäle ein, die der Salon wirklich nutzt. Ein Instagram-Konto mit frischen Fotos von Nägeln oder Frisuren zeigt, was Ihr Team kann. Ein Link auf eine Seite, die seit Monaten leer ist, bewirkt das Gegenteil. Die Telefonnummer sollte eine sein, unter der während der Öffnungszeiten jemand abhebt." },
      ],
    },
    {
      id: "nach-85-prozent",
      title: "Wenn das Profil über 85 % liegt",
      blocks: [
        { p: "Gehen Sie zurück an den Anfang der Einstellungen und sehen Sie sich den neuen Wert auf der Karte an. Hat noch ein Punkt eine Schaltfläche „Add“, drücken Sie sie und erledigen Sie auch diesen. Über 85 % zeigt die Karte „Loyalty cards & Marketing unlocked“." },
        { p: "Jetzt hat die Salonseite die Fotos und Worte, die sie zum Herzeigen braucht. Ein sinnvoller nächster Schritt ist, [den Buchungslink zu teilen](lesson:chia-se-link), auf den Kanälen, die Sie gerade eingetragen haben, oder [ein QR-Code-Poster für den Salon zu erstellen](lesson:poster-qr)." },
      ],
    },
  ],
  howTo: {
    title: "Salonprofil erstellen bei VaraaAi: die Schritte",
    id: "salonprofil-schritte",
    after: "was-die-vollstaendigkeit-zaehlt",
    lead: "Alles Folgende erledigen Sie in der Verwaltung unter „Einstellungen“, auf dem Handy oder am Computer.",
    steps: [
      {
        name: "„Einstellungen“ öffnen und die Fortschrittskarte lesen",
        text: "Öffnen Sie im Menü der Verwaltung „Einstellungen“. Die Karte „Profile completeness“ ganz oben zeigt, wie weit Ihr Profil ist und welche Punkte fehlen. Lesen Sie die Liste zuerst, dann wissen Sie, ob Sie Fotos oder Text bereitlegen müssen.",
      },
      {
        name: "Neben einem fehlenden Punkt „Add“ drücken",
        text: "Jeder fehlende Punkt hat rechts eine Schaltfläche „Add“. Ein Druck darauf bringt Sie genau an die Stelle, an der Sie ihn ausfüllen. Das geht schneller, als selbst durch alle Teile der Einstellungen zu scrollen.",
        image: { src: shot("items-left-to-complete-add-button"), alt: "Englische Fortschrittskarte mit dem fehlenden Punkt Bankkonto und der golden umrandeten Schaltfläche zum Hinzufügen über den abgehakten Punkten" },
      },
      {
        name: "„Salon-Informationen“ ausfüllen",
        text: "Tragen Sie in der Karte „Salon-Informationen“ den „Name des Salons“ und eine „Kurzbeschreibung“ mit 80 Zeichen oder mehr ein. Füllen Sie dann „Adresse“, „Stadt“ und „Land“ aus. Prüfen Sie, ob die Markierung auf der Karte auf Ihrem Salon sitzt, denn die Kundschaft findet damit den Weg.",
        image: { src: shot("short-description-and-address-on-map"), alt: "Englische Ansicht mit dem Feld für die Kurzbeschreibung samt Beispieltext, dem Adressfeld und einer Karte mit blauer Markierung am Standort des Salons" },
      },
      {
        name: "Dienstleistungskategorien ankreuzen und „Speichern“ drücken",
        text: "Kreuzen Sie unter „Dienstleistungskategorien“ die Kategorien des Salons an, zum Beispiel „Nägel“, „Friseursalon“ oder „Augenbrauen & Wimpern“. Die Kundschaft sucht nach Leistungen, und die richtigen Kategorien bringen Sie genau vor die Menschen, die suchen, was Sie anbieten. Drücken Sie danach „Speichern“.",
        image: { src: shot("service-categories-and-save"), alt: "Englische Ansicht der Kategorie-Kästchen mit angekreuzten Nägeln, dazu Spa und Massage, Barbier sowie Augenbrauen und Wimpern, und die golden umrandete Schaltfläche zum Speichern" },
      },
      {
        name: "Ein Titelbild hochladen",
        text: "Scrollen Sie zu „Titelbild“, drücken Sie „Titelbild hochladen“ und wählen Sie ein Bild von Ihrem Gerät. Es erscheint oben auf der Salonseite und in den Suchergebnissen und ist damit das Erste, was die Kundschaft sieht.",
        image: { src: shot("upload-cover-photo"), alt: "Englische Ansicht des Titelbild-Bereichs mit dem Foto eines Salonraums und der golden umrandeten Schaltfläche zum Hochladen, darunter der Logo-Bereich" },
      },
      {
        name: "Das Logo hochladen",
        text: "Direkt darunter steht „Logo“. Drücken Sie „Logo hochladen“ und wählen Sie ein quadratisches Bild. Solange Sie keines hinzufügen, zeigt das Feld nur den ersten Buchstaben des Salonnamens.",
        image: { src: shot("upload-salon-logo"), alt: "Englische Ansicht des Logo-Bereichs mit einem quadratischen violetten L-Logo und der golden umrandeten Schaltfläche zum Hochladen, darunter die Kontaktkarte" },
      },
      {
        name: "„Kontakt & Social-Media-Links“ ausfüllen",
        text: "Tragen Sie in der Karte „Kontakt & Social-Media-Links“ die „Telefonnummer“ und die E-Mail des Salons ein, dann Website, Facebook, Instagram und TikTok, sofern vorhanden. Diese Angaben erscheinen auf Ihrer öffentlichen Seite, damit Kundinnen Sie direkt erreichen.",
        image: { src: shot("contact-phone-number-and-email"), alt: "Englische Kontaktkarte mit golden umrandeten Feldern für Telefonnummer und E-Mail, darunter die Felder für Website und WhatsApp" },
      },
    ],
  },
  faq: [
    {
      q: "Ab wie viel Prozent werden Treuekarten und Marketing freigeschaltet?",
      a: "Ab 85 %. Die Fortschrittskarte „Profile completeness“ in den Einstellungen nennt diese Marke und zeigt, wo Ihr Profil gerade steht.",
    },
    {
      q: "Wie lang sollte die Kurzbeschreibung eines Salons sein?",
      a: "Mindestens 80 Zeichen. Der Punkt „Description (80+ characters)“ zählt zur Vollständigkeit des Profils, ein kürzerer Text wird noch nicht mitgezählt. Zwei konkrete Sätze zu Ihren Leistungen und Ihrem Viertel reichen.",
    },
    {
      q: "Wo erscheinen Titelbild und Logo?",
      a: "Das Titelbild wird oben auf Ihrer Unternehmensseite und in den Suchergebnissen angezeigt. Das Logo ist ein quadratisches Bild, das als Avatar des Salons dient.",
    },
    {
      q: "Wie sehe ich, was in meinem Salonprofil noch fehlt?",
      a: "Öffnen Sie „Einstellungen“ und sehen Sie sich die Karte „Profile completeness“ an. Sie führt jeden fehlenden Punkt mit einer Schaltfläche „Add“ auf, die Sie zur richtigen Stelle bringt.",
    },
    {
      q: "Muss ich Facebook, Instagram und TikTok eintragen?",
      a: "Tragen Sie nur die Kanäle ein, die Ihr Salon tatsächlich nutzt. Auf der Fortschrittskarte gibt es dafür einen einzigen Punkt, „Website or social media“, und je mehr Sie ausfüllen, desto leichter findet die Kundschaft Sie.",
    },
    {
      q: "Kostet es etwas, das Salonprofil zu vervollständigen?",
      a: "Nein. VaraaAi ist für Salonbetreiber kostenlos, und jeder Teil des Profils, von Beschreibung und Titelbild bis zu Logo und Kontaktdaten, wird in Ihrem Salonkonto unter „Einstellungen“ ausgefüllt.",
    },
  ],
  related: ["dang-ky-salon", "dich-vu", "gio-mo-cua", "thanh-toan-chinh-sach"],
};

export default article;
