import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tien-ich-nhom/${name}.webp`;
const shot = (name: string) => `/wiki/tien-ich-nhom/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "mitarbeiterschulung-salon-teamchat-mitteilungen",
  lesson: "tien-ich-nhom",
  category: "salon",
  title: "Mitarbeiterschulung im Salon: Teamchat, Mitteilungen ans Team und eine eigene Schulungsbibliothek",
  metaTitle: "Mitarbeiterschulung im Salon: Teamchat und Mitteilungen",
  metaDescription:
    "So nutzen Sie den Team hub von VaraaAi mit Ihrem Salonteam: Teamchat, Mitteilungen mit Lesebestätigung und Pflichtlektionen, bei denen Sie sehen, wer fertig ist.",
  keyword: "Mitarbeiterschulung im Salon",
  keywords: [
    "neue Mitarbeiterin im Nagelstudio einarbeiten",
    "Teamchat für Salons",
    "Hausregeln für Mitarbeiter im Salon",
    "Arbeitsabläufe im Salon festhalten",
    "Lesebestätigung für Mitteilungen",
    "interne Kommunikation im Salon",
    "Pflichtschulung für Mitarbeiter",
  ],
  excerpt: "Ein gemeinsamer Ort für Inhaberin und Team: Gruppenchat, offizielle Mitteilungen mit Lesebestätigung und eine Schulungsbibliothek, die das Team auf dem Handy öffnet.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("doi-ngu-tho-lam-viec-trong-salon-toc-lon"),
    alt: "Mehrere Friseurinnen und Friseure arbeiten an Kundinnen entlang einer Stuhlreihe in einem großen Salon mit hohen Bogenfenstern und Kronleuchtern",
  },
  takeaways: [
    "Der **„Team hub“** hat drei Hauptteile: „Team chat“, „Notices“ und „Training“.",
    "In der Gruppe **„Whole salon“** ist jedes Teammitglied schon dabei. Mit „New chat“ schreiben Sie einer einzelnen Person privat.",
    "Mitteilungen haben drei Stufen, **„Normal“, „Important“ und „Urgent“**, und lassen sich oben anheften.",
    "Schalten Sie **„Ask staff to confirm“** ein, um zu sehen, wer eine Mitteilung gelesen hat.",
    "Eine Lektion kann Schritte, einen YouTube-Link und Dateien enthalten. Mit **„Required“** verfolgen Sie, wer sie abgeschlossen hat.",
  ],
  intro: [
    "Die Mitarbeiterschulung im Salon läuft in den meisten Häusern mündlich: Eine erfahrene Kollegin zeigt der neuen etwas zwischen zwei Kundinnen, und jede behält es ein wenig anders. Dienstplanänderungen und neue Hausregeln wandern auf demselben Weg, und in einem größeren Team hat am Ende jede eine andere Version gehört.",
    "Diese Anleitung folgt der Lektion „Team hub: chat, notices and staff training“ der VaraaAi Academy. Danach nutzen Sie den Teamchat des Salons, veröffentlichen eine offizielle Mitteilung und sehen, wer sie gelesen hat, schreiben eine Schulungslektion für das ganze Team und verfolgen, wer sie abgeschlossen hat.",
  ],
  sections: [
    {
      id: "ein-ort",
      title: "Warum ein wachsendes Salonteam einen Ort für die interne Kommunikation braucht",
      blocks: [
        { p: "Ein Team von drei oder vier Leuten kann noch von Angesicht zu Angesicht reden. Kommen mehr Menschen, mehr Schichten und Teilzeitkräfte dazu, gibt es keinen Moment mehr, in dem alle gleichzeitig im Salon sind. Die Inhaberin erklärt morgens etwas, und die Nachmittagsschicht hört nie davon. Wer letzte Woche angefangen hat, kennt die Regel nicht, die letzten Monat vereinbart wurde." },
        { p: "Viele Salons nutzen eine Gruppe in einem privaten Messenger. Das geht eine Weile gut, dann zeigen sich drei Schwächen. Arbeitsnachrichten mischen sich mit privaten. Eine wichtige Ankündigung verschwindet unter ein paar Dutzend Nachrichten. Und niemand weiß sicher, ob eine Kollegin sie gelesen hat." },
        { p: "Der „Team hub“ von VaraaAi ist der gemeinsame Arbeitsbereich des ganzen Teams, getrennt von privaten Nachrichten. Er sortiert Informationen in drei Arten mit jeweils eigenem Platz: Alltagsgespräche in „Team chat“, offizielle Neuigkeiten in „Notices“ und Fachwissen in „Training“." },
        { img: { src: shot("team-hub-your-salons-workspace"), alt: "Englische Übersicht des Team hub mit der golden umrandeten Karte zum Arbeitsbereich des Salons und der Zahl der Teammitglieder", caption: "Die Übersicht des Team hub zeigt, wie viele Mitglieder das Team hat." } },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Team hub zeigt seine Beschriftungen, vom Menüpunkt bis zu den Schaltern, auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vorbereiten, bevor Sie das ganze Team dazuholen",
      blocks: [
        { p: "Die Übersicht des Team hub zeigt, wie viele Mitglieder Ihr Team hat. Passt die Zahl nicht zu den Menschen in Ihrem Salon, gehen Sie zuerst die Anleitung zum [Hinzufügen von Mitarbeitern und zu Berechtigungen](lesson:nhan-vien) durch." },
        { p: "Am meisten hilft es, vor dem Start zu vereinbaren, welche Art von Nachricht wohin gehört. Die Tabelle folgt der Beschreibung der drei Teile in der Lektion:" },
        {
          table: {
            head: ["Art der Information", "Wohin", "Warum"],
            rows: [
              ["Kurze Fragen im Laufe des Tages, ein Foto des Wunschlooks einer Kundin", "„Team chat“", "Braucht sofort eine Antwort, ist nach dem Lesen erledigt"],
              ["Dienstpläne, Hausregeln, Veranstaltungen", "„Notices“", "Offizielle Neuigkeiten der Inhaberin, die an einem Ort bleiben sollen"],
              ["Ablauf einer Leistung, Reinigung der Instrumente", "„Training“", "Wird lange genutzt, auch neue Mitarbeiter müssen es lesen"],
            ],
          },
        },
        { note: "Sagen Sie dem ganzen Salon vom ersten Tag an: Was unter „Notices“ steht, gilt als allen mitgeteilt. Fair ist diese Vereinbarung nur, wenn Sie wirklich jede offizielle Neuigkeit dort veröffentlichen.", kind: "tip", title: "Eine Vereinbarung für den ganzen Salon" },
      ],
    },
    {
      id: "teamchat",
      title: "Teamchat für Salons: wofür Sie ihn nutzen",
      blocks: [
        { p: "Unter „Team chat“ gibt es bereits die Gruppe „Whole salon“, in der jedes Mitglied automatisch ist. Sie müssen niemanden einladen, und neue Teammitglieder bleiben nicht außen vor. Nachricht tippen und senden; Fotos und Videos gehen auch." },
        { p: "Gerade Fotos und Videos machen den Chat im Beauty-Salon nützlich. Eine Nageldesignerin teilt das Set, das sie gerade fertig hat. Die Rezeption teilt das Inspirationsfoto einer Kundin und fragt, wer das machen kann. Solche Absprachen müssen schnell gehen und nicht lange aufbewahrt werden." },
        { p: "„New chat“ öffnet eine private Unterhaltung mit einer einzelnen Person. Nutzen Sie sie für Dinge, die nur diese Person betreffen, etwa eine Rückmeldung zu einer Schicht oder einen Schichttausch. Persönliches Feedback unter vier Augen ist eine Höflichkeit, die jeder Salon braucht." },
        { img: { src: shot("type-a-message-in-team-chat"), alt: "Englischer Teamchat mit dem golden umrandeten Nachrichtenfeld und der Erinnerung an die Teambesprechung am Montag um 9 Uhr, rechts die runde Senden-Schaltfläche", caption: "Nachricht tippen und rechts auf die Senden-Schaltfläche tippen." } },
      ],
    },
    {
      id: "mitteilungen",
      title: "Mitteilungen ans Team: drei Stufen, Anheften und Lesebestätigung",
      blocks: [
        { p: "„Notices“ ist für offizielle Neuigkeiten der Inhaberin: Dienstpläne, Hausregeln, Veranstaltungen. Anders als eine Chatnachricht hat eine Mitteilung einen Titel und eine Dringlichkeitsstufe und bleibt am Schwarzen Brett, bis Sie sie bearbeiten oder löschen." },
        {
          table: {
            head: ["Stufe", "Vorschlag (Beispiele)"],
            rows: [
              ["„Normal“", "Gut zu wissen, aber nicht eilig, etwa eine Salonveranstaltung im nächsten Monat"],
              ["„Important“", "Betrifft die Schichten aller, etwa der Urlaubsplan"],
              ["„Urgent“", "Muss heute bekannt sein, etwa wenn der Salon unerwartet schließt"],
            ],
          },
        },
        { p: "Die Lektion nennt nur die drei Stufen; die Beispiele sind ein Vorschlag dieser Anleitung. Wichtig ist, „Urgent“ sparsam zu verwenden. Gibt es jede Woche eine dringende Mitteilung, verliert das Wort seine Wirkung." },
        { img: { src: shot("posted-notice-important-pinned"), alt: "Englisches Schwarzes Brett mit der golden umrandeten Mitteilung zum Plan der Weihnachtswoche, als wichtig markiert und angeheftet, mit Öffnungszeiten vom 21. bis 24. Dezember", caption: "Die Beispielmitteilung im Video: der Plan für die Weihnachtswoche, als „Important“ markiert und oben angeheftet." } },
        { p: "Zwei Schalter unter der Stufe bestimmen, wie die Mitteilung behandelt wird. „Pin to top“ hält sie oben am Brett. „Ask staff to confirm“ zeigt Ihnen, wer sie gelesen hat: Mitarbeiter bestätigen mit einem Tipp, dass sie gelesen und verstanden haben, und Sie sehen, wer das getan hat. Schalten Sie es bei Hausregeln und Schichtänderungen ein. Es ersetzt die Frage, die Sie sonst jeder Person stellen würden: Hast du es gelesen?" },
        { p: "An eine Mitteilung können Sie auch Fotos, Videos und Dokumente hängen, etwa den Dienstplan als Bild." },
      ],
    },
    {
      id: "schulungsbibliothek",
      title: "Eine Schulungsbibliothek für den Salon: so schreiben Sie eine Lektion für neue Mitarbeiter",
      blocks: [
        { p: "„Training“ ist die eigene Bibliothek des Salons. Jede Lektion hat einen Titel, ein Thema, geschriebene Schritte und auf Wunsch einen YouTube-Link oder angehängte Dateien. Mitarbeiter öffnen sie und lernen jederzeit auf dem Handy." },
        { img: { src: shot("training-library-lesson-card"), alt: "Englische Schulungsbibliothek mit der golden umrandeten Karte einer Lektion zum Ablauf der Gel-Maniküre, dem Thema Behandlungstechniken und einer Dauer von 10 Minuten", caption: "Eine gespeicherte Lektion erscheint als Karte in der Bibliothek, mit Thema und Dauer." } },
        { p: "Beim Schreiben wählen Sie ein Thema. Das Video zeigt diese Themen, in der Oberfläche auf Englisch: Behandlungstechniken, Hygiene und Sicherheit, Kundenbetreuung, Produkte, Hausregeln, Verkauf und Sonstiges. Die Liste erinnert auch daran, wofür ein Salon Lektionen haben sollte." },
        { p: "Eine nützliche Lektion ist meist kurz und folgt der Reihenfolge, in der die Hände wirklich arbeiten. Ein paar Vorschläge:" },
        {
          ul: [
            "**Eine Aufgabe pro Lektion.** Der Ablauf einer Leistung ist eine Lektion, das Aufräumen des Arbeitsplatzes nach jeder Kundin eine andere.",
            "**Nummerierte Schritte schreiben**, je Schritt eine Handlung, so wie jede Fachkraft in Ihrem Salon es machen soll.",
            "**Den Grund dazuschreiben** bei Schritten, die gern übersprungen werden. Wer versteht, warum, kürzt weniger ab.",
            "**Ein Video ergänzen, wenn sich eine Bewegung schwer beschreiben lässt.** Fügen Sie einen YouTube-Link in das Videofeld ein.",
          ],
        },
        { p: "Sie müssen nicht alles neu schreiben. Die Fachlektionen der [VaraaAi Academy](/academy) können als Gerüst für die Abläufe Ihres Salons dienen, etwa [Gellack auftragen](lesson:son-gel) für die Technik und [Instrumente desinfizieren und sterilisieren](lesson:ve-sinh-dung-cu) für die Hygiene. Passen Sie sie an die Produkte und Arbeitsweise Ihres Salons an. Hygieneregeln unterscheiden sich je nach Land; richten Sie eine Hygienelektion nach den Vorgaben, die an Ihrem Standort gelten, und fragen Sie im Zweifel beim örtlichen Gesundheitsamt nach." },
        { note: "Schalten Sie „Required“ für Lektionen ein, die jede Mitarbeiterin machen muss, etwa zu Hygiene und Sicherheit. Dann verfolgen Sie, wer sie abgeschlossen hat. Schalten Sie es nicht bei jeder Lektion ein: Ist alles Pflicht, hat nichts Vorrang.", kind: "info", title: "Welche Lektionen Pflicht sein sollten" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen im Team hub",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine wichtige Mitteilung rutscht unter neueren nach unten", "Bei dieser Mitteilung „Pin to top“ einschalten"],
              ["Sie wissen nicht, wer die neuen Hausregeln gelesen hat", "Beim Veröffentlichen „Ask staff to confirm“ einschalten"],
              ["Sie möchten mit einer Person unter vier Augen sprechen", "Unter „Team chat“ auf „New chat“ tippen"],
              ["Eine neue Fachkraft kennt die Abläufe des Salons noch nicht", "Ihr „Training“ zeigen und bei den ersten Lektionen „Required“ einschalten"],
              ["Eine Bewegung lässt sich schwer in Worten erklären", "Einen YouTube-Link in die Lektion einfügen"],
            ],
          },
        },
        { p: "Die drei Teile des Team hub unterstützen auch andere Arbeit im Salon. Führen Sie die [Lagerverwaltung im Salon](lesson:kho-hang) ein, sorgt eine kurze Lektion zum Ein- und Ausscannen dafür, dass alle es gleich machen. Ändern Sie, wie [Mitarbeiter ihren Umsatz melden](lesson:doanh-thu-nhan-vien), stellt eine Mitteilung mit Lesebestätigung sicher, dass niemand sagen kann, er habe nichts gewusst." },
      ],
    },
  ],
  howTo: {
    title: "Chat, Mitteilungen und Mitarbeiterschulung im Salon mit VaraaAi: die Schritte",
    id: "team-hub-schritte",
    after: "vorbereitung",
    lead: "Die sieben Schritte gehen nacheinander durch die drei Teile des Team hub, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "„Team hub“ öffnen",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Team hub“. Die Übersicht zeigt, wie viele Mitglieder Ihr Team hat, und die drei Hauptteile: „Team chat“, „Notices“ und „Training“. Tippen Sie auf einen Teil, um ihn zu öffnen.",
      },
      {
        name: "„Team chat“ und die Gruppe „Whole salon“ öffnen",
        text: "Tippen Sie auf „Team chat“. In der Gruppe „Whole salon“ ist jedes Mitglied schon dabei, Sie müssen also keine Gruppe anlegen und niemanden einladen. Tippen Sie auf die Gruppe, um die Unterhaltung zu öffnen.",
        image: { src: shot("team-chat-whole-salon-new-chat"), alt: "Englischer Teamchat-Bereich mit der golden umrandeten Gruppe für den ganzen Salon, darüber das Suchfeld und die Schaltfläche für einen neuen Chat" },
      },
      {
        name: "Nachricht tippen und senden",
        text: "Tippen Sie Ihre Nachricht ins Nachrichtenfeld und senden Sie sie. Fotos und Videos gehen auch. Um einer einzelnen Person privat zu schreiben, gehen Sie zurück zur Liste und tippen auf „New chat“.",
      },
      {
        name: "„Write a notice“ antippen und den Text eingeben",
        text: "Tippen Sie unter „Notices“ auf „Write a notice“. Geben Sie einen Titel und die Nachricht ein. Wählen Sie einen Titel, der sagt, worum es geht, denn viele lesen zuerst nur den Titel.",
        image: { src: shot("write-a-notice-title-and-message"), alt: "Englisches Fenster für eine neue Mitteilung mit dem golden umrandeten Titel zum Plan der Weihnachtswoche und der Nachricht, darunter die drei Dringlichkeitsstufen" },
      },
      {
        name: "Stufe wählen, anheften, Bestätigung anfordern und „Post notice“ antippen",
        text: "Wählen Sie eine Stufe: „Normal“, „Important“ oder „Urgent“. Schalten Sie „Pin to top“ ein, wenn die Mitteilung oben bleiben soll, und „Ask staff to confirm“, wenn Sie wissen müssen, wer sie gelesen hat. Tippen Sie dann auf „Post notice“.",
        image: { src: shot("pin-to-top-ask-staff-to-confirm"), alt: "Die drei englischen Dringlichkeitsstufen mit den golden umrandeten Schaltern zum Anheften und zur Lesebestätigung, darunter die Schaltfläche zum Veröffentlichen" },
      },
      {
        name: "„Add a lesson“ antippen, Titel und Thema wählen und die Schritte schreiben",
        text: "Tippen Sie unter „Training“ auf „Add a lesson“. Geben Sie einen Titel ein, wählen Sie ein Thema und schreiben Sie die Schritte oder fügen Sie einen YouTube-Link ein. Halten Sie die echte Arbeitsreihenfolge Ihres Salons ein, dann kann eine neue Fachkraft sofort folgen.",
        image: { src: shot("add-a-lesson-topic-and-steps"), alt: "Englisches Formular für eine neue Lektion mit den golden umrandeten Themen, darunter das Feld für ein YouTube-Video und die ersten Schritte eines Gel-Maniküre-Ablaufs" },
      },
      {
        name: "Bei Bedarf „Required“ einschalten und „Save lesson“ antippen",
        text: "Schalten Sie „Required“ ein, wenn jede Mitarbeiterin diese Lektion machen muss; dann verfolgen Sie, wer sie abgeschlossen hat. Tippen Sie auf „Save lesson“, und das Team kann die Lektion jederzeit auf dem Handy öffnen.",
        image: { src: shot("required-lesson-visible-to-staff"), alt: "Der golden umrandete englische Pflichtschalter mit dem Hinweis, dass jede Mitarbeiterin die Lektion abschließen muss, dazu der Sichtbarkeitsschalter, die Dauer in Minuten und die Schaltfläche zum Speichern" },
      },
    ],
  },
  faq: [
    {
      q: "Aus welchen Teilen besteht der Team hub von VaraaAi?",
      a: "Die drei Hauptteile sind „Team chat“, „Notices“ und „Training“. Er ist der gemeinsame Arbeitsbereich von Inhaberin und Team, in dem das Team chattet, Mitteilungen bekommt und lernt.",
    },
    {
      q: "Wie sehe ich, welche Mitarbeiter eine Mitteilung gelesen haben?",
      a: "Schalten Sie beim Schreiben der Mitteilung „Ask staff to confirm“ ein. Die Mitarbeiter bestätigen nach dem Lesen, und Sie sehen, wer das getan hat.",
    },
    {
      q: "Gehören Dienstpläne und Hausregeln in den Teamchat oder in die Mitteilungen?",
      a: "In „Notices“. Dieser Teil ist für offizielle Neuigkeiten der Inhaberin wie Dienstpläne, Hausregeln und Veranstaltungen. Sie können eine Stufe wählen und die Mitteilung oben anheften, damit sie nicht untergeht.",
    },
    {
      q: "Was kann eine Schulungslektion für Mitarbeiter enthalten?",
      a: "Geschriebene Schritte, einen YouTube-Link und angehängte Dateien. Mitarbeiter öffnen die Lektion und lernen jederzeit auf dem Handy.",
    },
    {
      q: "Woher weiß ich, wer eine Schulungslektion abgeschlossen hat?",
      a: "Schalten Sie beim Schreiben der Lektion „Required“ ein. Sie wird dann zur Pflichtlektion für jede Mitarbeiterin, und Sie können verfolgen, wer sie abgeschlossen hat.",
    },
    {
      q: "Wie schreibe ich einer einzelnen Mitarbeiterin privat?",
      a: "Tippen Sie unter „Team chat“ auf „New chat“, um eine private Unterhaltung mit dieser Person zu öffnen. Die Gruppe „Whole salon“ ist für Nachrichten an alle.",
    },
  ],
  related: ["nhan-vien", "kho-hang", "chi-nhanh", "doanh-thu-nhan-vien"],
};

export default article;
