import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-mat-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gesichtsmassage-wirkung-wann-nicht",
  lesson: "spa-massage-mat-hieu-dung",
  category: "spa",
  title: "Gesichtsmassage: Wirkung, wann sie nicht passt und wo Sie besonders sanft arbeiten",
  metaTitle: "Gesichtsmassage Wirkung: was sie bringt und wann nicht",
  metaDescription:
    "Gesichtsmassage Wirkung und Grenzen: wann nicht massiert wird, die Wahl des Öls, vier Grundgriffe, die Streichrichtung, Augenpartie, Hals und Druckpunkte.",
  keyword: "Gesichtsmassage Wirkung",
  keywords: [
    "was bringt eine Gesichtsmassage",
    "macht Gesichtsmassage das Gesicht schmaler",
    "Gesichtsmassage Kontraindikationen",
    "Gesichtsmassage nach Filler",
    "Gesichtsmassage Griffe",
    "Druckpunkte im Gesicht",
    "Öl für Gesichtsmassage",
  ],
  excerpt: "Eine Gesichtsmassage im Spa dient der Entspannung und lässt die Haut frischer wirken, sie behandelt nichts. Hier geht es um Druck, Richtung, Rhythmus und darum, wann nicht massiert wird.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-ngoi-dau-giuong-massage-mat-cho-khach"),
    alt: "Eine Kosmetikerin in cremefarbener Tunika sitzt am Kopfende der Liege und legt beide Hände leicht auf das Gesicht einer Kundin mit geschlossenen Augen, in einem Raum mit Bogenfenstern",
  },
  takeaways: [
    "Eine Gesichtsmassage im Spa hilft der Kundin, sich zu **entspannen**, und lässt die Haut frischer wirken. Versprechen Sie kein schmaleres Gesicht, weniger Falten und keine Hilfe gegen Kopfschmerzen.",
    "Erst fragen, dann berühren: Fieber, Erkältung, Fieberbläschen, entzündete Pickel mit Eiter, verletzte Haut, Sonnenbrand oder ein kürzlicher kosmetischer Eingriff sind Gründe, den Termin zu verschieben oder die Stelle auszulassen.",
    "Streichungen im Gesicht gehen **nach oben und nach außen**. Ziehen Sie die Haut nie nach unten und reiben Sie nicht hin und her.",
    "Um die Augen nur mit dem Ringfinger und nie auf die Lider drücken. Am Hals nur leichte Streichungen seitlich nach unten, nie Druck auf die Vorderseite.",
    "Fragen Sie nach dem Druck: vor dem Beginn, nach den ersten Griffen und beim Wechsel in einen neuen Bereich. Eine schweigende Kundin ist nicht unbedingt eine zufriedene.",
  ],
  intro: [
    "Nach der Wirkung einer Gesichtsmassage fragen viele Kundinnen, bevor sie eine Gesichtsbehandlung buchen. Die ehrliche Antwort ist kurz: Eine Gesichtsmassage hilft beim Entspannen und lässt die Haut frischer aussehen. Sie macht das Gesicht nicht schmaler, glättet keine Falten und behandelt keine Krankheit. Damit die Kundin wirklich loslassen kann, muss die Kosmetikerin Druck, Richtung und Rhythmus beherrschen und vor allem wissen, wann sie nicht massiert.",
    "Dieser Artikel folgt der Lektion „Facial massage: understand it so clients relax safely“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Es ist die Theoriehälfte des Themas. Danach wissen Sie, wann Sie einen Termin verschieben, wie Sie das Öl wählen, wozu jeder Griff dient und welche Bereiche die leichteste Hand brauchen. Eine vollständige Massagefolge Schritt für Schritt finden Sie im Artikel [Gesichtsmassage: Anleitung](lesson:spa-massage-mat).",
  ],
  sections: [
    {
      id: "was-sie-bewirkt",
      title: "Was bringt eine Gesichtsmassage, und was kann sie nicht",
      blocks: [
        { p: "Die Massage ist oft der Teil der Gesichtsbehandlung, an den sich die Kundin am meisten erinnert. Ihr Maßstab ist einfach: Eine gute Massage ist eine, bei der die Kundin loslässt. Spannt sie sich noch an, stimmt der Druck nicht." },
        { p: "Ein häufiger Fall bei neuen Kolleginnen: Um zu zeigen, wie gründlich sie arbeiten, drücken sie sehr fest, ziehen die Haut hin und her und drücken sogar rund um die Augen. Die Kundin hat Schmerzen, ist aber zu höflich, um etwas zu sagen. Am nächsten Tag ist ihre Haut gerötet und etwas wund, und sie bucht nicht wieder." },
        {
          table: {
            head: ["Kundinnen fragen oft", "Die ehrliche Antwort"],
            rows: [
              ["Was bringt eine Gesichtsmassage?", "Sie hilft beim Entspannen und lässt die Haut frischer wirken"],
              ["Wird mein Gesicht schmaler?", "Das sollte man nicht versprechen"],
              ["Verschwinden die Falten?", "Das sollte man nicht versprechen"],
              ["Helfen Druckpunkte gegen Kopfschmerzen?", "Im Spa dient das Halten von Druckpunkten der Entspannung, nicht der Behandlung"],
            ],
          },
        },
        { note: "Vorschriften und Berufsbezeichnungen rund um Massage unterscheiden sich von Land zu Land. In Deutschland sind zum Beispiel „Masseur“ und „Physiotherapeut“ geschützte Berufsbezeichnungen; im Spa arbeitet eine Kosmetikerin oder Wellness-Therapeutin. Die Gesichtsmassage im Spa dient der Entspannung, nicht der Behandlung. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Die Grenzen der Spa-Massage" },
      ],
    },
    {
      id: "wann-nicht",
      title: "Wann keine Gesichtsmassage: die Kontraindikationen",
      blocks: [
        { p: "Bevor Sie das Gesicht der Kundin berühren, fragen Sie. Die meisten Probleme nach einer Massage kommen von Dingen, die ein paar Fragen am Anfang ans Licht gebracht hätten." },
        {
          table: {
            head: ["Die Kundin hat", "Was Sie tun"],
            rows: [
              ["Fieber, eine Erkältung oder fühlt sich unwohl", "Termin auf einen anderen Tag verschieben"],
              ["Fieberbläschen, eine Infektion, entzündete Pickel mit Eiter, verletzte Haut, Sonnenbrand", "Diese Stelle nicht massieren"],
              ["Kürzlich ein Peeling, Laser, Injektionen oder eine Gesichtsoperation", "Bei der Person nachfragen, die den Eingriff gemacht hat, wie lange gewartet werden soll, und sich daran halten"],
              ["Einen unbekannten Knoten oder eine unerklärte Schwellung", "Nicht massieren; einen Arztbesuch empfehlen. Eine Kosmetikerin stellt keine Diagnosen"],
              ["Eine nicht eingestellte Erkrankung: Bluthochdruck, Herzerkrankung, Behandlung einer schweren Krankheit", "Raten Sie ihr, zuerst ihre Ärztin oder ihren Arzt zu fragen"],
              ["Gerötete, empfindliche Haut mit sichtbaren Äderchen", "Sehr leicht, wenige Griffe, oder die Massage weglassen"],
            ],
          },
        },
        { img: { src: img("mun-rop-o-moi-khong-massage-mat-vung-do"), alt: "Nahaufnahme der unteren Gesichtshälfte einer Frau mit einer kleinen Gruppe von Bläschen am Mundwinkel der Oberlippe auf leicht geröteter Haut", caption: "Fieberbläschen an der Lippe: Diese Stelle wird nicht massiert." } },
        { p: "Die Zeichen, bei denen Sie eine Leistung ablehnen oder verschieben, beschreibt die Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) ausführlich." },
      ],
    },
    {
      id: "massageoel",
      title: "Öl für die Gesichtsmassage: genug Gleitfähigkeit, nach Allergien fragen, Pumpspender",
      blocks: [
        { p: "Massageöl oder -creme hat eine Hauptaufgabe: Die Hände sollen gleiten, ohne die Haut mitzuziehen. Zu wenig, und Ihre Hände ziehen die Haut mit. Zu viel, und alles rutscht, sodass sich der Druck schwer kontrollieren lässt." },
        {
          ul: [
            "**Nach Allergien fragen.** Viele Öle werden aus Nüssen gewonnen, etwa Mandelöl. Fragen Sie auch nach Duftstoffen und ätherischen Ölen.",
            "**Ätherische Öle.** Nur solche, die der Hersteller bereits für das Gesicht gemischt hat; mischen Sie nie selbst.",
            "**Empfindliche Kundinnen.** Zuerst an einer kleinen Hautstelle testen. Wie und warum, steht in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat).",
            "**Entnahme.** Mit Pumpspender; nie mit den Fingern in die Flasche.",
          ],
        },
        { img: { src: img("lay-dau-massage-mat-bang-voi-bom"), alt: "Eine Kosmetikerin drückt auf die Pumpe einer Braunglasflasche, etwas goldenes Öl tropft in ihre Handfläche, hinter ihr liegt eine Kundin auf der Liege", caption: "Öl in die Handfläche pumpen; die Finger kommen nie in die Flasche." } },
      ],
    },
    {
      id: "massage-nach-haut",
      title: "Die Gesichtsmassage an jede Haut anpassen",
      blocks: [
        { p: "Ein einziger Massageablauf passt nicht zu jeder Kundin. Ölmenge, Zahl der Griffe und Dauer der Massage ändern sich mit der Haut." },
        {
          table: {
            head: ["Haut", "Wie Sie massieren"],
            rows: [
              ["Trocken oder feuchtigkeitsarm", "Genug Öl oder Creme, langsame und lange Streichungen"],
              ["Fettig oder zu Akne neigend", "Wenig Öl, ein Produkt, das der Hersteller für fettige Haut ausweist, entzündete Stellen auslassen"],
              ["Empfindlich, rötet sich schnell", "Wenige Griffe, leichteste Hand, kein Klopfen, kürzere Massage"],
              ["Dünne Haut, ältere Kundinnen", "Die Haut nie ziehen"],
            ],
          },
        },
        { img: { src: img("massage-mat-cho-khach-lon-tuoi-da-mong"), alt: "Zwei Hände liegen sanft auf Stirn und Wange einer älteren Kundin mit weißem Haarband, die mit leicht zur Seite gedrehtem Gesicht und geschlossenen Augen liegt", caption: "Die dünne Haut einer älteren Kundin: Die Hände liegen auf und gleiten, sie ziehen nie." } },
      ],
    },
    {
      id: "griffe-und-richtung",
      title: "Die Grundgriffe der Gesichtsmassage und die Streichrichtung",
      blocks: [
        { p: "Die Gesichtsmassage kommt mit wenigen Grundgriffen aus. Eine vollständige Folge sind die vier Griffe unten, miteinander verbunden und in Druck, Richtung und Rhythmus abgewandelt." },
        {
          table: {
            head: ["Griff", "Wie", "Wann"],
            rows: [
              ["Streichung (Effleurage)", "Die ganze Handfläche gleitet lang und leicht", "Zum Eröffnen, Abschließen und Verbinden der anderen Griffe"],
              ["Kleine Kreise", "Mittel- und Ringfingerkuppe ziehen kleine Kreise", "Auf den Wangen und entlang der Kieferlinie"],
              ["Druck halten", "Langsam drücken, einige Sekunden halten, langsam lösen", "Schläfen, unter den Wangenknochen, zwischen den Brauen"],
              ["Leichtes Klopfen", "Die Fingerkuppen tippen schnell und leicht, wie Regentropfen", "Bei empfindlicher Haut weglassen"],
            ],
          },
        },
        { h3: "Die Richtung: nach oben und nach außen" },
        { p: "Im Gesicht gehen die Streichungen meist nach oben und nach außen: vom Kinn zu den Ohren, von den Nasenseiten zu den Schläfen, von den Brauen zum Haaransatz. Ziehen Sie die Haut nie nach unten und reiben Sie nie hin und her. Die Gesichtshaut ist dünn, und wer sie immer wieder kräftig zieht, hinterlässt sie gerötet und unangenehm." },
      ],
    },
    {
      id: "augen-hals-druckpunkte",
      title: "Augenpartie, Hals und Druckpunkte im Gesicht",
      blocks: [
        { p: "Zwei Bereiche brauchen mehr Sorgfalt als jeder andere im Gesicht." },
        {
          ul: [
            "**Die Augenpartie.** Nur mit dem Ringfinger arbeiten: Er ist der schwächste Finger, sein Druck ist also von selbst der leichteste. Gleiten Sie am Knochen rund um die Augenhöhle entlang und drücken Sie nie auf die Lider.",
            "**Der Hals.** Nur leichte Streichungen seitlich am Hals hinunter zu den Schlüsselbeinen. Drücken Sie nie auf die Vorderseite des Halses und nie tief in die Halsseiten, denn dort liegen Blutgefäße und die Luftröhre.",
          ],
        },
        { h3: "Druck halten dient der Entspannung" },
        { p: "Druck wird meist an den Schläfen, unter den Wangenknochen und zwischen den Brauen gehalten. Viele nennen diese Stellen Druckpunkte. Im Spa ist das ein Griff zur Entspannung, keine Behandlung; versprechen Sie der Kundin also nicht, dass er Kopfschmerzen oder sonst etwas heilt. Die Methode ist immer dieselbe: langsam drücken, einige Sekunden halten, langsam lösen. Wer plötzlich drückt und loslässt, lässt die Kundin zusammenzucken." },
        { img: { src: img("an-giu-thai-duong-khi-massage-mat"), alt: "Von oben gesehen liegen die Fingerkuppen einer Kosmetikerin leicht auf beiden Schläfen einer Kundin mit weißem Haarband und geschlossenen Augen", caption: "Druck an den Schläfen halten: langsam drücken, einige Sekunden halten, langsam lösen." } },
      ],
    },
    {
      id: "druck-rhythmus-haltung",
      title: "Druck, Rhythmus und die Haltung der Kosmetikerin",
      blocks: [
        { h3: "Dreimal nach dem Druck fragen" },
        { p: "Der richtige Druck ist für jede Kundin anders. Fragen Sie vor dem Beginn, nach den ersten Griffen und beim Wechsel in einen neuen Bereich. Halten Sie die Frage kurz, etwa: „Möchten Sie es etwas leichter oder etwas fester?“ Achten Sie gleichzeitig auf die Kundin: Eine gerunzelte Stirn, angehaltener Atem oder hochgezogene Schultern bedeuten, dass der Druck zu stark ist." },
        { img: { src: img("hoi-khach-ve-luc-tay-khi-massage-mat"), alt: "Eine Kosmetikerin beugt sich leicht zu einer Kundin, die lächelnd mit offenen Augen liegt, beide Hände ruhen auf den Schultern der Kundin, als frage sie nach dem Druck" } },
        { note: "Eine schweigende Kundin ist nicht unbedingt eine zufriedene. Eine kurze Frage nach den ersten Griffen hilft ihr, etwas zum Druck zu sagen. Und möchte sie still liegen, ohne zu reden, respektieren Sie das.", kind: "tip", title: "Aus der Praxis" },
        { h3: "Ein langsamer Rhythmus und immer eine Hand an der Kundin" },
        { p: "Halten Sie den Rhythmus langsam, gleichmäßig und ohne Unterbrechung. Haben Sie die Kundin einmal berührt, bleibt beim Wechsel der Griffe immer eine Hand an ihr. Wer beide Hände abhebt und plötzlich wieder auflegt, zerstört das Gefühl der Entspannung." },
        { h3: "Eine Haltung, die Sie den ganzen Tag durchhalten" },
        { p: "Sitzen Sie auf einem Hocker am Kopfende der Liege, auf die richtige Höhe eingestellt, mit geradem Rücken, lockeren Schultern und geraden Handgelenken. Bei vielen Kundinnen am Tag führt eine schlechte Haltung zu schmerzenden Schultern und Handgelenken." },
        { img: { src: img("tu-the-ngoi-cua-nguoi-tho-massage-mat"), alt: "Eine Kosmetikerin sitzt aufrecht auf einem niedrigen Hocker am Kopfende einer Spa-Liege, die Schultern locker, beide Hände liegen leicht auf den Wangen der Kundin", caption: "Gerader Rücken, lockere Schultern, gerade Handgelenke, der Hocker auf Höhe der Liege eingestellt." } },
        { h3: "Hygiene, und wenn die Haut sich rötet" },
        { p: "Für die Hygiene gilt dasselbe wie bei jeder anderen Leistung: kurze Nägel, Ringe und Uhr ab, Hände vor und nach jeder Kundin waschen, für jede frische Handtücher, Haarband und Liegenbezug. Einzelheiten finden Sie in der Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay). Rötet sich die Haut der Kundin während der Massage und wird wund, hören Sie auf, wischen sanft ab, legen ein kühles Tuch auf und notieren das Produkt, wie in der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co) beschrieben." },
        { p: "In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang) das verwendete Öl, den Druck, den sie mag, und Bereiche, die gemieden werden sollen. Beim nächsten Besuch muss niemand alles noch einmal fragen." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Wirkung hat eine Gesichtsmassage?",
      a: "Eine Gesichtsmassage im Spa hilft der Kundin, sich zu entspannen, und lässt die Haut frischer wirken. Sie ist Teil einer Gesichtsbehandlung und keine Behandlung einer Erkrankung. Eine Kosmetikerin sollte keine Ergebnisse wie ein schmaleres Gesicht, weniger Falten oder Hilfe gegen Kopfschmerzen versprechen.",
    },
    {
      q: "Macht eine Gesichtsmassage das Gesicht schmaler oder glättet sie Falten?",
      a: "Das sollte man nicht versprechen. Die Massage entspannt und lässt die Haut frischer wirken, mehr nicht. Wer die Haut in der Hoffnung auf ein schmaleres Gesicht immer wieder kräftig zieht, hinterlässt die dünne Gesichtshaut nur gerötet und gereizt.",
    },
    {
      q: "Wann sollte man keine Gesichtsmassage bekommen?",
      a: "Bei Fieber, Erkältung oder Unwohlsein wird der Termin verschoben. Stellen mit Fieberbläschen, Infektion, entzündeten Pickeln mit Eiter, verletzter Haut oder Sonnenbrand werden nicht massiert. Bei einem unbekannten Knoten oder einer unerklärten Schwellung gibt es keine Massage, sondern den Rat zum Arztbesuch. Wer eine nicht eingestellte Erkrankung wie Bluthochdruck oder eine Herzerkrankung hat, fragt zuerst die Ärztin oder den Arzt.",
    },
    {
      q: "Wie lange nach Filler, Laser oder Peeling darf man das Gesicht massieren lassen?",
      a: "Das entscheidet nicht die Kosmetikerin. Fragen Sie die Person, die den Eingriff vorgenommen hat, wie lange vor einer Massage gewartet werden soll, lassen Sie den Bereich aus und halten Sie sich an diesen Rat.",
    },
    {
      q: "Helfen Druckpunkte im Gesicht gegen Kopfschmerzen?",
      a: "Im Spa ist das Halten von Druck an den Schläfen, unter den Wangenknochen oder zwischen den Brauen ein Griff zur Entspannung, keine Behandlung. Die Kosmetikerin verspricht nicht, Kopfschmerzen oder etwas anderes zu heilen. Richtig ist: langsam drücken, einige Sekunden halten und langsam lösen.",
    },
    {
      q: "Wie massiert man um die Augen und am Hals sicher?",
      a: "Um die Augen nur mit dem Ringfinger arbeiten, leicht am Knochen rund um die Augenhöhle entlanggleiten und nie auf die Lider drücken. Am Hals nur leichte Streichungen seitlich hinunter zu den Schlüsselbeinen, nie Druck auf die Vorderseite des Halses und nie tief in die Halsseiten.",
    },
  ],
  related: ["spa-massage-mat", "spa-facial-hieu-dung", "spa-massage-body-hieu-dung", "khi-nao-khong-lam"],
};

export default article;
