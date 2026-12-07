import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gesichtsmassage-anleitung-schritte",
  lesson: "spa-massage-mat",
  category: "spa",
  title: "Gesichtsmassage: Anleitung in 12 Schritten von der ersten Berührung bis zum Halten an den Schläfen",
  metaTitle: "Gesichtsmassage Anleitung: 12 Schritte, richtige Richtung",
  metaDescription:
    "Gesichtsmassage Anleitung Schritt für Schritt: Allergiefragen, Haltung, Öl, Hals und Schultern, Kiefer und Wangen, Stirn, Augenpartie, Druck halten, Notizen.",
  keyword: "Gesichtsmassage Anleitung",
  keywords: [
    "Gesichtsmassage Schritt für Schritt",
    "Gesichtsmassage Technik",
    "Gesichtsmassage welche Richtung",
    "wie lange dauert eine Gesichtsmassage",
    "Augenpartie massieren",
    "Gesichtsmassage lernen",
  ],
  excerpt: "Eine vollständige Gesichtsmassage: von Schultern und Hals hinauf zu Kiefer, Wangen, Stirn und Augen, dann Druck halten und Abschluss. Mit Wiederholungen, Ölmenge und vier typischen Fehlern.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("dat-tay-len-vai-khach-truoc-khi-massage-mat"),
    alt: "Eine Kosmetikerin steht am Kopfende der Liege und legt beide offenen Hände leicht auf die Schultern einer Kundin mit geschlossenen Augen, dahinter ein Bogenfenster und eine weiße Orchidee",
  },
  takeaways: [
    "Die Gesichtsmassage erfolgt auf gereinigter Haut und dauert je nach Behandlung des Studios **etwa 10–20 Minuten**.",
    "Eine feste Reihenfolge: Schultern und Hals, Kiefer und Wangen, rund um den Mund, Stirn, Augenpartie, Druck halten, Abschluss. Von unten nach oben, die Augen zuletzt.",
    "Jede Streichung im Gesicht geht **nach oben und nach außen**; wiederholen Sie jeden Griff etwa drei- bis sechsmal.",
    "Beim Wechsel der Griffe bleibt immer eine Hand an der Kundin, damit sie nie zusammenzuckt.",
    "Wo sich die Haut schnell rötet, die Hand erleichtern oder die Stelle auslassen. Brennende, juckende Rötung: aufhören, sanft abwischen, ein kühles Tuch auflegen.",
  ],
  intro: [
    "Eine Gesichtsmassage nach Anleitung ist im Rahmen einer Gesichtsbehandlung kein großes Geheimnis: ein paar Griffe aus Streichungen, kleinen Kreisen und gehaltenem Druck, in einer Reihenfolge, die sich nie ändert. Schwierig ist, den Druck leicht, den Rhythmus gleichmäßig und die Hände die ganzen zehn bis zwanzig Minuten an der Kundin zu halten.",
    "Dieser Artikel folgt der Lektion „Facial massage: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie eine Gesichtsmassage in zwölf Schritten geben, von der ersten Frage bis zu den Notizen und der aufgeräumten Liege. Die Massagedauer richtet sich nach der Behandlung Ihres Studios, Öle und Cremes werden nach Herstellerangabe verwendet.",
  ],
  sections: [
    {
      id: "reihenfolge",
      title: "Die Reihenfolge der Gesichtsmassage: von unten nach oben, die Augen zuletzt",
      blocks: [
        { p: "Die Gesichtsmassage folgt meist, sobald die Haut gereinigt ist, als Teil einer Gesichtsbehandlung. Die Folge in der Lektion durchläuft sieben Abschnitte:" },
        {
          ol: [
            "Schultern und Hals",
            "Kiefer und Wangen",
            "Rund um den Mund",
            "Stirn",
            "Augenpartie",
            "Druck halten",
            "Abschluss",
          ],
        },
        { p: "Die Reihenfolge führt von unten nach oben und von den am wenigsten empfindlichen Bereichen zum empfindlichsten, der Augenpartie. Wenn Ihre Hände die Augen erreichen, hat sich die Kundin an Ihren Druck und Ihren Rhythmus gewöhnt." },
        { note: "Bleiben Sie jedes Mal bei derselben Reihenfolge. Ihre Hände lernen sie, der Rhythmus bleibt gleichmäßig, und kein Bereich wird vergessen.", kind: "tip", title: "Aus der Praxis" },
        { p: "Dieser Artikel behandelt nur die praktische Seite. Warum die Streichungen nach oben gehen, wann Sie einen Termin verschieben und was eine Gesichtsmassage kann und was nicht, steht im Artikel [Gesichtsmassage: Wirkung und wann nicht](lesson:spa-massage-mat-hieu-dung)." },
      ],
    },
    {
      id: "wiederholungen-oel-druck",
      title: "Wiederholungen, Ölmenge und Druck",
      blocks: [
        { p: "Die Zahlen und Gewohnheiten unten gelten für jeden Schritt der Folge." },
        {
          table: {
            head: ["Merken", "Wie", "Warum"],
            rows: [
              ["Wiederholungen", "Etwa drei- bis sechsmal pro Griff, dann weiter", "Die Kundin hat Zeit, den Griff zu spüren und loszulassen"],
              ["Ölmenge", "Mit wenig beginnen; etwas nachnehmen, wenn die Hände die Haut ziehen", "Zu viel macht das Gesicht fettig und die Hände rutschig, schwer zu führen"],
              ["Druck", "Vorher ankündigen, beim Druckhalten erneut fragen", "Jede mag einen anderen Druck"],
              ["Ihre Hände", "Beim Wechsel der Griffe immer eine Hand an der Kundin", "Sie zuckt nicht zusammen und entspannt tiefer"],
            ],
          },
        },
        { p: "Bei einer Kundin mit geröteter, empfindlicher Haut wird die Folge gekürzt: Druck nur ganz leicht halten oder gar nicht, und kein Klopfen." },
      ],
    },
    {
      id: "typische-fehler",
      title: "Vier typische Fehler bei der Gesichtsmassage",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "Abhilfe"],
            rows: [
              ["Beide Hände abheben und abrupt wieder auflegen", "Die Kundin zuckt zusammen", "Immer eine Hand an der Kundin lassen"],
              ["Fingernägel berühren die Haut", "Unangenehm, die Haut wird leicht zerkratzt", "Kurze Nägel, nur mit den Fingerkuppen arbeiten"],
              ["Ständiges Plaudern", "Die Kundin kann nicht entspannen", "Nach dem Druck fragen, dann ruhen lassen"],
              ["Die Haut nicht beobachten", "Sie übersehen eine Stelle, die rot wird", "Wo sie sich schnell rötet, leichter arbeiten oder die Stelle auslassen"],
            ],
          },
        },
      ],
    },
    {
      id: "auslassen-oder-aufhoeren",
      title: "Wann Sie eine Stelle auslassen und wann Sie ganz aufhören",
      blocks: [
        {
          ul: [
            "Fieberbläschen, verletzte Haut oder Sonnenbrand: diese Stelle auslassen.",
            "Kürzlich Injektionen, Laser oder ein Peeling: sich an den Rat der Person halten, die den Eingriff gemacht hat.",
            "Brennende oder juckende Rötung während der Massage: aufhören, sanft abwischen und ein kühles Tuch auflegen, wie in der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co).",
          ],
        },
        { p: "Die Fälle, in denen Sie von Anfang an ablehnen, sind in der Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) zusammengefasst." },
        { note: "Vorschriften und Berufsbezeichnungen rund um Massage unterscheiden sich von Land zu Land; in Deutschland sind etwa „Masseur“ und „Physiotherapeut“ geschützte Bezeichnungen. Im Spa massiert die Kosmetikerin oder Wellness-Therapeutin zur Entspannung. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Land zu Land verschieden" },
      ],
    },
    {
      id: "notizen",
      title: "Nach der Gesichtsmassage: Notizen, mit denen jede Kollegin weitermachen kann",
      blocks: [
        { p: "Drei Dinge lohnen sich nach jeder Massage zu notieren: das verwendete Öl, der Druck, den die Kundin mag, und Bereiche, die gemieden werden sollen. In VaraaAi schreiben Sie sie in die internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang). Ob beim nächsten Mal Sie oder eine Kollegin behandelt, die Kundin muss nichts wiederholen." },
        { img: { src: img("ghi-chu-noi-bo-sau-khi-massage-mat"), alt: "Eine Kosmetikerin sitzt an einem kleinen Steintisch am Fenster und tippt Notizen in ein Tablet, hinter ihr eine leere Spa-Liege", caption: "Schreiben Sie die Notizen, sobald die Kundin gegangen ist, solange Sie sich noch genau erinnern." } },
        { p: "Verkauft Ihr Studio die Gesichtsmassage als eigene Leistung oder als Teil eines Pakets mit Gesichtsbehandlung, [legen Sie die Leistung an](lesson:dich-vu), mit genau der Dauer Ihrer Behandlung, damit Kundinnen sie selbst online buchen können." },
      ],
    },
  ],
  howTo: {
    title: "Gesichtsmassage: die Schritte in der richtigen Reihenfolge",
    id: "gesichtsmassage-schritte",
    after: "reihenfolge",
    lead: "Die zwölf Schritte folgen der Reihenfolge im Video der Lektion, auf gereinigter Haut ohne Make-up.",
    supplies: [
      "Der Anamnesebogen der Kundin",
      "Massageöl oder -creme für das Gesicht im Pumpspender",
      "Saubere Handtücher, Decke, Haarband und Liegenbezug für die Kundin",
      "Ein höhenverstellbarer Hocker am Kopfende der Liege",
      "Kosmetikschwämmchen und warmes Wasser, wenn danach eine Maske folgt",
    ],
    steps: [
      {
        name: "Die Kundin befragen und die Hände vorbereiten",
        text: "Lesen Sie den Anamnesebogen noch einmal und fragen Sie nach Allergien gegen Öle, Nüsse oder Duftstoffe und nach kürzlichen Injektionen, Laser oder Peelings. Gab es solche Eingriffe, halten Sie sich an den Rat der behandelnden Person; Fieberbläschen, verletzte Haut und Sonnenbrand lassen Sie aus. Bitten Sie die Kundin, Kontaktlinsen herauszunehmen. Legen Sie Ringe und Uhr ab, waschen Sie die Hände mit Seife, trocknen Sie sie ab und reiben Sie sie warm, wenn sie kalt sind.",
      },
      {
        name: "Die Lage der Kundin und Ihre eigene Haltung einrichten",
        text: "Die Kundin liegt auf dem Rücken unter Handtuch und Decke, nur Gesicht, Hals und Schultern sind frei; fragen Sie, ob ihr warm ist und das Kissen passt. Setzen Sie sich auf den Hocker am Kopfende, so eingestellt, dass Ihr Rücken gerade, die Schultern locker und die Handgelenke gerade sind. Sagen Sie der Kundin vorher, dass sie Bescheid geben soll, wenn der Druck zu fest oder zu leicht ist.",
      },
      {
        name: "Öl nehmen",
        text: "Pumpen Sie eine kleine Menge in die Handfläche und reiben Sie die Hände aneinander, um das Öl anzuwärmen. Beginnen Sie mit wenig und nehmen Sie etwas nach, wenn die Hände die Haut ziehen. Zu viel macht das Gesicht fettig und die Hände rutschig und schwer zu führen.",
      },
      {
        name: "Die erste Berührung",
        text: "Legen Sie beide Hände leicht auf die Schultern der Kundin und lassen Sie sie einige Atemzüge ruhig liegen, dann drücken Sie die Schultern sanft nach unten. Diese Berührung sagt der Kundin, dass die Massage begonnen hat und sie loslassen kann.",
        image: { src: img("cai-cham-dau-tien-hai-tay-dat-len-vai"), alt: "Von oben gesehen liegen die beiden Hände einer Kosmetikerin flach auf den Schultern einer Kundin mit weißem Haarband und geschlossenen Augen", caption: "Beide Hände auf den Schultern, einige Atemzüge ruhig, dann ein sanfter Druck nach unten." },
      },
      {
        name: "Hals und Schultern ausstreichen",
        text: "Gleiten Sie mit den Handflächen leicht seitlich am Hals hinunter zu den Schlüsselbeinen und dann nach außen über die Schultern. Berühren Sie nicht die Vorderseite des Halses und drücken Sie nicht tief in die Halsseiten, wo Blutgefäße und Luftröhre liegen. Einige Male wiederholen, langsam und gleichmäßig.",
        image: { src: img("vuot-nhe-hai-ben-co-xuong-xuong-quai-xanh"), alt: "Die Handflächen einer Kosmetikerin liegen leicht an beiden Halsseiten einer Kundin mit geschlossenen Augen, die Finger zeigen nach unten zu den Schlüsselbeinen" },
      },
      {
        name: "Kiefer und Wangen ausstreichen",
        text: "Streichen Sie von der Kinnmitte entlang der Kieferlinie bis knapp vor die Ohren. Danach von den Nasenseiten unter den Wangenknochen hinauf zu den Schläfen. Beide Hände bewegen sich symmetrisch und gleichmäßig, immer nach oben und nach außen, nie ziehen sie die Haut nach unten.",
        image: { src: img("vuot-tu-cam-theo-duong-ham-len-tai"), alt: "Die Hände einer Kosmetikerin umfassen Kinn und Kieferlinie einer Kundin, die Finger treffen sich in der Kinnmitte, bereit zur Streichung zu den Ohren", caption: "Von der Kinnmitte entlang des Kiefers bis vor die Ohren." },
      },
      {
        name: "Kleine Kreise auf den Wangen, dann rund um den Mund",
        text: "Ziehen Sie mit den Kuppen von Mittel- und Ringfinger kleine, leichte Kreise auf den Wangen und entlang der Kieferlinie und wandern Sie mit jedem Kreis ein Stück vom Kinn zu den Schläfen hinauf. Setzen Sie dann die Mittelfingerkuppen in die Kinnmitte, kreisen Sie ganz leicht um die Lippen bis zu den Nasenseiten und streichen Sie von den Mundwinkeln nach außen zu den Ohren. Ziehen Sie nicht an den Mundwinkeln und halten Sie Öl von den Lippen fern.",
      },
      {
        name: "Die Stirn ausstreichen",
        text: "Legen Sie die Handflächen auf die Stirn und streichen Sie von den Brauen hinauf zum Haaransatz, eine Hand folgt der anderen. Danach streichen Sie von der Stirnmitte quer zu den Schläfen. Viele Menschen halten Spannung in der Stirn, wenn sie müde oder besorgt sind; arbeiten Sie hier etwas langsamer und lassen Sie die Kundin gleichmäßig atmen.",
        image: { src: img("vuot-tran-tu-chan-may-len-chan-toc"), alt: "Eine Hand der Kosmetikerin liegt flach auf der Stirn der Kundin, die andere wartet, um zu folgen, die Kundin ruht mit geschlossenen Augen auf einem weißen Handtuch", caption: "Eine Hand folgt der anderen, von den Brauen zum Haaransatz." },
      },
      {
        name: "Mit dem Ringfinger um die Augen gleiten",
        text: "Arbeiten Sie nur mit dem Ringfinger und mit leichtestem Druck. Gleiten Sie entlang der Brauen nach außen zu den Schläfen und kreisen Sie dann ganz leicht am Knochen unter dem Auge entlang zur Nasenwurzel. Drücken Sie nie auf die Lider und achten Sie darauf, dass kein Öl in die Augen läuft.",
        image: { src: img("massage-quanh-mat-bang-ngon-ap-ut"), alt: "Die Fingerkuppen einer Kosmetikerin liegen leicht entlang beider Brauen einer Kundin mit geschlossenen Augen und zeigen nach außen zu den Schläfen" },
      },
      {
        name: "Druck halten und, wenn die Haut nicht empfindlich ist, leicht klopfen",
        text: "Drücken Sie langsam mit den Fingerkuppen zwischen den Brauen, dann unter den Wangenknochen, dann an den Schläfen; halten Sie jeden Punkt einige Sekunden und lösen Sie langsam. Fragen Sie, ob der Druck passt. Bei geröteter, empfindlicher Haut nur ganz leicht drücken oder weglassen. Wollen Sie klopfen, tippen die Fingerkuppen schnell und leicht wie Regentropfen auf die Wangen; bei empfindlicher Haut kein Klopfen.",
        image: { src: img("an-giu-duoi-go-ma-khi-massage-mat"), alt: "Die Fingerkuppen einer Kosmetikerin drücken sanft unter beide Wangenknochen einer Kundin mit geschlossenen Augen", caption: "Druck unter den Wangenknochen halten: langsam drücken, einige Sekunden halten, langsam lösen." },
      },
      {
        name: "Die Massage abschließen",
        text: "Streichen Sie einige Male lang über das ganze Gesicht, vom Kinn über die Wangen zur Stirn und hinaus zu den Schläfen, und werden Sie dabei allmählich langsamer. Zum Schluss halten Sie leicht an den Schläfen und heben die Hände dann ganz langsam ab. Folgt eine Maske, nehmen Sie überschüssiges Öl mit einem warmen, feuchten Schwämmchen ab.",
      },
      {
        name: "Die Kundin fragen, Notizen machen und aufräumen",
        text: "Fragen Sie, wie sich die Kundin fühlt und ob der Druck gepasst hat, und sagen Sie ihr, dass sie sich sofort beim Studio melden soll, wenn Rötung, Brennen oder Juckreiz anhalten. Notieren Sie das verwendete Öl, den Druck, den sie mag, und Bereiche, die gemieden werden sollen. Dann kommen Handtücher und Haarband in einen Wäschebehälter mit Deckel, Sie wischen die Liege ab und [waschen sich die Hände](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Wie lange dauert eine Gesichtsmassage?",
      a: "Im Rahmen einer Gesichtsbehandlung dauert die Massage meist etwa zehn bis zwanzig Minuten, je nach Behandlung des Studios. Sie erfolgt, wenn die Haut gereinigt und kein Make-up mehr vorhanden ist.",
    },
    {
      q: "In welche Richtung massiert man das Gesicht?",
      a: "Streichungen im Gesicht gehen nach oben und nach außen: von der Kinnmitte entlang des Kiefers bis vor die Ohren, von den Nasenseiten unter den Wangenknochen zu den Schläfen und von den Brauen zum Haaransatz. Ziehen Sie die Haut nie nach unten und reiben Sie nicht hin und her. Nur am Hals gleiten die Hände leicht seitlich hinunter zu den Schlüsselbeinen.",
    },
    {
      q: "Wo beginnt man eine Gesichtsmassage?",
      a: "Mit beiden Händen auf den Schultern der Kundin, die einige Atemzüge ruhig liegen bleiben. Dann folgt die Reihenfolge: Schultern und Hals, Kiefer und Wangen, rund um den Mund, Stirn, Augenpartie, Druck halten und Abschluss. Die Folge geht von unten nach oben und von den am wenigsten empfindlichen Bereichen zu den Augen.",
    },
    {
      q: "Wie oft wiederholt man jeden Griff der Gesichtsmassage?",
      a: "Etwa drei- bis sechsmal pro Griff, bevor Sie zum nächsten übergehen. Das reicht, damit die Kundin den Griff spürt und sich entspannt. Beim Wechsel der Griffe bleibt immer eine Hand an der Kundin.",
    },
    {
      q: "Wie massiert man die Augenpartie, ohne der Haut zu schaden?",
      a: "Nur mit dem Ringfinger und mit leichtestem Druck. Gleiten Sie entlang der Brauen zu den Schläfen und kreisen Sie dann leicht am Knochen unter dem Auge zur Nasenwurzel. Drücken Sie nie auf die Lider, halten Sie Öl von den Augen fern und bitten Sie Kundinnen mit Kontaktlinsen, diese vorher herauszunehmen.",
    },
    {
      q: "Worauf achtet man bei empfindlicher Haut, die sich schnell rötet?",
      a: "Wenige Griffe und leichtester Druck. Druck wird nur ganz leicht gehalten oder weggelassen, und es wird nicht geklopft. Während der Massage arbeiten Sie an Stellen, die sich schnell röten, leichter oder lassen sie aus; brennt oder juckt die Haut, hören Sie auf, wischen sanft ab und legen ein kühles Tuch auf.",
    },
  ],
  related: ["spa-massage-mat-hieu-dung", "spa-facial", "spa-massage-body", "spa-soi-da"],
};

export default article;
