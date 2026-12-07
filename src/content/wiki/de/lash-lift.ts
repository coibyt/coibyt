import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lash-lift/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernlifting-anleitung-mit-faerben",
  lesson: "lash-lift",
  category: "lash",
  title: "Wimpernlifting Anleitung mit Färben: 12 Schritte von der Wahl des Pads bis zur Pflege",
  metaTitle: "Wimpernlifting Anleitung: 12 Schritte mit Färben",
  metaDescription:
    "Wimpernlifting Schritt für Schritt: Allergietest, ölfreie Reinigung, Pad am Wimpernkranz, Wimpern aufs Pad, zwei Lotionen, Färben, Wimpern lösen und Pflege.",
  keyword: "Wimpernlifting Anleitung",
  keywords: [
    "Wimpernlifting Schritte",
    "Wimpernlifting Ablauf",
    "Lifting-Pad richtig aufsetzen",
    "Lifting-Lotion auftragen",
    "Wimpern färben nach dem Lifting",
    "Wimpernlifting für Anfänger",
    "Wimpernlifting Wimpern geknickt",
  ],
  excerpt: "Die zwölf Schritte von Wimpernlifting und Färben: Pad direkt am Wimpernkranz, jede Wimper gerade auf dem Pad, Lotion nur auf den unteren Teil, Zeiten aus der Herstellertabelle.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-uon-mi-lash-lift-cho-khach-tai-studio"),
    alt: "Eine Wimpernstylistin mit hohem Dutt, cremefarbenem Oberteil und schwarzen Handschuhen beugt sich über eine liegende Kundin, neben der Liege eine Schale mit rosa Silikonpads",
  },
  takeaways: [
    "Drei Dinge gelten durchgehend: Die Kundin hält die Augen geschlossen, **Produkt berührt nie die Haut und kommt nie ins Auge**, und die Zeiten richten sich immer nach dem Hersteller.",
    "Die Wimpern müssen fettfrei und **ganz trocken** sein, bevor sie aufs Pad kommen: Fett lässt die Lotion ungleichmäßig wirken, feuchte Wimpern haften nicht.",
    "Das Pad sitzt **direkt am Wimpernkranz** und folgt der Rundung des Auges. Ein Pad mit Abstand zum Wimpernkranz knickt die Wimpern.",
    "Das Anlegen der Wimpern auf dem Pad verdient die meiste Zeit: Eine Wimper, die schief auf dem Pad liegt, bleibt nach dem Lifting schief.",
    "Gefärbt wird nur nach einem eindeutigen **Allergietest**. Spürt die Kundin Brennen oder Stechen, sofort abwischen, mit klarem Wasser spülen und aufhören.",
  ],
  intro: [
    "In dieser Wimpernlifting Anleitung gibt es keinen Handgriff, der so fummelig ist wie das Isolieren von Wimpern oder das Formen von Fächern. Dafür zeigt sich jeder Fehler direkt an den Naturwimpern der Kundin und lässt sich nicht sofort beheben. Ein gutes Lifting entsteht, wenn vier Dinge stimmen: das Pad, die Lage jeder Wimper darauf, die Stelle, an die die Lotion kommt, und die Zeit.",
    "Der Artikel folgt der Lektion „Lash lift and tint: step by step“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist: zwölf Schritte von der Beratung bis zu den Notizen für das nächste Mal. Einwirkzeiten und Mischverhältnisse nennt er nicht, denn die stehen in der Anleitung des Produkts, das Sie verwenden. Sehen Sie sich zuerst das Video unten an und lesen Sie dann jeden Schritt noch einmal.",
  ],
  sections: [
    {
      id: "vor-dem-lifting",
      title: "Vor dem Wimpernlifting: drei Regeln, die durchgehend gelten",
      blocks: [
        {
          ul: [
            "Die Kundin hält die Augen geschlossen.",
            "Produkt berührt nie die Haut und gelangt nie ins Auge.",
            "Die Zeiten richten sich immer nach der Anleitung des Herstellers.",
          ],
        },
        { p: "Was die Lifting-Lotion mit der Wimper macht, für wen die Behandlung passt und warum zu lange Einwirkzeit Wimpern kraus macht, erklärt der Artikel [Was ist ein Wimpernlifting](lesson:lash-lift-hieu-dung). Lesen Sie ihn, bevor Sie zum ersten Wattestäbchen greifen." },
        { img: { src: img("bo-dung-cu-uon-mi-lash-lift-khuon-va-thuoc"), alt: "Ein Marmortablett mit Goldrand, darauf eine Reihe rosa Silikonpads von klein bis groß, Lotionbeutel, zwei kleine Flaschen, ein Wimpernbürstchen, ein Lifting-Tool und Watte", caption: "Ein Wimpernlifting-Set: Pads in mehreren Größen, Lotionen, Lifting-Tool, Bürstchen und Watte." } },
        { note: "Gelangt Produkt ins Auge, sofort mit reichlich klarem Wasser ausspülen; bleibt das Auge schmerzhaft, gerötet oder sieht die Kundin verschwommen, ärztliche Hilfe holen. Einwirkzeiten, Mischverhältnisse, Padgrößen und der Allergietest richten sich immer nach der Anleitung des Produkts. Die Vorschriften unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "warn", title: "Sicherheit" },
      ],
    },
    {
      id: "pad-waehlen",
      title: "Das Lifting-Pad wählen und die Passform prüfen",
      blocks: [
        { p: "Sehen Sie sich zuerst die Naturwimpern an: lang oder kurz, fein oder dick. Die Länge bestimmt die Padgröße, Dicke und Stärke bestimmen die Zeit in der Tabelle des Herstellers." },
        {
          table: {
            head: ["Sie möchten", "Pad"],
            rows: [
              ["Lifting für kurze Wimpern", "Kleines Pad"],
              ["Lifting für lange Wimpern", "Größeres Pad"],
              ["Mehr Schwung", "Etwas kleiner"],
              ["Sanfteren Schwung", "Etwas größer"],
            ],
          },
        },
        { p: "Prüfen Sie vor dem Aufkleben die Passform: Kämmen Sie die Wimpern leicht aufs Pad und sehen Sie, wo die Spitzen ankommen. Viele Hersteller geben an, dass die Spitzen je nach gewünschtem Schwung irgendwo zwischen der Mitte und kurz vor der Oberkante des Pads liegen sollten. Folgen Sie der Tabelle der Marke, die Sie verwenden." },
      ],
    },
    {
      id: "lotion-farbe",
      title: "Wohin Lifting-Lotion und Wimpernfarbe kommen",
      blocks: [
        {
          table: {
            head: ["Produkt", "Wohin", "Wie es entfernt wird"],
            rows: [
              ["Erste Lotion (macht weich)", "Dünne Schicht auf den unteren Teil der Wimpern, von nahe der Wurzel bis etwa zur Hälfte", "Trockenes Wattestäbchen, von der Wurzel zur Spitze"],
              ["Zweite Lotion (fixiert)", "Genau dieselbe Fläche wie die erste", "Trockenes Wattestäbchen, wie zuvor"],
              ["Farbe", "Nur auf die Wimpern auf dem Pad, nie auf die Haut", "Feuchte Watte, bis keine Farbe mehr abgeht"],
            ],
          },
        },
        { p: "Lifting-Lotion kommt weder auf die Lidhaut noch bis in die Spitzen. Die Spitzen sind fein und werden leicht geschädigt, und eine dünne Schicht auf dem unteren Teil der Wimper genügt, damit sie die Form des Pads annimmt." },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler beim Wimpernlifting und wie Sie sie vermeiden",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "So vermeiden Sie ihn"],
            rows: [
              ["Wimpern noch feucht, als sie aufs Pad kommen", "Der Kleber hält nicht, Wimpern rutschen ab", "Warten, bis sie ganz trocken sind"],
              ["Mascara- oder Fettreste auf den Wimpern", "Die Lotion wirkt ungleichmäßig", "Mit einem ölfreien Produkt reinigen"],
              ["Pad mit Abstand zum Wimpernkranz", "Die Wimpern werden geknickt", "So nah wie möglich am Wimpernkranz aufsetzen"],
              ["Wimpern gekreuzt oder schief auf dem Pad", "Sie bleiben nach dem Lifting schief", "In kleinen Gruppen kämmen, jede Wimper gerade und einzeln"],
              ["Lotion länger als laut Tabelle", "Krause, spröde Wimpern", "Timer stellen, nie eigenmächtig Minuten zugeben"],
              ["Farbe nicht vollständig entfernt", "Kann die Haut verfärben und reizen", "Mit feuchter Watte abwischen, bis keine Farbe mehr abgeht"],
            ],
          },
        },
      ],
    },
    {
      id: "brennen",
      title: "Wenn es brennt, während die Lotion einwirkt",
      blocks: [
        { p: "Fragen Sie die Kundin, während die Lotion einwirkt, ob etwas brennt, sticht oder unangenehm ist. Brennen oder Stechen heißt: Das Produkt hat die Haut berührt, ist nah am Auge, oder die Kundin reagiert. Sagen Sie ihr nie, sie solle bis zum Ende der Zeit durchhalten: Produkt sofort abwischen, mit klarem Wasser spülen und aufhören." },
        { p: "Dasselbe gilt, wenn sie am Ende die Augen öffnet. Brennen oder tränen die Augen, lassen Sie sie die Augen schließen, spülen mit klarem Wasser und behalten sie im Blick. Was zu tun ist, wenn eine Chemikalie ins Auge gelangt, steht im Artikel [Erste Hilfe im Kosmetikstudio](lesson:xu-ly-su-co); welche Fälle Sie schon bei der Beratung ablehnen, steht unter [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "nach-dem-lifting",
      title: "Nach dem Wimpernlifting: Pflege, Notizen, Aufräumen",
      blocks: [
        { p: "Sagen Sie der Kundin, dass sie die Wimpern so lange trocken halten soll, wie der Hersteller empfiehlt, oft einen Tag. In dieser Zeit keine Mascara, kein Dampf, nicht reiben. Das Ergebnis hält meist etwa 6–8 Wochen. Nicht früher erneut liften, als der Hersteller empfiehlt; das nächste Lifting buchen Sie, wenn reichlich neue Wimpern nachgewachsen sind." },
        { note: "Notieren Sie in VaraaAi in den Notizen im [Kundenprofil](lesson:khach-hang): Padgröße, Zeit jeder Lotion, Farbton und Datum des Allergietests. War das Ergebnis schön, wiederholen Sie es beim nächsten Mal genau; wenn nicht, wissen Sie genau, was Sie anpassen.", kind: "tip", title: "Eine Gewohnheit, die sich lohnt" },
        { p: "Ist die Kundin gegangen, werden Wattestäbchen, Pads, Folie und übrig gebliebenes angemischtes Produkt weggeworfen, nie aufbewahrt. Silikonpads und wiederverwendbare Instrumente werden gereinigt und desinfiziert wie im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
        { p: "Nimmt das Studio Buchungen über VaraaAi an, geben Sie dem Wimpernlifting in Ihren [Leistungen](lesson:dich-vu) eine realistische Dauer, das Färben eingerechnet. Bei einer Kundin, die gefärbt werden soll, kommt zuerst der Allergietest, also wird der [Termin](lesson:lich-hen) für das Lifting nach dem Testdatum gebucht." },
      ],
    },
  ],
  howTo: {
    title: "Wimpernlifting mit Färben: Schritt für Schritt",
    id: "wimpernlifting-schritte",
    after: "vor-dem-lifting",
    lead: "Zwölf Schritte in der Reihenfolge des Lektionsvideos. Die Zeit für jede Lotion steht hier nicht: Nehmen Sie sie aus der Tabelle des Herstellers.",
    supplies: [
      "Silikonpads für das Wimpernlifting in mehreren Größen und Lifting-Kleber",
      "Erste Lotion (macht weich) und zweite Lotion (fixiert)",
      "Wimpern- und Augenbrauenfarbe, wenn gefärbt wird",
      "Ölfreier Wimpernreiniger",
      "Augenpads und Frischhaltefolie",
      "Lifting-Tool, Wattestäbchen, feuchte Wattepads",
      "Wimpernserum, wenn das System eines vorsieht",
    ],
    steps: [
      {
        name: "Beraten und den Allergietest machen",
        text: "Fragen Sie nach den Augen, nach Allergien und nach dem letzten Lifting. Trägt die Kundin Extensions, werden diese zuerst entfernt, wie in der Anleitung [Wimpernverlängerung entfernen](lesson:mi-dam-thao). Soll gefärbt werden, machen Sie den Allergietest nach Herstelleranleitung, oft 48 Stunden vor dem Termin, und halten Datum und Ergebnis in der Kundenakte fest.",
      },
      {
        name: "Wimpern reinigen und ganz trocknen lassen",
        text: "Nehmen Sie einen ölfreien Reiniger. Mascara- oder Fettreste lassen die Lotion ungleichmäßig wirken. Trocknen Sie die Wimpern sorgfältig und warten Sie, bis sie ganz trocken sind, denn feuchte Wimpern haften nicht und rutschen vom Pad.",
      },
      {
        name: "Augenpads anlegen",
        text: "Lagern Sie die Kundin bequem mit geschlossenen Augen und legen Sie Pads an, die alle unteren Wimpern abdecken. Die Pads halten die unteren Wimpern vom Silikonpad fern und schützen die Haut unter dem Auge vor der Lotion. Legen Sie sie flach an, ohne das Auge zu berühren.",
      },
      {
        name: "Pad wählen und am Wimpernkranz aufsetzen",
        text: "Wählen Sie die Padgröße nach Wimpernlänge und gewünschtem Schwung und prüfen Sie die Passform nach der Tabelle des Herstellers. Kleben Sie das Pad so nah wie möglich am Wimpernkranz auf das Oberlid und folgen Sie dabei der Rundung des Auges vom inneren zum äußeren Winkel. Das Pad sitzt nur auf der Lidhaut und berührt nie das Auge.",
        image: { src: img("dan-khuon-uon-mi-sat-chan-mi"), alt: "Eine schwarz behandschuhte Fingerspitze drückt ein rosa Silikonpad auf das Oberlid der Kundin, der Rand des Pads direkt am Wimpernkranz, darunter ein weißes Augenpad" },
      },
      {
        name: "Die Wimpern auf das Pad legen",
        text: "Tragen Sie eine sehr dünne Schicht Lifting-Kleber auf das Pad auf. Kämmen Sie die Wimpern mit dem Lifting-Tool in kleinen Gruppen nach oben auf das Pad, vom inneren zum äußeren Winkel. Jede Wimper liegt gerade und einzeln, nicht gekreuzt, die Wurzel steht direkt an der Padkante, und keine untere Wimper ist mit erfasst. Bei diesem Schritt lohnt es sich, langsam zu arbeiten.",
        image: { src: img("chai-mi-len-khuon-bang-que-tach-mi"), alt: "Ein metallenes Lifting-Tool in einer schwarz behandschuhten Hand kämmt die Naturwimpern gerade nach oben auf ein rosa Silikonpad, jede Wimper liegt einzeln" },
      },
      {
        name: "Die erste Lotion auftragen",
        text: "Tragen Sie mit einem kleinen Wattestäbchen eine sehr dünne Schicht der Lotion, die die Wimper weich macht, auf den unteren Teil der Wimpern auf, von nahe der Wurzel bis etwa zur Hälfte. Nicht auf die Lidhaut. Nicht bis in die Spitzen, denn die Spitzen sind fein und werden leicht geschädigt.",
        image: { src: img("boi-thuoc-uon-mi-o-phan-duoi-soi-mi"), alt: "Ein kleines Wattestäbchen in einer schwarz behandschuhten Hand verteilt eine dünne weiße Schicht Lifting-Lotion auf dem unteren Teil der Wimpern, die auf dem Silikonpad liegen" },
      },
      {
        name: "Abdecken, Zeit stellen, nach der Kundin fragen",
        text: "Legen Sie ein dünnes Stück Frischhaltefolie über das Pad, damit Wärme und Feuchtigkeit bleiben, und stellen Sie einen Timer nach der Herstellertabelle und dem Wimperntyp der Kundin. Nicht „sicherheitshalber“ länger: Zu lange Einwirkzeit macht Wimpern kraus und spröde. Fragen Sie während der Wartezeit, ob etwas brennt oder sticht; wenn ja, Lotion sofort abwischen, mit klarem Wasser spülen und aufhören.",
        image: { src: img("phu-mang-boc-len-khuon-khi-cho-thuoc-uon-mi"), alt: "Ein Stück klare Frischhaltefolie bedeckt Wimpern und Silikonpad auf dem geschlossenen Auge einer Kundin, ihr Rand liegt auf dem weißen Augenpad" },
      },
      {
        name: "Die erste Lotion entfernen",
        text: "Wischen Sie mit einem trockenen Wattestäbchen sanft von der Wurzel zur Spitze, bis keine Lotion mehr übrig ist. Die Wimpern müssen auf dem Pad an ihrem Platz bleiben, also wischen Sie ganz leicht und immer in dieselbe Richtung.",
        image: { src: img("lau-thuoc-uon-mi-bang-que-bong-kho"), alt: "Ein trockenes Wattestäbchen in einer schwarz behandschuhten Hand wischt sanft von der Wurzel zur Spitze über die Wimpern, die auf einem rosa Silikonpad liegen" },
      },
      {
        name: "Die zweite Lotion auftragen",
        text: "Die Fixierlotion kommt auf genau dieselbe Fläche wie die erste. Mit Folie abdecken, die Zeit nach Herstellerangabe stellen und sie danach wie zuvor mit einem trockenen Wattestäbchen entfernen.",
      },
      {
        name: "Die Wimpern färben",
        text: "Gefärbt wird nur nach einem eindeutigen Allergietest. Wählen Sie den Farbton passend zu Brauen und Haaren und mischen Sie die Farbe direkt vor dem Gebrauch genau nach Herstellerangabe an. Tragen Sie sie auf die Wimpern auf dem Pad auf, nur auf die Wimpern und nie auf die Haut, und stellen Sie die Zeit nach Herstellerangabe. Danach gründlich mit feuchter Watte abwischen, bis keine Farbe mehr abgeht.",
        image: { src: img("lau-sach-thuoc-nhuom-mi-bang-bong-am"), alt: "Ein feuchtes Wattepad in einer schwarz behandschuhten Hand wischt über die frisch schwarz gefärbten Wimpern auf dem Pad, auf der Watte ein dunkler Farbstreifen" },
      },
      {
        name: "Die Wimpern vom Pad lösen",
        text: "Geben Sie etwas Wasser oder die Lösung des Herstellers auf ein Wattestäbchen und heben Sie die Wimpern sanft vom Pad ab. Nicht ziehen, nicht zerren. Nehmen Sie dann das Pad ab und reinigen Sie das Lid.",
        image: { src: img("go-mi-khoi-khuon-uon-mi-nhe-nhang"), alt: "Ein kleines feuchtes Wattestäbchen in einer schwarz behandschuhten Hand hebt die geschwungenen Wimpern sanft vom Silikonpad auf dem Lid der Kundin ab" },
      },
      {
        name: "Pflegen, beide Augen vergleichen, Pflegehinweise geben",
        text: "Sieht das System ein Wimpernserum vor, kämmen Sie eine dünne Schicht durch die Wimpern. Vergleichen Sie beide Augen auf gleichmäßigen Schwung und gleichmäßige Farbe. Nehmen Sie die Pads ab, lassen Sie die Kundin die Augen langsam öffnen, sagen Sie ihr, dass sie die Wimpern so lange trocken halten soll, wie der Hersteller empfiehlt, und halten Sie den Termin in ihrem Profil fest.",
        image: { src: img("chai-serum-duong-mi-sau-khi-uon"), alt: "Vom Kopfende der Liege aus gesehen kämmt ein Wimpernbürstchen in einer schwarz behandschuhten Hand durch die geschwungenen Wimpern der Kundin, unter beiden Augen noch weiße Pads" },
      },
    ],
  },
  faq: [
    {
      q: "Welche Schritte hat ein Wimpernlifting?",
      a: "Beratung und, wenn gefärbt wird, ein Allergietest, ölfreie Reinigung und Trocknen, Augenpads, das Silikonpad am Wimpernkranz, Wimpern aufs Pad kämmen, erste Lotion und ihr Entfernen, zweite Lotion und ihr Entfernen, Färben, Wimpern lösen, Serum und Pflegehinweise. Die Zeit jeder Lotion richtet sich nach der Tabelle des Herstellers.",
    },
    {
      q: "Wie lange muss die Lifting-Lotion einwirken?",
      a: "Eine Zahl für alle gibt es nicht. Die Zeit hängt vom Wimperntyp der Kundin und vom verwendeten Produkt ab, also stellen Sie sie nach der Tabelle des Herstellers. Wer „sicherheitshalber“ länger einwirken lässt, macht die Wimpern kraus und spröde.",
    },
    {
      q: "Warum sind die Wimpern nach dem Lifting geknickt oder schief?",
      a: "Geknickt werden Wimpern, wenn das Pad mit Abstand zum Wimpernkranz sitzt. Schief sind sie, wenn sie beim Aufkämmen schon schief oder gekreuzt auf dem Pad lagen. Setzen Sie das Pad direkt am Wimpernkranz auf und kämmen Sie kleine Gruppen, sodass jede Wimper gerade und einzeln liegt.",
    },
    {
      q: "Färbt man die Wimpern vor oder nach dem Lifting?",
      a: "In der Lektion werden die Wimpern nach der zweiten Lotion gefärbt, solange sie noch auf dem Pad liegen, und nur nach einem eindeutigen Allergietest. Die Farbe kommt nur auf die Wimpern, nie auf die Haut, und wird mit feuchter Watte abgewischt, bis keine Farbe mehr abgeht.",
    },
    {
      q: "Was tun, wenn die Augen der Kundin beim Wimpernlifting brennen?",
      a: "Produkt sofort abwischen, mit klarem Wasser spülen und aufhören. Brennen oder Stechen heißt, dass das Produkt die Haut berührt hat, nah am Auge ist oder die Kundin reagiert. Gelangt Produkt ins Auge, mit reichlich klarem Wasser ausspülen und ärztliche Hilfe holen, wenn das Auge schmerzhaft, gerötet oder die Sicht verschwommen bleibt.",
    },
    {
      q: "Wann darf man nach einem Wimpernlifting wieder Mascara tragen?",
      a: "Die Wimpern bleiben so lange trocken, wie der Hersteller empfiehlt, oft einen Tag. In dieser Zeit keine Mascara, kein Dampf und nicht reiben.",
    },
  ],
  related: ["lash-lift-hieu-dung", "mi-dam-thao", "mi-chuan-bi", "di-ung-hoa-chat"],
};

export default article;
