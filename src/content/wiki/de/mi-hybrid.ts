import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-hybrid/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "hybrid-wimpern-anleitung",
  lesson: "mi-hybrid",
  category: "lash",
  title: "Hybrid Wimpern Anleitung: 11 Schritte, um Einzelwimpern und Fächer passend zu den Naturwimpern zu mischen",
  metaTitle: "Hybrid Wimpern Anleitung: 11 Schritte für das Set",
  metaDescription:
    "Hybrid Wimpern Schritt für Schritt: Look absprechen, Naturwimpern je Zone lesen, zwei Paletten, Einzelwimpern auf schwache, Fächer auf kräftige Wimpern.",
  keyword: "Hybrid Wimpern Anleitung",
  keywords: [
    "Hybridtechnik Schritt für Schritt",
    "Einzelwimpern und Fächer mischen",
    "Werkzeug für Hybrid Wimpern",
    "Fehler bei Hybrid Wimpern",
    "Hybridtechnik lernen",
    "Hybrid Wimpern für Anfängerinnen",
  ],
  excerpt: "Die elf Schritte eines Hybrid-Sets: Naturwimpern Zone für Zone lesen, Einzelwimpern für schwache, Fächer für kräftige Wimpern, gleichmäßig mischen und beide Augen vergleichen, bevor die Pads abkommen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-hybrid-cho-khach-tai-studio"),
    alt: "Weiter Blick in ein elegantes Wimpernstudio mit violetten Samtvorhängen, die Wimpernstylistin sitzt am Kopfende der Liege und beugt sich unter einer vergoldeten Bogenlampe über die Kundin",
  },
  takeaways: [
    "Drei Dinge gelten für das ganze Set: Die Augen der Kundin bleiben geschlossen, jede Einzelwimper und jeder Fächer kommt auf **genau eine Naturwimper**, und Kleber berührt nie die Haut.",
    "**Die Naturwimpern Zone für Zone lesen** ist der entscheidende Schritt: lange, dicke, kräftige Wimpern für Fächer; feine, kurze für eine sehr leichte Einzelwimper; zu schwache junge Wimpern bleiben frei.",
    "Sind Sie unsicher, ob eine Wimper stark genug ist, arbeiten Sie leichter. Zu leicht lässt sich beim nächsten Auffüllen ergänzen.",
    "Setzen Sie nicht erst alle Fächer und dann die Einzelwimpern. Arbeiten Sie Zone für Zone, mischen Sie beides und prüfen Sie mit etwas Abstand, ob sich die Fächer nicht an einer Stelle häufen.",
    "Vergleichen Sie beide Augen vom Kopfende der Liege aus, bevor die Pads abkommen: Gleich aussehen muss der Look, wenn die Kundin die Augen öffnet.",
  ],
  intro: [
    "Diese Hybrid Wimpern Anleitung verbindet zwei Techniken, die Sie schon kennen, in einem Set: die Einzelwimpern aus Classic und die Fächer aus Volumen, gemischt am selben Auge. Ihre Hände lernen keine neuen Bewegungen. Neu ist, dass Sie vor jedem Ansetzen entscheiden, ob diese Naturwimper eine Einzelwimper, einen Fächer oder gar nichts bekommt.",
    "Der Artikel folgt der Lektion „Hybrid lashes: step by step“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sehen Sie sich das Video unten einmal an und folgen Sie dann den elf Schritten. Bevor Sie Hybrid an Kundinnen arbeiten, sollten Sie die Classic-Technik sicher beherrschen und gleichmäßige Fächer machen können.",
  ],
  sections: [
    {
      id: "vor-hybrid",
      title: "Vor einem Hybrid-Set: die Grundlagen aus Classic und Volumen",
      blocks: [
        { p: "Die drei Regeln jedes Wimpernsets gelten weiter: Die Augen der Kundin bleiben geschlossen, jede Einzelwimper und jeder Fächer kommt auf genau eine Naturwimper, und Kleber berührt nie die Haut." },
        { p: "Hybrid übernimmt die Vorbereitung und das Setzen der Einzelwimpern aus der [Anleitung für Classic Wimpern](lesson:mi-classic) und das Formen der Fächer aus der Anleitung [Volumenfächer machen](lesson:mi-volume). Wackelt eines davon noch, üben Sie zuerst diesen Teil. Für welche Kundinnen Hybrid passt und warum das Mischverhältnis nur ein Startpunkt ist, steht im Theorieartikel [Was sind Hybrid Wimpern?](lesson:mi-hybrid-hieu-dung)." },
      ],
    },
    {
      id: "naturwimpern-lesen",
      title: "Die Naturwimpern Zone für Zone lesen: der entscheidende Schritt",
      blocks: [
        { p: "Nachdem Sie die Wimpern aufgebürstet haben, sehen Sie sich die drei Zonen nacheinander an: innerer Winkel, Mitte, äußerer Winkel. In jeder Zone lautet die Frage, welche Wimper was tragen kann." },
        {
          ul: [
            "Lange, dicke, kräftige Wimpern: die Plätze für Fächer.",
            "Feine, kurze Wimpern: eine sehr leichte Einzelwimper.",
            "Zu schwache junge Wimpern: bleiben frei.",
            "Lücken im Wimpernkranz: Fächer auf den kräftigen Wimpern drumherum helfen, sie zu schließen.",
          ],
        },
        { note: "Sind Sie nicht sicher, ob eine Wimper stark genug ist, arbeiten Sie leichter. Zu leicht lässt sich beim nächsten Auffüllen ergänzen; zu schwer, und die Naturwimper zahlt den Preis.", kind: "tip", title: "Im Zweifel" },
        { p: "Dieses Lesen ist auch der Grund, warum Hybrid keinem festen Rhythmus aus Einzelwimper, Fächer, Einzelwimper, Fächer folgen kann. Ein fester Rhythmus übergeht die Naturwimpern und setzt leicht einen Fächer auf eine junge Wimper." },
      ],
    },
    {
      id: "hybrid-fehler",
      title: "Typische Fehler bei den ersten Hybrid-Sets",
      blocks: [
        { p: "Bei Hybrid wechseln Ihre Hände zwischen drei Pinzetten und zwei Wimpernpaletten. Die Hände werden hektisch, und daher kommen die meisten Fehler." },
        {
          table: {
            head: ["Fehler", "Warum er passiert", "So vermeiden Sie ihn"],
            rows: [
              ["Dicke Classic-Wimper für eine junge Wimper genommen", "Ständiger Palettenwechsel, eilige Hände", "Jeder Palette einen festen Platz geben; vor der Wahl noch einmal auf die Naturwimper schauen"],
              ["Mehr Kleber als nötig", "Sorge, dass der Fächer nicht hält", "Nur den Ansatz der Einzelwimper oder des Fächers an den Rand des Tropfens tippen"],
              ["Erst alle Fächer, dann die Einzelwimpern", "Weniger Pinzettenwechsel gewünscht", "Zone für Zone arbeiten und nach den Naturwimpern dort mischen"],
              ["Fächer an einer Stelle gehäuft, fleckiger Wimpernkranz", "Nicht zurückgetreten, um das Ganze zu sehen", "Nach jeder Zone zurücktreten und prüfen, ob die Fächer gleichmäßig verteilt sind"],
              ["Sticky, wo ein Fächer neben einer Einzelwimper sitzt", "Die äußerste Wimper des Fächers berührt die Nachbarin", "Nach jeder Zone mit der Pinzette durchfahren, von oben und von der Seite schauen"],
            ],
          },
        },
        { p: "Eine weitere kleine Gewohnheit hält Ordnung in Ihren Händen: Legen Sie jede Pinzette nach dem Gebrauch an ihren festen Platz zurück." },
      ],
    },
    {
      id: "beide-augen",
      title: "Beide Augen vergleichen: gleicher Look, nicht gleiche Mischung",
      blocks: [
        { p: "Die Naturwimpern beider Seiten sind selten gleich. Eine Seite hat vielleicht mehr kräftige Wimpern, die andere eine Lücke. Die Mischung aus Einzelwimpern und Fächern darf deshalb von Auge zu Auge etwas abweichen, und das ist kein Fehler." },
        { p: "Gleich sein muss der Look, wenn die Kundin die Augen öffnet: Länge, Fülle, Biegung und Dichte an den äußeren Winkeln. Vergleichen Sie beide Augen, bevor die Pads abkommen, solange Sie noch einen Fächer oder eine Einzelwimper ergänzen können, wo eine kräftige Naturwimper frei ist." },
      ],
    },
    {
      id: "pflege-aufraeumen",
      title: "Pflegehinweise und Aufräumen nach dem Hybrid-Set",
      blocks: [
        { p: "Die Pflegehinweise sind dieselben wie nach einem Classic-Set:" },
        {
          ul: [
            "Die Wimpern so lange trocken halten, wie der Kleberhersteller angibt.",
            "Keine ölhaltigen Produkte am Wimpernansatz.",
            "Täglich bürsten, nicht reiben, nicht ziehen.",
            "Nach etwa 2–3 Wochen zum Auffüllen kommen.",
          ],
        },
        { p: "Ist die Kundin gegangen, kommt das Einwegmaterial in einen Mülleimer mit Deckel. Alle drei Pinzetten werden nach jeder Kundin gereinigt und desinfiziert, nach dem Ablauf im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "dauer-notizen",
      title: "Dauer, Auffüllen und Notizen für das nächste Mal",
      blocks: [
        { p: "Hybrid dauert meist länger als Classic, weil Sie ständig Pinzette und Wimpernart wechseln. Bei Ihrem ersten Hybrid-Set werden Sie an jeder Wimper innehalten und nachdenken. Das ist gut so: Nach vielen Sets lesen Ihre Augen Naturwimpern sehr schnell." },
        { p: "Stellen Sie in VaraaAi die Dauer der beiden [Leistungen](lesson:dich-vu), Hybrid und Hybrid auffüllen, auf das echte Tempo der Wimpernstylistin ein und buchen Sie den Auffülltermin im [Kalender](lesson:lich-hen), bevor die Kundin geht. Der mit der Kundin vereinbarte Look, Einzelwimpern länger oder kürzer als die Fächer, gehört ins [Kundenprofil](lesson:khach-hang), damit das nächste Auffüllen denselben Stil behält." },
        { note: "Abstände, Längen, Wimpern pro Fächer und das Mischverhältnis sind hier allgemeine Richtwerte aus dem Handwerk; entscheiden Sie immer nach den Naturwimpern der Kundin und halten Sie sich an die Tabelle des Wimpernherstellers und an die Anleitung des Kleberherstellers zu Luftfeuchtigkeit, Temperatur und Trockenzeit. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  howTo: {
    title: "Hybrid Wimpern Schritt für Schritt",
    id: "hybrid-schritte",
    after: "vor-hybrid",
    lead: "Elf Schritte in der Reihenfolge des Lektionsvideos. Schritt drei, das Lesen der Naturwimpern, bestimmt alle Schritte danach.",
    supplies: [
      "Eine Palette Classic-Wimpern und eine Palette sehr feiner Volumenwimpern, beide nach Länge sortiert",
      "Wimpernkleber und Jadestein für den Tropfen",
      "Gerade Pinzette zum Isolieren",
      "Gebogene Pinzette für Einzelwimpern",
      "Abgewinkelte Volumenpinzette für Fächer",
      "Augenpads, Einweg-Wimpernbürstchen und Wattestäbchen",
    ],
    steps: [
      {
        name: "Beraten und den Look wählen",
        text: "Fragen Sie wie bei Classic nach Allergien und den Augen, dann, ob die Kundin einen natürlicheren oder etwas volleren Look möchte. Zeigen Sie ihr Hybrid-Fotos und machen Sie klar, dass es ein fluffiger Look ist, mit definierten Wimpern zwischen weichen Fächern. Vereinbaren Sie gleich, ob die Einzelwimpern etwas länger als die Fächer werden, für einen schärferen Look, oder gleich lang bis kürzer, für einen weicheren.",
        image: { src: img("tu-van-va-chon-kieu-mi-hybrid-voi-khach"), alt: "Eine Wimpernstylistin sitzt einer Kundin auf einem cremefarbenen Sofa im Studio gegenüber und hält Stift und Klemmbrett, während die Kundin spricht" },
      },
      {
        name: "Vorbereiten wie bei Classic",
        text: "Lagern Sie die Kundin bequem, reinigen Sie die Wimpern, legen Sie die Augenpads an und bürsten Sie. Dieser Teil ist identisch mit der Classic-Praxislektion.",
      },
      {
        name: "Die Naturwimpern Zone für Zone lesen",
        text: "Bürsten Sie die Wimpern auf und sehen Sie sich inneren Winkel, Mitte und äußeren Winkel genau an. Lange, dicke, kräftige Wimpern sind für Fächer; feine, kurze bekommen eine sehr leichte Einzelwimper; zu schwache junge Wimpern bleiben frei. Merken Sie sich auch die Lücken, und arbeiten Sie im Zweifel leichter.",
        image: { src: img("chai-mi-de-doc-mi-that-tung-vung"), alt: "Ein Einweg-Wimpernbürstchen in einer schwarz behandschuhten Hand bürstet die Naturwimpern einer Kundin mit geschlossenen Augen auf, das Auge ruht auf einem weißen Pad" },
      },
      {
        name: "Arbeitsplatz mit beiden Wimpernarten einrichten",
        text: "Legen Sie eine Palette dickerer Classic-Wimpern und eine Palette sehr feiner Volumenwimpern bereit, nach Länge sortiert, dazu einen Jadestein mit frischem Klebertropfen und drei Pinzetten. Wimpernbürstchen und Wattestäbchen sind Einwegmaterial. Verschließen Sie die Kleberflasche gleich nach der Entnahme.",
        image: { src: img("dung-cu-noi-mi-hybrid-hai-vi-mi-ba-cay-nhip"), alt: "Ein weißes Steintablett mit Goldrand, darauf zwei zartrosa Wimpernpaletten nebeneinander, ein Jadestein mit Klebertropfen, drei Pinzetten, eine kleine Kleberflasche und ein Becher mit Wimpernbürstchen" },
      },
      {
        name: "Die Längen planen",
        text: "Meist kurz im inneren Winkel und zum äußeren Winkel hin allmählich länger. Legen Sie die Längen für Einzelwimpern und Fächer jeder Zone vorher fest, passend zum vereinbarten Look, und halten Sie den Unterschied zwischen beiden klein.",
      },
      {
        name: "Einzelwimpern auf die schwächeren Wimpern setzen",
        text: "Isolieren Sie mit der geraden Pinzette in der nicht dominanten Hand genau eine Naturwimper. Wählen Sie eine feine, kurze Classic-Wimper, die sie tragen kann, tippen Sie deren Ansatz an den Rand des Klebertropfens und legen Sie sie etwa 0,5–1 mm vom Lid entfernt an die Naturwimper. Einen Moment still halten, bis der Kleber greift, dann loslassen.",
        image: { src: img("gan-soi-don-classic-len-soi-mi-yeu"), alt: "Zwei Hände in schwarzen Handschuhen mit zwei Pinzetten, eine isoliert die Wimpern, die andere legt eine Einzelwimper an die Naturwimper der Kundin" },
      },
      {
        name: "Fächer auf die kräftigen Wimpern setzen",
        text: "Formen Sie den Fächer wie bei Volumen: kleiner, sauberer Ansatz und gleichmäßige Öffnung. Bei Hybrid genügt meist ein leichter Fächer aus wenigen Wimpern. Tippen Sie nur den Ansatz in den Kleber und legen Sie ihn so um die isolierte Naturwimper, dass er sie in Wuchsrichtung umschließt, ohne die Haut zu berühren. Fächer gibt es nur für Wimpern, die stark genug dafür sind.",
        image: { src: img("gan-fan-volume-len-soi-mi-khoe"), alt: "Eine Volumenpinzette in schwarz behandschuhter Hand senkt einen kleinen Fächer auf eine Naturwimper, die von der geraden Pinzette am geschlossenen Auge der Kundin freigehalten wird" },
      },
      {
        name: "Mischen und gleichmäßig halten",
        text: "Arbeiten Sie Zone für Zone und mischen Sie Einzelwimpern und Fächer nach den Naturwimpern dieser Zone. Setzen Sie nicht nacheinander Wimpern, die direkt nebeneinander liegen: äußerer Winkel, dann Mitte, dann innerer Winkel, dann zurück, damit der Kleber aushärten kann. Treten Sie nach jeder Zone zurück und prüfen Sie, ob die Fächer gleichmäßig verteilt sind.",
        image: { src: img("noi-mi-hybrid-dan-xen-soi-don-va-fan-theo-vung"), alt: "Nahaufnahme eines geschlossenen Auges mitten im Set: Die äußere Hälfte des Wimpernkranzes hat schon gemischte Einzelwimpern und Fächer, die innere Hälfte zeigt noch Naturwimpern", caption: "Arbeiten nach Zonen: Die äußere Hälfte ist fertig, die innere noch nicht begonnen." },
      },
      {
        name: "Auf Stickies und Lücken prüfen",
        text: "Fahren Sie mit der geraden Pinzette leicht von der Wurzel bis zur Spitze durch die Wimpern. Jede Einzelwimper und jeder Fächer muss für sich auf einer Naturwimper stehen; einen Sticky trennen Sie sofort. Schauen Sie von oben und von der Seite. Wo noch eine Lücke ist und eine kräftige Naturwimper frei, füllen Sie sie.",
        image: { src: img("luot-nhip-kiem-tra-dinh-chum-bo-mi-hybrid"), alt: "Die Spitze einer geraden Pinzette in schwarz behandschuhter Hand gleitet zwischen den Extensions am geschlossenen Auge einer Kundin hindurch und trennt jede Wimper" },
      },
      {
        name: "Beide Augen vergleichen",
        text: "Setzen Sie sich ans Kopfende der Liege und schauen Sie von oben auf beide Augen zugleich. Länge, Fülle, Biegung und Dichte an den äußeren Winkeln müssen auf beiden Seiten übereinstimmen, auch wenn die Mischung je Seite etwas abweicht.",
        image: { src: img("so-hai-mat-tu-dau-giuong-truoc-khi-go-mieng-lot"), alt: "Das Gesicht einer Kundin vom Kopfende der Liege aus, beide Augen geschlossen mit weißen Pads, zwei Hände in schwarzen Handschuhen links und rechts zum Vergleich der Wimpernkränze" },
      },
      {
        name: "Abschließen und aufräumen",
        text: "Bürsten Sie die Wimpern noch einmal, nehmen Sie die Pads sehr behutsam ab, solange die Augen der Kundin noch geschlossen sind, und lassen Sie sie die Augen langsam öffnen. Geben Sie die Pflegehinweise wie nach einem Classic-Set und buchen Sie das Auffüllen in 2–3 Wochen. Ist sie gegangen, kommt das Einwegmaterial in einen Mülleimer mit Deckel, und die Pinzetten werden gereinigt und desinfiziert.",
      },
    ],
  },
  faq: [
    {
      q: "Welches Werkzeug braucht man für Hybrid Wimpern?",
      a: "Beide Wimpernarten: eine Palette Classic-Wimpern und eine Palette sehr feiner Volumenwimpern, nach Länge sortiert. Dazu einen Jadestein mit frischem Klebertropfen, drei Pinzetten (gerade zum Isolieren, gebogen für Einzelwimpern, abgewinkelte Volumenpinzette für Fächer), Augenpads sowie Einweg-Wimpernbürstchen und Wattestäbchen.",
    },
    {
      q: "Setzt man bei Hybrid zuerst die Fächer oder die Einzelwimpern?",
      a: "Weder das eine noch das andere komplett zuerst. Arbeiten Sie Zone für Zone, mischen Sie Einzelwimpern und Fächer nach den Naturwimpern dieser Zone und prüfen Sie mit etwas Abstand, ob die Fächer gleichmäßig verteilt sind. Wer erst alle Fächer setzt, häuft sie leicht an einer Stelle, und der Wimpernkranz wirkt fleckig.",
    },
    {
      q: "Woran erkennt man, welche Naturwimper einen Fächer und welche eine Einzelwimper bekommt?",
      a: "Bürsten Sie die Wimpern auf und lesen Sie jede Zone. Lange, dicke, kräftige Wimpern können einen Fächer tragen; feine, kurze eine sehr leichte Einzelwimper; zu schwache junge Wimpern bleiben frei. Im Zweifel die leichtere Variante wählen, denn beim nächsten Auffüllen lässt sich ergänzen.",
    },
    {
      q: "Wie arbeitet man Hybrid, wenn beide Augen unterschiedlich sind?",
      a: "Die Mischung aus Einzelwimpern und Fächern darf je Seite etwas abweichen und folgt den Naturwimpern jedes Auges. Gleich sein muss der Look bei offenen Augen: Länge, Fülle, Biegung und Dichte an den äußeren Winkeln. Vergleichen Sie beide Augen vom Kopfende aus, bevor die Pads abkommen.",
    },
    {
      q: "Wo verstecken sich bei Hybrid die Stickies?",
      a: "Oft dort, wo ein Fächer direkt neben einer Einzelwimper sitzt, weil die äußerste Wimper des Fächers sie leicht berührt. Fahren Sie nach jeder Zone mit der geraden Pinzette von der Wurzel bis zur Spitze durch, schauen Sie von oben und von der Seite und trennen Sie jeden Sticky sofort.",
    },
    {
      q: "Dauern Hybrid Wimpern länger als Classic?",
      a: "Meist ja, weil die Wimpernstylistin ständig Pinzette und Wimpernart wechselt und an jeder Naturwimper nachdenken muss. Ein Studio sollte die Dauer der Hybrid-Leistung auf das echte Tempo der Wimpernstylistin einstellen, damit der Kalender nicht überläuft.",
    },
  ],
  related: ["mi-hybrid-hieu-dung", "mi-volume", "mi-classic", "mi-mapping"],
};

export default article;
