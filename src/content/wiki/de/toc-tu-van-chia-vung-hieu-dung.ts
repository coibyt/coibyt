import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "haarberatung-vor-dem-haarschnitt",
  lesson: "toc-tu-van-chia-vung-hieu-dung",
  category: "hair",
  title: "Haarberatung vor dem Haarschnitt: Längen festlegen, Haare lesen und 5 Begriffe, die jeder Schnitt braucht",
  metaTitle: "Haarberatung vor dem Haarschnitt: was Friseure prüfen",
  metaDescription:
    "Haarberatung im Friseursalon: Länge am Körper festlegen, Gesichtsform, Haardichte, Struktur und Wirbel lesen, nass oder trocken schneiden und Abhebewinkel.",
  keyword: "Haarberatung",
  keywords: [
    "Haarberatung Fragen",
    "Locken nass oder trocken schneiden",
    "Wirbel schneiden",
    "Leitsträhne Haarschnitt",
    "Abhebewinkel beim Haareschneiden",
    "warum Haare abteilen",
    "Haarschnitt kontrollieren",
  ],
  excerpt: "Viele Haarschnitte misslingen in den ersten fünf Minuten, noch bevor die Schere in die Hand kommt. So legen Sie die Länge eindeutig fest, lesen das trockene Haar und lernen die Begriffe jedes Schnitts.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-tu-van-cho-khach-truoc-guong-salon"),
    alt: "Eine Friseurin mit braunem Bob steht hinter einer Kundin mit langem blondem Haar vor einem ovalen goldgerahmten Spiegel in einem Salon im Pariser Stil, beide lächeln",
  },
  takeaways: [
    "Legen Sie die Länge nicht mit Worten wie ein bisschen, viel, kurz oder lang fest, sondern mit einer Zahl oder **einem Punkt am Körper**: Kinn, Schulter, Schlüsselbein.",
    "Lesen Sie das Haar, **solange es trocken ist**: Gesichtsform, Kopfform, Dichte, Struktur, Locken und Wuchsrichtung.",
    "Welliges und lockiges Haar **springt beim Trocknen zurück**. Schneiden Sie länger als geplant oder trocken, mit einer Technik, in der Sie ausgebildet sind.",
    "Über einem Wirbel lassen Sie das Haar etwas länger oder schneiden mit der Wuchsrichtung.",
    "Fünf Begriffe, die jeder Schnitt braucht: **Leitsträhne, Abhebewinkel, Verschieben, Zug und Gegenkontrolle**.",
  ],
  intro: [
    "Die Haarberatung ist der Teil des Termins, der stattfindet, bevor die Friseurin zur Schere greift, und genau dort gehen sehr viele Haarschnitte verloren. An der Schere liegt es nicht. Der Schnitt misslingt in den ersten fünf Minuten, wenn Friseurin und Kundin dasselbe Wort benutzen und dabei an zwei verschiedene Längen denken.",
    "Dieser Artikel folgt der Lektion „Consultation and sectioning: understand them to cut precisely“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach wissen Sie, was Sie fragen, wie Sie eine Länge festlegen, die niemand missverstehen kann, wie Sie einen Kopf lesen, bevor er nass wird, und was die fünf Begriffe bedeuten, die in jeder späteren Schnittlektion wiederkommen.",
  ],
  sections: [
    {
      id: "warum-schnitte-misslingen",
      title: "Warum so viele Haarschnitte schon bei der Beratung misslingen",
      blocks: [
        { p: "Es passiert ständig. Die Kundin sagt: „Nur ein bisschen kürzer.“ Für die Kundin ist ein bisschen ein Zentimeter. Für die Friseurin kann ein bisschen fünf Zentimeter bedeuten. Nach dem Schnitt ist die Kundin unzufrieden, und die Friseurin weiß nicht, was schiefgelaufen ist." },
        { p: "Die Lektion zieht daraus eine einfache Regel: Reden Sie nicht in Worten wie ein bisschen, viel, kurz oder lang. Jeder versteht sie anders. Eine Zahl oder ein bestimmter Punkt am Körper der Kundin bedeutet für Sie beide dasselbe." },
      ],
    },
    {
      id: "haarberatung-fragen",
      title: "Fragen für die Haarberatung und wie Sie die Länge festlegen",
      blocks: [
        { p: "Eine vollständige Beratung umfasst drei Dinge." },
        {
          ol: [
            "Fragen Sie, was der Kundin an ihrem Haar im Moment gefällt und was nicht, und lassen Sie sich ein Beispielfoto zeigen.",
            "Legen Sie die Länge mit einer Zahl fest oder mit einem **Orientierungspunkt** am Körper: bis zum Kinn, schulterberührend, auf Höhe des Schlüsselbeins.",
            "Heben Sie eine Strähne an, halten Sie sie genau an diesen Punkt und fragen Sie noch einmal nach.",
          ],
        },
        { img: { src: img("thong-nhat-do-dai-toc-bang-diem-cham-ngang-vai"), alt: "Die Friseurin hält eine Strähne des langen blonden Haars der Kundin zwischen zwei Fingern auf Schulterhöhe, die Kundin schaut im ovalen goldgerahmten Spiegel zu", caption: "Strähne an den Orientierungspunkt halten und nachfragen: Die neue Länge endet hier." } },
        { note: "Wiederholen Sie das Vereinbarte immer in eigenen Worten: „Wir schneiden also bis zur Schulter, richtig?“ Eine einzige Rückfrage erspart einen ganzen enttäuschenden Termin.", kind: "tip", title: "Eine Rückfrage" },
        { h3: "Nach dem Alltag fragen" },
        { p: "Föhnt die Kundin zu Hause, wie viel Zeit hat sie morgens für ihr Haar, bindet sie es oft zusammen, treibt sie Sport? Eine Frisur, die im Salon wunderbar aussieht, die die Kundin zu Hause aber nicht nachstylen kann, gefällt ihr ein paar Tage später nicht mehr." },
      ],
    },
    {
      id: "haare-trocken-lesen",
      title: "Das Haar trocken lesen: Gesichtsform, Haardichte, Struktur und Wirbel",
      blocks: [
        { p: "Nehmen Sie das ganze Haar nach hinten und betrachten Sie das Gesicht: rund, lang, eckig oder oval. Schnittlinie, Volumen und die Stelle, an der das Haar endet, können ein Gesicht länger oder runder wirken lassen. Die Kopfform sehen Sie sich genauso an. Manche Menschen haben einen recht flachen Hinterkopf; lassen Sie dort mehr Gewicht stehen, wirkt der Kopf runder und harmonischer." },
        {
          table: {
            head: ["Was Sie lesen", "Wie Sie prüfen", "Was es für den Schnitt bedeutet"],
            rows: [
              ["Dichte", "Scheitel ziehen und sehen, wie viel Kopfhaut sichtbar ist", "Zeigt, ob das Haar dicht oder dünn ist"],
              ["Feine Struktur", "Das einzelne Haar ansehen und fühlen", "Zeigt jede Scherenlinie; ein kleiner Fehler fällt sofort auf"],
              ["Kräftige Struktur", "Das einzelne Haar ansehen und fühlen", "Steif, stellt sich leicht auf"],
              ["Lockenbild", "Glatt, wellig oder lockig", "Jedes braucht eine andere Schneidetechnik"],
            ],
          },
        },
        { img: { src: img("re-ngoi-xem-mat-do-toc-va-da-dau"), alt: "Die Friseurin zieht mit beiden Händen einen geraden Scheitel auf dem Oberkopf einer blonden Kundin, sodass eine saubere Linie Kopfhaut und die Haarmenge auf beiden Seiten zu sehen sind", caption: "Ein Scheitel zeigt die Haardichte und den Zustand der Kopfhaut." } },
        { h3: "Wirbel und Wuchsrichtung" },
        { p: "Wer neu im Beruf ist, übersieht oft, in welche Richtung das Haar wächst. Fast jeder Mensch hat einen Wirbel am Oberkopf. Viele haben zusätzlich einen im Nacken oder einen Wirbel am vorderen Haaransatz. An diesen Stellen legt sich das Haar nicht so, wie Sie es möchten, und wird es zu kurz geschnitten, steht es senkrecht ab." },
        { img: { src: img("xoay-toc-o-dinh-dau-khach-nam"), alt: "Blick von hinten oben auf den Oberkopf eines Mannes mit dunkelbraunem Haar, das sich spiralförmig von einem einzigen Punkt aus verteilt", caption: "Ein Wirbel am Oberkopf: Das Haar wächst strahlenförmig von einem Punkt weg und liegt nicht dort, wo die Friseurin es haben will." } },
        { p: "Kämmen Sie das Haar vor dem Schneiden in mehrere Richtungen und beobachten Sie, wie es von selbst fällt. Über einem Wirbel lassen Sie das Haar meist etwas länger oder schneiden mit der Wuchsrichtung." },
      ],
    },
    {
      id: "locken-nass-oder-trocken",
      title: "Nasses und trockenes Haar: Locken richtig schneiden",
      blocks: [
        { p: "Nasses Haar ist schwer, zieht sich glatt und wirkt länger. Welliges und lockiges Haar zieht sich beim Trocknen zusammen, manchmal sehr deutlich. Eine Locke, die nass bis unter die Schulter glatt gezogen wurde, kann trocken am Kinn enden." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Eine Frau mit kastanienbraunem Lockenhaar direkt nach der Haarwäsche, das nasse Haar dunkel, die Friseurin zieht eine nasse Strähne glatt bis unter die Schulter", caption: "Lockiges Haar im nassen Zustand: glatt gezogen reicht es über die Schulter." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngang-cam"), alt: "Dasselbe kastanienbraune Lockenhaar im trockenen Zustand, die Locken springen zwischen Kinn und Schulter zurück, die Friseurin stützt eine Locke auf den Fingerspitzen", caption: "Dasselbe Haar trocken: Die Locken springen zurück und sitzen deutlich kürzer." } },
        { p: "Bei Locken gibt es deshalb zwei Wege: länger schneiden als geplant, oder trocken schneiden, mit einer Technik, in der Sie ausgebildet sind. Nachschneiden können Sie immer. Abgeschnittenes Haar lässt sich nicht wieder ansetzen." },
      ],
    },
    {
      id: "kopfhaut-und-haarwaesche",
      title: "Vor der Haarwäsche die Kopfhaut prüfen und sanft waschen",
      blocks: [
        { p: "Sehen Sie sich die Kopfhaut an, bevor Sie waschen. Eine offene Wunde, eine Entzündung, gerötete und geschwollene Haut, Eiter oder Kopfläuse bedeuten: keine Behandlung. Sprechen Sie leise und unter vier Augen mit der Kundin und raten Sie ihr, das ärztlich abklären zu lassen; sie soll sich vor anderen nicht bloßgestellt fühlen. Wie Sie eine Behandlung ablehnen, zeigt die Lektion [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam)." },
        { p: "Für die Kundin ist die Haarwäsche der entspannteste Moment des Besuchs. Für die Friseurin ist es der Moment, in dem die Kundin entscheidet, ob Sie sorgfältig arbeiten. Einiges merkt die Kundin sofort:" },
        {
          ul: [
            "Sie prüfen das Wasser am eigenen Handgelenk, bevor es die Kundin berührt, und fragen dann, ob die Temperatur angenehm ist. Die Wassertemperatur kann plötzlich schwanken, und jeder empfindet Wärme anders.",
            "Ein Handtuch hält den Kragen trocken, und der Nacken liegt bequem im Waschbecken, ohne dass etwas drückt.",
            "Die Kopfhaut wird mit den Fingerkuppen massiert, nie mit den Fingernägeln.",
            "Beim Ausspülen schirmt eine Hand den Haaransatz ab, damit kein Wasser in Gesicht und Ohren läuft.",
            "Das Haar wird mit dem Handtuch sanft ausgedrückt und nie gerubbelt. Rubbeln verknotet das Haar und raut die Schuppenschicht jedes einzelnen Haars auf.",
          ],
        },
        { p: "Die Reihenfolge der Handgriffe am Waschbecken, das Entwirren und das Ziehen jedes Scheitels finden Sie im Praxisartikel [Haare abteilen zum Schneiden](lesson:toc-tu-van-chia-vung)." },
      ],
    },
    {
      id: "warum-haare-abteilen",
      title: "Warum Haare vor dem Schneiden abgeteilt werden",
      blocks: [
        { p: "Präzise schneiden können Sie nur das Haar, das Sie sehen und kontrollieren. Mit geraden Scheiteln und nicht zu großen Partien finden Sie Ihre vorige Schnittlinie jederzeit wieder." },
        { p: "Am häufigsten wird in **sieben Partien** abgeteilt: der Oberkopf, zwei Seitenpartien über den Ohren, zwei obere Hinterkopfpartien und zwei Nackenpartien. Jede Partie wird locker eingedreht, flach am Kopf festgesteckt und mit der Sprühflasche gleichmäßig feucht gehalten." },
      ],
    },
    {
      id: "fuenf-schnittbegriffe",
      title: "Leitsträhne, Abhebewinkel und drei weitere Begriffe beim Haareschneiden",
      blocks: [
        { h3: "Leitsträhne" },
        { p: "Die Leitsträhne ist der erste Schnitt. Jeder weitere Schnitt richtet sich nach ihr. Sitzt die Leitsträhne falsch, sitzt der ganze Haarschnitt falsch." },
        { img: { src: img("duong-chuan-dau-tien-o-gay-khi-cat-toc"), alt: "Nahaufnahme des Nackens einer Kundin: Die oberen Partien sind hochgesteckt, die Friseurin hält eine dünne Haarlage zwischen zwei Fingern und schneidet gerade ab", caption: "Der erste Schnitt im Nacken wird zur Leitsträhne für jede Lage, die danach heruntergelassen wird." } },
        { h3: "Abhebewinkel" },
        { p: "Der Abhebewinkel ist der Winkel, in dem Sie das Haar vom Kopf abheben." },
        {
          table: {
            head: ["Winkel", "Wie das Haar gehalten wird", "Ergebnis"],
            rows: [
              ["0°", "Fällt senkrecht nach unten", "Kompakte Linie, Gewicht unten"],
              ["45°", "Halb bis zum rechten Winkel angehoben", "Tiefe Stufen, die ihr Gewicht behalten"],
              ["90°", "Im rechten Winkel zur Kopfhaut", "Gleichmäßige Stufen, die der Kopfform folgen"],
              ["180°", "Senkrecht nach oben gehoben", "Das Haar darunter wird länger: lange Stufen"],
            ],
          },
        },
        { img: { src: img("goc-nang-90-do-toc-vuong-goc-voi-da-dau"), alt: "Seitenansicht: Eine Friseurin zieht eine feuchte Partie hinter dem Oberkopf der Kundin zwischen zwei Fingern gerade heraus, im rechten Winkel zum Kopf", caption: "90° Abhebewinkel: Die Partie wird im rechten Winkel zur Kopfhaut gehalten." } },
        { p: "Am meisten zählt der Abhebewinkel bei Stufenschnitten, siehe [Was ist ein Stufenschnitt](lesson:cat-nu-tang-hieu-dung)." },
        { h3: "Verschieben, Zug und Gegenkontrolle" },
        {
          ul: [
            "**Verschieben** heißt, das Haar von seiner natürlichen Fallrichtung weg zur Leitsträhne hin zu ziehen. In welche Richtung Sie auch verschieben, zur Gegenrichtung hin wird das Haar allmählich länger.",
            "**Zug** ist die Spannung, mit der Sie die Partie halten: gleichmäßig und mäßig. Ziehen Sie zu fest, vor allem bei nassem Haar, bei Locken oder rund um die Ohren, springt das Haar nach dem Trocknen kürzer zurück als gewollt.",
            "**Gegenkontrolle** bedeutet: Haben Sie in eine Richtung geschnitten, teilen Sie das Haar in der Gegenrichtung ab, prüfen den Schnitt und vergleichen dann linke und rechte Seite.",
          ],
        },
        { img: { src: img("so-hai-ben-toc-de-kiem-tra-sau-khi-cat"), alt: "Die Friseurin steht hinter der Kundin und hält zwei Strähnen von beiden Gesichtsseiten auf gleicher Höhe vor der Brust, um die Länge im Spiegel zu vergleichen", caption: "Der Vergleich von links und rechts im Spiegel ist der letzte Teil der Gegenkontrolle." } },
        { note: "Notieren Sie in VaraaAi die vereinbarte Länge, Wirbel und Haartyp in der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jede Kollegin Bescheid weiß. Wenn Sie einen Haarschnitt als [Leistung](lesson:dich-vu) anlegen, rechnen Sie Haarwäsche und Abteilen in die Dauer ein.", kind: "tip", title: "Für das nächste Mal festhalten" },
        { note: "Die Einwirkzeit der Pflegespülung richtet sich nach der Produktangabe. Hygienevorschriften unterscheiden sich von Land zu Land; fragen Sie beim zuständigen Gesundheitsamt nach, was in Ihrem Bundesland oder Kanton gilt. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung.", kind: "info", title: "Bitte beachten" },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Fragen gehören in eine Haarberatung?",
      a: "Fragen Sie, was der Kundin an ihrem jetzigen Haar gefällt und was nicht, lassen Sie sich ein Beispielfoto zeigen und fragen Sie nach ihrem Alltag: Föhnt sie, wie viel Zeit hat sie morgens, bindet sie das Haar zusammen, treibt sie Sport. Legen Sie dann die Länge mit einer Zahl oder einem Punkt am Körper fest und wiederholen Sie sie laut.",
    },
    {
      q: "Die Kundin möchte „nur ein bisschen kürzer“. Wie viel schneiden Sie ab?",
      a: "Raten Sie nicht. Ein bisschen kann für die Kundin einen Zentimeter und für die Friseurin fünf bedeuten. Halten Sie eine Strähne an einen bestimmten Punkt, etwa schulterberührend oder auf Höhe des Schlüsselbeins, und fragen Sie vor dem Schneiden noch einmal nach.",
    },
    {
      q: "Locken nass oder trocken schneiden?",
      a: "Welliges und lockiges Haar zieht sich beim Trocknen zusammen, manchmal deutlich kürzer, als es nass aussah. Schneiden Sie nass, lassen Sie es länger als geplant und ziehen Sie es nicht straff. Die andere Möglichkeit ist der Trockenschnitt mit einer Technik, in der die Friseurin ausgebildet ist.",
    },
    {
      q: "Wie schneidet man Haar mit einem Wirbel?",
      a: "Kämmen Sie das Haar vor dem Schneiden in mehrere Richtungen und beobachten Sie, wie es von selbst fällt. Über einem Wirbel lassen Sie das Haar meist etwas länger oder schneiden mit der Wuchsrichtung, denn zu kurz geschnitten steht es senkrecht ab.",
    },
    {
      q: "Was ist eine Leitsträhne beim Haareschneiden?",
      a: "Die Leitsträhne ist der erste Schnitt eines Haarschnitts. Jeder spätere Schnitt wird an ihr gemessen und folgt ihr, deshalb muss sie genau auf der Länge sitzen, die Sie mit der Kundin vereinbart haben.",
    },
    {
      q: "Was ist der Unterschied zwischen 0°, 45°, 90° und 180° Abhebewinkel?",
      a: "Bei 0° fällt das Haar senkrecht nach unten und ergibt eine kompakte Linie mit Gewicht unten. 45° ergibt tiefe Stufen, die ihr Gewicht behalten. Bei 90° wird das Haar im rechten Winkel zur Kopfhaut gehalten, für gleichmäßige Stufen entlang der Kopfform. Bei 180° wird es senkrecht nach oben gehoben, das Haar darunter wird allmählich länger, und es entstehen lange Stufen.",
    },
  ],
  related: ["toc-tu-van-chia-vung", "cat-nu-bang-hieu-dung", "cat-nu-tang-hieu-dung", "cat-nam-co-ban-hieu-dung"],
};

export default article;
