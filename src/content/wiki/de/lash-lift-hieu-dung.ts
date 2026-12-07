import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lash-lift-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-ist-ein-wimpernlifting-haltbarkeit-faerben",
  lesson: "lash-lift-hieu-dung",
  category: "lash",
  title: "Was ist ein Wimpernlifting? Wie lange es hält, ob es den Wimpern schadet und was Sie über das Färben wissen sollten",
  metaTitle: "Was ist ein Wimpernlifting? Haltbarkeit und Sicherheit",
  metaDescription:
    "Ein Wimpernlifting biegt Naturwimpern mit Silikonpad und zwei Lotionen. Für wen es passt, Wahl des Pads, warum zu lange Einwirkzeit Wimpern kraus macht, Färben.",
  keyword: "Was ist ein Wimpernlifting",
  keywords: [
    "Wimpernlifting schädlich",
    "Wimpernlifting und färben",
    "Wimpernlifting Silikonpads Größe",
    "Allergietest Wimpernfarbe",
    "Wimpernlifting zu lange eingewirkt",
    "Wimpernlifting Einwirkzeit",
    "Wimpernlifting Kontraindikationen",
  ],
  excerpt: "Ein Wimpernlifting setzt keine einzige Wimper an, es biegt die eigenen. Wie Lotionen und Pad wirken, für wen es passt, warum Wimpern kraus werden und was zum Färben gehört.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-chon-khuon-silicone-uon-mi-ben-cua-so"),
    alt: "Eine Wimpernstylistin mit hohem Dutt, cremefarbenem Oberteil und schwarzen Handschuhen sitzt am Studiofenster und hält ein rosa Silikonpad prüfend hoch, auf dem Tisch eine Schale mit Pads",
  },
  takeaways: [
    "Ein Wimpernlifting **setzt keine Wimpern an**: Die Naturwimpern werden auf ein Silikonpad gekämmt, die erste Lotion macht sie formbar, die zweite fixiert den Schwung.",
    "Eine Einwirkzeit für alle gibt es nicht. Sie hängt von Wimperntyp und Produkt ab, deshalb gilt **immer die Tabelle des Herstellers**.",
    "Für mehr Schwung nehmen Sie beim nächsten Mal ein **etwas kleineres Pad**, keine längere Zeit. Zu lange Einwirkzeit macht Wimpern kraus, spröde und brüchig, und das lässt sich nicht sofort beheben.",
    "Gefärbt wird nur mit Produkten für Wimpern und Brauen. Viele Hersteller verlangen einen **Allergietest**, oft 48 Stunden vor dem Termin.",
    "Produkt darf nie ins Auge gelangen. Das Ergebnis hält meist etwa **6–8 Wochen**.",
  ],
  intro: [
    "Was ist ein Wimpernlifting? In einem Satz: eine Behandlung, die die eigenen Naturwimpern der Kundin nach oben biegt, ohne Extensions, meist kombiniert mit einer Wimpernfärbung, damit sie dunkler wirken. Das Ergebnis ist weich und natürlich. Die Wimpernstylistin arbeitet dabei jedoch mit Chemikalien direkt neben dem Auge, die unmittelbar auf die Naturwimper wirken, deshalb muss jeder Teil der Behandlung gut verstanden sein.",
    "Dieser Artikel folgt der Lektion „Lash lift and tint: understand them for a beautiful, safe curl“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie die Fragen beantworten, die Kundinnen am häufigsten stellen: wie lange ein Wimpernlifting hält, ob es den Wimpern schadet, für wen es passt und warum vor dem Färben ein Allergietest nötig ist. Einwirkzeiten nennt der Artikel nicht, denn die gehören zum Produkt, das Sie verwenden.",
  ],
  sections: [
    {
      id: "wie-es-wirkt",
      title: "Was ein Wimpernlifting ist und wie es wirkt",
      blocks: [
        { p: "Anders als Extensions arbeitet ein Wimpernlifting an der Naturwimper selbst. Vereinfacht besteht es aus drei Teilen:" },
        {
          ol: [
            "Die Wimpern werden gerade nach oben auf ein kleines **Silikonpad** gekämmt, das auf dem Lid befestigt ist.",
            "**Die erste Lotion** macht die innere Struktur der Wimper weich, damit sie die neue Form des Pads annimmt.",
            "**Die zweite Lotion** fixiert diese Form.",
          ],
        },
        { p: "Vom Pad gelöst, behalten die Wimpern ihren Schwung. Weil die Lotionen auf die Struktur der Wimper wirken, zeigt sich jeder Fehler bei Zeit oder Padgröße an den Naturwimpern der Kundin." },
        { img: { src: img("mi-that-chai-len-khuon-silicone-khi-uon-mi"), alt: "Nahaufnahme eines geschlossenen Auges, die Naturwimpern gerade nach oben auf ein rosa Silikonpad am Lid gekämmt, ein weißes Pad deckt die unteren Wimpern ab", caption: "Naturwimpern auf dem Silikonpad: Sie nehmen genau die Rundung des Pads an." } },
        { img: { src: img("ket-qua-uon-mi-lash-lift-mi-cong-tu-nhien"), alt: "Porträt einer blonden Kundin mit offenen Augen, die geradeaus schaut, ihre Naturwimpern nach Lifting und Färben nach oben geschwungen und dunkler", caption: "Nach Lifting und Färben: Naturwimpern mit Schwung und dunkler, ganz ohne Extensions." } },
        { p: "Jeden Schritt, vom Befestigen des Pads bis zum Lösen der Wimpern, zeigt die [Wimpernlifting Anleitung](lesson:lash-lift)." },
      ],
    },
    {
      id: "fuer-wen",
      title: "Für wen ein Wimpernlifting passt und wann Sie es nicht machen",
      blocks: [
        { p: "Ein Wimpernlifting passt meist zu Kundinnen mit eher langen Naturwimpern, die gerade oder nach unten wachsen, zu Kundinnen, die keine Extensions möchten, und zu Kundinnen, die wenig Aufwand wollen. Sehr kurze Wimpern lassen sich schwer schön formen; das sollten Sie vorher sagen." },
        { p: "Trägt eine Kundin Extensions, werden diese zuerst entfernt, wie im Artikel [Wimpernverlängerung auffüllen](lesson:mi-dam-thao-hieu-dung) beschrieben. Wimpern, an denen noch Extensions sitzen, werden nie geliftet." },
        { h3: "Wann Sie nicht behandeln" },
        {
          ul: [
            "Die Augen sind rot, entzündet oder tränen.",
            "Die Kundin hatte vor Kurzem eine Augen-OP.",
            "Die Haut rund um die Augen ist gereizt.",
            "Die Kundin hat schon einmal auf Lifting- oder Färbeprodukte reagiert.",
          ],
        },
        { p: "Die vollständige Liste steht im Artikel [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam). Sind Sie unsicher, behandeln Sie nicht und raten der Kundin, ärztlichen Rat einzuholen." },
      ],
    },
    {
      id: "pads-einwirkzeit",
      title: "Silikonpads wählen und die Einwirkzeit beim Wimpernlifting",
      blocks: [
        { p: "Das Pad wird nach zwei Dingen gewählt: der Länge der Wimpern und dem Schwung, den sich die Kundin wünscht." },
        {
          table: {
            head: ["Situation", "Pad"],
            rows: [
              ["Kurze Wimpern", "Kleines Pad"],
              ["Lange Wimpern", "Größeres Pad"],
              ["Gleiche Wimpernlänge, starker Schwung gewünscht", "Etwas kleiner"],
              ["Gleiche Wimpernlänge, sanftes Lifting gewünscht", "Etwas größer"],
            ],
          },
        },
        { img: { src: img("ba-co-khuon-silicone-uon-mi-nho-vua-lon"), alt: "Drei zartrosa, sichelförmige Silikonpads für das Wimpernlifting nebeneinander auf rosa Grund, von einem schmalen kleinen bis zu einem dicken großen", caption: "Silikonpads gibt es in mehreren Größen. Welche Größe zu welcher Wimpernlänge passt, steht in der Tabelle des Herstellers." } },
        { p: "Ein Pad, das für die Wimpern zu klein ist, rollt sie zu einem engen Bogen. Ein zu großes hebt sie kaum an, und der Unterschied ist kaum zu sehen." },
        { h3: "Wo das Pad sitzt, zählt so viel wie seine Größe" },
        { p: "Das Pad muss direkt am Wimpernkranz anliegen. Sitzt es zu weit vom Wimpernkranz entfernt, wird der Wimpernansatz nicht angehoben, die Wimper knickt in der Mitte und sieht sehr seltsam aus." },
        { h3: "Wie lange jede Lotion einwirkt" },
        { p: "Eine Zahl für alle gibt es nicht. Die Zeit hängt vom Wimperntyp und vom Produkt ab, und jeder Hersteller hat seine eigene Zeittabelle. Sehen Sie sich die Wimpern der Kundin genau an, bevor Sie wählen." },
        {
          table: {
            head: ["Wimperntyp", "Einwirkzeit"],
            rows: [
              ["Feine Wimpern", "Meist kürzer"],
              ["Normale Wimpern", "Nach der Tabelle des Herstellers"],
              ["Dicke, kräftige Wimpern", "Länger"],
            ],
          },
        },
      ],
    },
    {
      id: "schadet-es",
      title: "Schadet ein Wimpernlifting den Wimpern? Warum Wimpern kraus werden und brechen",
      blocks: [
        { p: "Das kommt oft vor: Die Kundin wünscht sich einen starken Schwung, also lässt die Wimpernstylistin die Lotion „sicherheitshalber“ ein paar Minuten länger einwirken oder nimmt ein zu kleines Pad. Das Ergebnis sind überdrehte Wimpern, kraus, trocken, spröde, manche quer abgebrochen." },
        { img: { src: img("loi-uon-mi-qua-gio-mi-xoan-xu-va-gay"), alt: "Nahaufnahme eines geschlossenen Auges auf weißem Pad mit krausen Naturwimpern, die in seltsamen Winkeln abgeknickt sind und in verschiedene Richtungen zeigen", caption: "Beispiel für zu lange Einwirkzeit oder ein zu kleines Pad: krause, trockene, schiefe Wimpern. Das lässt sich nicht sofort beheben." } },
        { p: "Die Lotion wirkt auf die Struktur der Wimper selbst, zu lange Einwirkzeit schädigt sie also. Und das lässt sich nicht gleich reparieren: Sie müssen warten, bis neue Wimpern nachwachsen. Ein erneutes Lifting zu früh, bevor sich die Wimpern erholt haben, richtet denselben Schaden an. Der Abstand zwischen zwei Liftings richtet sich nach der Anleitung des Herstellers." },
        { note: "Wünscht sich die Kundin mehr Schwung, wählen Sie beim nächsten Mal ein etwas kleineres Pad. Verlängern Sie nicht die Einwirkzeit.", kind: "tip", title: "Mehr Schwung: anderes Pad, nicht mehr Minuten" },
      ],
    },
    {
      id: "faerben-allergietest",
      title: "Wimpern färben und der Allergietest vor dem Färben",
      blocks: [
        { p: "Wimpern- und Augenbrauenfarbe ist ein eigenes Produkt. Verwenden Sie nur Farbe, die für Wimpern und Brauen bestimmt ist, genau nach Herstellerangabe angemischt und direkt vor dem Gebrauch. **Niemals Haarfarbe an die Wimpern.** Den Farbton wählen Sie passend zu Brauen und Haaren, damit er natürlich wirkt." },
        { p: "Gefärbt werden die Wimpern meist noch auf dem Pad, nach der zweiten Lotion, wenn auch die Herstelleranleitung das so vorsieht." },
        { img: { src: img("nhuom-mi-chi-tren-soi-mi-dang-nam-tren-khuon"), alt: "Ein kleiner Pinsel in einer schwarz behandschuhten Hand trägt dunkelbraune Farbe auf Wimpern auf, die auf einem rosa Silikonpad liegen, das Auge der Kundin ist geschlossen", caption: "Die Farbe kommt nur auf die Wimpern, nie auf die Haut." } },
        { h3: "Der Allergietest" },
        { p: "Viele Farbhersteller verlangen vor dem Färben einen Allergietest, oft **48 Stunden** vor dem Termin. Tupfen Sie etwas Farbe auf die Hautstelle, die der Hersteller nennt, oft hinter dem Ohr oder in der Armbeuge, und warten Sie. Rötung, Juckreiz, Schwellung oder Brennen bedeuten: nicht färben. Wie genau getestet wird, richtet sich nach dem Produkt." },
        { img: { src: img("thu-phan-ung-thuoc-nhuom-mi-o-khuyu-tay"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen tupft mit einem Wattestäbchen etwas Farbe auf die Innenseite des Arms einer Kundin, die in einem cremefarbenen Sessel sitzt", caption: "Auf der Hautstelle testen, die der Hersteller nennt, und Datum und Ergebnis festhalten." } },
        { note: "In der EU müssen die Etiketten von Wimpernfarben nach der [Verordnung (EU) 2017/237](https://eur-lex.europa.eu/eli/reg/2017/237/oj/eng) Allergiewarnungen tragen. Lesen Sie Etikett und Anleitung bei jedem Produktwechsel neu. Anzeichen einer Allergie und das Vorgehen stehen im Artikel zu [Allergien und Chemikalien](lesson:di-ung-hoa-chat).", kind: "warn", title: "Wimpernfarbe kann Allergien auslösen" },
      ],
    },
    {
      id: "nie-ins-auge",
      title: "Die eiserne Regel: Produkt kommt nie ins Auge",
      blocks: [
        {
          ul: [
            "Die Kundin hält die Augen die ganze Zeit geschlossen.",
            "Lifting-Lotion kommt nur auf den unteren Teil der Wimpern, mit etwas Abstand zur Haut.",
            "Nicht auf die Lidhaut, denn Lotion auf der Haut reizt leicht und kann ins Auge laufen.",
            "Nicht bis in die Spitzen, denn die Spitzen sind fein und werden leicht geschädigt.",
            "Sehr wenig Lotion nehmen, damit nichts läuft.",
          ],
        },
        { note: "Gelangt Produkt ins Auge, sofort mit reichlich klarem Wasser ausspülen. Bleibt das Auge schmerzhaft, gerötet oder sieht die Kundin verschwommen, sofort ärztliche Hilfe holen.", kind: "warn", title: "Wenn Produkt ins Auge gelangt" },
      ],
    },
    {
      id: "haltbarkeit-pflege",
      title: "Wie lange ein Wimpernlifting hält und was danach zu beachten ist",
      blocks: [
        { p: "Der Schwung hält meist etwa **6–8 Wochen**, je nach Person. Der Grund ist der natürliche Wimpernzyklus, beschrieben im Artikel [Was sind Classic Wimpern](lesson:mi-classic-hieu-dung): Alte Wimpern fallen aus, neue wachsen gerade nach. Das Ergebnis hält also etwa so lange wie ein Wachstumszyklus, und wenn viele neue Wimpern da sind, ist es Zeit für den nächsten Termin." },
        { p: "Nach dem Lifting hält die Kundin die Wimpern so lange trocken, wie der Hersteller empfiehlt, oft einen Tag. In dieser Zeit gilt:" },
        {
          ul: [
            "Keine Mascara.",
            "Kein Dampf.",
            "Nicht reiben.",
            "Nicht mit dem Gesicht im Kissen schlafen.",
          ],
        },
        { p: "Danach bürstet sie die Wimpern jeden Tag sanft." },
        { note: "Notieren Sie in VaraaAi in den Notizen im [Kundenprofil](lesson:khach-hang) Datum und Ergebnis des Allergietests, die Padgröße, die Zeit jeder Lotion und den Farbton. Beim nächsten Mal können Sie alles genau wiederholen oder gezielt das anpassen, was angepasst werden muss.", kind: "tip", title: "Festhalten, um es wiederholen zu können" },
        { p: "Nimmt das Studio Online-Buchungen an, führen Sie „Wimpernlifting“ und „Wimpernlifting mit Färben“ als zwei getrennte Punkte in Ihren [Leistungen](lesson:dich-vu). Bei einer Kundin, die gefärbt werden soll, machen Sie zuerst den Allergietest und buchen erst danach den [Termin](lesson:lich-hen) für das Lifting." },
        { note: "Einwirkzeiten, Padgrößen und der Allergietest richten sich immer nach der Anleitung des Produkts, das Sie verwenden. Die Vorschriften für Kosmetikprodukte und -behandlungen unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Wie lange hält ein Wimpernlifting?",
      a: "Meist etwa 6–8 Wochen, je nach Person. Naturwimpern haben einen Lebenszyklus: Die gelifteten Wimpern fallen nach und nach aus, neue wachsen gerade nach, also hält das Ergebnis ungefähr einen Wachstumszyklus. Sind viele neue Wimpern da, ist es Zeit für das nächste Lifting, aber nicht früher, als der Hersteller empfiehlt.",
    },
    {
      q: "Ist ein Wimpernlifting schädlich für die Naturwimpern?",
      a: "Die Lifting-Lotion wirkt auf die Struktur der Wimper. Geschädigt werden die Wimpern, wenn die Lotion zu lange einwirkt, das Pad zu klein ist oder zu früh wieder geliftet wird: Sie werden überdreht, kraus, trocken, spröde und brechen. Das lässt sich nicht sofort beheben, man muss auf neue Wimpern warten. Wer sich an die Zeiten des Herstellers hält und die passende Padgröße wählt, vermeidet das.",
    },
    {
      q: "Geht ein Wimpernlifting auch bei kurzen Wimpern?",
      a: "Sehr kurze Wimpern lassen sich schwer schön formen, und die Wimpernstylistin sollte das vorher sagen. Am besten passt ein Wimpernlifting zu eher langen Naturwimpern, die gerade oder nach unten wachsen. Kurze Wimpern bekommen nach der Tabelle des Herstellers ein kleines Pad.",
    },
    {
      q: "Kann man ein Wimpernlifting machen, wenn man Extensions trägt?",
      a: "Nein. Bei einer Kundin mit Extensions werden diese zuerst entfernt, danach wird an den Naturwimpern geliftet. Wimpern, an denen noch Extensions sitzen, werden nie geliftet.",
    },
    {
      q: "Warum braucht man vor dem Wimpernfärben einen Allergietest?",
      a: "Wimpernfarbe kann allergische Reaktionen auslösen, und viele Hersteller verlangen vorher einen Test, oft 48 Stunden vor dem Termin, auf der Hautstelle, die sie nennen, etwa hinter dem Ohr oder in der Armbeuge. Rötung, Juckreiz, Schwellung oder Brennen bedeuten: nicht färben. Datum und Ergebnis des Tests werden in der Kundenakte festgehalten.",
    },
    {
      q: "Was sollte man nach einem Wimpernlifting vermeiden?",
      a: "Die Wimpern so lange trocken halten, wie der Hersteller empfiehlt, oft einen Tag. In dieser Zeit keine Mascara, kein Dampf, nicht reiben und nicht mit dem Gesicht im Kissen schlafen. Danach die Wimpern jeden Tag sanft bürsten.",
    },
  ],
  related: ["lash-lift", "mi-dam-thao-hieu-dung", "di-ung-hoa-chat", "khi-nao-khong-lam"],
};

export default article;
