import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-co-hai-mi-that/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-schaedlich-eigene-wimpern",
  lesson: "noi-mi-co-hai-mi-that",
  category: "tips",
  title: "Ist eine Wimpernverlängerung schädlich für die eigenen Wimpern? Wann Wimpern ausfallen und wie Sie das vermeiden",
  metaTitle: "Wimpernverlängerung schädlich? Was Ihre Wimpern schützt",
  metaDescription:
    "Ist eine Wimpernverlängerung schädlich? Richtig gesetzt etwa 1 mm vom Lid oder verklebt, das passende Gewicht und warum Sie Extensions nie selbst abziehen.",
  keyword: "Wimpernverlängerung schädlich",
  keywords: ["Wimpernverlängerung eigene Wimpern fallen aus", "Wimpernverlängerung verklebt", "Wimpernverlängerung selbst entfernen", "Wimpernverlängerung zu schwer", "Wimpernverlängerung bei dünnen Wimpern", "Wimpernverlängerung langfristig"],
  excerpt: "Eine Wimpernverlängerung kostet Sie nur dann eigene Wimpern, wenn falsch gearbeitet wird: verklebt, an der Haut, zu schwer oder zu Hause abgezogen. So erkennen Sie gute Arbeit.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-so-hai-mat-khach-tu-dau-giuong"),
    alt: "Vom Kopfende der Liege aus gesehen liegt eine Kundin mit geschlossenen Augen und Pads unter beiden Augen, behandschuhte Hände ruhen links und rechts",
  },
  takeaways: [
    "Eine richtig gesetzte Wimpernverlängerung lässt Ihre eigenen Wimpern nicht ausfallen: Sie wachsen weiter und fallen in ihrem eigenen Rhythmus aus.",
    "Richtig gearbeitet heißt: eine Extension auf **einer Naturwimper**, etwa 1 mm vom Lid entfernt, kein Kleber auf der Haut, jede Wimper einzeln.",
    "Bei falscher Arbeit **verklebt** der Kleber mehrere Wimpern miteinander. Fällt eine aus, reißt sie die Nachbarwimpern mit.",
    "Die Extensions müssen **zu Ihren Naturwimpern passen**: Eine feine Wimper mit zu langer oder zu dicker Extension wird nach unten gezogen und bricht.",
    "Sollen die Extensions ab, lassen Sie sie im Studio mit einem Remover lösen. Ziehen Sie sie nie selbst ab.",
  ],
  intro: [
    "Ist eine Wimpernverlängerung schädlich, und bleiben nach dem Entfernen kahle Lider zurück? Diese Sorge hat fast jede Kundin vor dem ersten Termin. Die Antwort liegt in der Technik. Bei richtig gesetzten Extensions wachsen und fallen Ihre eigenen Wimpern wie gewohnt; ausgedünnt werden sie durch schlechte Arbeit mit verklebtem Kleber.",
    "Dieser Artikel folgt der Lektion „Do lash extensions ruin your natural lashes?“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach können Sie richtige von falscher Arbeit unterscheiden, verstehen, warum das Gewicht einer Extension zählt, und wissen, was zu tun ist, wenn die Extensions ab sollen.",
  ],
  sections: [
    {
      id: "wimpern-fallen-taeglich",
      title: "Vorweg: Naturwimpern fallen ohnehin jeden Tag aus",
      blocks: [
        { p: "Jede Naturwimper hat ihren eigenen Lebenszyklus: Sie wächst, hört auf, länger zu werden, ruht eine Weile und fällt dann aus, damit eine neue nachwachsen kann. Ein paar Wimpern am Tag zu verlieren ist deshalb normal, mit oder ohne Verlängerung." },
        { p: "Eine Extension wird auf eine Naturwimper geklebt. Fällt diese Wimper aus, geht die Extension mit. Viele entdecken eine ausgefallene Extension, an der noch eine eigene Wimper hängt, und schließen daraus, dass Extensions die Wimpern ausfallen lassen. Tatsächlich war diese Wimper am Ende ihres Zyklus angekommen. Die Lektion [warum 2–5 ausgefallene Wimpern am Tag normal sind](lesson:chu-ky-rung-mi) erklärt den Zyklus genauer." },
        { p: "Die eigentliche Frage ist also nicht, ob Wimpern ausfallen, sondern ob Naturwimpern vor ihrer Zeit herausgezogen werden. Und das hängt davon ab, wie die Extensions gesetzt sind." },
      ],
    },
    {
      id: "richtig-oder-verklebt",
      title: "Richtig gesetzt oder verklebt: der Unterschied",
      blocks: [
        {
          table: {
            head: ["", "Richtig", "Falsch"],
            rows: [
              ["Extension sitzt auf", "Einer Naturwimper", "Mehreren zusammengeklebten Wimpern"],
              ["Abstand zum Lid", "Etwa 1 mm", "Direkt an der Haut, Kleber auf der Haut"],
              ["Kleber", "Eine kleine, saubere Klebestelle am Ansatz", "Verklebt, in Klümpchen"],
              ["Wenn eine Wimper ausfällt", "Nur diese Wimper geht", "Sie reißt die Nachbarwimpern mit"],
            ],
          },
        },
        { h3: "So sieht gute Arbeit aus" },
        { p: "Die Wimpernstylistin isoliert mit der Pinzette genau eine Naturwimper und setzt die Extension etwa 1 mm vom Lid entfernt entlang dieser Wimper an. Der Kleber berührt die Haut nicht. Jede Wimper bleibt einzeln, sodass jede Naturwimper weiter nach ihrem eigenen Zeitplan wächst und ausfällt." },
        { img: { src: img("nhip-tach-rieng-mot-soi-mi-that-truoc-khi-gan"), alt: "Zwei Pinzetten in den schwarz behandschuhten Händen einer Wimpernstylistin, eine davon isoliert eine einzelne Naturwimper bei einer Kundin mit geschlossenen Augen", caption: "Eine einzelne Naturwimper wird isoliert, bevor die Extension angesetzt wird." } },
        { img: { src: img("soi-mi-noi-gan-cach-da-mi-khong-cham-da"), alt: "Nahaufnahme eines geschlossenen Auges mit einer sauberen Reihe Extensions, deren Ansätze mit etwas Abstand zur Haut des Lids sitzen", caption: "Der Ansatz jeder Extension hat Abstand zum Lid, auf der Haut ist kein Kleber." } },
        { h3: "So sieht falsche Arbeit aus" },
        { p: "Der Kleber verklumpt und klebt mehrere Wimpern zusammen, oder die Extension sitzt direkt an der Haut. Naturwimpern wachsen unterschiedlich schnell; sind sie miteinander verklebt, ziehen sie aneinander. Erreicht eine das Ende ihres Zyklus, reißt sie die Nachbarwimpern mit, die eigentlich noch wachsen würden, und der Wimpernkranz wird dünner. Kleber auf der Haut kratzt außerdem und kann reizen." },
        { img: { src: img("loi-noi-sai-bet-keo-dinh-nhieu-soi-mi"), alt: "Beispiel für falsche Arbeit: Ein dunkler Kleberklumpen hält am geschlossenen Auge einer Kundin mehrere Wimpern zu einem Büschel zusammen", caption: "Falsch: Verklumpter Kleber hält mehrere Wimpern zusammen." } },
      ],
    },
    {
      id: "passendes-gewicht",
      title: "Die Extensions müssen zu Ihren Naturwimpern passen",
      blocks: [
        { p: "Die Extension richtig zu setzen ist die halbe Arbeit. Die andere Hälfte ist das Gewicht. Eine Naturwimper kann nur so viel tragen. Trägt eine feine Wimper eine zu lange oder zu dicke Extension, wird sie nach unten gezogen, die Wurzel steht unter Zug, und die Wimper bricht oder fällt zu früh aus." },
        { img: { src: img("loi-mi-noi-qua-nang-keo-trieu-mi-that"), alt: "Beispiel für zu schwere Extensions: Eine dichte Wimpernreihe hängt am geschlossenen Auge herab, die Wimpern sind verbogen und zeigen in verschiedene Richtungen", caption: "Falsch: Zu schwere Extensions biegen die Naturwimpern nach unten." } },
        { p: "Deshalb schaut sich eine sorgfältige Wimpernstylistin immer zuerst Ihre Naturwimpern an, bevor sie einen Stil vorschlägt. Lange, kräftige Wimpern tragen Volumenfächer aus mehreren Wimpern; feine, kurze oder lichte Wimpern brauchen feinere, kürzere Extensions oder Fächer mit weniger Wimpern. Wünschen Sie einen sehr vollen Look, sind Ihre Wimpern aber schwach, bekommen Sie diesmal womöglich etwas Leichteres angeboten. Das mag enttäuschen, doch ein zu schweres Set bezahlen Ihre Naturwimpern. Die Lektion über [die vier Stile der Wimpernverlängerung](lesson:4-kieu-noi-mi) stellt sie nebeneinander." },
        { note: "Anzeichen für überlastete Wimpern: Wimpern, die nach unten knicken, sich verdrehen oder in seltsame Richtungen zeigen, oder Lücken, wo Wimpern zu früh ausgefallen sind. Bemerken Sie das, sagen Sie es Ihrer Wimpernstylistin beim nächsten Auffüllen, damit das Set leichter gearbeitet wird.", kind: "warn", title: "Blick in den Spiegel" },
      ],
    },
    {
      id: "richtig-entfernen",
      title: "Sollen die Extensions ab? Nicht selbst abziehen",
      blocks: [
        { p: "Wer eine Extension abzieht, zieht die Naturwimper, auf der sie sitzt, gleich mit aus dem Follikel. Ein- oder zweimal fällt das kaum auf, doch immer wieder getan, können die nachwachsenden Wimpern lichter und schwächer werden. Lassen Sie auch eine einzelne Extension in Ruhe, die hängen bleibt oder absteht." },
        { p: "Der richtige Weg führt ins Studio. Die Wimpernstylistin trägt einen professionellen Remover auf die Klebestellen auf, wartet, bis der Kleber weich wird, und schiebt die Extensions dann sanft ab. Ihre Augen bleiben die ganze Zeit geschlossen, und Ihre Naturwimpern bleiben, wo sie sind." },
        { img: { src: img("boi-kem-thao-mi-chuyen-dung-doc-moi-keo"), alt: "Eine Wimpernstylistin mit schwarzen Handschuhen trägt mit einem kleinen Applikator eine Linie zartrosa Remover-Creme entlang der Extensions am geschlossenen Auge einer Kundin auf" } },
        { img: { src: img("soi-mi-noi-truot-ra-sau-khi-keo-mem"), alt: "Ein Wattestäbchen gleitet an den Wimpern entlang, während einige gelöste Extensions auf dem weißen Pad unter dem geschlossenen Auge der Kundin liegen", caption: "Ist der Kleber weich, gleiten die Extensions ohne Ziehen ab." } },
        { p: "Verwenden Sie zu Hause kein Öl am Auge, um den Kleber zu lösen, es sei denn, der Hersteller des Produkts sieht das ausdrücklich vor. Nach dem Entfernen wirken die eigenen Wimpern oft dünner und kürzer als in Erinnerung. Das liegt daran, dass sich Ihr Blick an die Extensions gewöhnt hat, nicht daran, dass Wimpern verloren gegangen sind." },
        { img: { src: img("mi-that-con-nguyen-sau-khi-thao-mi-noi"), alt: "Das geschlossene Auge einer Kundin nach dem Entfernen, die feinen Naturwimpern sind noch am Lid, einige entfernte Extensions liegen auf dem Pad" } },
        { p: "Wie das Studio dabei vorgeht, beschreibt der Artikel zum [Auffüllen und Entfernen von Wimpernverlängerungen](lesson:mi-dam-thao)." },
      ],
    },
    {
      id: "gesunde-wimpern",
      title: "So bleiben Ihre Naturwimpern mit Extensions gesund",
      blocks: [
        {
          ul: [
            "Reiben Sie nicht an den Augen und zupfen oder knibbeln Sie nicht an den Wimpern. Reiben verdreht die Extensions und lockert sie, und mit ihnen gehen Naturwimpern verloren.",
            "Meiden Sie ölhaltige Make-up-Entferner und Cremes rund um die Augen, denn Öl macht den Kleber weich.",
            "Waschen und bürsten Sie die Wimpern jeden Tag sanft, wie in [Wimpernverlängerung zu Hause waschen](lesson:rua-mi-noi-tai-nha) gezeigt.",
            "Buchen Sie alle zwei bis drei Wochen einen Termin zum Auffüllen, damit herausgewachsene Extensions entfernt und Verklebungen erkannt werden.",
          ],
        },
        { p: "Möchten Sie prüfen lassen, ob Ihr aktuelles Set richtig gearbeitet ist? Sie können Moja Beauty in Helsinki besuchen; Termine buchen Sie bei VaraaAi über [die Buchungsseite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Fallen durch eine Wimpernverlängerung die eigenen Wimpern aus?",
      a: "Nicht, wenn richtig gearbeitet wird: Jede Extension sitzt auf einer Naturwimper, etwa 1 mm vom Lid entfernt, und Ihre Wimpern wachsen und fallen weiter auf natürliche Weise aus. Nur falsche Arbeit mit verklebtem Kleber, Wimpern an der Haut oder zu schweren Extensions dünnt die Naturwimpern mit der Zeit aus.",
    },
    {
      q: "Warum hängt an einer ausgefallenen Extension eine eigene Wimper?",
      a: "Weil die Extension auf eine Naturwimper geklebt ist. Erreicht diese Wimper das Ende ihres Zyklus und fällt aus, geht die Extension mit. Ein paar Wimpern am Tag zu verlieren ist normal.",
    },
    {
      q: "Ist eine verklebte Wimpernverlängerung schlecht für die Wimpern?",
      a: "Ja. Verklumpter Kleber hält mehrere Wimpern zusammen, und fällt eine aus, reißt sie die anderen mit. Gehen Sie zurück ins Studio, damit die Wimpernstylistin die Verklebung löst oder entfernt, statt selbst daran zu ziehen.",
    },
    {
      q: "Kann ich eine Wimpernverlängerung selbst entfernen?",
      a: "Besser nicht. Wer eine Extension abzieht, zieht die Naturwimper mit aus dem Follikel. Im Studio verwendet die Wimpernstylistin einen professionellen Remover, sodass die Extensions abgleiten und Ihre Naturwimpern bleiben, wo sie sind.",
    },
    {
      q: "Werden die Wimpern durch eine Wimpernverlängerung langfristig dünner?",
      a: "Ist jedes Set richtig gearbeitet, passt es zur Stärke Ihrer Naturwimpern und wird es fachgerecht entfernt, folgen Ihre Wimpern weiter ihrem natürlichen Wachstumszyklus. Ausdünnung kommt meist von verklebtem Kleber, zu schweren Extensions oder der Gewohnheit, an den Wimpern zu reiben und zu zupfen.",
    },
    {
      q: "Ist eine Wimpernverlängerung bei dünnen Wimpern möglich?",
      a: "Meist ja, aber die Extensions müssen feiner und kürzer oder die Fächer leichter sein, damit die eigenen Wimpern nicht nach unten gezogen werden. Eine gute Wimpernstylistin schaut sich zuerst Ihre Naturwimpern an und schlägt dann einen Stil vor.",
    },
  ],
  related: ["chu-ky-rung-mi", "4-kieu-noi-mi", "rua-mi-noi-tai-nha", "mi-dam-thao-hieu-dung"],
};

export default article;
