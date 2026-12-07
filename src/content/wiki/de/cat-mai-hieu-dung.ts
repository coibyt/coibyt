import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-mai-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "pony-arten-welcher-pony-passt",
  lesson: "cat-mai-hieu-dung",
  category: "hair",
  title: "Pony Arten: gerader Pony, fransiger Pony und Curtain Bangs, und wie der Pony nicht zu kurz wird",
  metaTitle: "Pony Arten: gerader Pony, fransiger Pony, Curtain Bangs",
  metaDescription:
    "Die gängigen Pony Arten und wie Sie wählen: wem gerader Pony, fransiger Pony und Curtain Bangs stehen, Wirbel am Stirnansatz und warum ein Pony zu kurz gerät.",
  keyword: "Pony Arten",
  keywords: [
    "welcher Pony passt zu mir",
    "was sind Curtain Bangs",
    "Pony mit Wirbel",
    "Pony zu kurz geschnitten",
    "Pony nachschneiden wie oft",
    "Pony föhnen",
    "soll ich mir einen Pony schneiden lassen",
  ],
  excerpt: "Die drei gängigen Pony-Formen, die Fragen vor dem Schnitt, der Wirbel am Stirnansatz und warum ein nasser Pony immer länger geschnitten wird als vereinbart.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("toc-mai-bay-re-giua-om-go-ma"),
    alt: "Eine Frau mit langem honigblondem Haar und Curtain Bangs mit Mittelscheitel, in der Stirnmitte am kürzesten und zu den Wangenknochen hin länger, sitzt in einem Salon im Pariser Stil",
  },
  takeaways: [
    "Drei gängige Pony-Formen: Der **gerade Pony** ist dicht und klar, der **fransige Pony** leicht mit durchscheinender Stirn, und **Curtain Bangs** haben einen Mittelscheitel, werden zu den Wangenknochen hin länger und wachsen am leichtesten heraus.",
    "Heben Sie vor dem Schnitt das Haar an und suchen Sie einen **Wirbel am Stirnansatz**. Bei einem starken Wirbel bleibt der Pony länger und schwerer, Sie wählen Curtain Bangs oder raten vom Pony ab.",
    "Legen Sie die Länge am trockenen Haar direkt am Gesicht der Kundin fest. Der erste Schnitt geht nur bis zur Nasenspitze oder zu den Lippen, danach schrittweise kürzer.",
    "Schneiden Sie einen Pony **fast ohne Zug**: Nasses und gedehntes Haar wird länger und springt nach dem Trocknen und Loslassen hoch.",
    "Augen geschlossen beim Schneiden, Finger zwischen Klinge und Haut, die Scherenspitzen zeigen nie auf die Augen.",
  ],
  intro: [
    "Die Pony Arten unterscheiden sich darin, wie viel Haar sie brauchen, wie die Schnittlinie verläuft und wie viel Styling sie jeden Morgen verlangen. Eines haben sie gemeinsam: Der Pony ist der kleinste Teil eines Haarschnitts und der sichtbarste. Er sitzt direkt über den Augen. Ist er ein paar Millimeter schief oder zu kurz, sieht die Kundin es beim ersten Blick in den Spiegel. Haar wächst nur etwa einen Zentimeter im Monat, mit einem zu kurzen Pony lebt sie also lange.",
    "Dieser Artikel folgt der Lektion „Fringes and face framing: understand them so you never cut too short“ aus dem Friseurkurs der VaraaAi Academy; das Video ist auf Englisch kommentiert. Danach kennen Sie die drei Pony-Formen, wissen, was Sie fragen, damit die Kundin die passende wählt, und verstehen, warum ein Pony so oft kürzer wird als geplant. Den Schnitt selbst zeigt der Praxisartikel [Curtain Bangs schneiden](lesson:cat-mai).",
  ],
  sections: [
    {
      id: "drei-pony-formen",
      title: "Die gängigen Pony Arten: gerade, fransig und Curtain Bangs",
      blocks: [
        { p: "Jeder Ort und jede Schule benennt Ponys etwas anders. Wichtig ist, dass Sie und die Kundin dieselbe Form vor Augen haben. Nehmen Sie deshalb ein Beispielfoto zu Hilfe und beschreiben Sie die Form deutlich in Worten." },
        {
          table: {
            head: ["Pony", "Form", "Für wen, was er braucht"],
            rows: [
              ["Gerader Pony", "Dicht, bis zu den Augenbrauen, in einer geraden, klaren Linie geschnitten", "Braucht genug Haar und recht häufiges Nachschneiden"],
              ["Fransiger Pony", "Wenig Haar, weiche Spitzen, die Stirn scheint durch", "Sanft; passt zu jemandem, der zum ersten Mal einen Pony trägt"],
              ["Curtain Bangs", "Mittelscheitel, in der Mitte am kürzesten, zu den Seiten länger, umrahmt die Wangenknochen", "Wächst am leichtesten heraus; passt zu Kundinnen, die nicht oft kommen möchten"],
            ],
          },
        },
        { img: { src: img("toc-mai-bang-day-ngang-long-may"), alt: "Porträt einer Frau mit dunkelbraunem Bob und dichtem geradem Pony, dessen Spitzen eine gleichmäßige gerade Linie über den Augenbrauen bilden", caption: "Gerader Pony: eine dichte, gerade Linie. Weil die Linie so klar ist, fällt jeder Fehler auf." } },
        { p: "Curtain Bangs wachsen leicht heraus, weil sie mit jeder zusätzlichen Länge mehr mit dem Haar ums Gesicht verschmelzen. Beim geraden Pony ist es umgekehrt: Eine gerade Linie über den Brauen hält ihre Form nur, wenn sie regelmäßig nachgeschnitten wird." },
      ],
    },
    {
      id: "welcher-pony-passt",
      title: "Welcher Pony passt zu mir? Was Sie vorher fragen",
      blocks: [
        { p: "Die Beratung für einen Pony muss gründlicher sein als für einen gewöhnlichen Schnitt. Nehmen Sie zuerst das ganze Haar nach hinten und betrachten Sie Gesicht und Stirn: Ist die Stirn hoch oder niedrig, breit oder schmal, das Gesicht rund oder lang?" },
        { img: { src: img("keo-toc-ra-sau-xem-khuon-mat-va-vang-tran"), alt: "Eine Friseurin hinter einer Kundin nimmt deren Haar mit beiden Händen nach hinten, sodass Stirn, Haaransatz und Gesicht deutlich zu sehen sind" } },
        { p: "Fragen Sie dann nach ihrem Alltag, denn ein Pony, der im Salon gut aussieht, sieht nicht unbedingt auch zu Hause gut aus:" },
        {
          ul: [
            "**Hat sie morgens Zeit zum Föhnen?** Ein Pony muss jeden Tag geföhnt werden, auch wenn es nur ein paar Minuten sind.",
            "**Trägt sie eine Brille?** Brillenrahmen und Ponyspitzen treffen an derselben Stelle im Gesicht aufeinander.",
            "**Treibt sie Sport oder schwitzt sie viel?**",
            "**Bindet sie ihr Haar oft zusammen?**",
          ],
        },
        { p: "Und sagen Sie ihr etwas, womit viele Kundinnen nicht rechnen: Ein Pony muss nach einigen Wochen nachgeschnitten werden. Für eine Kundin, die nicht oft kommen möchte, sind lange Curtain Bangs alltagstauglicher als ein gerader Pony." },
      ],
    },
    {
      id: "pony-mit-wirbel",
      title: "Pony mit Wirbel: vor dem Schnitt den Stirnansatz ansehen",
      blocks: [
        { p: "Was junge Friseurinnen am häufigsten vergessen, ist die Wuchsrichtung am Stirnansatz. Heben Sie das Haar an und schauen Sie ganz genau hin. Viele Menschen haben dort einen Wirbel, und wo ein Wirbel sitzt, legt sich das Haar nicht hin." },
        { img: { src: img("tim-xoay-o-chan-toc-tran"), alt: "Nahaufnahme: Eine Friseurin hebt das trockene Haar über der Stirn einer Kundin mit den Fingerspitzen an, um den Haaransatz entlang der Stirn zu sehen", caption: "Haar anheben und prüfen, in welche Richtung es am Stirnansatz wächst." } },
        { p: "Schneiden Sie einen kurzen Pony über einem Wirbel, steht er senkrecht hoch oder teilt sich in zwei Hälften, und die Kundin kämpft jeden Morgen damit. Bei einem starken Wirbel haben Sie drei Möglichkeiten:" },
        {
          ol: [
            "Den Pony länger und schwerer lassen, damit das Gewicht ihn nach unten zieht.",
            "Curtain Bangs wählen, gescheitelt in Wuchsrichtung.",
            "Der Kundin von einem Pony abraten. Manchmal ist das der beste Rat.",
          ],
        },
        { note: "Sehr kurz schneiden versteckt keinen Wirbel: Kurzes Haar steht dort hoch oder teilt sich. Straff ziehen beim Schneiden legt ihn auch nicht flach; nach dem Loslassen springt der Pony noch höher.", kind: "warn", title: "Zwei falsche Lösungen" },
      ],
    },
    {
      id: "pony-zu-kurz",
      title: "Warum der Pony zu kurz geschnitten wird: nasses Haar und Zug",
      blocks: [
        { p: "Nasses Haar dehnt sich und hängt schwerer. Beim Trocknen zieht es sich wieder zusammen, über einem Wirbel springt es zusätzlich hoch. Gedehntes Haar wird ebenso länger. Ziehen Sie einen nassen Pony straff nach unten und schneiden ihn genau auf Brauenhöhe, springt er nach dem Loslassen und Trocknen höher als erwartet, manchmal um einen ganzen Zentimeter." },
        { p: "Daraus ergeben sich drei Regeln für die Länge:" },
        {
          ul: [
            "**Die Länge am trockenen Haar direkt am Gesicht vereinbaren.** Legen Sie das Haar mit dem Finger auf die Stirn und zeigen Sie genau, wo der Pony enden soll: an den Brauen, unter den Brauen oder an den Wangenknochen.",
            "**Zuerst länger schneiden.** Der erste Schnitt geht nur bis zur Nasenspitze oder zu den Lippen, erst danach kürzer, Stück für Stück.",
            "**Fast ohne Zug schneiden.** Kämmen Sie das Haar nach unten, lassen Sie es von selbst auf der Stirn liegen und stützen Sie es nur leicht mit den Fingern.",
          ],
        },
        { p: "Viele Friseurinnen schneiden Ponys trocken oder föhnen zumindest vor dem letzten Schnitt, um genau zu sehen, wo der Pony liegen wird." },
        { note: "Nachschneiden können Sie immer, zu kurz geschnittenes Haar lässt sich nicht wieder ansetzen. Schneiden Sie nasses Haar nie genau auf die mit der Kundin vereinbarte Länge.", kind: "tip", title: "Die eine Regel für jeden Pony" },
      ],
    },
    {
      id: "dreieck-und-point-cut",
      title: "Die dreieckige Partie, Point Cut und die Diagonale der Curtain Bangs",
      blocks: [
        { h3: "Wie viel Haar in den Pony kommt" },
        { p: "Die Pony-Partie ist meist ein Dreieck. Seine Spitze liegt oben auf dem Kopf, dort, wo der Kopf sich nach unten zu wölben beginnt. Die beiden unteren Ecken liegen an den Stirnecken, knapp über den äußeren Enden der Augenbrauen. Ein tieferes Dreieck, das weiter nach hinten reicht, ergibt einen dichten Pony, ein flaches einen fransigen. Das übrige Haar kämmen Sie nach hinten und stecken es ordentlich fest, damit beim Schneiden nichts hineingerät." },
        { img: { src: img("chia-vung-tam-giac-de-cat-mai"), alt: "Das nasse Haar der dreieckigen Partie vorne ist gerade nach unten über das Gesicht der Kundin gekämmt, die Friseurin hält Kamm und Seiten, das übrige Haar ist weggesteckt", caption: "Das Dreieck übers Gesicht gekämmt, der Rest nach hinten gesteckt." } },
        { p: "Nehmen Sie die Partie zu den Schläfen hin nicht zu breit. Sonst bedeckt der Pony das ganze Gesicht und wirkt sehr schwer." },
        { h3: "Point Cut für weiche Spitzen" },
        { p: "Für weiche Spitzen schneidet die Friseurin nicht gerade, sondern dreht die Scherenspitzen nach oben und setzt ganz kleine Schnitte in die Spitzen. Ein gerader Pony bekommt nur wenig Point Cut, damit die Linie bleibt. Fransiger Pony und Curtain Bangs bekommen mehr, damit die Spitzen leicht sind und natürlich fallen. Zu tief eingeschnitten wirkt der Pony zerrupft und wird deutlich dünner." },
        { img: { src: img("tia-dau-mai-bang-mui-keo-khi-toc-kho"), alt: "Nahaufnahme einer Kundin mit geschlossenen Augen, die Friseurin hebt eine trockene Ponysträhne mit den Fingerspitzen an und führt die Scherenspitzen von unten in die Spitzen", caption: "Point Cut am trockenen Haar, die Scherenspitzen nach oben in die Spitzen, die Augen der Kundin geschlossen." } },
        { h3: "Curtain Bangs und Gesichtsumrahmung als eine Linie" },
        { p: "Bei Curtain Bangs wird der Pony, sobald die Länge in der Mitte steht, in zwei Hälften gescheitelt. Jede Hälfte wird diagonal geschnitten, von der Stirnmitte zum Wangenknochen hin länger. Die gesichtsumrahmenden Partien setzen diese Diagonale bis zum Kinn oder Schlüsselbein fort. Geschnitten wird nach außen, vom Gesicht weg, damit das Haar zur Seite fällt und das Gesicht öffnet. Zwischen Pony und Gesichtsumrahmung darf kein Bruch entstehen. Wie gesichtsumrahmende Stufen in einem Stufenschnitt funktionieren, erklärt der Artikel [Stufenschnitt erklärt](lesson:cat-nu-tang-hieu-dung)." },
      ],
    },
    {
      id: "balance-und-sicherheit",
      title: "Balance prüfen und sicher arbeiten in der Nähe der Augen",
      blocks: [
        { p: "Prüfen Sie die Balance nur, wenn die Kundin den Kopf gerade hält und geradeaus schaut. Neigt sie den Kopf leicht oder schaut auf ihr Handy, wirkt der Pony sofort ungleich, und wenn Sie das ausgleichen, ist die Linie wirklich schief, sobald sie wieder aufrecht sitzt. Halten Sie beide Seiten des Ponys gleichzeitig und vergleichen Sie sie am selben Orientierungspunkt, etwa an den Wangenknochen. Treten Sie dann einen Schritt zurück und betrachten Sie das ganze Gesicht, nicht nur den Pony." },
        {
          note: "Beim Pony schneiden Sie näher an den Augen als irgendwo sonst. Bitten Sie die Kundin, beim Schneiden die Augen zu schließen. Ihre Finger liegen immer zwischen Klinge und Gesicht. Die Scherenspitzen zeigen nie auf die Augen: Beim Point Cut zeigen sie nach oben in die Spitzen oder nach außen. Muss sie niesen oder möchte sie sprechen, halten Sie an und nehmen die Schere weg. Wenn Sie fertig sind, pinseln Sie die geschnittenen Haare ganz behutsam aus dem Gesicht, bevor sie die Augen öffnet.",
          kind: "warn",
          title: "Sicherheit an den Augen",
        },
        { p: "Kämme, Scheren und Clips werden nach jeder Kundin gereinigt und desinfiziert, wie im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu) beschrieben; die Hygienevorschriften unterscheiden sich von Land zu Land, im Zweifel gibt das örtliche Gesundheitsamt Auskunft. Was dieser Artikel beschreibt, ist verbreitete Berufserfahrung zum Üben. Jedes Land und jede Schule hat ihre eigene Arbeitsweise, und die Lektion ist eine Lernhilfe, keine Berufszulassung." },
      ],
    },
    {
      id: "pony-foehnen-nachschneiden",
      title: "Pony föhnen zu Hause und wie oft nachschneiden",
      blocks: [
        { p: "Auch ein gut geschnittener Pony kann die Kundin ärgern, wenn sie nicht weiß, wie sie ihn föhnt. Zeigen Sie ihr vor dem Gehen drei Dinge:" },
        {
          ol: [
            "Den Pony zuerst föhnen, solange er noch nass ist, denn ein Pony trocknet sehr schnell.",
            "Die Föhndüse nach unten richten.",
            "Den Pony nach links kämmen, dann nach rechts, und ihn erst dann liegen lassen.",
          ],
        },
        { p: "Die Föhntechnik für den ganzen Kopf beschreibt der Artikel [Haare föhnen ohne Schaden](lesson:say-tao-kieu-hieu-dung)." },
        { p: "Planen Sie für sie nach einigen Wochen einen Termin zum Ponyschneiden ein. Viele Salons bieten ein kurzes Ponynachschneiden zwischen zwei Haarschnitten an, und das gehört auf die Buchungsseite: [Legen Sie in VaraaAi eine kurze Leistung an](lesson:dich-vu), etwa „Pony nachschneiden“, damit Kundinnen sie selbst buchen können, und notieren Sie Ponylänge und Wirbelseite in ihren Notizen in der [Kundenkartei](lesson:khach-hang). Setzt sie sich das nächste Mal in den Stuhl, müssen Sie nicht wieder bei null anfangen." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Pony Arten gibt es?",
      a: "Die drei gängigen sind der gerade Pony, der fransige Pony und Curtain Bangs. Der gerade Pony ist dicht und in einer geraden Linie über den Brauen geschnitten. Der fransige Pony braucht wenig Haar, hat weiche Spitzen und lässt die Stirn durchscheinen. Curtain Bangs haben einen Mittelscheitel, sind in der Mitte am kürzesten und zu den Wangenknochen hin länger. Die Namen können je nach Ort abweichen.",
    },
    {
      q: "Was sind Curtain Bangs, und warum wachsen sie leicht heraus?",
      a: "Curtain Bangs sind ein mittig gescheitelter Pony, in der Stirnmitte am kürzesten und zu den Seiten hin länger, sodass sie die Wangenknochen umrahmen. Je länger sie werden, desto mehr verschmelzen sie mit dem Haar ums Gesicht, die Kundin kann sie also einfach wachsen lassen. Deshalb passen sie gut zu jemandem, der nicht oft in den Salon kommen möchte.",
    },
    {
      q: "Welcher Pony geht mit einem Wirbel?",
      a: "Über einem Wirbel steht kurzes Haar hoch oder teilt sich. Lassen Sie den Pony länger und schwerer, damit das Gewicht ihn nach unten zieht, oder wählen Sie Curtain Bangs, gescheitelt in Wuchsrichtung. Bei einem starken Wirbel ist der beste Rat manchmal, auf einen Pony zu verzichten.",
    },
    {
      q: "Warum ist mein Pony kürzer geworden als gewünscht?",
      a: "Weil nasses und gedehntes Haar länger ist. Nach dem Trocknen und Loslassen springt der Pony hoch, manchmal um einen ganzen Zentimeter, besonders über einem Wirbel. Vermeiden lässt sich das, wenn die Länge am trockenen Haar vereinbart, der erste Schnitt lang gesetzt, fast ohne Zug geschnitten und erst am trockenen Haar fein nachgeschnitten wird.",
    },
    {
      q: "Wie oft muss ein Pony nachgeschnitten werden?",
      a: "Ein Pony braucht nach einigen Wochen einen Schnitt, ein gerader Pony recht häufig, damit seine Linie bleibt. Viele Salons bieten ein kurzes Ponynachschneiden zwischen zwei Haarschnitten an. Sagen Sie das der Kundin vor dem Schnitt, damit sie einen Pony wählt, der zu ihren Gewohnheiten passt.",
    },
    {
      q: "Wie föhnt man einen Pony, damit er richtig liegt?",
      a: "Föhnen Sie den Pony zuerst, solange das Haar noch nass ist, denn ein Pony trocknet sehr schnell. Richten Sie die Föhndüse nach unten, kämmen Sie den Pony ein paarmal nach links und nach rechts und lassen Sie ihn erst dann liegen.",
    },
  ],
  related: ["cat-mai", "cat-nu-tang-hieu-dung", "toc-tu-van-chia-vung-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;
