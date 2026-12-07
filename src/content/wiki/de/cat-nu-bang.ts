import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-bang/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "bob-schneiden-anleitung",
  lesson: "cat-nu-bang",
  category: "hair",
  title: "Bob schneiden: Anleitung in 10 Schritten für eine gerade, kinnlange Linie",
  metaTitle: "Bob schneiden: Anleitung in 10 Schritten vom Nacken an",
  metaDescription:
    "Bob schneiden Schritt für Schritt: Länge am Kinn festlegen, abteilen, Leitsträhne im Nacken mit 0°, dann Hinterkopf, Seiten und Ohren, zuletzt trocken prüfen.",
  keyword: "Bob schneiden",
  keywords: [
    "Bob schneiden Anleitung",
    "Haare gerade schneiden",
    "kinnlanger Bob",
    "schulterlange Haare schneiden",
    "Kompaktschnitt schneiden",
    "lange Haare zum Bob schneiden",
    "Bob nachschneiden wie oft",
  ],
  excerpt: "Langes Haar in zehn Schritten zum kinnlangen Bob: Leitsträhne im Nacken, dünne, gerade nach unten gekämmte Schichten, die Seiten und eine letzte Kontrolle am trockenen Haar.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-va-khach-voi-kieu-bob-bang-vua-cat"),
    alt: "Eine Friseurin in cremefarbener Seidenbluse steht hinter einer blonden Kundin mit frisch geschnittenem kinnlangem Bob, beide lächeln in einem Salon im Pariser Stil",
  },
  takeaways: [
    "Legen Sie die Länge mit einem **Orientierungspunkt** fest, solange das Haar noch trocken ist: Strähne bis zum Kinn hochschlagen und die Länge laut wiederholen.",
    "Die Leitsträhne ist eine einzige sehr dünne waagerechte Partie im Nacken, gerade nach unten gekämmt mit **Abhebewinkel 0°** und sehr leichtem Zug.",
    "Jede weitere Schicht wird über die Leitsträhne gekämmt und genau auf sie geschnitten. Wer am Hinterhauptbein auch nur leicht anhebt, schneidet Stufen.",
    "Kinn leicht gesenkt für den Nacken; vor den Seiten **richtet die Kundin den Kopf gerade auf**, sitzt aufrecht und schlägt die Beine nicht übereinander.",
    "Föhnen und noch einmal kontrollieren, denn erst dann liegt das Haar so, wie die Kundin es zu Hause sieht.",
  ],
  intro: [
    "Beim Bob schneiden gibt es keinen einzelnen schwierigen Schnitt. Schwierig ist, dass Dutzende Partien, die zu verschiedenen Zeitpunkten geschnitten werden, an einer einzigen geraden Linie enden müssen. Dafür legt die Friseurin im Nacken eine Leitsträhne an und führt jede Schicht genau auf diese Linie, ohne Anheben und ohne Zug.",
    "Dieser Artikel folgt dem Ablauf der Lektion „One-length cuts and bobs: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, in der langes Haar zu einem kinnlangen, kompakt geschnittenen Bob wird; das Video ist auf Englisch kommentiert. Mit dieser Anleitung schneiden Sie die ganze Form selbst und kontrollieren die Linie von allen drei Seiten. Warum der Abhebewinkel 0° sein muss und warum die Kundin gerade sitzen muss, erklärt der Theorieartikel [Bob Frisur](lesson:cat-nu-bang-hieu-dung).",
  ],
  sections: [
    {
      id: "vor-dem-schnitt",
      title: "Bevor Sie lange Haare zum Bob schneiden",
      blocks: [
        { p: "Vom langen Haar zum Bob fällt viel Länge weg, und drei Dinge klären Sie am besten, bevor Sie zur Schere greifen." },
        {
          ul: [
            "**Überlänge zuerst abnehmen.** Viele Friseurinnen schneiden zuerst einen Teil der langen Spitzen ab und lassen das Haar einige Zentimeter länger als die Bob-Linie, damit es sich leichter verarbeiten lässt. Das ist noch nicht die eigentliche Linie.",
            "**Möchte die Kundin ihr Haar behalten?** Dann fragen Sie vor der Haarwäsche, binden das Haar zu einem Zopf und schneiden es im trockenen Zustand ab.",
            "**Lockiges oder welliges Haar.** Sagen Sie der Kundin vorher, dass das Haar beim Trocknen hochspringt und Sie es deshalb etwas länger lassen.",
          ],
        },
        { p: "Beratung und Abteilen laufen so ab wie in den Artikeln zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung) und zum [Abteilen der Haare](lesson:toc-tu-van-chia-vung)." },
      ],
    },
    {
      id: "duenne-abteilungen-feuchtes-haar",
      title: "Dünne Partien und gleichmäßig feuchtes Haar: zwei Voraussetzungen für den Kompaktschnitt",
      blocks: [
        { p: "Eine kompakte Linie hängt ganz davon ab, dass Sie die Leitsträhne unter dem Haar sehen, das Sie gerade halten. Deshalb müssen die Partien sauber und flach am Kopf festgesteckt sein, und Sie lassen immer nur eine dünne waagerechte Partie herunter." },
        { img: { src: img("chia-vung-toc-kep-gon-truoc-khi-cat-bob"), alt: "Von hinten gesehen: Das feuchte blonde Haar einer Kundin ist mit geraden Scheiteln in Partien geteilt, jede Partie mit silbernen Clips ordentlich festgesteckt", caption: "Ordentlich festgesteckte Partien und gerade Scheitel. Das unterste Haar im Nacken wird zuerst heruntergelassen." } },
        { img: { src: img("tha-lon-ngang-mong-o-gay-de-cat-duong-chuan"), alt: "Eine Friseurin kämmt neben einer Kundin mit hochgestecktem Oberkopf eine dünne Schicht im Nacken mit einem schwarzen Kamm gerade nach unten an den Hals", caption: "Eine dünne waagerechte Partie im Nacken, gerade nach unten gekämmt, alles andere hochgesteckt." } },
        { p: "Am Hinterkopf sind die Schichten etwa ein bis zwei Zentimeter dick. Bei dichtem Haar nehmen Sie noch dünnere Schichten. Das Haar muss nur gleichmäßig feucht sein, nie tropfnass. Trocknet es während der Arbeit an, sprühen Sie es wieder ein, damit jede Schicht mit derselben Feuchtigkeit unter die Klinge kommt." },
      ],
    },
    {
      id: "drei-typische-fehler",
      title: "Drei typische Fehler beim Bob schneiden",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "So vermeiden Sie ihn"],
            rows: [
              ["Haar unbemerkt leicht angehoben, vor allem am Hinterhauptbein", "Aus der Linie werden Stufen, die Spitzen verlieren ihr Gewicht", "Wirklich gerade nach unten kämmen, dicht an der Schicht darunter"],
              ["Haar straff über das Ohr gezogen", "Nach dem Loslassen springt es hoch, über dem Ohr entsteht eine Lücke", "Haar am Ohr ganz locker halten und natürlich fallen lassen"],
              ["Schräger Kopf oder übergeschlagene Beine", "Die beiden Seiten werden unbemerkt ungleich", "Kundin sitzt gerade, Kopf aufrecht vor den Seiten und vor dem Vergleichen"],
            ],
          },
        },
        { p: "Alle drei vermeiden Sie mit denselben Gewohnheiten: dünne Partien, eine leichte Hand und häufige Blicke in den Spiegel." },
      ],
    },
    {
      id: "trocken-nachschneiden",
      title: "Am trockenen Haar nachschneiden: abstehende Härchen und Point Cut",
      blocks: [
        { p: "Beim Trocknen springt das Haar etwas hoch und findet seinen tatsächlichen Fall. Strähnen, die aus der Linie herausstehen, sieht man erst jetzt deutlich. Kämmen Sie das Haar gerade nach unten, betrachten Sie die Linie noch einmal und kürzen Sie die Ausreißer einzeln mit der Scherenspitze." },
        { img: { src: img("tia-soi-toc-loi-ra-khi-toc-bob-da-kho"), alt: "Eine Friseurin kämmt die trockenen Spitzen eines Bobs mit einem schwarzen Kamm in der einen Hand gerade nach unten und führt mit der anderen die Schere an die Linie", caption: "Trockenes Haar: gerade nach unten kämmen und nur die abstehenden Strähnen nehmen." } },
        { p: "Point Cut in die Spitzen ist ein anderer Arbeitsschritt und kommt nur infrage, wenn die Kundin weichere Spitzen möchte. Dann schneiden Sie ganz leicht mit der Scherenspitze in die Spitzen. Mag sie einen klaren, scharfen Bob, bleibt die Linie stumpf." },
      ],
    },
    {
      id: "sicherheit-und-hygiene",
      title: "Sicherheit und Hygiene beim Schneiden nah am Hals",
      blocks: [
        { note: "Ihre Finger liegen immer zwischen Klinge und Haut der Kundin, besonders wenn Sie die Leitsträhne nah am Hals schneiden. Schneiden Sie nur die Länge, die Sie mit der Kundin vereinbart haben. Scheren, Kämme und Clips werden nach jeder Kundin nach Herstellerangabe gereinigt und desinfiziert, Nackenpapier wird nur einmal verwendet. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie im Zweifel beim örtlichen Gesundheitsamt nach. Mehr im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Nicht auslassen" },
        { p: "Die Namen der Bob-Formen und die Lehrmethoden unterscheiden sich zwischen Schulen und Ländern. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung." },
      ],
    },
    {
      id: "bob-nachschneiden",
      title: "Bob nachschneiden: wie oft, und was in die Kundenkartei gehört",
      blocks: [
        { p: "Viele Kundinnen kommen nach etwa 6–8 Wochen zum Nachschneiden, damit die Linie erhalten bleibt. Das ist eine verbreitete Gewohnheit, keine Regel. Zeigen Sie der Kundin vor dem Gehen, wie sie zu Hause föhnt: in Fallrichtung, die Spitzen leicht nach innen gedreht." },
        { p: "Notieren Sie in VaraaAi die geschnittene Länge und den Orientierungspunkt in den Notizen der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jede Kollegin richtig schneidet. Schlagen Sie beim Bezahlen vor, den nächsten Termin zum Nachschneiden gleich im [Terminkalender](lesson:lich-hen) einzutragen. Berechnet der Salon Neuschnitt und Nachschneiden getrennt, bekommt jede Leistung in der [Leistungsliste](lesson:dich-vu) ihre eigene Dauer." },
      ],
    },
  ],
  howTo: {
    title: "Kinnlangen Bob schneiden: die Schritte",
    id: "bob-schneiden-schritte",
    after: "vor-dem-schnitt",
    lead: "Zehn Schritte in der Reihenfolge des Videos: zuerst der Hinterkopf, dann die Seiten und zwei Kontrollen, eine am nassen und eine am trockenen Haar.",
    supplies: [
      "Haarschneideschere, Schneidekamm und Stielkamm, gereinigt und desinfiziert",
      "Abteilklammern",
      "Sprühflasche mit feinem Nebel und Handtuch",
      "Föhn und Rundbürste",
      "Nackenpapier zum einmaligen Gebrauch und Umhang",
      "Handspiegel",
    ],
    steps: [
      {
        name: "Hände waschen und Nackenpapier anlegen",
        text: "Waschen Sie sich die Hände und prüfen Sie, dass Scheren, Kämme und Clips seit der letzten Kundin gereinigt und desinfiziert wurden. Legen Sie der Kundin ein frisches Nackenpapier um den Hals und schließen Sie erst dann den Umhang darüber.",
        image: { src: img("quan-giay-co-truoc-khi-cat-toc-bob"), alt: "Eine Friseurin schließt einen schwarzen Umhang am Hals einer blonden Kundin, im Kragen liegt eng am Hals ein weißer Papierstreifen" },
      },
      {
        name: "Beraten und Orientierungspunkt festlegen",
        text: "Beraten Sie am trockenen Haar: Beispielfoto ansehen und fragen, ob die Kundin ihr Haar zusammenbindet oder hinter die Ohren steckt. Schlagen Sie eine Strähne bis zum Kinn hoch und wiederholen Sie die Länge laut. Prüfen Sie den Nackenansatz auf Wirbel und sehen Sie sich Hals und Schultern an.",
      },
      {
        name: "Waschen, entwirren und gleichmäßig feucht halten",
        text: "Haare waschen, mit dem Handtuch abtupfen und von den Spitzen aufwärts entwirren. Das Haar soll nur gleichmäßig feucht sein, nicht tropfnass. Ist es sehr lang, nehmen Sie zuerst die Überlänge ab und lassen es einige Zentimeter länger als die Bob-Linie.",
      },
      {
        name: "Mittelscheitel ziehen und abteilen",
        text: "Ziehen Sie einen Mittelscheitel vom vorderen Haaransatz bis zum Oberkopf, teilen Sie dann die Partien ab und stecken Sie jede sauber und flach am Kopf fest. Am Hinterkopf lassen Sie eine sehr dünne waagerechte Partie im Nacken herunter und stecken alles andere hoch.",
        image: { src: img("re-ngoi-giua-bang-duoi-luoc-truoc-khi-chia-vung"), alt: "Von oben gesehen zieht eine Friseurin mit der Spitze eines Stielkamms einen Mittelscheitel durch das feuchte blonde Haar einer Kundin", caption: "Der Mittelscheitel mit dem Stielkamm gezogen, vom vorderen Haaransatz bis zum Oberkopf." },
      },
      {
        name: "Leitsträhne im Nacken schneiden",
        text: "Bitten Sie die Kundin, den Kopf leicht nach vorn zu neigen, das Kinn etwas gesenkt, und still zu halten. Kämmen Sie die Partie mit 0° gerade nach unten an den Hals und halten Sie sie zwischen Zeige- und Mittelfinger, die Finger waagerecht, mit sehr leichtem Zug. Schneiden Sie knapp unter den Fingern eine gerade waagerechte Linie, zuerst die Mitte, dann die Seiten passend zur Mitte. Bei einem kinnlangen Bob liegt die Nackenlinie je nach vereinbarter Form meist etwa in der Mitte des Halses oder tiefer. Prüfen Sie sofort, dass beide Enden gleich hoch sind und die Linie parallel zum Boden verläuft.",
        image: { src: img("cat-duong-chuan-o-gay-goc-nang-0-do"), alt: "Nahaufnahme des Nackens einer Kundin: Die Hand der Friseurin hält eine dünne Partie flach am Hals zwischen zwei Fingern, die Schere schneidet knapp darunter waagerecht", caption: "Finger waagerecht, Haar dicht am Hals. Die Klinge läuft parallel zu den Fingern, darunter." },
      },
      {
        name: "Die Schichten am Hinterkopf schneiden",
        text: "Lassen Sie die nächste waagerechte Partie herunter und kämmen Sie sie gerade über die Leitsträhne. Schauen Sie durch die dünne Schicht auf die Leitsträhne darunter und schneiden Sie genau auf sie, ohne Anheben und ohne Zug. Arbeiten Sie Schicht für Schicht bis zum Hinterhauptbein und weiter bis zum Oberkopf, während die Kundin den Kopf in derselben Haltung hält. Am Hinterhauptbein wölbt sich der Kopf nach außen, und das Haar wird leicht mit nach außen gezogen; kämmen Sie dort wirklich gerade nach unten, dicht an der Schicht darunter.",
      },
      {
        name: "Die Seiten schneiden",
        text: "Bitten Sie die Kundin, den Kopf wieder gerade aufzurichten, aufrecht zu sitzen und die Beine nicht übereinanderzuschlagen. Lassen Sie die unterste waagerechte Partie am Ohr herunter, kämmen Sie sie nach unten, nehmen Sie etwas bereits geschnittenes Haar vom Hinterkopf als Führung und setzen Sie die Linie nach vorn bis zum Kinn fort. Am Ohr ziehen Sie das Haar nie straff darüber. Arbeiten Sie Schicht für Schicht bis zum Scheitel, danach die andere Seite genauso.",
        image: { src: img("cat-hai-ben-toc-bob-ngang-cam"), alt: "Eine Kundin sitzt aufrecht im Profil, das feuchte blonde Haar gerade nach unten gekämmt, während die Friseurin die seitliche Schicht locker hält und auf Kinnhöhe waagerecht schneidet", caption: "Kopf gerade, das Seitenhaar fällt natürlich, die Linie verbindet Hinterkopf und Front." },
      },
      {
        name: "Beide Seiten und den Hinterkopf kontrollieren",
        text: "Stellen Sie sich hinter die Kundin und schauen Sie in den Spiegel, ihr Kopf gerade, der Blick nach vorn. Halten Sie die beiden Spitzen links und rechts vom Kinn, um die Höhe zu vergleichen, und kürzen Sie die längere Seite in kleinen Schritten. Kämmen Sie das Haar gerade nach unten und schauen Sie von hinten und von jeder Seite: Die Linie muss gerade, durchgehend und parallel zum Boden sein. Direkt hinter dem Ohr, wo Hinterkopf und Seiten zusammentreffen, entsteht oft eine kleine Ecke; nehmen Sie sie leicht weg, damit die Linie fließt.",
        image: { src: img("toc-bob-bang-nhin-nghieng-song-song-voi-san"), alt: "Eine blonde Kundin im Profil mit aufrechtem Kopf, ihr Kompaktschnitt zeigt eine gleichmäßige Linie, die vom Nacken bis nach vorn waagerecht verläuft", caption: "Im Profil: Die Spitzen verlaufen parallel zum Boden, ohne Stufe hinter dem Ohr." },
      },
      {
        name: "Föhnen und trocken kontrollieren",
        text: "Föhnen Sie in Fallrichtung von oben nach unten und drehen Sie die Spitzen mit der Rundbürste leicht nach innen. Ist das Haar trocken, kämmen Sie es gerade nach unten und betrachten die Linie noch einmal. Abstehende Strähnen kürzen Sie mit der Scherenspitze; möchte die Kundin weichere Spitzen, arbeiten Sie ganz leicht mit Point Cut.",
        image: { src: img("say-toc-bob-bang-luoc-tron-cuon-duoi-vao-trong"), alt: "Eine Friseurin föhnt mit einem schwarzen Föhn und einer Rundbürste den blonden Bob einer Kundin, die Spitzen legen sich weich um die Bürste" },
      },
      {
        name: "Abschließen, notieren und aufräumen",
        text: "Pinseln Sie die losen Haare vom Hals und zeigen Sie der Kundin den Hinterkopf im Handspiegel. Fragen Sie, ob sie noch etwas angepasst haben möchte, und erledigen Sie das sofort; zeigen Sie ihr dann, wie sie zu Hause föhnt. Tragen Sie die geschnittene Länge in die Kundenkartei ein. Ist sie gegangen, reinigen und desinfizieren Sie Scheren, Kämme und Clips, werfen das Nackenpapier weg und kehren die Haare unter dem Stuhl zusammen.",
      },
    ],
  },
  faq: [
    {
      q: "Wo fängt man beim Bob schneiden an?",
      a: "Im Nacken. Nach dem Abteilen lässt die Friseurin eine sehr dünne waagerechte Partie im Nacken herunter, kämmt sie mit 0° gerade nach unten und schneidet eine gerade Linie: Das ist die Leitsträhne. Die Schichten am Hinterkopf und danach die Seiten werden alle genau auf sie geschnitten.",
    },
    {
      q: "Schneidet man einen Kompaktschnitt nass oder trocken?",
      a: "Im Ablauf der Lektion wird das Haar gewaschen und gleichmäßig feucht gehalten, nie tropfnass, und beim Antrocknen wieder eingesprüht. Nach dem Föhnen wird die Linie noch einmal kontrolliert, weil das Haar beim Trocknen hochspringt und abstehende Strähnen erst dann deutlich zu sehen sind. Lockiges und welliges Haar springt stärker zurück und wird deshalb etwas länger gelassen.",
    },
    {
      q: "Ist es anders, schulterlange Haare zu schneiden als einen kinnlangen Bob?",
      a: "Die Technik des Kompaktschnitts ist dieselbe: eine Leitsträhne im Nacken, Schichten mit 0° gerade nach unten gekämmt und genau auf sie geschnitten. Anders ist nur der Orientierungspunkt, den Sie mit der Kundin vereinbaren. Denken Sie daran, dass Haar, das genau auf den Schultern endet, dort anstößt und nach außen dreht; meist wählt man eine Länge darüber oder deutlich darunter.",
    },
    {
      q: "Warum ist nach dem Bob schneiden eine Lücke über dem Ohr?",
      a: "Weil das Haar beim Schneiden straff über das Ohr gezogen wurde. Das Ohr steht ab, deshalb springt das Haar nach dem Loslassen hoch und ist kürzer als der Rest. Halten Sie das Haar am Ohr ganz locker und lassen Sie es natürlich fallen, bevor Sie schneiden.",
    },
    {
      q: "Was tun, wenn die Kundin ihr langes Haar behalten möchte?",
      a: "Fragen Sie vor der Haarwäsche. Möchte sie es behalten, binden Sie das Haar zu einem Zopf und schneiden es trocken ab, danach wird gewaschen und die Bob-Linie geschnitten. Schneiden Sie den Zopf einige Zentimeter länger als die Bob-Linie ab, denn die eigentliche Linie entsteht erst danach.",
    },
    {
      q: "Wie oft sollte man einen Bob nachschneiden?",
      a: "Viele Kundinnen kommen nach etwa 6–8 Wochen zum Nachschneiden, damit die Linie erhalten bleibt. Das ist eine verbreitete Gewohnheit und keine Regel; es hängt davon ab, wie klar jemand die Bob-Linie haben möchte.",
    },
  ],
  related: ["cat-nu-bang-hieu-dung", "toc-tu-van-chia-vung", "cat-nu-tang", "say-tao-kieu"],
};

export default article;
