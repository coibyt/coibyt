import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpern-mapping-erstellen-anleitung",
  lesson: "mi-mapping",
  category: "lash",
  title: "Wimpern Mapping erstellen: Anleitung in 11 Schritten vom Messen der Naturwimpern bis zu den Ankerwimpern",
  metaTitle: "Wimpern Mapping erstellen: Anleitung in 11 Schritten",
  metaDescription:
    "Wimpern Mapping Schritt für Schritt: Naturwimpern messen, fünf Zonen aufs Pad zeichnen, Länge und Biegung notieren, spiegeln, Ankerwimpern setzen, vergleichen.",
  keyword: "Wimpern Mapping erstellen",
  keywords: [
    "Lash Map",
    "Lash Mapping Anleitung",
    "Cat Eye Mapping",
    "Mapping Zonen Wimpernverlängerung",
    "Ankerwimpern",
    "Naturwimpern messen",
    "Mapping Sticker Wimpern",
  ],
  excerpt: "Eine Lash Map zeichnen und ihr folgen: Naturwimpern messen, das Pad in fünf Zonen teilen, Länge und Biegung notieren, Ankerwimpern setzen, auffüllen und beide Augen vergleichen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-lam-theo-ban-do-mi-cho-khach-trong-studio"),
    alt: "Eine Wimpernstylistin sitzt in einem eleganten Studio am Kopfende der Liege und beugt sich über eine liegende Kundin, hinter ihr ein Standspiegel mit Goldrahmen und eine Bogenlampe",
  },
  takeaways: [
    "Die Lash Map entsteht **auf dem Augenpad**: Ein paar kurze Striche teilen den Wimpernkranz in fünf Zonen, unter jeden Strich kommen Länge und Biegung.",
    "Die Naturwimpern messen Sie **senkrecht von oben**, nie von der Seite. Ihre Länge und Stärke sind die Grenze der Karte.",
    "Das andere Auge bekommt die Karte spiegelverkehrt, und Sie **messen seine Naturwimpern neu**, statt die Zahlen abzuschreiben.",
    "Zuerst kommen **Ankerwimpern**, ein paar pro Zone, damit Sie die Form des Stils sehen, solange sich noch leicht korrigieren lässt.",
    "Die Längen gehen von Zone zu Zone fließend ineinander über, ohne Stufen. Am Ende wird die Karte für das nächste Auffüllen festgehalten.",
  ],
  intro: [
    "Wer ein Wimpern Mapping erstellen will, arbeitet in zwei Hälften: erst auf dem Augenpad denken, dann genau das ankleben, was dort steht. Die Karte teilt den Wimpernkranz in Zonen und legt Länge und Biegung jeder Zone vorher fest. So werden beide Augen ausgewogen, und der Stil ist der, den Sie mit der Kundin vereinbart haben.",
    "Diese Anleitung folgt der Lektion „Lash mapping: drawing a lash map step by step“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Das Beispiel ist ein sanftes Cat Eye für eine Kundin mit Mandelaugen. Die Längen gelten nur für diese eine Kundin: Eine echte Karte hängt immer von den Augen und Naturwimpern der Person ab, die vor Ihnen liegt.",
  ],
  sections: [
    {
      id: "wozu-die-karte",
      title: "Wozu eine Lash Map dient",
      blocks: [
        { p: "Die Karte ist eine Gedächtnisstütze direkt neben dem Wimpernkranz. Während der Arbeit müssen Sie sich weder merken, wie viele Millimeter jede Zone bekommt, noch raten, was Sie am anderen Auge gemacht haben. Alles steht auf dem Pad." },
        { p: "Dieser Artikel behandelt das Denken vor dem Kleben. Das Setzen jeder einzelnen Wimper, vom Isolieren bis zum Abstand zum Lid, bleibt genau wie in der [Anleitung für Classic Wimpern](lesson:mi-classic). Welcher Stil zu welcher Augenform passt und wie sich die Biegungen J, B, C, CC, D und L unterscheiden, erklärt der Theorieartikel [Lash Mapping und Augenform](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "cat-eye-mapping",
      title: "Beispiel einer Lash Map für ein sanftes Cat Eye",
      blocks: [
        { p: "Das ist die Karte aus dem Lektionsvideo, für eine Kundin mit Mandelaugen." },
        {
          table: {
            head: ["Zone", "Länge (Beispiel)", "Biegung (Beispiel)"],
            rows: [
              ["1, innerer Augenwinkel", "8 mm", "C"],
              ["2", "9 mm", "C"],
              ["3", "10 mm", "C"],
              ["4", "11 mm", "C"],
              ["5, äußerer Augenwinkel", "12 mm", "C"],
            ],
          },
        },
        { img: { src: img("bo-mi-kieu-mat-meo-nhe-dai-dan-ve-duoi-mat"), alt: "Nahaufnahme eines geschlossenen Auges mit fertigem Classic-Set im sanften Cat-Eye-Stil, innen kurze Wimpern, die zum äußeren Winkel gleichmäßig länger werden", caption: "Das Ergebnis der Beispielkarte: Die Länge steigt vom inneren zum äußeren Winkel an, ohne Stufen." } },
        { note: "Diese Zahlen sind nur ein Beispiel für eine Kundin. Die Länge in jeder Zone darf nie über dem liegen, was die gemessenen Naturwimpern tragen können: Wo die Wimpern schwach sind, wird die Zone kürzer und leichter, so gut die Karte auch aussieht.", kind: "warn", title: "Die Zahlen nicht übernehmen" },
        { p: "Zwei häufige Abwandlungen: Beim Doll Eye liegt der längste Punkt genau auf dem Strich, der die Pupille markiert. Beim Fox Eye können Sie für die äußere Zone zusätzlich eine stärkere Biegung notieren, etwa von C auf D, damit der äußere Winkel angehoben wirkt." },
      ],
    },
    {
      id: "orientierungspunkte",
      title: "Zwei Orientierungspunkte und der richtige Blickwinkel beim Messen",
      blocks: [
        { p: "Solange die Kundin noch aufrecht sitzt, die Augen offen hat und geradeaus schaut, merken Sie sich zwei Punkte: **die Lage der Pupille** und **den höchsten Punkt der Augenbraue**. Liegt sie erst mit geschlossenen Augen, sehen Sie beides nicht mehr, brauchen es aber, um den längsten Punkt des Stils zu setzen." },
        { p: "Beim Messen und beim Zeichnen schauen Sie senkrecht von oben auf das Auge. Ein Blick von der Seite verzerrt die Längen und die Lage der Zonen, die Karte stimmt dann von Anfang an nicht, und die beiden Augen passen nicht zusammen." },
        { note: "Verwenden Sie einen feinen, ungiftigen Stift, der für die Haut unbedenklich ist. Die Spitze berührt nur das Pad, nie die Wimpern und nie das Auge. Heute muss das Pad wirklich glatt und sauber sitzen, denn es ist Ihr Zeichenpapier.", kind: "warn", title: "Der Stift berührt nur das Pad" },
      ],
    },
    {
      id: "ankerwimpern",
      title: "Was Ankerwimpern sind und warum sie zuerst kommen",
      blocks: [
        { p: "Ankerwimpern sind ein paar Extensions, die in jeder Zone zuerst gesetzt werden, genau in der Länge der Karte. Sie bilden das Gerüst des ganzen Sets. Schon an ihnen sehen Sie den Verlauf des Stils: Steigt er gleichmäßig zum äußeren Winkel an, gibt es irgendwo einen Bruch?" },
        { p: "Es ist auch der einfachste Moment für Korrekturen, weil erst wenige Wimpern sitzen. Manche Studios lassen die Kundin nach den Ankerwimpern kurz aufsitzen und in den Spiegel schauen, sobald der Kleber abgebunden hat und die Augen nicht brennen. Wenn Sie das nicht machen, stellen Sie sich ans Kopfende der Liege, schauen nach unten und vergleichen beide Augen, bevor Sie auffüllen." },
      ],
    },
    {
      id: "mapping-fehler",
      title: "Drei häufige Fehler beim Arbeiten nach der Lash Map",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "So vermeiden Sie ihn"],
            rows: [
              ["Von der Seite messen und zeichnen", "Die Karte stimmt von Anfang an nicht, die Augen passen nicht zusammen", "Beim Messen und Zeichnen senkrecht von oben schauen"],
              ["Karte unverändert aufs andere Auge übertragen", "Übersieht, dass die Naturwimpern auf jeder Seite anders sind", "Karte spiegeln, die Seite neu messen und Längen bei Bedarf anpassen"],
              ["Zu große Längensprünge zwischen den Zonen", "Der Wimpernkranz wirkt stufig", "Die Längen dort, wo zwei Zonen aneinanderstoßen, fließend übergehen lassen"],
            ],
          },
        },
        { p: "Alle drei Fehler vermeiden Sie, indem Sie langsam arbeiten und bei jedem Schritt genau hinsehen." },
      ],
    },
    {
      id: "karte-festhalten",
      title: "Die Karte für das nächste Auffüllen festhalten",
      blocks: [
        { p: "Das Pad wird am Ende des Termins abgenommen, also muss die Karte übertragen werden, bevor die Kundin geht: der Stil und Länge und Biegung jeder Zone. Beim nächsten [Auffüllen](lesson:mi-dam-thao) können Sie sie genau wiederholen oder nach ihren Wünschen anpassen." },
        { p: "In VaraaAi gehört die Karte in die internen Notizen im [Kundenprofil](lesson:khach-hang), die nur das Studio sieht. Wer die Kundin beim nächsten Mal behandelt, kann derselben Karte folgen. Den [Auffülltermin](lesson:lich-hen) buchen Sie, solange die Kundin noch im Studio ist." },
        { note: "Die Längen in diesem Artikel (8–12 mm, Biegung C) sind nur ein Beispiel für eine Kundin; eine echte Karte hängt immer von den Augen und der Stärke der Naturwimpern jeder Kundin ab, von der Längentabelle des Wimpernherstellers und der Anleitung des Kleberherstellers. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  howTo: {
    title: "Wimpern Mapping erstellen und umsetzen: Schritt für Schritt",
    id: "mapping-schritte",
    after: "wozu-die-karte",
    lead: "Elf Schritte in der Reihenfolge des Lektionsvideos. Mit den ersten sechs zeichnen Sie die Karte, mit den letzten fünf folgen Sie ihr.",
    supplies: [
      "Augenpads, wirklich glatt und sauber angelegt",
      "Feiner, ungiftiger, hautverträglicher Stift oder gedruckte Mapping-Sticker",
      "Eine Extension bekannter Länge zum Vergleichen oder ein kleines Wimpernlineal",
      "Wimpernpaletten mit den Längen der Karte, dazu ein kürzerer Streifen für die Babywimpern",
      "Kleber, Pinzetten und Einwegmaterial wie bei Classic",
    ],
    steps: [
      {
        name: "Beraten und sich auf einen Stil einigen",
        text: "Die Kundin sitzt aufrecht, die Augen offen, und schaut geradeaus. Sehen Sie sich Augenform und Naturwimpern an, fragen Sie nach ihrem Wunsch, zeigen Sie Beispielfotos einiger Stile und erklären Sie, welcher zu ihr passt und warum. Merken Sie sich die Lage der Pupille und den höchsten Punkt der Braue. Fangen Sie nicht an, solange sie noch unentschieden ist.",
        image: { src: img("tu-van-xem-anh-mau-kieu-mi-tren-may-tinh-bang"), alt: "Eine Wimpernstylistin und eine Kundin sitzen auf einem cremefarbenen Sofa im Studio und sehen sich auf einem Tablet einen Beispielstil an, die Kundin lächelt und zeigt auf den Bildschirm" },
      },
      {
        name: "Vorbereiten wie bei Classic",
        text: "Die Kundin liegt bequem, die Wimpern werden gereinigt, die Augenpads angelegt und die Wimpern gebürstet. Die Pads müssen vollkommen glatt und sauber sitzen, denn gleich zeichnen Sie darauf.",
      },
      {
        name: "Die Naturwimpern messen",
        text: "Schauen Sie senkrecht von oben auf das Auge. Halten Sie im inneren Winkel, in der Mitte und im äußeren Winkel eine Extension bekannter Länge parallel zu einer Naturwimper, um zu vergleichen; manche Stylistinnen nehmen ein kleines Wimpernlineal. Notieren Sie, wie lang und wie kräftig die Wimpern in jeder Zone sind: Das ist die Grenze Ihrer Karte.",
        image: { src: img("do-mi-that-bang-mot-soi-mi-noi-da-biet-do-dai"), alt: "Eine Pinzette in einer schwarz behandschuhten Hand hält eine Extension parallel zu einer Naturwimper der Kundin, deren Auge geschlossen ist, um die Länge zu vergleichen" },
      },
      {
        name: "Das Pad in fünf Zonen teilen",
        text: "Zeichnen Sie mit dem feinen Stift ein paar kurze Striche auf das Pad, die den Wimpernkranz vom inneren bis zum äußeren Winkel in fünf Zonen teilen. Gedruckte Mapping-Sticker gehen auch. Markieren Sie außerdem die Lage der Pupille, die Sie sich im Sitzen gemerkt haben.",
        image: { src: img("ve-vach-chia-nam-vung-tren-mieng-lot-mat"), alt: "Eine schwarz behandschuhte Hand zeichnet mit einem feinen pflaumenfarbenen Stift kurze Striche auf das weiße Pad unter dem geschlossenen Auge einer Kundin, um die Zonen zu markieren", caption: "Der Stift berührt nur das Pad, mit deutlichem Abstand zu Wimpern und Auge." },
      },
      {
        name: "Länge und Biegung für jede Zone notieren",
        text: "Schreiben Sie die Werte direkt unter jeden Strich. Für das sanfte Cat Eye im Beispiel: 8, 9, 10, 11 und 12 mm vom inneren zum äußeren Winkel, alle in Biegung C. Wo die Naturwimpern schwach sind, notieren Sie eine kürzere, leichtere Wimper.",
      },
      {
        name: "Die Karte aufs andere Auge spiegeln",
        text: "Der innere Winkel bleibt Zone eins, der äußere Zone fünf. Messen Sie die Naturwimpern dieser Seite neu, denn zwei Augen sind selten gleich, und passen Sie die Längen bei Bedarf an, damit das Ergebnis ausgewogen wirkt.",
      },
      {
        name: "Die Streifen in der Reihenfolge der Karte auslegen",
        text: "Ordnen Sie die Wimpernstreifen so an, wie die Karte sie braucht: die kürzesten für den inneren Winkel, dann länger. Halten Sie einen zusätzlichen, kürzeren Streifen für die Babywimpern im inneren Winkel bereit. So müssen Ihre Hände nicht suchen, und Sie verwechseln seltener Längen.",
        image: { src: img("xep-vi-mi-theo-thu-tu-ban-do"), alt: "Ein weißes Steintablett mit Goldrand von oben, darauf eine zartrosa Wimpernpalette mit Streifen von kurz nach lang, ein Jadestein mit Kleberpunkt, zwei Pinzetten und eine Kleberflasche" },
      },
      {
        name: "Die Ankerwimpern setzen",
        text: "Setzen Sie in jeder Zone zuerst ein paar Wimpern genau in der Länge der Karte. Die Technik ist die von Classic: eine einzelne Naturwimper isolieren, die Basis vom Lid fernhalten und nie auf die Haut kleben. An den Ankerwimpern prüfen Sie den Verlauf des Stils.",
        image: { src: img("gan-mi-neo-o-tung-vung-theo-so-do"), alt: "Nahaufnahme eines geschlossenen Auges auf weißem Pad, an dessen Wimpernkranz in gleichmäßigen Abständen einige schwarze Extensions sitzen", caption: "Ankerwimpern: ein paar über die Zonen verteilt, genug, um die Form des Stils zu zeigen." },
      },
      {
        name: "Die Form prüfen",
        text: "Wenn Ihr Studio die Kundin nach den Ankerwimpern aufsitzen und in den Spiegel schauen lässt, dann erst, wenn der Kleber abgebunden hat und die Augen nicht brennen. Sonst stellen Sie sich ans Kopfende der Liege, schauen nach unten und vergleichen die Augen. Korrigieren Sie jetzt, solange erst wenige Wimpern sitzen.",
      },
      {
        name: "Zone für Zone auffüllen",
        text: "Setzen Sie die übrigen Wimpern Zone für Zone. Wo zwei Zonen aneinanderstoßen, wechseln die Längen allmählich, damit die Linie weich bleibt und keine Stufen entstehen. Springen Sie wie bei Classic zwischen den Zonen, damit der Kleber Zeit zum Aushärten hat und nichts verklebt.",
      },
      {
        name: "Symmetrie prüfen, abschließen, Karte festhalten",
        text: "Schauen Sie vom Kopfende der Liege auf beide Augen zugleich: Sind äußere Länge, längster Punkt und Biegung auf beiden Seiten gleich? Ergänzen Sie dort ein paar Wimpern, wo etwas fehlt, und bürsten Sie durch. Nehmen Sie die Pads ab, solange die Augen noch geschlossen sind, geben Sie die Pflegehinweise wie bei Classic und halten Sie die Karte im Kundenprofil fest.",
        image: { src: img("kiem-tra-can-doi-hai-mat-tu-dau-giuong"), alt: "Eine Kundin auf der Liege vom Kopfende aus gesehen, beide Augen geschlossen und noch mit weißen Pads, die beiden fertigen Wimpernkränze sehen gleich aus" },
      },
    ],
  },
  faq: [
    {
      q: "Wie viele Zonen hat eine Lash Map?",
      a: "In dieser Lektion wird der Wimpernkranz vom inneren bis zum äußeren Augenwinkel in fünf Zonen geteilt, mit ein paar kurzen Strichen auf dem Augenpad. Stattdessen lassen sich auch gedruckte Mapping-Sticker verwenden. Länge und Biegung jeder Zone stehen unter ihrem Strich.",
    },
    {
      q: "Mit welchem Stift zeichnet man das Wimpern Mapping?",
      a: "Mit einem feinen Stift, der ungiftig und für die Haut unbedenklich ist. Die Spitze berührt nur das Augenpad, nie die Wimpern und nie das Auge.",
    },
    {
      q: "Welche Längen gehören in ein Cat Eye Mapping?",
      a: "Das Beispiel der Lektion ist ein sanftes Cat Eye: 8, 9, 10, 11 und 12 mm vom inneren zum äußeren Augenwinkel, alle in Biegung C. Das ist nur ein Beispiel für eine Kundin. Die Länge in jeder Zone darf nie über dem liegen, was die Naturwimpern dort tragen können.",
    },
    {
      q: "Was sind Ankerwimpern?",
      a: "Ankerwimpern sind ein paar Extensions, die in jeder Zone zuerst und genau in der Länge der Karte gesetzt werden, als Gerüst für das Set. Sie zeigen, ob der Verlauf des Stils stimmt, und weil erst wenige Wimpern sitzen, lässt sich in diesem Moment am leichtesten korrigieren.",
    },
    {
      q: "Kann man die Lash Map vom einen Auge aufs andere übertragen?",
      a: "Nicht unverändert. Das andere Auge bekommt die Karte spiegelverkehrt, der innere Winkel bleibt Zone eins und der äußere Zone fünf, doch Sie messen die Naturwimpern dieser Seite neu und passen die Längen bei Bedarf an. Ziel ist ein ausgewogenes Ergebnis, nicht zwei identische Karten.",
    },
    {
      q: "Warum misst man die Naturwimpern von oben?",
      a: "Ein Blick von der Seite verzerrt die Längen und die Lage der Zonen. Stimmt die Karte von Anfang an nicht, passen die beiden Augen nicht zusammen, so sorgfältig die späteren Schritte auch gemacht werden.",
    },
  ],
  related: ["mi-mapping-hieu-dung", "mi-classic", "mi-hybrid", "mi-dam-thao"],
};

export default article;
