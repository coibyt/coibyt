import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "mitarbeiterverwaltung-salon-zugriffsrechte",
  lesson: "nhan-vien",
  category: "salon",
  title: "Mitarbeiterverwaltung im Salon: Team anlegen, Leistungen zuordnen und festlegen, wer was sehen darf",
  metaTitle: "Mitarbeiterverwaltung im Salon: Team, Leistungen, Rechte",
  metaDescription:
    "Ihr Team bei VaraaAi anlegen: Profil, Leistungen jeder Person, eigener Login und die drei Rollen Stylist, Reception und Manager für die Buchungsseite.",
  keyword: "Mitarbeiterverwaltung im Salon",
  keywords: [
    "Zugriffsrechte Mitarbeiter Salon",
    "Mitarbeiter in Buchungssoftware anlegen",
    "eigene Arbeitszeiten pro Mitarbeiter",
    "Rollen Stylist Rezeption Manager",
    "Kundin wählt ihre Friseurin online",
    "Mitarbeiter-Login im Buchungssystem",
  ],
  excerpt: "Jede Person im Team hat eigenen Kalender, eigene Leistungen und eigene Zugriffsrechte. Die Kundschaft wählt, wen sie kennt, und Sie entscheiden, wer was sieht.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-cat-toc-nam-dang-cat-cho-khach"),
    alt: "Ein bärtiger Barbier in Weste schneidet einem lächelnden jungen Mann im Ledersessel eines eleganten Barbershops die Haare",
  },
  takeaways: [
    "Bei VaraaAi hat jede Person im Team **ihren eigenen Kalender, ihre eigenen Leistungen und ihre eigenen Zugriffsrechte**.",
    "Gebucht werden kann eine Person nur für die Leistungen, die Sie unter **„Services they perform“** ankreuzen.",
    "E-Mail und Passwort brauchen Sie nur, wenn sich die Person **selbst anmelden** und den Terminplan sehen soll.",
    "Drei Schnellrollen: **Stylist** sieht nur eigene Buchungen, **Reception** sieht den ganzen Kalender und die Kundschaft, **Manager** sieht alles.",
    "In der Liste legt „Schedule“ die eigenen Arbeitszeiten einer Person fest, und „Remove“ ist für den Fall, dass jemand geht.",
  ],
  intro: [
    "Mitarbeiterverwaltung im Salon mit einem Terminbuch aus Papier klappt, solange zwei Personen dort arbeiten. Mit der dritten und vierten gerät sie ins Rutschen: Wer kann welche Leistung, wer hat an welchem Tag frei, wer darf die Telefonnummern der Kundschaft sehen? Ein gutes Buchungssystem muss alle drei Fragen für jede Person beantworten.",
    "Diese Anleitung folgt der Lektion „Add staff and set permissions“ der VaraaAi Academy. Danach legen Sie eine Person vollständig an, ordnen ihr die richtigen Leistungen zu und wählen die Zugriffsstufe, die zu ihrer Aufgabe passt.",
  ],
  sections: [
    {
      id: "warum-eigenes-profil",
      title: "Warum jede Friseurin und jede Kosmetikerin ein eigenes Profil braucht",
      blocks: [
        { p: "In der Beauty-Branche kommt die Kundschaft eher wegen einer Person wieder als wegen des Namens über der Tür. Wer mag, wie eine bestimmte Nageldesignerin arbeitet oder eine Friseurin schneidet, möchte beim nächsten Mal genau diese Person. Hat jede Person ein Profil, kann die Kundin sie beim Buchen auswählen." },
        { p: "Getrennte Profile halten auch den Kalender sauber. Jede Person hat ihren eigenen Kalender, also werden nicht zwei Kundinnen zur selben Zeit bei derselben Person gebucht. Und jede Person ist nur mit den Leistungen verknüpft, die sie beherrscht. Eine Kundin, die eine Wimpernverlängerung bucht, landet so nie bei jemandem, der nur Nägel macht." },
        { p: "Der dritte Grund sind die Zugriffsrechte. Ein Salon verwaltet Kundenlisten, Umsätze und andere Daten, die nicht jede Person sehen muss. Wenn Sie den Zugriff pro Person festlegen, verteilen Sie Arbeit und behalten trotzdem zurück, was zurückbleiben soll." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Im Mitarbeiterbereich sind Name, Titel und Biografie auf Deutsch beschriftet, Abschnitte, Rollen und Schaltflächen erscheinen noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-vorbereiten",
      title: "Was Sie vorbereiten, bevor Sie Mitarbeiter in der Buchungssoftware anlegen",
      blocks: [
        {
          ul: [
            "**Ein klares Foto** vom Gesicht jeder Person. Die Kundschaft erkennt ihre Stammfriseurin am Foto.",
            "**Den Namen**, den die Kundschaft im Salon verwendet, und einen **Titel**, etwa Nageldesignerin oder Lash-Stylistin.",
            "**Ein paar Zeilen Biografie** darüber, was die Person am besten kann.",
            "**Die Liste der Leistungen**, die die Person allein ausführen kann.",
            "**Die eigene E-Mail-Adresse der Person**, wenn sie sich anmelden und den Terminplan sehen soll.",
          ],
        },
        { p: "Legen Sie zuerst Ihre Leistungsliste an, denn unter „Services they perform“ wählen Sie aus Leistungen, die es schon gibt. Ist das noch nicht geschehen, lesen Sie die Anleitung [Leistungen und Preise anlegen](lesson:dich-vu)." },
      ],
    },
    {
      id: "zugriffsrechte-rollen",
      title: "Zugriffsrechte für Mitarbeiter im Salon: Stylist, Reception und Manager",
      blocks: [
        { p: "Der Teil „Login & access“ bietet drei „Quick roles“. Jede ist ein fertiges Paket an Zugriffsrechten:" },
        {
          table: {
            head: ["Rolle", "Was sie sieht", "Passt für"],
            rows: [
              ["Stylist", "Nur die eigenen Buchungen", "Nageldesignerinnen, Friseure, Lash-Stylistinnen, Kosmetikerinnen im Spa"],
              ["Reception", "Den ganzen Kalender, die Kundschaft und die Kontaktdaten", "Wer ans Telefon geht, Termine einträgt und die Kundschaft empfängt"],
              ["Manager", "Alles, auch weitere Seiten (nur ansehen)", "Die Person, die den Salon führt, wenn Sie nicht da sind"],
            ],
          },
        },
        { p: "Passt keine der drei zu Ihrem Salon, stellen Sie die Schalter unter „Can view these sections“ einzeln ein. Jeder Teil der Verwaltung hat einen eigenen Schalter, zum Beispiel „Bookings“, „Customers“, „Customer phone & email“, „Services“ und „Opening hours“." },
        { img: { src: shot("can-view-these-sections-toggles"), alt: "Englische Liste der sichtbaren Bereiche mit Schaltern für Buchungen, Kunden, Telefon und E-Mail der Kunden, Leistungen, Produkte, Öffnungszeiten, Bewertungen und Lager", caption: "Jede Zeile ist ein Teil der Verwaltung. Mit dem Schalter geben Sie ihn frei oder blenden ihn aus." } },
        { note: "Telefonnummern und E-Mail-Adressen der Kundschaft sollten so wenigen Personen wie möglich offenstehen. Beginnen Sie niedrig, zum Beispiel mit Stylist, und geben Sie mehr frei, wenn die Arbeit der Person es wirklich verlangt. Welche Datenschutzpflichten für Ihren Salon gelten, klärt dieser Artikel nicht; fragen Sie im Zweifel Ihre Beratung.", kind: "warn", title: "Daten der Kundschaft" },
      ],
    },
    {
      id: "services-they-perform",
      title: "„Services they perform“: damit die Kundschaft die richtige Person bucht",
      blocks: [
        { p: "Dieser Teil entscheidet, wo eine Person auf der Buchungsseite erscheint. Die Kundin wählt eine Leistung, und die Seite bietet nur die Personen an, die für diese Leistung ausgewählt sind. Wer nicht angekreuzt ist, erscheint nicht in der Liste." },
        { p: "Kreuzen Sie also nur die Leistungen an, die die Person allein fertig ausführen kann. Eine neue Kollegin, die Volumenwimpern noch lernt, sollte solche Termine noch nicht allein übernehmen. Ist sie sicher, vielleicht nach den Handwerkskursen der [VaraaAi Academy](/academy), drücken Sie auf ihrer Karte „Edit“ und kreuzen die zusätzliche Leistung an." },
        { p: "Die Verknüpfung geht auch andersherum. Beim Anlegen oder Bearbeiten einer Leistung wählen Sie im Teil „Who performs it“ die Personen, die sie ausführen." },
      ],
    },
    {
      id: "mitarbeiterliste",
      title: "Die Mitarbeiterliste: eigene Arbeitszeiten und Ausscheiden",
      blocks: [
        { p: "Nach dem Speichern erscheint die neue Person als Karte in der Liste. Die Karte zeigt Name, Titel, Buchungen und Umsatz der letzten 30 Tage. Für die Abrechnung pro Person gibt es in der Academy eine eigene Lektion zum [Umsatz pro Mitarbeiter](lesson:doanh-thu-nhan-vien)." },
        { img: { src: shot("staff-card-schedule-button"), alt: "Englische Karte einer Mitarbeiterin in der Liste mit der Schaltfläche zum Bearbeiten, der golden umrandeten Schaltfläche für den Arbeitsplan und der Schaltfläche zum Entfernen" } },
        {
          ul: [
            "**„Edit“:** Foto, Name, Leistungen oder Zugriffsrechte ändern.",
            "**„Schedule“:** die eigenen Arbeitszeiten der Person festlegen. Das brauchen Sie für Teilzeitkräfte oder für alle, deren freie Tage von den [allgemeinen Öffnungszeiten](lesson:gio-mo-cua) des Salons abweichen.",
            "**„Remove“:** wenn die Person nicht mehr im Salon arbeitet.",
          ],
        },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Anlegen von Mitarbeitern",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die Person muss sich nicht anmelden", "E-Mail und Passwort leer lassen. Die Karte zeigt dann „No login yet“"],
              ["Eine Friseurin erscheint beim Buchen einer Leistung nicht", "„Edit“ drücken und die Leistung unter „Services they perform“ ankreuzen"],
              ["Jemand arbeitet nur an wenigen Tagen pro Woche", "Auf der Karte „Schedule“ drücken und eigene Zeiten festlegen"],
              ["Die Rezeption muss alle Kalender sehen", "Statt „Stylist“ die Rolle „Reception“ wählen"],
              ["Jemand hat den Salon endgültig verlassen", "Auf der Karte „Remove“ drücken"],
            ],
          },
        },
        { p: "Steht das Team, verfolgen Sie den Tag des ganzen Salons im [Terminkalender](lesson:lich-hen) der Verwaltung." },
      ],
    },
  ],
  howTo: {
    title: "Mitarbeiter anlegen und Zugriffsrechte vergeben: die Schritte",
    id: "mitarbeiter-anlegen-schritte",
    after: "was-vorbereiten",
    lead: "Die sieben Schritte gehen das Formular von oben nach unten durch, so wie das Lektionsvideo.",
    steps: [
      {
        name: "„Mitarbeiter“ öffnen und „Add staff“ drücken",
        text: "Tippen Sie in der Verwaltung im Menü auf „Mitarbeiter“. Diese Seite bündelt Profil, Leistungen, Arbeitsplan, Zugriffsrechte und Leistungszahlen jeder Person. Drücken Sie die goldene Schaltfläche „Add staff“.",
        image: { src: shot("staff-tab-add-staff-button"), alt: "Englische Verwaltung von VaraaAi mit dem golden umrandeten Menüpunkt für Mitarbeiter und der Teamkarte mit der Schaltfläche zum Hinzufügen" },
      },
      {
        name: "Das „Profile“ ausfüllen",
        text: "Tragen Sie „Name des Mitarbeiters“, „Titel“ und eine kurze „Biografie“ ein. Nehmen Sie den Namen, den die Kundschaft aus dem Salon kennt, damit sie die Person wiedererkennt. Das „Profilbild“ laden Sie bei einer neuen Person nach dem ersten Speichern hoch: Karte öffnen, „Edit“ drücken und „Bild hochladen“ wählen.",
        image: { src: shot("staff-profile-photo-name-title"), alt: "Englischer Profilteil des Mitarbeiterformulars mit Foto-Upload, dem golden umrandeten Namensfeld mit Léa und dem Titel Massagetherapeutin" },
      },
      {
        name: "Die „Services they perform“ wählen",
        text: "Tippen Sie die Leistungen an, die diese Person ausführen kann. Gebucht werden kann sie nur für diese Leistungen, lassen Sie also alles weg, was sie noch nicht allein kann.",
        image: { src: shot("services-they-perform"), alt: "Englische Leistungsauswahl mit angekreuzter Gel-Maniküre, Gel-Pediküre, Classic-Wimpern, Wimpernlifting mit Färben und Entspannungsmassage sowie der Option, alle auszuwählen" },
      },
      {
        name: "Bei Bedarf einen Login vergeben",
        text: "Tragen Sie unter „Login & access“ eine E-Mail und ein Passwort mit mindestens 8 Zeichen ein, wenn sich die Person anmelden und ihren eigenen Terminplan sehen soll. Wer einen Login bekommt, erhält sofort eine Willkommens-E-Mail mit der Erklärung, wie die Anmeldung funktioniert. Braucht die Person keinen, lassen Sie beide Felder leer.",
        image: { src: shot("login-and-access-email-password"), alt: "Englischer Teil für Login und Zugriff mit dem Hinweis zur Willkommens-E-Mail und golden umrandeten Feldern für E-Mail und Passwort" },
      },
      {
        name: "Eine Schnellrolle wählen",
        text: "Wählen Sie eine der drei Rollen: „Stylist“ sieht nur die eigenen Buchungen, „Reception“ sieht den ganzen Kalender, die Kundschaft und die Kontaktdaten, und „Manager“ sieht alles. Entscheiden Sie nach der tatsächlichen Aufgabe der Person, nicht danach, wie lange sie schon bei Ihnen arbeitet.",
        image: { src: shot("quick-roles-stylist-reception-manager"), alt: "Englische Schnellrollen Stylist, Reception und Manager, Reception golden umrandet mit der Beschreibung ganzer Kalender, Kunden und Kontaktdaten" },
      },
      {
        name: "Unter „Can view these sections“ nachjustieren",
        text: "Brauchen Sie etwas anderes als die fertige Rolle, schalten Sie jeden Bereich einzeln frei oder aus. Sie können zum Beispiel einer Stylistin die Buchungen zeigen, aber „Customer phone & email“ ausschalten.",
      },
      {
        name: "„Speichern“ drücken",
        text: "Drücken Sie „Speichern“. Die neue Person erscheint mit ihren Buchungen und ihrem Umsatz der letzten 30 Tage in der Liste. Wiederholen Sie die Schritte für jede Person im Salon.",
        image: { src: shot("staff-card-bookings-revenue"), alt: "Englische Mitarbeiterkarte in der Liste mit Name, Titel, heutigen Arbeitszeiten, Buchungen, Umsatz, Zahl der Leistungen und dem Hinweis, dass noch kein Login besteht" },
      },
    ],
  },
  faq: [
    {
      q: "Was ist der Unterschied zwischen Stylist, Reception und Manager bei VaraaAi?",
      a: "Ein Stylist sieht nur die eigenen Buchungen. Reception sieht den ganzen Kalender, die Kundschaft und die Kontaktdaten. Ein Manager sieht alles, auch weitere Seiten, aber nur zum Ansehen. Einzelne Bereiche können Sie zusätzlich unter „Can view these sections“ ein- oder ausschalten.",
    },
    {
      q: "Braucht jede Mitarbeiterin einen eigenen Login?",
      a: "Nein. E-Mail und Passwort sind nur nötig, wenn sich die Person anmelden und ihren eigenen Terminplan sehen soll. Lassen Sie beides leer, steht die Person trotzdem in der Mitarbeiterliste des Salons.",
    },
    {
      q: "Warum wähle ich für jede Person die Leistungen aus, die sie ausführt?",
      a: "Weil die Buchungsseite nur die Personen anbietet, die der gewünschten Leistung zugeordnet sind. So kann die Kundschaft jede Person nur für Leistungen buchen, die sie tatsächlich ausführt.",
    },
    {
      q: "Wo lege ich eigene Arbeitszeiten für eine Mitarbeiterin fest?",
      a: "Drücken Sie in der Mitarbeiterliste auf der Karte dieser Person „Schedule“. Dort legen Sie die Arbeitszeiten nur für sie fest, unabhängig von den Öffnungszeiten des Salons.",
    },
    {
      q: "Was tue ich im System, wenn jemand den Salon verlässt?",
      a: "Drücken Sie in der Mitarbeiterliste auf der Karte der Person „Remove“. Sie erhält dann keine Buchungen mehr und kann sich nicht mehr anmelden.",
    },
    {
      q: "Können Mitarbeiter die Telefonnummern der Kundschaft sehen?",
      a: "Das hängt von den Rechten ab, die Sie vergeben. Ein Stylist sieht nur die eigenen Buchungen, Reception sieht Kundschaft und Kontaktdaten. Unter „Can view these sections“ gibt es außerdem einen eigenen Schalter für „Customer phone & email“.",
    },
  ],
  related: ["dich-vu", "gio-mo-cua", "lich-hen", "doanh-thu-nhan-vien"],
};

export default article;
