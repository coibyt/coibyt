import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "schwedische-massage-was-ist-das",
  lesson: "spa-massage-body-hieu-dung",
  category: "spa",
  title: "Was ist eine schwedische Massage? Ganzkörpermassage im Spa, wann nicht massiert wird und welche Stellen tabu sind",
  metaTitle: "Schwedische Massage: was sie ist und wann nicht massiert wird",
  metaDescription:
    "Was ist eine schwedische Massage, welche Griffe sie nutzt, wann nicht massiert wird, Warnzeichen einer Thrombose im Bein, Abdecken, Druck und Tabuzonen.",
  keyword: "schwedische Massage",
  keywords: [
    "klassische Ganzkörpermassage",
    "wann keine Massage",
    "muss eine Massage wehtun",
    "Massage Giftstoffe ausschwemmen",
    "Massage bei Krampfadern",
    "Massage ausziehen Unterwäsche",
    "Massage Kontraindikationen",
  ],
  excerpt: "Die klassische Ganzkörpermassage arbeitet mit Streichungen, Knetungen, Kreisen und leichtem Klopfen, damit die Kundin entspannt. Gute Arbeit heißt auch: Sicherheit, Abdecken und der richtige Druck.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-massage-lung-cho-khach-tai-spa"),
    alt: "Eine Therapeutin in cremefarbener Tunika legt beide Hände auf den Rücken einer Kundin in Bauchlage, ein weißes Handtuch bedeckt sie ab der Taille, in einem Raum mit Bogenfenstern",
  },
  takeaways: [
    "Die klassische, schwedische Ganzkörpermassage arbeitet mit langen Streichungen, Knetungen, kleinen Kreisen und leichtem Klopfen. Ihr Zweck ist **Entspannung**, nicht die Behandlung von Verletzungen.",
    "Eine Wade oder ein Oberschenkel geschwollen, schmerzhaft, warm und gerötet: **nie massieren** und der Kundin raten, noch am selben Tag zur Ärztin oder zum Arzt zu gehen.",
    "Das Handtuch gibt nur den Bereich frei, an dem Sie gerade arbeiten, und deckt ihn sofort wieder zu. Brust, Genitalbereich und Gesäß werden nie aufgedeckt oder berührt.",
    "An Armen und Beinen gehen lange Streichungen Richtung Herz. Nie auf die Wirbelsäule drücken; Kniekehle, Achsel, Vorderseite des Halses und Leiste meiden.",
    "Der Druck soll angenehm sein, vielleicht mit etwas Spannung, nie mit Schmerz. „Es muss wehtun, damit es wirkt“ stimmt nicht.",
  ],
  intro: [
    "Was ist eine schwedische Massage? Im Spa ist mit Ganzkörpermassage meist die klassische Massage gemeint, die oft schwedische Massage heißt: lange Streichungen, Knetungen, Kreise und leichtes Klopfen an Rücken, Schultern, Beinen und Armen, damit die Kundin entspannt. Geschickte Hände sind nur die halbe Arbeit. Die andere Hälfte heißt: die Kundin schützen, ihre Privatsphäre wahren und genau den richtigen Druck wählen.",
    "Dieser Artikel folgt der Lektion „Body massage basics: understand it so clients feel safe“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Es ist die Theoriehälfte des Themas. Danach wissen Sie, wann Sie ablehnen, wie Sie abdecken, wo welcher Griff eingesetzt wird und welche Stellen nie gedrückt werden. Eine vollständige Massage Schritt für Schritt beschreibt der Artikel [Ganzkörpermassage: Ablauf](lesson:spa-massage-body).",
  ],
  sections: [
    {
      id: "klassische-massage",
      title: "Was die klassische, schwedische Ganzkörpermassage ist",
      blocks: [
        { p: "Die klassische Massage arbeitet mit vier Gruppen von Griffen: lange Streichungen, Knetungen, kleine Kreise und leichtes Klopfen. Je nach Behandlung dauert eine Sitzung eine halbe bis anderthalb Stunden. Dieser Artikel handelt von der Entspannungsmassage im Spa. Er lehrt nicht die Behandlung von Verletzungen, und eine Therapeutin im Spa stellt keine Diagnosen." },
        { note: "Vorschriften und Berufsbezeichnungen rund um Massage unterscheiden sich von Land zu Land. Mancherorts ist die Bezeichnung „Masseur“ gesetzlich geschützt, und nur entsprechend ausgebildete Personen dürfen sie führen oder therapeutische Massagen anbieten; in Deutschland gilt das etwa für „Masseur“ und „Physiotherapeut“. Wer im Spa zur Entspannung massiert, nennt sich deshalb Kosmetikerin oder Wellness-Therapeutin. Informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Land zu Land verschieden" },
        { p: "Weil es um Entspannung geht, misst sich eine Massage daran, ob die Kundin loslassen kann. Das hängt von drei Dingen ab, um die es im Rest des Artikels geht: Ist sie sicher, fühlt sie sich bedeckt und respektiert, und stimmt der Druck." },
      ],
    },
    {
      id: "moegliche-thrombose",
      title: "Eine Wade geschwollen, schmerzhaft und warm: nie massieren",
      blocks: [
        { p: "Eine Situation muss jede Therapeutin erkennen. Die Kundin klagt über eine schmerzende Wade und bittet Sie, sie kräftig zu kneten, damit es nachlässt. Bei genauem Hinsehen ist nur eine Wade geschwollen und gerötet, und sie fühlt sich warm an. Das kann ein Zeichen für ein Blutgerinnsel in einer Vene sein." },
        {
          ul: [
            "Eine Wade oder ein Oberschenkel geschwollen, schmerzhaft, warm, gerötet oder dunkel verfärbt: keine Massage, auch keine leichte.",
            "Raten Sie der Kundin, noch am selben Tag zur Ärztin oder zum Arzt zu gehen.",
            "Atemnot oder Schmerzen in der Brust: sofort die 112 oder die Notrufnummer Ihres Landes wählen.",
          ],
        },
        { p: "Sie müssen und dürfen nicht entscheiden, was die Kundin hat. Ihre Aufgabe ist, zu beschreiben, was Sie sehen, und ihr einen Arztbesuch zu raten. Die Zeichen eines Blutgerinnsels im Bein beschreibt die [Seite des britischen NHS zur tiefen Venenthrombose](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/), auf die sich die Lektion stützt." },
      ],
    },
    {
      id: "wann-nicht",
      title: "Wann keine Massage: die Kontraindikationen der Ganzkörpermassage",
      blocks: [
        { p: "Über diese Situation hinaus helfen der Anamnesebogen und ein paar Fragen am Anfang, die Kundin einer dieser Gruppen zuzuordnen." },
        {
          table: {
            head: ["Die Kundin hat", "Was Sie tun"],
            rows: [
              ["Fieber, eine Erkältung, fühlt sich unwohl oder hat Alkohol getrunken", "Termin verschieben"],
              ["Eine ansteckende Hauterkrankung, eine Infektion, eine offene Wunde, Sonnenbrand", "Diesen Bereich nicht behandeln"],
              ["Eine frische Verletzung: Verstauchung, Bluterguss, Schwellung", "Den Bereich ganz meiden"],
              ["Eine kürzliche Operation", "Auf das Okay der Ärztin oder des Arztes warten"],
              ["Krampfadern an den Beinen", "Nie darauf drücken"],
              ["Eine nicht eingestellte Erkrankung: Bluthochdruck, Herzerkrankung, Diabetes mit Taubheitsgefühl, Krebsbehandlung", "Raten Sie ihr, zuerst ärztlich nachzufragen"],
              ["Blutverdünner", "Bekommt sehr leicht blaue Flecken: sehr leichter Druck, und ärztlich nachfragen"],
              ["Schwangerschaft", "Braucht eine speziell ausgebildete Therapeutin und eine besondere Lagerung. Nicht auf Grundlagenniveau"],
            ],
          },
        },
        { img: { src: img("tinh-mach-gian-o-bap-chan-khong-an-len"), alt: "Nahaufnahme der Wadenrückseite einer Frau in Bauchlage auf einer Spa-Liege, blauviolette Krampfadern sind unter der Haut deutlich zu sehen", caption: "Krampfadern an den Beinen: nie darauf drücken." } },
        { img: { src: img("lung-chay-nang-khong-massage-body"), alt: "Eine Kundin liegt bäuchlings auf einer Spa-Liege, Rücken und Schultern sind vom Sonnenbrand gerötet und von Trägerstreifen gezeichnet, die Therapeutin steht daneben, ohne sie zu berühren", caption: "Sonnenverbrannte Haut: An dieser Stelle wird nicht massiert." } },
        { p: "Der Anamnesebogen fragt auch nach dem Öl. Viele Massageöle werden aus Nüssen gewonnen, etwa Mandelöl; fragen Sie also nach einer Nussallergie und auch nach Duftstoffen und ätherischen Ölen. Wie Sie die Fälle erkennen, in denen jede Leistung abgelehnt werden muss, beschreibt die Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "abdecken-privatsphaere",
      title: "Muss man sich für eine Massage ausziehen? Abdecken und Privatsphäre",
      blocks: [
        { p: "Viele zögern, eine Ganzkörpermassage zu buchen, weil sie nicht wissen, wie weit sie sich ausziehen müssen und wie sie bedeckt werden. Richtiges Abdecken beantwortet diese Sorge, und die Lektion nennt es den wichtigsten Teil." },
        {
          ul: [
            "Die Kundin zieht sich allein aus. Sie verlassen den Raum und klopfen, bevor Sie wieder hereinkommen.",
            "Die Kundin darf ihre Unterwäsche anbehalten.",
            "Sie liegt unter einem großen Handtuch oder Laken. Nur der Bereich, an dem Sie arbeiten, wird aufgedeckt und sofort wieder zugedeckt, wenn Sie fertig sind.",
            "Die Ränder werden ordentlich gefaltet und fest eingeschlagen, damit sie sich sicher fühlt.",
            "Brust, Genitalbereich und Gesäß werden nie aufgedeckt oder berührt.",
            "Beim Umdrehen bleibt sie unter dem Laken bedeckt.",
          ],
        },
        { img: { src: img("gap-khan-phu-ngang-eo-khi-massage-lung"), alt: "Eine Therapeutin faltet den Rand eines großen weißen Handtuchs bis zur Taille einer Kundin in Bauchlage, nur ihr Rücken ist frei, das Gesicht ruht in der Gesichtsauflage", caption: "Wird der Rücken massiert, ist nur der Rücken frei: Das Handtuch ist an der Taille gefaltet und seitlich eingeschlagen." } },
        { p: "Im Anamnesebogen wird auch gefragt, ob es Bereiche gibt, die die Kundin nicht massiert haben möchte. Sie darf jeden Bereich ablehnen und die Massage jederzeit beenden." },
        { note: "Bevor Sie zu einem neuen Bereich wechseln, sagen Sie einen kurzen Satz wie „Ich mache jetzt die Beine“. So wird die Kundin nie überrascht und fühlt sich immer respektiert.", kind: "tip", title: "Aus der Praxis" },
        { img: { src: img("giu-khan-che-khi-khach-tro-minh"), alt: "Eine Therapeutin steht neben der Liege und hebt eine Kante eines großen weißen Handtuchs an, damit sich die Kundin darunter umdrehen kann und ganz bedeckt bleibt", caption: "Umdrehen: Das Handtuch wird nur so weit angehoben, dass sich die Kundin darunter drehen kann." } },
      ],
    },
    {
      id: "griffe-richtung-tabuzonen",
      title: "Die wichtigsten Griffe, ihre Richtung und die Stellen, die Sie meiden",
      blocks: [
        {
          table: {
            head: ["Griff", "Wie", "Wo und wann"],
            rows: [
              ["Lange Streichungen (Effleurage)", "Die ganze Handfläche gleitet lang", "Zum Eröffnen, Aufwärmen der Muskeln und Verbinden der Griffe"],
              ["Knetungen", "Den Muskel sanft zwischen Daumen und Fingern anheben, wie beim Teigkneten", "Kräftige Muskeln wie Schultern und Waden"],
              ["Kleine Kreise", "Kleine Kreise mit dem Daumen", "Verspannte Stellen"],
              ["Leichtes Klopfen", "Schnell, mit der Handkante oder der gewölbten Hand", "Zum Abschluss eines Bereichs"],
            ],
          },
        },
        { img: { src: img("vuot-dai-doc-lung-bang-long-ban-tay"), alt: "Eine Therapeutin beugt sich vor, beide Handflächen gleiten über den Rücken einer Kundin in Bauchlage, ein weißes Handtuch bedeckt sie ab der Taille", caption: "Lange Streichungen mit der ganzen Handfläche eröffnen die Massage und wärmen die Muskeln auf." } },
        { h3: "Die Richtung und wo Sie nicht drücken" },
        {
          ul: [
            "**Arme und Beine:** Lange Streichungen gehen Richtung Herz, vom Knöchel zum Knie und vom Handgelenk zum Ellbogen.",
            "**Die Wirbelsäule:** nie darauf drücken, nur daneben arbeiten.",
            "**Der untere Rücken über den Nieren:** leicht arbeiten.",
            "**Kniekehle, Achsel, Vorderseite des Halses, Leiste:** meiden, denn dort liegen Blutgefäße und Nerven dicht unter der Oberfläche.",
          ],
        },
      ],
    },
    {
      id: "druck-und-haltung",
      title: "Muss eine Massage wehtun? Druck und Haltung der Therapeutin",
      blocks: [
        { p: "Eine Massage soll sich gut anfühlen. Die Kundin darf etwas Spannung spüren, aber keinen Schmerz, und dass es wehtun muss, damit es wirkt, stimmt nicht. Fragen Sie sie zu Beginn, nach einigen Minuten und beim Wechsel in einen neuen Bereich. Achten Sie gleichzeitig auf sie: Anspannen, angehaltener Atem oder angezogene Beine bedeuten, dass der Druck zu stark ist." },
        { p: "Bei einem verspannten Muskel drücken neue Kolleginnen reflexartig fester. Richtig ist das Gegenteil: Je verspannter der Muskel, desto langsamer arbeiten Sie." },
        { h3: "Ihre Haltung entscheidet, wie lange Sie diese Arbeit machen können" },
        {
          ul: [
            "Stellen Sie die Liege so hoch ein, dass Sie sich nicht vorbeugen müssen.",
            "Stehen Sie mit einem Fuß vorn und einem hinten, die Knie locker, der Rücken gerade.",
            "Der Druck kommt aus dem Körpergewicht, aus den Beinen heraus, nicht aus angespannten Schultern und Handgelenken.",
            "Um weiter zu reichen, treten Sie näher heran, statt sich zu strecken.",
          ],
        },
        { img: { src: img("tu-the-dung-mot-chan-truoc-khi-massage-body"), alt: "Eine Therapeutin steht mit einem Fuß vorn und einem hinten, der Rücken gerade, beide Hände auf dem Rücken einer Kundin in Bauchlage auf der Massageliege", caption: "Ein Fuß vorn, einer hinten, gerader Rücken: Der Druck kommt aus den Beinen." } },
      ],
    },
    {
      id: "ablauf-nachsorge",
      title: "Der Ablauf einer Sitzung, Hygiene und Hinweise für danach",
      blocks: [
        { p: "Ein üblicher Ablauf: Die Kundin liegt auf dem Bauch für Rücken, Schultern, Nacken und die Rückseite der Beine. Dann dreht sie sich um für die Vorderseite der Beine, die Arme und zuletzt Schultern und Hals. Jedes Studio hat seinen eigenen Ablauf, passend zu seiner Behandlung." },
        { p: "Zur Hygiene gehören Händewaschen vor und nach jeder Kundin, frische Wäsche, Handtücher und Bezug der Gesichtsauflage für jede Kundin sowie das Abwischen und Desinfizieren der Liege. Siehe auch die Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay)." },
        { h3: "Nach der Massage ehrlich bleiben" },
        { p: "Ist die Sitzung vorbei, helfen Sie der Kundin, sich langsam aufzusetzen, denn wer nach langem Liegen schnell aufsteht, dem kann schwindelig werden. Bieten Sie ihr ein Glas Wasser an. Erzählen Sie ihr nicht, dass die Massage Giftstoffe ausschwemmt. Sagen Sie ihr, was stimmt: Massage entspannt und tut gut, und nach kräftigem Druck kann sie am nächsten Tag einen leichten Muskelkater spüren." },
        { img: { src: img("moi-khach-ly-nuoc-sau-khi-massage-body"), alt: "Eine Kundin im weißen Bademantel sitzt auf der Kante einer Spa-Liege und nimmt von einer lächelnden Therapeutin ein Glas Wasser entgegen" } },
        { p: "In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang) den Druck, den sie mag, Bereiche, die gemieden werden sollen, und das verwendete Öl. Wenn Sie die Massage [als Leistung anlegen](lesson:dich-vu), damit sie auf Ihrer Buchungsseite erscheint, stellen Sie die Dauer passend zur Behandlung Ihres Studios ein." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist eine schwedische Massage?",
      a: "Im Spa ist mit Ganzkörpermassage meist die klassische Massage gemeint, auch schwedische Massage genannt: lange Streichungen, Knetungen, kleine Kreise und leichtes Klopfen an Rücken, Schultern, Beinen und Armen, damit die Kundin entspannt. Eine Sitzung dauert je nach Behandlung eine halbe bis anderthalb Stunden. Es ist eine Entspannungsmassage, keine Behandlung von Verletzungen.",
    },
    {
      q: "Muss eine Massage wehtun, damit sie wirkt?",
      a: "Nein. Eine Massage soll sich gut anfühlen, vielleicht mit etwas Spannung, aber nie mit Schmerz. Spannt die Kundin sich an, hält den Atem an oder zieht die Beine an, ist der Druck zu stark. Bei einem verspannten Muskel arbeitet die Therapeutin langsamer, statt fester zu drücken.",
    },
    {
      q: "Wann sollte man sich nicht massieren lassen?",
      a: "Bei Fieber, Erkältung, Unwohlsein oder nach Alkohol wird der Termin verschoben. Bereiche mit ansteckender Hauterkrankung, Infektion, offener Wunde, Sonnenbrand oder frischer Verletzung werden nicht massiert, auf Krampfadern wird nie gedrückt. Nach einer kürzlichen Operation wird auf das ärztliche Okay gewartet; bei einer nicht eingestellten Erkrankung oder Blutverdünnern zuerst ärztlich nachfragen.",
    },
    {
      q: "Darf man eine Wade massieren, die einseitig geschwollen, schmerzhaft und warm ist?",
      a: "Nie. Eine Wade oder ein Oberschenkel, der geschwollen, schmerzhaft, warm, gerötet oder dunkel verfärbt ist, kann ein Zeichen für ein Blutgerinnsel in einer Vene sein. Die betroffene Person sollte noch am selben Tag ärztlich untersucht werden. Bei Atemnot oder Schmerzen in der Brust sofort die 112 oder die Notrufnummer des jeweiligen Landes wählen.",
    },
    {
      q: "Muss man sich für eine Ganzkörpermassage ganz ausziehen?",
      a: "Die Kundin zieht sich allein aus und darf ihre Unterwäsche anbehalten. Während der ganzen Sitzung liegt sie unter einem großen Handtuch oder Laken; die Therapeutin deckt nur den Bereich auf, den sie gerade massiert, und deckt ihn gleich wieder zu. Brust, Genitalbereich und Gesäß werden nie aufgedeckt oder berührt, und die Kundin darf jeden Bereich ablehnen.",
    },
    {
      q: "Schwemmt eine Massage Giftstoffe aus? Ist Muskelkater am nächsten Tag normal?",
      a: "Eine Therapeutin im Spa sollte nicht behaupten, dass Massage Giftstoffe ausschwemmt. Massage entspannt und tut gut. Nach kräftigem Druck kann am nächsten Tag ein leichtes Ziehen auftreten. Starke Schmerzen oder blaue Flecken sollten Sie dem Studio melden.",
    },
  ],
  related: ["spa-massage-body", "spa-massage-mat-hieu-dung", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;
