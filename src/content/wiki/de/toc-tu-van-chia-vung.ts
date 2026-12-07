import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "haare-abteilen-zum-schneiden",
  lesson: "toc-tu-van-chia-vung",
  category: "hair",
  title: "Haare abteilen zum Schneiden: 12 Schritte von Beratung und Haarwäsche bis zu sieben sauberen Partien",
  metaTitle: "Haare abteilen zum Schneiden: 12 Schritte, 7 Partien",
  metaDescription:
    "Schritt für Schritt vor dem Haarschnitt: Nackenpapier, Beratung mit Orientierungspunkt, Kopfhautcheck, Haarwäsche, Entwirren ab den Spitzen und sieben Partien.",
  keyword: "Haare abteilen",
  keywords: [
    "Haare abteilen sieben Partien",
    "Haare abteilen für Anfänger",
    "Haare waschen im Friseursalon",
    "geraden Scheitel ziehen",
    "nasse Haare entwirren",
    "Nackenpapier Friseur",
    "Haare vor dem Schneiden vorbereiten",
  ],
  excerpt: "Vom Moment, in dem die Kundin Platz nimmt, bis das Haar gewaschen und in sieben Partien abgeteilt ist, bereit zum Schneiden. Zwölf Schritte, mit jedem einzelnen Scheitel.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-keo-toc-ra-sau-xem-dang-mat-khach"),
    alt: "Eine Friseurin mit braunem Bob steht hinter der Kundin und nimmt deren langes blondes Haar mit beiden Händen nach hinten, um Gesichtsform und Haaransatz im Spiegel zu sehen",
  },
  takeaways: [
    "Legen Sie ein **Nackenpapier für den Einmalgebrauch** an, bevor Sie den Umhang schließen, damit der Umhang die Haut der Kundin nie berührt.",
    "Beraten und prüfen Sie Haar und Kopfhaut **im trockenen Zustand**; legen Sie die Länge an einem Punkt am Körper fest und wiederholen Sie sie laut.",
    "Prüfen Sie das Wasser zuerst am eigenen Handgelenk, massieren Sie mit den Fingerkuppen und schirmen Sie beim Ausspülen den Haaransatz mit einer Hand ab.",
    "Entwirren Sie nasses Haar **von den Spitzen aufwärts** und halten Sie es darüber mit der anderen Hand fest, damit nichts an der Kopfhaut zieht.",
    "Sieben Partien: **Oberkopf, zwei Seiten, zwei Hinterkopf, zwei Nacken**. Ein schiefer Scheitel bedeutet später einen schiefen Schnitt.",
  ],
  intro: [
    "Haare abteilen lernt man meist mit sieben Partien: Oberkopf, zwei Seiten, zwei obere Hinterkopfpartien und zwei Nackenpartien. Das Abteilen selbst ist nicht schwer. Ob die Scheitel gerade und sauber werden, hängt aber an allem, was davor passiert: an der Beratung, einer gründlichen Haarwäsche, dem richtigen Maß beim Abtrocknen und an Haar, das glatt entwirrt ist.",
    "Dieser Artikel folgt der Lektion „Consultation, shampoo and sectioning: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie begleiten die Friseurin vom Moment, in dem die Kundin Platz nimmt, bis das Haar in sieben ordentliche Partien geteilt ist und geschnitten werden kann. Sehen Sie sich im Video unten an, wie der Kamm gehalten wird, und lesen Sie dann die Schritte noch einmal.",
  ],
  sections: [
    {
      id: "wozu-abteilen",
      title: "Wozu das Abteilen dient",
      blocks: [
        { p: "Präzise schneiden können Sie nur das Haar, das Sie sehen und kontrollieren. Liegt das Haar in Partien mit klaren Bezugspunkten am Kopf, finden Sie die vorige Schnittlinie immer wieder, und Haar aus einer Partie, die noch nicht dran ist, fällt nicht in die, an der Sie gerade arbeiten." },
        { p: "Die Gründe hinter jedem Schritt, von den Beratungsfragen bis zur Frage, warum Locken beim Trocknen kürzer werden, stehen im Artikel zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung). Hier geht es um die Ausführung." },
        { note: "Eine Kopfhaut mit Wunde, Entzündung oder Läusen bedeutet: keine Behandlung. Die Einwirkzeit der Pflegespülung richtet sich nach der Produktangabe. Hygienevorschriften unterscheiden sich von Land zu Land; was für Sie gilt, erfahren Sie beim zuständigen Gesundheitsamt. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung.", kind: "info", title: "Bitte beachten" },
      ],
    },
    {
      id: "sieben-partien",
      title: "Die sieben Partien eines Haarschnitts",
      blocks: [
        {
          table: {
            head: ["Partie", "Anzahl", "Wo die Linie verläuft"],
            rows: [
              ["Oberkopf", "1", "Zwei gerade Linien von den Schläfen nach hinten bis zum Oberkopf"],
              ["Seite", "2", "Eine Linie vom oberen Ohransatz hinauf zur Oberkopfpartie; das Haar davor ist die Seitenpartie"],
              ["Oberer Hinterkopf", "2", "Hinterkopf durch einen Mittelscheitel geteilt; der Teil über der Linie am Hinterhauptbein"],
              ["Nacken", "2", "Der Teil unter der Linie am Hinterhauptbein"],
            ],
          },
        },
        { p: "Das Hinterhauptbein ist die Stelle, die am Hinterkopf leicht hervorsteht. Die waagerechte Linie verläuft darüber, von hinter dem einen Ohr bis hinter das andere. Wer so entlang der Kopfform abteilt, gibt jeder Partie klare Bezugspunkte." },
        { img: { src: img("chia-bay-vung-toc-nhin-tu-phia-sau"), alt: "Von hinten auf eine sitzende Kundin gesehen: feuchtes blondes Haar, durch gerade Scheitel geteilt, jede Partie mit einer silbernen Klammer gehalten, die Friseurin steht mit einem Kamm daneben", caption: "Der Hinterkopf nach dem Abteilen: Ein Mittelscheitel läuft nach unten, und die Linie am Hinterhauptbein trennt die oberen Hinterkopfpartien vom Nacken." } },
        { note: "Ziehen Sie jeden Scheitel in einem einzigen Zug mit der Spitze des Stielkamms, statt hin und her zu kratzen. An einem sauberen Scheitel sehen Sie sofort, wo etwas nicht stimmt.", kind: "tip", title: "In einem Zug" },
      ],
    },
    {
      id: "haarwaesche-im-salon",
      title: "Haare waschen im Friseursalon: wo die Sorgfalt nachlässt",
      blocks: [
        {
          table: {
            head: ["Handgriff", "Richtig gemacht", "Warum"],
            rows: [
              ["Nacken lagern", "Handtuch um die Schultern, Nacken bequem im Becken, nachfragen, ob etwas drückt", "Bei Nacken- oder Rückenbeschwerden muss zuerst der Stuhl angepasst werden"],
              ["Wasser prüfen", "Erst am eigenen Handgelenk, dann nachfragen, sobald es das Haar berührt", "Die Temperatur kann plötzlich schwanken, und jeder empfindet Wärme anders"],
              ["Massage", "Mit den Fingerkuppen, in kleinen Kreisen", "Fingernägel tun weh und kratzen die Kopfhaut"],
              ["Ausspülen", "Eine Hand an der Brause, die andere schirmt den Haaransatz ab", "Kein Wasser läuft in Gesicht und Ohren"],
              ["Pflegespülung", "In Längen und Spitzen, Einwirkzeit laut Produkt", "Jedes Produkt hat seine eigene Zeit"],
            ],
          },
        },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler beim Entwirren und Abteilen",
      blocks: [
        {
          table: {
            head: ["Fehler", "Was passiert", "Abhilfe"],
            rows: [
              ["Mit dem Handtuch rubbeln und kneten", "Mehr Knoten", "Haar ins Handtuch wickeln und sanft vom Ansatz zu den Spitzen ausdrücken"],
              ["Nasses Haar vom Ansatz abwärts kämmen", "Knoten wandern nach unten, Haar bricht, die Kopfhaut wird gezogen", "An den Spitzen beginnen und nach oben arbeiten, das Haar darüber festhalten"],
              ["Für den Scheitel mit dem Kamm hin und her kratzen", "Zackiger Scheitel, Fehler schwer zu erkennen", "Eine durchgehende Linie ziehen"],
              ["Klammern stehen ab, liegen nicht flach", "Haar zieht an der Kopfhaut und liegt auf dem Bereich, der geschnitten wird", "Mit mäßigem Zug eindrehen und flach am Kopf feststecken"],
              ["Einzelne Haare rutschen in die Nachbarpartie", "Sie geraten in den Schnitt einer anderen Partie", "Mit dem Kammstiel zurückholen"],
              ["Haar teils trocken, teils nass", "Haare dehnen sich unterschiedlich und springen unterschiedlich zurück, die Linie wird ungleichmäßig", "Den Bereich, den Sie gleich schneiden, gleichmäßig einsprühen"],
            ],
          },
        },
      ],
    },
    {
      id: "hygiene-und-abbruch",
      title: "Hygiene und wann Sie abbrechen",
      blocks: [
        { p: "Der Umhang wird für viele Kundinnen und Kunden benutzt und darf deshalb nie direkt die Haut am Hals berühren. Ein Nackenpapier für den Einmalgebrauch ist die Hygienebarriere zwischen zwei Kunden und hält außerdem abgeschnittene Haare aus dem Kragen. Kämme, Scheren und Klammern müssen nach dem vorigen Kunden gereinigt und desinfiziert worden sein, wie in der Lektion [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu). Waschen Sie sich die Hände, bevor Sie die Kundin berühren, wie in der Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay) beschrieben." },
        { p: "Zeigt die Prüfung eine Wunde, eine Entzündung oder Läuse auf der Kopfhaut, brechen Sie ab und sprechen unter vier Augen mit der Kundin. Was Sie sagen und wie Sie ablehnen, zeigt die Lektion [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam)." },
        { p: "Ist die Kundin gegangen, kommen benutzte Handtücher in den Wäschekorb und das Nackenpapier in den Müll, Kämme, Scheren und Klammern werden gereinigt und desinfiziert." },
      ],
    },
    {
      id: "nach-dem-abteilen",
      title: "Nach dem Abteilen: schneiden und für das nächste Mal festhalten",
      blocks: [
        { p: "Das Haar ist bereit. Ab hier lassen Sie jede Partie in der Reihenfolge herunter, die der Schnitt verlangt, wie im Artikel zum [Stufenschnitt](lesson:cat-nu-tang)." },
        { p: "Halten Sie in VaraaAi fest, was Sie mit der Kundin vereinbart haben, und zwar in den Notizen der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jede Kollegin weiß, was die Kundin mag. Wenn Sie einen Haarschnitt als [Leistung](lesson:dich-vu) anlegen, geben Sie ihm eine Dauer, in der Haarwäsche und Abteilen enthalten sind, damit die [Termine](lesson:lich-hen) des Tages nicht zu eng werden." },
      ],
    },
  ],
  howTo: {
    title: "Haare abteilen zum Schneiden: Beratung, Haarwäsche und sieben Partien",
    id: "haare-abteilen-schritte",
    after: "wozu-abteilen",
    lead: "Zwölf Schritte in der Reihenfolge des Lektionsvideos. Die ersten drei erledigen Sie, solange das Haar noch trocken ist.",
    supplies: [
      "Nackenpapier für den Einmalgebrauch und Schneideumhang",
      "Saubere Handtücher",
      "Shampoo und Pflegespülung",
      "Grobzinkiger Kamm zum Entwirren",
      "Stielkamm für die Scheitel",
      "Abteilklammern",
      "Sprühflasche mit feinem Sprühnebel",
    ],
    steps: [
      {
        name: "Hände waschen, Nackenpapier anlegen, Umhang schließen",
        text: "Waschen Sie sich die Hände, bevor Sie die Kundin berühren, und verwenden Sie nur Kämme, Scheren und Klammern, die gereinigt und desinfiziert sind. Legen Sie zuerst ein Nackenpapier um den Hals der Kundin und schließen Sie den Umhang darüber, damit er die Haut am Hals nie berührt.",
        image: { src: img("quan-giay-co-dung-mot-lan-truoc-khi-cai-ao-choang"), alt: "Eine Friseurin legt der Kundin ein weißes Nackenpapier um den Hals und schließt darüber einen schwarzen Umhang, das Haar der Kundin liegt ordentlich auf einer Seite" },
      },
      {
        name: "Am trockenen Haar beraten",
        text: "Fragen Sie, was der Kundin an ihrem Haar jetzt gefällt und was nicht, lassen Sie sich ein Beispielfoto zeigen und fragen Sie, ob sie föhnt oder lufttrocknet und ob sie das Haar oft zusammenbindet. Halten Sie eine Strähne an den Orientierungspunkt und wiederholen Sie: Wir schneiden bis auf Schulterhöhe, richtig? Bei Locken oder Wellen erklären Sie vorher, dass das Haar trocken kürzer wird und Sie es deshalb etwas länger lassen. Notieren Sie das Vereinbarte in der Kundenkartei.",
        image: { src: img("tu-van-kieu-toc-voi-anh-mau-tren-may-tinh-bang"), alt: "Die Friseurin sitzt neben der Kundin und hält ein Tablet mit dem Foto einer langen Frisur, die Kundin zeigt auf das Bild, beide lächeln" },
      },
      {
        name: "Haar und Kopfhaut prüfen",
        text: "Nehmen Sie das Haar nach hinten und sehen Sie sich Gesichtsform und Haaransatz an. Ziehen Sie ein paar Scheitel, um Dichte, Struktur und Kopfhaut zu sehen. Kämmen Sie das Haar in mehrere Richtungen, um Wirbel am Oberkopf und im Nacken zu finden. Eine Wunde, Entzündung oder Läuse auf der Kopfhaut bedeuten: abbrechen und unter vier Augen mit der Kundin sprechen.",
      },
      {
        name: "Zum Waschbecken bringen und das Wasser prüfen",
        text: "Legen Sie ein Handtuch um die Schultern, stützen Sie den Nacken, während er sich ins Becken legt, und fragen Sie, ob etwas drückt. Drehen Sie das Wasser auf und prüfen Sie es am eigenen Handgelenk. Lassen Sie es erst dann an das Haar der Kundin und fragen Sie noch einmal, ob die Temperatur angenehm ist.",
        image: { src: img("thu-nhiet-do-nuoc-tren-co-tay-truoc-khi-goi"), alt: "Eine Friseurin lässt an einem schwarzen Keramikwaschbecken das Wasser über ihr eigenes Handgelenk laufen, während die Kundin mit einem Handtuch um den Hals zurückgelehnt liegt" },
      },
      {
        name: "Waschen, ausspülen und pflegen",
        text: "Befeuchten Sie das Haar gleichmäßig vom Ansatz bis in die Spitzen und nehmen Sie nur so viel Shampoo wie nötig. Massieren Sie die Kopfhaut mit den Fingerkuppen in kleinen Kreisen, vom vorderen Haaransatz bis in den Nacken, nie mit den Fingernägeln. Spülen Sie gründlich aus, eine Hand schirmt dabei den Haaransatz ab. Geben Sie die Pflegespülung in Längen und Spitzen, lassen Sie sie laut Produktangabe einwirken und spülen Sie wieder gründlich aus.",
        image: { src: img("xa-toc-mot-tay-che-chan-toc-cho-khach"), alt: "Eine Friseurin spült das Haar der Kundin am Waschbecken mit einer Handbrause aus, die andere Hand schirmt den Haaransatz ab, damit kein Wasser an Gesicht und Ohren kommt" },
      },
      {
        name: "Mit dem Handtuch ausdrücken",
        text: "Bringen Sie die Kundin zurück auf den Stuhl. Wickeln Sie das Haar in ein Handtuch und drücken Sie es sanft vom Ansatz bis in die Spitzen aus, ohne zu rubbeln oder zu kneten. Das Haar soll feucht sein, aber nicht tropfen.",
      },
      {
        name: "Ab den Spitzen entwirren",
        text: "Nehmen Sie einen grobzinkigen Kamm. Eine Hand hält das Haar weiter oben, während der Kamm an den Spitzen beginnt. Erst wenn die Spitzen frei sind, arbeiten Sie sich allmählich bis zum Ansatz hoch. Die haltende Hand sorgt dafür, dass die Kundin keinen Zug an der Kopfhaut spürt.",
        image: { src: img("go-roi-toc-uot-tu-ngon-bang-luoc-rang-thua"), alt: "Von hinten gesehen: Eine Hand der Friseurin hält das feuchte blonde Haar der Kundin in der Mitte fest, die andere kämmt die Spitzen mit einem grobzinkigen Kamm" },
      },
      {
        name: "Den Scheitel ziehen",
        text: "Suchen Sie den natürlichen Scheitel der Kundin oder ziehen Sie je nach Schnitt einen Mittelscheitel. Setzen Sie die Spitze des Stielkamms am vorderen Haaransatz an und ziehen Sie sie in einer durchgehenden Linie gerade nach hinten bis zum Oberkopf. Ein guter Scheitel ist gerade und sauber, mit einer klar sichtbaren Linie Kopfhaut.",
        image: { src: img("re-ngoi-thang-bang-luoc-duoi-chuot"), alt: "Von oben gesehen: Eine Friseurin zieht mit der spitzen Seite eines Stielkamms einen geraden Mittelscheitel durch das feuchte blonde Haar der Kundin" },
      },
      {
        name: "Oberkopf und beide Seiten abteilen",
        text: "Ziehen Sie von jeder Schläfe eine gerade Linie nach hinten bis zum Oberkopf; drehen Sie dieses Haar ein und stecken Sie es flach fest, und die Oberkopfpartie ist fertig. Dann ziehen Sie eine Linie vom oberen Ohransatz hinauf bis zur Oberkopfpartie: Das Haar davor ist die Seitenpartie. Eindrehen, feststecken und auf der anderen Seite genauso vorgehen.",
        image: { src: img("xoan-va-kep-vung-dinh-khi-chia-vung-toc"), alt: "Eine Friseurin dreht die Oberkopfpartie der Kundin zu einer kleinen Schnecke und hält sie mit einer silbernen Klammer, das übrige Haar fällt glatt herab" },
      },
      {
        name: "Den Hinterkopf in obere Partien und Nacken teilen",
        text: "Ziehen Sie einen geraden Mittelscheitel vom Oberkopf bis in den Nacken, der den Hinterkopf in links und rechts teilt. Dann eine waagerechte Linie von hinter dem einen Ohr bis hinter das andere, über das Hinterhauptbein. Über der Linie liegen die beiden oberen Hinterkopfpartien, darunter die beiden Nackenpartien. Jede eindrehen und feststecken.",
      },
      {
        name: "Die Scheitel kontrollieren",
        text: "Sehen Sie alles einmal durch, im Spiegel und von hinten: Sind die Scheitel gerade, sind beide Seiten ausgeglichen, ist Haar in eine falsche Partie gerutscht? Kämmen und teilen Sie neu ab, was nicht stimmt. Ein schiefer Scheitel bedeutet später einen schiefen Schnitt.",
      },
      {
        name: "Das Haar gleichmäßig feucht halten",
        text: "Während Sie arbeiten, trocknet das Haar. Sprühen Sie den Bereich, den Sie gleich schneiden, leicht und gleichmäßig ein. Feucht genügt; tropfen darf es nie.",
        image: { src: img("xit-suong-giu-toc-am-deu-truoc-khi-cat"), alt: "Von hinten gesehen: Eine Friseurin hält eine Sprühflasche und benetzt das abgeteilte, festgesteckte blonde Haar der Kundin mit feinem Sprühnebel" },
      },
    ],
  },
  faq: [
    {
      q: "Welche sieben Partien gibt es beim Haareschneiden?",
      a: "Eine Oberkopfpartie, zwei Seitenpartien über den Ohren, zwei obere Hinterkopfpartien und zwei Nackenpartien. Der Hinterkopf wird durch einen Mittelscheitel geteilt, und eine waagerechte Linie am Hinterhauptbein trennt die beiden oberen Partien von den beiden Nackenpartien darunter.",
    },
    {
      q: "Haare nass oder trocken abteilen?",
      a: "In der Lektion wird das Haar gewaschen, mit dem Handtuch ausgedrückt, bis es feucht ist, aber nicht tropft, entwirrt und erst dann gescheitelt und abgeteilt. Während der Arbeit wird es mit feinem Sprühnebel gleichmäßig feucht gehalten, denn ungleichmäßige Feuchtigkeit ergibt eine ungleichmäßige Schnittlinie.",
    },
    {
      q: "Wo beginnt man beim Entwirren nasser Haare?",
      a: "An den Spitzen, und dann allmählich hinauf bis zum Ansatz, mit einem grobzinkigen Kamm, während eine Hand das Haar darüber festhält. So werden Knoten nicht nach unten geschoben, es bricht weniger Haar, und an der Kopfhaut der Kundin zieht nichts.",
    },
    {
      q: "Wie zieht man einen geraden Scheitel?",
      a: "Mit der spitzen Seite eines Stielkamms: am vorderen Haaransatz ansetzen und in einer durchgehenden Linie bis zum Oberkopf ziehen, ohne hin und her zu kratzen. Ein richtiger Scheitel ist gerade und sauber, mit einer klar sichtbaren Linie Kopfhaut.",
    },
    {
      q: "Warum ein Nackenpapier unter dem Schneideumhang?",
      a: "Der Umhang wird für viele Kunden benutzt. Ein Nackenpapier für den Einmalgebrauch verhindert, dass er die Haut am Hals direkt berührt, dient als Hygienebarriere zwischen den Kunden und hält abgeschnittene Haare aus dem Kragen.",
    },
    {
      q: "Wie prüft man beim Haarewaschen die Wassertemperatur?",
      a: "Zuerst am eigenen Handgelenk, dann lassen Sie das Wasser an das Haar der Kundin und fragen, ob die Temperatur angenehm ist. Die Wassertemperatur kann plötzlich schwanken, und jeder empfindet Wärme und Kälte anders.",
    },
  ],
  related: ["toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang", "cat-nu-tang", "cat-nam-co-ban"],
};

export default article;
