import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chi-nhanh/${name}.webp`;
const shot = (name: string) => `/wiki/chi-nhanh/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-mehrere-filialen-verwalten",
  lesson: "chi-nhanh",
  category: "salon",
  title: "Mehrere Filialen verwalten: eine neue Filiale anlegen und einen Buchungslink für die ganze Salonkette nutzen",
  metaTitle: "Mehrere Filialen verwalten: Salonkette in einem Konto",
  metaDescription:
    "So führen Sie eine Salonkette bei VaraaAi: Filiale in den Einstellungen anlegen, Leistungen und Mitarbeiter einrichten, wechseln und eine Kettenseite teilen.",
  keyword: "mehrere Filialen verwalten",
  keywords: [
    "Salon mit mehreren Standorten",
    "zweite Filiale eröffnen Nagelstudio",
    "Software für Salonketten",
    "Filiale hinzufügen bei VaraaAi",
    "eine Buchungsseite für alle Filialen",
    "mehrere Standorte in einem Konto",
  ],
  excerpt: "Alle Filialen liegen im selben Konto, und jeder Standort hat eigene Buchungsseite, eigenen Kalender und eigene Mitarbeiter. Gewechselt wird mit einem Tipp.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-toc-cho-khach-tai-chi-nhanh-moi"),
    alt: "Eine Friseurin in cremefarbener Jacke bürstet das Haar einer blonden Kundin auf einem lila Samtstuhl, in einem Raum mit drei goldgerahmten Spiegeln",
  },
  takeaways: [
    "Für einen weiteren Standort brauchen Sie **kein neues Konto**: Alle Filialen liegen im selben Konto.",
    "Sie legen ihn unter **„Einstellungen“, im Bereich „Branches“, mit „Filiale hinzufügen“** an, füllen die Angaben aus und drücken „Antrag einreichen“.",
    "Jede Filiale hat **eigene Buchungsseite, eigenen Kalender und eigene Mitarbeiter**, die Zahlen vermischen sich also nie.",
    "Ab zwei Filialen erscheint oben im Dashboard eine Auswahl **„Filiale“**, mit der Sie zwischen den Standorten wechseln.",
    "Die **gemeinsame Buchungsseite der Kette** ist ein einziger Link: Kunden wählen eine Filiale und buchen.",
  ],
  intro: [
    "Mehrere Filialen verwalten müssen Sie ab dem Tag, an dem Sie den Mietvertrag für einen zweiten Standort unterschreiben. Ab dann reicht ein Terminbuch nicht mehr: zwei Adressen, zwei Teams, zwei Öffnungszeiten und Kunden, die sicher sein wollen, an welchem Standort sie buchen.",
    "Diese Anleitung folgt der Lektion „Several branches“ der VaraaAi Academy. Danach legen Sie in Ihrem bestehenden Konto eine neue Filiale an, wissen, was für diesen Standort neu eingerichtet werden muss, wechseln beim Verwalten zwischen den Standorten und wissen, wann Sie Kunden einen gemeinsamen Link für die ganze Kette schicken.",
  ],
  sections: [
    {
      id: "standorte-trennen",
      title: "Warum mehrere Standorte getrennt geführt werden sollten",
      blocks: [
        { p: "Viele Inhaberinnen schreiben beim zweiten Standort zunächst alles in ein Terminbuch, mit einem Kürzel vor dem Namen der Kundin. Das geht schnell schief. Eine Kundin bucht an einem Standort und steht am anderen. Die Mitarbeiter beider Häuser stehen in einer Liste. Und am Monatsende weiß niemand, welcher Standort gut läuft." },
        { p: "VaraaAi geht den umgekehrten Weg: ein Konto, mehrere Filialen, und jede Filiale ist ein vollständiger Salon. Jeder Standort hat eigene Buchungsseite, eigenen Kalender und eigene Mitarbeiter. Kalender und Zahlen bleiben getrennt, und Sie melden sich trotzdem nur einmal an." },
        { img: { src: img("tho-cat-toc-nam-tai-co-so-thu-hai"), alt: "Ein bärtiger Barbier in dunkelgrüner Weste schneidet einem Kunden auf einem braunen Ledersessel neben einem großen Fenster die Haare", caption: "Jeder Standort hat sein eigenes Team und seine eigenen Kunden, also braucht er auch einen eigenen Kalender." } },
        { p: "Die Trennung hilft auch den Kunden. Wer in der Nähe des neuen Standorts wohnt, muss nur dessen freie Zeiten und dessen Team sehen und nicht die Mitarbeiterliste eines Salons am anderen Ende der Stadt durchlesen." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Das Formular für die neue Filiale, die Schaltfläche „Filiale hinzufügen“ und die Auswahl „Filiale“ erscheinen auf Deutsch; einige Beschriftungen in den Einstellungen, etwa der Bereich „Branches“, noch auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vorbereiten, bevor Sie eine neue Filiale anlegen",
      blocks: [
        { p: "Das Formular für die neue Filiale fragt dieselben Angaben ab wie bei der [Registrierung Ihres ersten Salons](lesson:dang-ky-salon). Halten Sie Folgendes bereit, dann füllen Sie es in einem Zug aus:" },
        {
          ul: [
            "**Den Namen der Filiale.** Hängen Sie Stadtteil oder Straße an den Salonnamen an, dann unterscheiden Kunden die beiden Standorte schon am Namen.",
            "**Eine Kurzbeschreibung** des neuen Standorts.",
            "**Die Hauptkategorie der Leistungen** an diesem Standort. Zwei Standorte müssen nicht dieselbe Art von Leistungen anbieten.",
            "**Die vollständige Adresse, Land und Stadt.**",
            "**Eine eigene Telefonnummer des neuen Standorts**, damit Kunden dort anrufen, wo sie tatsächlich hingehen.",
          ],
        },
        { note: "Der Hinweis unter dem Feld „Land“ erklärt, dass das Land die Zeitzone des Salons festlegt, die Sie später in den Einstellungen ändern können. Liegt die neue Filiale in einem anderen Land als die erste, etwa in Österreich statt in Deutschland, wählen Sie das Land dieser Filiale, damit die Terminzeiten der Ortszeit entsprechen.", kind: "info", title: "Das Feld „Land“ und die Zeitzone" },
      ],
    },
    {
      id: "getrennt-und-gemeinsam",
      title: "Was zwischen den Filialen getrennt ist und was gemeinsam",
      blocks: [
        { p: "Wer diese Grenze vor dem Start kennt, ändert nichts an der falschen Stelle." },
        {
          table: {
            head: ["Bereich", "Getrennt oder gemeinsam", "Was das bedeutet"],
            rows: [
              ["Anmeldekonto", "Gemeinsam", "Eine Anmeldung, und Sie sehen alle Standorte"],
              ["Buchungsseite", "Je Filiale getrennt", "Jeder Standort hat eine eigene Seite für Kunden"],
              ["Kalender", "Je Filiale getrennt", "Buchungen eines Standorts erscheinen nicht beim anderen"],
              ["Mitarbeiter", "Je Filiale getrennt", "Kunden sehen nur das Team des Standorts, an dem sie buchen"],
              ["Buchungsseite der Kette", "Gemeinsam", "Ein Link für die ganze Kette, Kunden wählen zuerst die Filiale"],
            ],
          },
        },
        { p: "Weil Kalender und Mitarbeiter getrennt sind, gehört jede Zahl im Dashboard zu dem Standort, der gerade ausgewählt ist. Im Bereich „Branches“ ist dieser Standort mit „Viewing“ markiert. Gewöhnen Sie sich an, auf dieses Abzeichen zu schauen, bevor Sie einen Preis oder die Öffnungszeiten ändern." },
      ],
    },
    {
      id: "neue-filiale-einrichten",
      title: "Die neue Filiale einrichten: Leistungen, Mitarbeiter und Öffnungszeiten",
      blocks: [
        { p: "Sobald Sie „Antrag einreichen“ gedrückt haben, hat die neue Filiale ihre eigene Buchungsseite, aber die Seite ist leer. Die Lektion nennt drei Dinge, die Sie für diese Filiale anlegen, genau wie beim ersten Salon:" },
        {
          ol: [
            "[Leistungen und Preise](lesson:dich-vu). Der neue Standort hat vielleicht ein kürzeres Angebot oder andere Preise, tragen Sie also ein, was er wirklich anbietet.",
            "[Mitarbeiter](lesson:nhan-vien), die am neuen Standort arbeiten, mit den Leistungen, die jede Person ausführt.",
            "[Öffnungszeiten und freie Tage](lesson:gio-mo-cua), denn Kunden können nur innerhalb der Öffnungszeiten buchen.",
          ],
        },
        { img: { src: img("le-tan-don-khach-tai-quay-mot-chi-nhanh"), alt: "Eine Rezeptionistin in lila Jacke reicht einer Kundin im cremefarbenen Mantel an einem Marmortresen ein Glas Wasser, dahinter warten Kundinnen auf Samtstühlen", caption: "Eine neue Filiale bekommt erst Buchungen, wenn Leistungen, Mitarbeiter und Öffnungszeiten angelegt sind." } },
        { p: "Schicken Sie den Link der neuen Filiale erst an Kunden, wenn alle drei Punkte erledigt sind. Eine Buchungsseite ohne wählbare Leistungen lässt Kunden glauben, der Standort habe noch nicht geöffnet." },
        { note: "Öffnen Sie die Buchungsseite der neuen Filiale auf Ihrem Handy und machen Sie selbst eine Testbuchung. Sie sehen sofort, welche Leistung oder welche Öffnungszeit noch fehlt.", kind: "tip", title: "Eine Testbuchung machen" },
      ],
    },
    {
      id: "buchungsseite-der-kette",
      title: "Eine Buchungsseite für die ganze Salonkette oder ein Link pro Standort",
      blocks: [
        { p: "In den „Einstellungen“ finden Sie, sobald das Konto zwei oder mehr Filialen hat, auch die „Gemeinsame Buchungsseite der Kette (alle Filialen)“. Das ist ein einziger Link: Kunden öffnen ihn, wählen eine Filiale und buchen. Für die ganze Kette teilen Sie nur einen Link." },
        { p: "Jede Filiale behält ihren eigenen Link. Welchen Sie nehmen, hängt davon ab, ob die Kundin schon weiß, an welchen Standort sie möchte. Die Tabelle ist ein Vorschlag dieser Anleitung:" },
        {
          table: {
            head: ["Wohin der Link geht", "Was Sie nehmen"],
            rows: [
              ["Die gemeinsame Facebook- oder Instagram-Seite der Marke", "Die Buchungsseite der Kette, denn die Leser wohnen überall"],
              ["Ein QR-Plakat an der Tür eines Standorts", "Den Link dieses Standorts, denn die Kundin steht direkt davor"],
              ["Eine Nachricht an Stammkunden eines Standorts", "Den Link des Standorts, den die Kundin schon besucht"],
              ["Visitenkarten oder Flyer für die ganze Kette", "Die Buchungsseite der Kette"],
            ],
          },
        },
        { img: { src: img("chu-salon-cam-may-tinh-bang-quan-ly-chuoi-salon"), alt: "Eine Frau mit lockigem Haar in lila Seidenbluse steht mit einem Tablet am Marmortresen, hinter ihr ein heller Salon mit goldgerahmten Spiegeln", caption: "Mit dem Link der Kette merken und teilen Sie nur eine Adresse für alle Standorte." } },
        { p: "Wie Sie Link und QR-Code jedes Standorts bekommen, zeigt die Anleitung zum [Teilen des Buchungslinks](lesson:chia-se-link). Um den Code als Türaufkleber zu drucken, lesen Sie die Anleitung zum [QR-Plakat](lesson:poster-qr)." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen, wenn Sie mehrere Standorte führen",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Oben im Dashboard ist keine Auswahl „Filiale“ zu sehen", "Sie erscheint erst, wenn das Konto zwei oder mehr Filialen hat"],
              ["Sie sind nicht sicher, welchen Standort Sie gerade bearbeiten", "In den „Einstellungen“ den Bereich „Branches“ öffnen. Der Standort, den Sie verwalten, ist mit „Viewing“ markiert"],
              ["Eine Kundin fragt nach dem Buchungslink, ohne den Standort zu nennen", "Die Buchungsseite der Kette schicken, dann wählt sie die Filiale selbst"],
              ["Die neue Filiale hat noch keine Buchung bekommen", "Prüfen, ob für diese Filiale Leistungen, Mitarbeiter und Öffnungszeiten angelegt sind"],
            ],
          },
        },
        { p: "Mit mehreren Standorten lohnen sich zwei weitere Anleitungen: die [Übersicht mit den Salon-Kennzahlen](lesson:tong-quan), um jeden Morgen zu sehen, wie das Geschäft läuft, und die [Lagerverwaltung im Salon](lesson:kho-hang), die zeigt, wie viel Material jede Filiale hat." },
      ],
    },
  ],
  howTo: {
    title: "Eine Filiale anlegen und mehrere Filialen in VaraaAi verwalten: die Schritte",
    id: "filiale-anlegen-schritte",
    after: "vorbereitung",
    lead: "Die sieben Schritte führen vom Öffnen der Einstellungen bis zu einem gemeinsamen Buchungslink für die ganze Kette.",
    steps: [
      {
        name: "„Einstellungen“ öffnen und zu „Branches“ scrollen",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Einstellungen“ und scrollen Sie zum Bereich „Branches“. Dort stehen Ihre Standorte. Der, den Sie gerade verwalten, ist mit „Viewing“ markiert.",
        image: { src: shot("branches-section-in-settings"), alt: "Der golden umrandete englische Filialbereich in den Einstellungen mit der Erklärung, dass jede Filiale eigene Buchungsseite, Kalender und Mitarbeiter hat, darunter der aktive Salon und die Schaltfläche zum Hinzufügen" },
      },
      {
        name: "„Filiale hinzufügen“ drücken",
        text: "Drücken Sie „Filiale hinzufügen“ direkt unter der Liste der Standorte. Es öffnet sich ein Formular für die Angaben der neuen Filiale. Sie bleiben in Ihrem bestehenden Konto und müssen sich nicht neu registrieren.",
        image: { src: shot("add-branch-button"), alt: "Die golden umrandete Schaltfläche zum Hinzufügen einer Filiale direkt unter dem aktiven Salon im englischen Filialbereich" },
      },
      {
        name: "Name, Kurzbeschreibung und Kategorie eintragen",
        text: "Füllen Sie „Name des Unternehmens“ für die Filiale aus, schreiben Sie ein paar Zeilen in „Kurzbeschreibung“ und wählen Sie die „Dienstleistungskategorie“. Nehmen Sie einen Namen, den Kunden vom ersten Standort unterscheiden können, denn bei zwei gleichen Namen wählen Kunden leicht den falschen.",
        image: { src: shot("new-branch-business-name-description"), alt: "Englisches Formular für die neue Filiale mit den golden umrandeten Feldern für Unternehmensname und Kurzbeschreibung, darunter die Kategorie Spa und Massage und das Adressfeld" },
      },
      {
        name: "Adresse, Land, Stadt und Telefonnummer eintragen",
        text: "Tragen Sie die „Adresse“ ein, wählen Sie das „Land“ und füllen Sie „Stadt“ und „Telefonnummer“ der neuen Filiale aus. Diese Adresse suchen Kunden später, also geben Sie Straße und Hausnummer vollständig an.",
        image: { src: shot("new-branch-country-city-phone"), alt: "Englisches Landfeld mit dem Hinweis zur Zeitzone sowie die Felder für Stadt und Telefonnummer der neuen Filiale, golden umrandet über der Schaltfläche zum Einreichen" },
      },
      {
        name: "„Antrag einreichen“ drücken",
        text: "Lesen Sie alles noch einmal durch und drücken Sie unten im Formular „Antrag einreichen“. Die neue Filiale bekommt ihre eigene Buchungsseite.",
        image: { src: shot("submit-application-new-branch"), alt: "Das Ende des englischen Filialformulars mit Adresse, Land, Stadt und Telefonnummer und der golden umrandeten schwarzen Schaltfläche zum Einreichen des Antrags" },
      },
      {
        name: "Leistungen, Mitarbeiter und Öffnungszeiten der neuen Filiale anlegen",
        text: "Legen Sie für diese Filiale Leistungen, Mitarbeiter und Öffnungszeiten an, genau wie beim ersten Salon. Erst dann haben Kunden etwas zur Auswahl und Zeiten zum Buchen.",
      },
      {
        name: "Mit der Auswahl „Filiale“ wechseln und den Link der Kette teilen",
        text: "Ab zwei Filialen erscheint oben im Dashboard die Auswahl „Filiale“. Ein Tipp darauf, und Sie wechseln zwischen den Standorten. In den „Einstellungen“ holen Sie sich mit der gemeinsamen Buchungsseite der Kette einen einzigen Link für Kunden.",
      },
    ],
  },
  faq: [
    {
      q: "Brauche ich für eine weitere Filiale ein neues VaraaAi-Konto?",
      a: "Nein. Alle Filialen liegen im selben Konto. Sie legen den neuen Standort in den „Einstellungen“ im Bereich „Branches“ an und melden sich weiter wie gewohnt an.",
    },
    {
      q: "Wo lege ich in VaraaAi eine neue Filiale an?",
      a: "Öffnen Sie die „Einstellungen“, scrollen Sie zum Bereich „Branches“ und drücken Sie „Filiale hinzufügen“. Tragen Sie Name, Kurzbeschreibung, Dienstleistungskategorie, Adresse, Land, Stadt und Telefonnummer ein und drücken Sie „Antrag einreichen“.",
    },
    {
      q: "Was hat jede Filiale für sich?",
      a: "Jede Filiale hat eigene Buchungsseite, eigenen Kalender und eigene Mitarbeiter. Dadurch bleiben Kalender und Zahlen jedes Standorts getrennt.",
    },
    {
      q: "Wie wechsle ich beim Verwalten zwischen den Filialen?",
      a: "Hat das Konto zwei oder mehr Filialen, erscheint oben im Dashboard die Auswahl „Filiale“. Tippen Sie darauf und wählen Sie den Standort, den Sie verwalten möchten.",
    },
    {
      q: "Wofür ist die gemeinsame Buchungsseite der Kette?",
      a: "Sie ist ein einziger Link für die ganze Kette. Kunden öffnen ihn, wählen eine Filiale und buchen, Sie teilen also einen Link statt mehrerer.",
    },
    {
      q: "Können Kunden sofort bei der neuen Filiale buchen?",
      a: "Die neue Filiale hat ihre eigene Buchungsseite, sobald Sie den Antrag eingereicht haben. Legen Sie für sie Leistungen, Mitarbeiter und Öffnungszeiten an wie beim ersten Salon, damit Kunden etwas zur Auswahl haben.",
    },
  ],
  related: ["tong-quan", "kho-hang", "dang-ky-salon", "chia-se-link"],
};

export default article;
