import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dich-vu/${name}.webp`;
const shot = (name: string) => `/wiki/dich-vu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-leistungen-preise-dauer-anlegen",
  lesson: "dich-vu",
  category: "salon",
  title: "Leistungen und Preise anlegen: so bauen Sie die Leistungsliste Ihres Salons für die Online-Buchung auf",
  metaTitle: "Leistungen und Preise anlegen: Dauer, Pufferzeit, Anzahlung",
  metaDescription:
    "So legen Nagel-, Friseur-, Wimpern- und Spa-Salons ihre Leistungen bei VaraaAi an: Name, Dauer, Aufräumzeit, Preis, Anzahlung und wer die Leistung ausführt.",
  keyword: "Leistungen und Preise anlegen",
  keywords: [
    "Leistungsliste Salon online",
    "Behandlungsdauer festlegen",
    "Pufferzeit zwischen zwei Kunden",
    "Anzahlung bei Online-Buchung",
    "Leistungen im Nagelstudio benennen",
    "Dienstleistung duplizieren",
    "Reihenfolge der Leistungen ändern",
  ],
  excerpt: "Jede Leistung braucht einen klaren Namen, eine echte Dauer, einen Preis und die Personen, die sie ausführen. Die Kundschaft sieht genau, was Sie eintragen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-lam-mong-cho-khach-tai-ban"),
    alt: "Eine blonde Nageldesignerin lackiert am Holztisch neben einem großen Salonfenster die Nägel einer Kundin mit kastanienbraunem Haar",
  },
  takeaways: [
    "Leistungen und Preise sieht die Kundschaft beim Buchen zuerst, und zwar **genau so, wie Sie sie eintragen**.",
    "Die **Dauer** ist die echte Arbeitszeit. Die **Aufräumzeit danach** ist die Lücke, die der Kalender zwischen zwei Kundinnen freihält.",
    "Die goldene Zeile **„Customers see: …“** zeigt Dauer und Preis vor dem Speichern so, wie die Kundschaft sie sieht.",
    "Gebucht werden können nur die Mitarbeiter, die Sie unter „Who performs it“ für diese Leistung ankreuzen.",
    "Mit „Duplicate“ entsteht schnell eine ähnliche Leistung, und mit dem Griff ⋮⋮ ziehen Sie die Reihenfolge zurecht, die die Kundschaft sieht.",
  ],
  intro: [
    "Wenn Sie Leistungen und Preise für die Online-Buchung anlegen, unterscheidet sich die Liste in einem Punkt von der Preistafel an der Wand: Jede Zeile steuert auch Ihren Kalender. Der Name sagt der Kundin, was sie bucht, die Dauer sagt dem Kalender, wie viele Minuten er blockiert, und die Mitarbeiterauswahl entscheidet, wen die Kundin wählen kann.",
    "Diese Anleitung folgt der Lektion „Add services and prices“ der VaraaAi Academy. Danach legen Sie eine vollständige Leistung selbst an, verstehen jedes Feld im Teil „Time & price“ und ordnen die ganze Liste so, dass die Kundschaft schnell findet, was sie sucht.",
  ],
  sections: [
    {
      id: "warum-klare-leistungsliste",
      title: "Warum eine klare Leistungsliste dem Salon mehr Buchungen bringt",
      blocks: [
        { p: "Öffnet eine Kundin die Seite eines Salons, schaut sie zuerst auf die Leistungen. Sie will drei Antworten: Macht der Salon, was ich brauche, wie lange dauert es und was kostet es. Eine Zeile mit Name, Dauer und Preis beantwortet alle drei, ohne dass jemand eine Nachricht schreiben muss." },
        { p: "Bei VaraaAi ist der Bereich „Dienstleistungen“ in der Verwaltung die gesamte Leistungsliste des Salons mit Preisen und Dauer. Die Karte oben sagt es deutlich: Genau das sieht die Kundschaft, wenn sie online bucht. Wie es aus Kundensicht aussieht, zeigt die Anleitung [Beauty-Termin online buchen](lesson:dat-lich-online)." },
        { p: "Eine falsche Dauer richtet mehr Schaden an als ein falscher Preis. Tragen Sie weniger Zeit ein, als die Arbeit braucht, steht die nächste Kundin pünktlich da, während die Kollegin noch beschäftigt ist. Tragen Sie mehr ein, füllt sich der Tag mit Lücken, die niemand buchen kann." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Die Eingabefelder des Formulars sind auf Deutsch beschriftet, die Abschnittsüberschriften und die Schaltflächen der Leistungsliste erscheinen noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-vorbereiten",
      title: "Was Sie vorbereiten, bevor Sie Leistungen und Preise anlegen",
      blocks: [
        { p: "Schreiben Sie die Liste der Leistungen auf Papier, bevor Sie die Verwaltung öffnen. Für jede Leistung brauchen Sie fünf Angaben:" },
        {
          ul: [
            "**Den Namen**, den die Kundschaft verwendet, nicht die interne Abkürzung des Salons.",
            "**Die echte Arbeitszeit**, vom Hinsetzen der Kundin bis zum Ende der Arbeit.",
            "**Die Zeit zum Aufräumen und Wechseln der Instrumente** vor der nächsten Kundin.",
            "**Den Preis** und die Währung, in der der Salon abrechnet.",
            "**Wer im Salon** die Leistung ausführen kann.",
          ],
        },
        { note: "Unter „Who performs it“ wählen Sie aus den Personen, die schon als Mitarbeiter angelegt sind. Die Verknüpfung geht auch andersherum: Wenn Sie [einen Mitarbeiter hinzufügen](lesson:nhan-vien), wählen Sie die Leistungen, die diese Person anbietet. Beide Wege führen zum selben Ergebnis.", kind: "info", title: "Erst Leistungen oder erst Mitarbeiter?" },
      ],
    },
    {
      id: "namen-und-beschreibung",
      title: "Leistungen benennen und Beschreibungen schreiben, die die Kundschaft versteht",
      blocks: [
        { p: "Ein Leistungsname sollte so klingen, wie die Kundin ihn am Telefon sagen würde: Gellack Maniküre, Herrenhaarschnitt, Classic Wimpernverlängerung. Vermeiden Sie Kürzel oder Paketnamen, die nur Ihr Team versteht, und schreiben Sie die Namen in der Sprache, die Ihre Kundschaft liest." },
        { p: "Die „Beschreibung“ „wird unter dem Namen der Dienstleistung angezeigt, wenn ein Kunde sie auswählt“. Eine Zeile reicht, solange sie sagt, was die Leistung umfasst. Im Lektionsvideo hat die Beispielleistung French manicure die Beschreibung Classic French tips with a glossy gel finish, also klassische French-Spitzen mit glänzendem Gel-Finish." },
        { p: "Die „Dienstleistungsgruppe“ ist freiwillig und dient dazu, die Liste in Gruppen zu ordnen. Ein Salon, der Hände, Füße und Wimpern anbietet, sollte Gruppen nutzen, damit die Kundschaft keine lange, gemischte Liste lesen muss." },
        { note: "Gibt es eine Leistung in zwei Varianten, etwa für Hände und Füße, legen Sie zwei getrennte Leistungen mit eigener Dauer und eigenem Preis an. Drücken Sie bei der ersten „Duplicate“ und ändern Sie nur Name und Preis.", kind: "tip", title: "Kleiner Tipp" },
      ],
    },
    {
      id: "dauer-aufraeumzeit-anzahlung",
      title: "Behandlungsdauer, Pufferzeit und Anzahlung",
      blocks: [
        { p: "Der Teil „Time & price“ hat fünf Felder. Jedes wirkt auf seine Weise auf den Kalender oder auf das, was die Kundschaft sieht:" },
        {
          table: {
            head: ["Feld", "Was es bewirkt", "Was Sie eintragen"],
            rows: [
              ["„Dauer (Minuten)“", "Wie lange die Leistung dauert. Eine Vorgabe antippen oder beliebige Minuten eintippen", "Die Zeit eines normalen Termins, nicht Ihres schnellsten"],
              ["„Aufräumzeit danach (Minuten)“", "Die Pause zwischen zwei Kundinnen. Der Kalender hält sie nach jedem Termin frei", "Genug, um den Tisch abzuwischen, saubere Instrumente bereitzulegen und die Hände zu waschen"],
              ["„Währung“", "Die Währung, die neben dem Preis steht", "Die Währung, in der der Salon abrechnet"],
              ["„Preis“", "Der Betrag, den die Kundschaft beim Buchen sieht", "Den Preis, den Sie tatsächlich verlangen"],
              ["„Anzahlung“", "Eine Vorauszahlung, als optional gekennzeichnet", "Nur ausfüllen, wenn die Kundschaft anzahlen soll"],
            ],
          },
        },
        { img: { src: shot("cleanup-time-after-each-client"), alt: "Englische Ansicht des Teils für Zeit und Preis mit dem golden umrandeten Feld für die Aufräumzeit in Minuten unter den Vorgaben für die Dauer", caption: "Die Aufräumzeit steht direkt unter der Dauer. Bleibt sie auf 0, können zwei Termine ohne Lücke aufeinander folgen." } },
        { p: "Die Aufräumzeit lassen viele Betreiber weg und rennen dann den ganzen Tag der Uhr hinterher. Zwischen zwei Kundinnen muss der Tisch abgewischt und das Werkzeug gewechselt werden, wie in der Anleitung zum [Desinfizieren der Instrumente](lesson:ve-sinh-dung-cu) beschrieben. Tragen Sie die Lücke ein, hält der Kalender diese Zeit für Sie frei." },
      ],
    },
    {
      id: "bearbeiten-duplizieren-sortieren",
      title: "Leistungen bearbeiten, duplizieren, ausblenden und sortieren",
      blocks: [
        { p: "Nach dem Speichern erscheint die neue Leistung sofort in der Liste. Jede Leistung hat vier Schaltflächen und einen Griff:" },
        {
          table: {
            head: ["Schaltfläche", "Wann Sie sie nutzen"],
            rows: [
              ["„Edit“", "Name, Dauer, Preis oder ausführende Mitarbeiter ändern"],
              ["„Duplicate“", "Schnell eine ähnliche Leistung anlegen und nur Name und Preis ändern"],
              ["„Add-ons“", "Zusatzleistungen an diese Leistung hängen"],
              ["„Hide“", "Eine Leistung vorübergehend aus dem Angebot nehmen"],
              ["Der Griff ⋮⋮ links", "Nach oben oder unten ziehen, um die Reihenfolge zu ändern. In dieser Reihenfolge sieht die Kundschaft die Leistungen beim Buchen"],
            ],
          },
        },
        { img: { src: shot("edit-duplicate-add-ons-hide-buttons"), alt: "Englische Leistungsliste eines Salons mit Gel-Maniküre und Gel-Pediküre, jeweils mit Dauer, Preis und den Schaltflächen zum Bearbeiten, Duplizieren, für Zusatzleistungen und zum Ausblenden", caption: "Die Schaltfläche „Duplicate“ ist golden umrandet. Die Zeile oben erinnert daran, dass die Kundschaft Ihre Reihenfolge sieht." } },
        { p: "Die Reihenfolge verdient eine Minute Nachdenken. Setzen Sie die meistgebuchten Leistungen nach oben, denn auf dem Handy sieht die Kundin nur die ersten Zeilen, bevor sie scrollen muss." },
        { img: { src: shot("drag-handle-reorder-services"), alt: "Englische Leistungsliste mit dem golden umrandeten Griff aus sechs Punkten links neben der Gel-Maniküre, mit dem man Leistungen in die gewünschte Reihenfolge zieht" } },
      ],
    },
    {
      id: "wenn-die-liste-steht",
      title: "Wenn Ihre Leistungsliste fertig ist",
      blocks: [
        { p: "Mit der fertigen Liste hat die Buchungsseite etwas, das die Kundschaft auswählen kann. Bevor sie eine Uhrzeit wählen kann, bleiben zwei Aufgaben: [Mitarbeiter hinzufügen und Zugriffsrechte vergeben](lesson:nhan-vien) und [Öffnungszeiten festlegen](lesson:gio-mo-cua), denn gebucht wird nur, solange der Salon geöffnet ist." },
        { p: "Haben Sie bei einer Leistung eine Anzahlung eingetragen, schreiben Sie klare Stornierungsbedingungen, damit die Kundschaft die Regeln vorher kennt. Darum geht es in der Anleitung zu [Stornierungsbedingungen und Zahlungsarten](lesson:thanh-toan-chinh-sach). Brauchen Sie eine Preisliste zum Ausdrucken oder für soziale Medien, sehen Sie sich die Lektion zur [Preisliste](lesson:bang-gia) an." },
      ],
    },
  ],
  howTo: {
    title: "Eine Leistung mit Preis und Dauer bei VaraaAi anlegen: die Schritte",
    id: "leistung-anlegen-schritte",
    after: "was-vorbereiten",
    lead: "Die acht Schritte gehen das Formular „Neue Dienstleistung“ von oben nach unten durch, in derselben Reihenfolge wie das Lektionsvideo.",
    steps: [
      {
        name: "„Dienstleistungen“ öffnen und „Add service“ drücken",
        text: "Tippen Sie in der Verwaltung im Menü auf „Dienstleistungen“. Hier liegt die gesamte Leistungsliste des Salons. Drücken Sie die goldene Schaltfläche „Add service“, um das Formular für eine neue Leistung zu öffnen.",
        image: { src: shot("services-menu-add-service-button"), alt: "Englische Verwaltung des Salons mit golden umrandetem Menüpunkt für Dienstleistungen und der Karte mit der Leistungsliste samt Schaltfläche zum Hinzufügen" },
      },
      {
        name: "„Name der Dienstleistung“ eintragen und eine Gruppe wählen",
        text: "Tippen Sie im Teil „Basics“ den „Name der Dienstleistung“ ein, zum Beispiel French Maniküre. Wählen Sie eine „Dienstleistungsgruppe“, wenn Sie Ihre Liste in Gruppen ordnen, oder lassen Sie „Keine Gruppe“ stehen. Benennen Sie die Leistung so, wie die Kundschaft sie nennt, dann erkennt sie sie sofort.",
        image: { src: shot("service-name-under-basics"), alt: "Englisches Formular für eine neue Leistung mit dem Teil für die Grundangaben und dem golden umrandeten Namensfeld mit French manicure" },
      },
      {
        name: "Eine Zeile „Beschreibung“ schreiben",
        text: "Sagen Sie kurz, was die Leistung umfasst. Diese Zeile erscheint direkt unter dem Leistungsnamen, wenn eine Kundin die Leistung auswählt. Schreiben Sie sie also für jemanden, der Ihren Salon noch nie besucht hat.",
        image: { src: shot("short-service-description"), alt: "Englisches Beschreibungsfeld mit einem Satz über klassische French-Spitzen mit glänzendem Gel-Finish, golden umrandet, darunter der Teil für Zeit und Preis" },
      },
      {
        name: "Die Dauer wählen",
        text: "Gehen Sie weiter zu „Time & price“. Tippen Sie unter „Dauer (Minuten)“ eine der Vorgaben an, zum Beispiel 45 Minuten, oder tragen Sie im Feld darunter beliebige Minuten ein. Nehmen Sie die Zeit, die die Arbeit in Ihrem Salon wirklich braucht.",
        image: { src: shot("choose-service-duration-minutes"), alt: "Englische Ansicht der Vorgaben für die Dauer mit 15, 30, 45, 60, 90 und 120 Minuten, golden umrandet, 45 ist ausgewählt" },
      },
      {
        name: "„Aufräumzeit danach“ ausfüllen",
        text: "Tragen Sie die Minuten ein, die Sie zwischen zwei Kundinnen brauchen. Der Kalender hält diese Lücke dann nach jedem Termin frei, damit die nächste Kundin nicht direkt an die vorige gebucht wird.",
      },
      {
        name: "Währung wählen, Preis und Anzahlung eintragen",
        text: "Wählen Sie die „Währung“ und tragen Sie den „Preis“ ein. Soll die Kundschaft im Voraus zahlen, füllen Sie auch die „Anzahlung“ aus; sie ist als optional gekennzeichnet. Prüfen Sie an der goldenen Zeile „Customers see: …“ darunter, ob Dauer und Preis so erscheinen, wie Sie es wollen.",
        image: { src: shot("customers-see-duration-and-price"), alt: "Englische Felder für Preis und optionale Anzahlung, darunter golden umrandet die Zeile, die 45 Minuten und 50 Euro als Kundenansicht zeigt" },
      },
      {
        name: "Auswählen, wer die Leistung ausführt",
        text: "Tippen Sie unter „Who performs it“ die Mitarbeiter an, die diese Leistung anbieten können, oder drücken Sie „Select all“. Gebucht werden können nur die Personen, die für die Leistung ausgewählt sind. Kreuzen Sie also niemanden an, der sie noch nicht beherrscht.",
        image: { src: shot("who-performs-it-staff"), alt: "Englische Mitarbeiterauswahl mit drei golden umrandeten Personen, Emma, Sofia und Léa, und rechts der Möglichkeit, alle auszuwählen" },
      },
      {
        name: "„Speichern“ drücken",
        text: "Scrollen Sie nach unten und drücken Sie „Speichern“. Die neue Leistung erscheint sofort mit Dauer und Preis in der Liste. Wiederholen Sie das für die übrigen Leistungen oder nehmen Sie „Duplicate“ für die, die fast gleich sind.",
      },
    ],
  },
  faq: [
    {
      q: "Was ist die Aufräumzeit danach bei einer Leistung?",
      a: "Es ist die Pause zwischen zwei Kundinnen. Nach jedem Termin dieser Leistung hält der Kalender die eingetragenen Minuten frei, damit Sie Zeit haben, den Platz aufzuräumen und sich auf die nächste Kundin vorzubereiten.",
    },
    {
      q: "Wie viele Minuten trage ich für eine Leistung im Buchungssystem ein?",
      a: "Tragen Sie die Zeit ein, die die Arbeit in Ihrem Salon wirklich dauert. Sie können eine Vorgabe wie 45 Minuten antippen oder beliebige Minuten eintippen. Nehmen Sie die Zeit eines normalen Termins, damit der Tag nicht aus dem Takt gerät.",
    },
    {
      q: "Muss ich bei der Online-Buchung eine Anzahlung verlangen?",
      a: "Nein. Das Feld „Anzahlung“ ist optional. Füllen Sie es nur aus, wenn die Kundschaft für diese Leistung im Voraus etwas zahlen soll, sonst lassen Sie es leer.",
    },
    {
      q: "Wie lege ich schnell mehrere ähnliche Leistungen an?",
      a: "Drücken Sie bei einer vorhandenen Leistung auf „Duplicate“. Die Leistung wird kopiert, und Sie ändern nur Name und Preis, statt alles neu einzutippen.",
    },
    {
      q: "Warum kann die Kundschaft für eine Leistung eine bestimmte Mitarbeiterin nicht wählen?",
      a: "Weil diese Person für die Leistung unter „Who performs it“ nicht angekreuzt ist. Gebucht werden können nur Mitarbeiter, die der Leistung zugeordnet sind. Drücken Sie bei der Leistung auf „Edit“ und kreuzen Sie die Person an.",
    },
    {
      q: "Wie ändere ich die Reihenfolge der Leistungen auf der Buchungsseite?",
      a: "Ziehen Sie unter „Dienstleistungen“ den Griff ⋮⋮ links neben jeder Leistung nach oben oder unten. Genau in dieser Reihenfolge sieht die Kundschaft die Leistungen beim Buchen.",
    },
  ],
  related: ["nhan-vien", "gio-mo-cua", "thanh-toan-chinh-sach", "bang-gia"],
};

export default article;
