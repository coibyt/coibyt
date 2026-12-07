import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-volume-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-sind-volumenwimpern",
  lesson: "mi-volume-hieu-dung",
  category: "lash",
  title: "Was sind Volumenwimpern? 2D bis 6D, die Stärke der Extensions und was Naturwimpern tragen können",
  metaTitle: "Volumenwimpern: 2D bis 6D Fächer einfach erklärt",
  metaDescription:
    "Volumenwimpern sind ein Fächer feinster Wimpern auf genau einer Naturwimper. 2D bis 6D nach Wimpernstärke wählen, guter Fächer, Klebermenge, Stickies.",
  keyword: "Volumenwimpern",
  keywords: [
    "2D 3D Wimpern Bedeutung",
    "schaden Volumenwimpern den Naturwimpern",
    "Volumenwimpern wie lange halten",
    "Volumenfächer Promade oder handgemacht",
    "wie viel D bei Volumenwimpern",
    "Volumenwimpern bei dünnen Wimpern",
  ],
  excerpt: "Volumen bekommt seine Fülle aus Fächern feinster Wimpern, und doch sitzt jeder Fächer auf einer Naturwimper. Hier erfahren Sie, was 2D bis 6D heißt, wie ein guter Fächer aussieht und wie lange ein Set hält.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-voi-bo-mi-volume-day-mem-va-toi"),
    alt: "Nahaufnahme einer blonden Kundin mit frischen Volumenwimpern, der Wimpernkranz ist voll, dunkel, weich und wird zum äußeren Augenwinkel hin allmählich länger",
  },
  takeaways: [
    "Volumenwimpern sind **ein Fächer aus einigen sehr feinen Wimpern auf genau einer Naturwimper**. Benannt werden Fächer nach der Zahl der Wimpern: 2D, 3D bis 6D.",
    "Mehr Wimpern, weniger Stärke: Was eine Naturwimper tragen kann, ändert sich nicht, deshalb sind Volumen-Extensions viel feiner als Classic-Extensions.",
    "Wählen Sie die Zahl der D zuerst nach der **Stärke der Naturwimpern** und erst dann nach dem Foto der Kundin. Feine, kurze, lichte Wimpern brauchen nicht mehr als 2D–3D.",
    "Ein guter Fächer hat einen schmalen, geschlossenen Ansatz, gleichmäßig verteilte Wimpern und zwei ausgeglichene Seiten. Kleber kommt nur an den Ansatz des Fächers.",
    "Wimpern fallen weiter mit ihrem Wachstumszyklus aus, deshalb kommen Kundinnen nach etwa **2–3 Wochen** zum Auffüllen.",
  ],
  intro: [
    "Was sind Volumenwimpern, und worin unterscheiden sie sich von Classic? Die Antwort heißt Fächer. Statt einer Extension setzt die Wimpernstylistin auf jede Naturwimper einen kleinen Fächer aus einigen sehr feinen Wimpern, die sich aus einem gemeinsamen Ansatz öffnen. Der Wimpernkranz wird deutlich voller, weicher und fluffiger. Die Schwierigkeit liegt dabei nicht im Hinzufügen von Wimpern, sondern in einem Wort: leicht.",
    "Dieser Artikel folgt der Lektion „Volume lashes: understand them so they are full yet light“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach wissen Sie, was 2D bis 6D bedeutet, wählen die Zahl der Wimpern passend zu den Naturwimpern jeder Kundin, unterscheiden einen guten Fächer von einem, der in den Müll gehört, und haben eine Erklärung parat, wenn eine Kundin mehr Fülle möchte, als ihre Wimpern tragen können.",
  ],
  sections: [
    {
      id: "was-ist-volumen",
      title: "Was Volumenwimpern sind",
      blocks: [
        { p: "Bei [Classic Wimpern](lesson:mi-classic-hieu-dung) trägt jede Naturwimper eine Extension. Volumen behält denselben Ansatzpunkt und ändert nur, was angesetzt wird: einen **Fächer**, mehrere sehr feine Wimpern, die an einem gemeinsamen Ansatz zusammenlaufen und sich wie ein kleiner Fächer öffnen." },
        { p: "Im Handwerk werden Fächer nach der Zahl ihrer Wimpern benannt. Zwei Wimpern sind 2D, drei sind 3D, und so weiter bis 6D. Fächer mit noch mehr Wimpern heißen meist Mega Volumen und haben eine eigene Lektion: [Mega Volumen und Wispy](lesson:mi-mega-wispy-hieu-dung)." },
        { img: { src: img("bo-mi-volume-hoan-thien-nhin-gan"), alt: "Nahaufnahme eines geschlossenen Auges mit frischem Volumen-Set, der Wimpernkranz voll und weich, innen kurz und nach außen länger, das Auge ruht auf einem Pad", caption: "Ein fertiges Volumen-Set: voll und fluffig, und doch steht jeder Fächer auf seiner eigenen Naturwimper." } },
        { note: "Egal wie viele Wimpern ein Fächer hat, sein Ansatz umschließt genau eine Naturwimper. Ein Fächer um zwei oder drei Naturwimpern ist ein Sticky: Wimpern mit verschiedenen Wachstumszeiten ziehen aneinander, die Kundin spürt es, und Wimpern fallen zu früh aus.", kind: "warn", title: "Was sich nie ändert" },
      ],
    },
    {
      id: "warum-feiner",
      title: "Warum eine Naturwimper einen ganzen Fächer tragen kann",
      blocks: [
        { p: "Weil Volumen-Extensions viel feiner sind als Classic-Extensions. Stellen Sie sich die Naturwimper als kleinen Zweig vor: Was er tragen kann, bleibt gleich. Steigt die Zahl der Wimpern, muss jede einzelne feiner und leichter werden. Ein Fächer aus einigen sehr feinen Wimpern kann etwa so viel wiegen wie eine dicke Classic-Extension." },
        { img: { src: img("so-sanh-soi-mi-classic-va-fan-volume"), alt: "Auf einer zartrosa Unterlage liegt links eine dicke schwarze Classic-Extension und rechts ein Volumenfächer aus fünf sehr feinen Wimpern mit gemeinsamem Ansatz", caption: "Links eine Classic-Extension, rechts ein Fächer aus fünf Wimpern. Die Wimpern im Fächer sind viel feiner." } },
        { p: "Eine einfache Regel zum Merken: **mehr Wimpern, weniger Stärke**. Eine feste Zahl für die Stärke jedes Fächertyps gibt es nicht; sehen Sie in der Tabelle der Wimpernmarke nach, mit der Sie arbeiten." },
      ],
    },
    {
      id: "wie-viel-d",
      title: "Wie viel D? Zuerst auf die Naturwimpern schauen",
      blocks: [
        { p: "Die Zahl der D ist nicht nur der Wunsch der Kundin. Die Wimpernstylistin sieht sich die Naturwimpern in jeder Zone des Auges an, bevor sie entscheidet." },
        {
          table: {
            head: ["Die Naturwimpern der Kundin", "Welcher Fächer"],
            rows: [
              ["Kräftig, lang und dicht", "Können Fächer mit mehr Wimpern tragen"],
              ["Fein, kurz, licht oder viele junge Wimpern", "Weniger, feinere und kürzere Wimpern: 2D oder 3D genügt"],
              ["Innerer Augenwinkel", "Leichtere Fächer, weil die Naturwimpern dort meist kürzer und schwächer sind"],
            ],
          },
        },
        { p: "Eine sehr häufige Situation: Die Kundin zeigt ein Foto mit sehr vollen, dramatischen Wimpern und möchte genau das, während ihre eigenen Wimpern fein und licht sind. Tun Sie, was sie verlangt, ziehen die schweren Fächer die Naturwimpern nach unten, die Wurzeln stehen unter Zug, und Wimpern können stellenweise zu früh ausfallen. Ein paar Monate später ist ihr Naturwimpernkranz sichtbar lichter. Dann gibt die Kundin nicht den schweren Wimpern die Schuld, sondern dem Studio." },
        { img: { src: img("loi-fan-volume-qua-nang-so-voi-mi-that"), alt: "Nahaufnahme eines geschlossenen Auges mit zu dicken, zu langen Fächern, die auf das Pad hängen, sich kreuzen und einige Lücken lassen", caption: "Zur Veranschaulichung eines Fehlers: Fächer, die für feine, lichte Naturwimpern zu schwer sind. Die Wimpern hängen, verheddern sich und zeigen schon Lücken." } },
        { note: "Eine Kundin bringt ein Foto sehr voller Wimpern mit, hat aber feine Naturwimpern: Zeigen Sie ihr im Spiegel ihre eigenen Wimpern und erklären Sie, warum Sie heute leichter arbeiten. Eine Kundin, die es versteht, vertraut Ihnen und kommt wieder.", kind: "tip", title: "Den Spiegel nutzen" },
      ],
    },
    {
      id: "guter-faecher",
      title: "Woran Sie einen guten Volumenfächer erkennen",
      blocks: [
        { p: "Bevor ein Fächer den Kleber berührt, prüft die Wimpernstylistin drei Dinge:" },
        {
          ol: [
            "**Ein schmaler, geschlossener Ansatz**, fast so schmal wie eine einzelne Wimper. Nur ein schmaler Ansatz umschließt die Naturwimper, hält fest und bleibt von der Nachbarwimper weg.",
            "**Gleichmäßig verteilte Wimpern**, mit gleichem Abstand zueinander und ohne dass welche zusammenkleben.",
            "**Ein ausgeglichener Fächer**, auf beiden Seiten gleich und genau richtig weit geöffnet.",
          ],
        },
        { img: { src: img("fan-volume-dep-chan-nho-xoe-deu"), alt: "Eine abgewinkelte Volumenpinzette hält über einem Jadestein mit Klebertropfen einen Fächer aus fünf Wimpern mit schmalem, geschlossenem Ansatz und gleichmäßig verteilten Wimpern", caption: "Ein guter Fächer: Der Ansatz schließt fast auf die Breite einer Wimper, die Wimpern verteilen sich gleichmäßig nach beiden Seiten." } },
        { p: "Ein Fächer mit breitem Ansatz, schiefer Öffnung oder zusammenklebenden Wimpern ist schwer, nimmt leicht die Nachbarwimper mit und lässt den Wimpernkranz unordentlich wirken." },
        { img: { src: img("loi-fan-volume-chan-be-xoe-lech"), alt: "Eine Volumenpinzette hält einen misslungenen Fächer: breiter Ansatz, die Wimpern ungleich zu einer Seite geöffnet, zwei Wimpern kleben zusammen", caption: "Zur Veranschaulichung eines Fächers, der weggeworfen wird: breiter Ansatz, schiefe Öffnung, Wimpern paarweise verklebt." } },
        { h3: "Promade-Fächer und handgemachte Fächer" },
        { p: "Promade-Fächer kommen mit einem Ansatz, den der Hersteller schon verbunden hat. Es spricht nichts dagegen, sie zu verwenden, besonders während der Ausbildung oder wenn eine Kundin wenig Zeit hat. Wählen Sie welche mit kleinem, sauberem Ansatz und sehen Sie sich trotzdem jeden Fächer genau an, bevor Sie ihn setzen." },
        { img: { src: img("fan-volume-lam-san-promade-tren-vi"), alt: "Eine zartrosa Unterlage mit Reihen gleicher, vorgefertigter Volumenfächer, die Ansätze in eine Richtung, daneben eine Pinzette", caption: "Promade-Fächer in Reihen auf einer Unterlage." } },
        { p: "Fächer von Hand zu machen ist das eigentliche Können, denn dabei wählen Sie Wimpernzahl, Öffnung und Länge passend zu jeder Naturwimper. Wie Sie Wimpern vom Streifen nehmen, den Fächer mit der Pinzette öffnen und den Ansatz schließen, zeigt die Anleitung [Volumenfächer machen](lesson:mi-volume)." },
        { img: { src: img("tho-mi-soi-fan-volume-truoc-khi-gan"), alt: "Eine Wimpernstylistin mit hochgestecktem Haar und schwarzen Handschuhen sitzt am Fenster des Studios und hält eine Pinzette auf Augenhöhe, um sie im Tageslicht zu prüfen", caption: "Ob Promade oder handgemacht: Jeder Fächer wird bei gutem Licht geprüft, bevor er gesetzt wird." } },
      ],
    },
    {
      id: "kleber-stickies",
      title: "Klebermenge, Stickies und Tempo",
      blocks: [
        { p: "Volumen braucht noch weniger Kleber. Tippen Sie nur den Ansatz des Fächers in den Klebertropfen, eine sehr kleine Menge. Manche glauben, mehr Kleber halte besser. Es ist umgekehrt: Wimpern halten, weil der Ansatz des Fächers die Naturwimper eng umschließt, nicht wegen eines Klumpens Kleber." },
        {
          table: {
            head: ["Fehler", "Was passiert"],
            rows: [
              ["Zu viel Kleber am Fächeransatz", "Ein schwerer, steifer, klumpiger Ansatz; Kleber kriecht zwischen die Wimpern, der Fächer verklumpt und nimmt leicht die Nachbarwimper mit"],
              ["Eine Wimper des Fächers berührt die benachbarte Naturwimper", "Ein Sticky: An beiden Wimpern wird gezogen, die Kundin spürt es, Naturwimpern fallen zu früh aus"],
              ["Eile, um im Zeitplan zu bleiben", "Zu viel Kleber, Stickies, und danach mehr Zeit für Korrekturen"],
            ],
          },
        },
        { img: { src: img("loi-lay-qua-nhieu-keo-o-chan-fan"), alt: "Eine Volumenpinzette hält einen Fächer mit einem großen runden Klumpen schwarzen Klebers am Ansatz, der Kleber kriecht nach oben und verklebt die Wimpern", caption: "Zur Veranschaulichung von zu viel Kleber: Der Ansatz des Fächers wird zu einem schweren, steifen Klumpen." } },
        { p: "Stickies passieren bei Volumen leichter als bei Classic, weil ein Fächer breit ist und viele Wimpern hat. Zur Vorbeugung gilt dasselbe wie immer: sauber isolieren und nach jeder Zone noch einmal prüfen." },
        { p: "Einsteigerinnen werden oft ungeduldig, weil ein Volumen-Set lange dauert. Tempo kommt aus der Technik: die Pinzette richtig halten, gleichmäßige Fächer machen, die richtige Menge Kleber nehmen und jeden Fächer beim ersten Mal richtig setzen, ohne ihn wieder abzunehmen. Arbeiten Sie langsam, aber richtig, dann werden Ihre Hände nach vielen Sets von selbst schneller." },
      ],
    },
    {
      id: "haltbarkeit",
      title: "Wie lange Volumenwimpern halten",
      blocks: [
        { p: "Wie lange ein Volumen-Set hält, hängt von drei Dingen ab:" },
        {
          ul: [
            "Die Naturwimpern werden vor dem Set gründlich gereinigt.",
            "Luftfeuchtigkeit und Temperatur im Raum liegen im Bereich, den der Kleberhersteller empfiehlt.",
            "Die Kundin pflegt ihre Wimpern zu Hause richtig.",
          ],
        },
        { p: "Auch wenn alle drei stimmen, fallen die Naturwimpern weiter mit ihrem Lebenszyklus aus, und die Fächer gehen mit. Deshalb kommen Kundinnen zum Auffüllen wieder, meist nach 2–3 Wochen." },
        { p: "Zwei Sicherheitspunkte gehören zu jedem Set: Pinzetten werden nach jeder Kundin gereinigt und desinfiziert, wie im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu) beschrieben, und der Kleber kann, schon über seine Dämpfe, Allergien auslösen; Anzeichen und was zu tun ist, stehen im Artikel [Allergien und Chemikalien](lesson:di-ung-hoa-chat). Kleber darf nie die Haut berühren." },
      ],
    },
    {
      id: "ehrliches-gespraech",
      title: "Ehrlich mit Kundinnen reden und Volumen-Termine planen",
      blocks: [
        { p: "Volumen sieht am schönsten aus, wenn es zu den Naturwimpern passt. Sind die Wimpern einer Kundin schwach, erklären Sie behutsam, dass Sie heute etwas leichter arbeiten, damit ihre Naturwimpern gesund bleiben, und dass es beim nächsten Mal voller werden kann. Kundinnen, die den Grund verstehen, vertrauen ihrer Wimpernstylistin, und wer vertraut, kommt wieder." },
        { p: "Legen Sie in VaraaAi zwei getrennte [Leistungen](lesson:dich-vu) an, zum Beispiel „Volumenwimpern“ und „Volumen auffüllen“, mit den echten Dauern Ihres Studios, und buchen Sie den Auffülltermin der Kundin im [Kalender](lesson:lich-hen), bevor sie geht. Volumen-Kundinnen kommen regelmäßig, deshalb passt eine [Treuekarte](lesson:the-khach-quen) mit einem Stempel pro Besuch gut zu ihnen." },
        { note: "Stärke, Länge und Wimpern pro Fächer sind in diesem Artikel allgemeine Richtwerte aus dem Handwerk, keine genauen Zahlen: Sehen Sie immer in der Tabelle des Wimpernherstellers und in der Anleitung des Kleberherstellers nach. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Was bedeuten 2D, 3D und 6D bei Volumenwimpern?",
      a: "Die Zahl gibt an, wie viele Wimpern ein Fächer hat: 2D ist ein Fächer aus zwei Wimpern, 3D aus drei, und so weiter bis 6D. Egal welche Zahl, jeder Fächer sitzt auf genau einer Naturwimper.",
    },
    {
      q: "Worin unterscheiden sich Volumenwimpern von Classic Wimpern?",
      a: "Bei Classic sitzt eine Extension auf einer Naturwimper. Bei Volumen sitzt ein Fächer aus einigen sehr feinen Wimpern auf einer Naturwimper, der Wimpernkranz wirkt dadurch voller, weicher und fluffiger. Volumen-Extensions sind viel feiner als Classic-Extensions, damit der Fächer nicht zu schwer wird.",
    },
    {
      q: "Schaden Volumenwimpern den Naturwimpern?",
      a: "Naturwimpern nehmen Schaden, wenn ein Fächer für sie zu schwer ist, wenn ein Fächer zwei Naturwimpern umschließt oder wenn Kleber die Haut berührt. Schwere Fächer ziehen die Wimpern nach unten und lassen sie stellenweise zu früh ausfallen. Wer die Wimpernzahl nach der Stärke der Naturwimper wählt und jeden Fächer auf eine Wimper setzt, vermeidet das.",
    },
    {
      q: "Gehen Volumenwimpern auch bei dünnen, lichten Naturwimpern?",
      a: "Ja, mit Fächern aus weniger, feineren und kürzeren Wimpern, meist 2D–3D. Heute leichter zu arbeiten hält die Naturwimpern gesund, und das nächste Set kann voller werden. Große Fächer aus dicken Wimpern auf schwachen Wimpern hinterlassen nach ein paar Monaten einen lichteren Naturwimpernkranz.",
    },
    {
      q: "Wie lange halten Volumenwimpern bis zum Auffüllen?",
      a: "Kundinnen kommen meist nach etwa 2–3 Wochen zum Auffüllen, weil Naturwimpern in ihrem Zyklus ausfallen und die Fächer mitnehmen. Die Haltbarkeit hängt außerdem von gründlicher Reinigung, Luftfeuchtigkeit und Temperatur im Bereich des Kleberherstellers und der Pflege zu Hause ab.",
    },
    {
      q: "Kann man Promade-Fächer verwenden?",
      a: "Ja, besonders während der Ausbildung oder wenn die Kundin wenig Zeit hat. Wählen Sie Fächer mit kleinem, sauberem Ansatz und prüfen Sie trotzdem jeden einzelnen, bevor Sie ihn setzen. Handgemachte Fächer erlauben es, Wimpernzahl, Öffnung und Länge für jede Naturwimper zu wählen.",
    },
  ],
  related: ["mi-volume", "mi-classic-hieu-dung", "mi-hybrid-hieu-dung", "mi-mega-wispy-hieu-dung"],
};

export default article;
