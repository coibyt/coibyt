import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-mai/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "curtain-bangs-schneiden-anleitung",
  lesson: "cat-mai",
  category: "hair",
  title: "Curtain Bangs schneiden: Anleitung in 10 Schritten für Mittelscheitel-Pony und Gesichtsumrahmung",
  metaTitle: "Curtain Bangs schneiden: 10 Schritte, ohne zu kurz zu werden",
  metaDescription:
    "Curtain Bangs schneiden Schritt für Schritt: Dreieck abteilen, langer erster Schnitt, zwei diagonale Hälften, Gesichtsumrahmung, föhnen und trocken verfeinern.",
  keyword: "Curtain Bangs schneiden",
  keywords: [
    "Curtain Bangs Anleitung",
    "Curtain Bangs nachschneiden",
    "gesichtsumrahmende Strähnen schneiden",
    "Curtain Bangs stylen",
    "Pony schneiden für Anfänger",
    "Pony abteilen Dreieck",
  ],
  excerpt: "Zehn Schritte zu Curtain Bangs mit Mittelscheitel bei langem Haar: ein bewusst langer Schnitt am feuchten Haar, die Diagonalen, das Föhnen und erst dann die vereinbarte Länge am trockenen Haar.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("kiem-tra-hai-ben-mai-bay-co-can-khong"),
    alt: "Eine Friseurin hinter einer Frau mit langem blondem Haar hält die beiden Enden ihrer Curtain Bangs auf Höhe der Wangenknochen, um die Länge beider Seiten zu vergleichen",
  },
  takeaways: [
    "Setzen Sie den ersten Schnitt **bewusst lang**, auf Höhe der Nasenspitze. Feuchtes Haar springt beim Trocknen hoch, also noch nicht auf die vereinbarte Länge schneiden.",
    "Kämmen Sie den Pony **ohne Zug** nach unten, die Finger stützen ihn nur leicht.",
    "Jede Hälfte der Curtain Bangs wird **diagonal** von der Stirnmitte zum Wangenknochen geschnitten. Die gesichtsumrahmenden Partien setzen diese Diagonale fort.",
    "Zuerst den Pony föhnen, dann die Länge am trockenen Haar verfeinern, jeweils ein paar Millimeter.",
    "Augen geschlossen beim Schneiden ums Gesicht. Die Scherenspitzen zeigen zur Seite, nach unten oder nach außen, nie auf die Augen.",
  ],
  intro: [
    "Wer Curtain Bangs schneiden lernt, lernt zwei Schnitte, nicht einen: den ersten am feuchten Haar, bewusst lang gehalten, und den zweiten nach dem Föhnen, der den Pony auf die mit der Kundin vereinbarte Länge bringt. Dazwischen liegen die Diagonalen, die Curtain Bangs ihre Form geben: in der Stirnmitte am kürzesten, nach außen zu beiden Wangenknochen länger.",
    "Der Artikel folgt der Lektion „Curtain fringe and face framing: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, geschnitten an einer Kundin mit langem Haar; das Video ist auf Englisch kommentiert. Mit den zehn Schritten schneiden Sie einen mittig gescheitelten Pony mit gesichtsumrahmenden Partien, die nahtlos an ihn anschließen. Wenn Sie noch überlegen, welcher Pony zu einer Kundin passt, oder verstehen möchten, warum Ponys so oft kürzer werden als geplant, lesen Sie den Theorieartikel [Pony Arten](lesson:cat-mai-hieu-dung).",
  ],
  sections: [
    {
      id: "form-und-zwei-schnitte",
      title: "Curtain Bangs mit Mittelscheitel: die Zielform und die Regel der zwei Schnitte",
      blocks: [
        { p: "Bevor Sie zur Schere greifen, stellen Sie sich das Ergebnis vor. Der Pony teilt sich genau in der Mitte. Sein kürzester Punkt liegt in der Stirnmitte, meist an den Augenbrauen oder knapp darunter. Von dort wird das Haar entlang einer Diagonale bis zu den Wangenknochen länger und geht dann in die gesichtsumrahmenden Partien bis zum Kinn oder Schlüsselbein über. Das lange Haar dahinter verändert sich kaum." },
        {
          table: {
            head: ["Schnitt", "Das Haar", "Wie weit"],
            rows: [
              ["Erster Schnitt", "Leicht feucht", "Bis zur Nasenspitze; nur eine vorläufige Länge"],
              ["Diagonalen beider Hälften", "Leicht feucht", "Von der Stirnmitte nach außen bis zum Wangenknochen"],
              ["Verfeinern nach dem Föhnen", "Trocken", "Schrittweise bis zur vereinbarten Länge, jeweils ein paar Millimeter"],
            ],
          },
        },
        { p: "Der Grund für diese Reihenfolge ist einfach: Feuchtes Haar springt beim Trocknen hoch. Wer zuerst lang schneidet und trocken verfeinert, schneidet nie zu kurz." },
        { note: "Die Methoden für den Ponyschnitt unterscheiden sich zwischen Schulen und Ländern. Die Lektion ist eine Lernhilfe, keine Berufszulassung.", kind: "info", title: "Bevor Sie beginnen" },
      ],
    },
    {
      id: "drei-typische-fehler",
      title: "Drei typische Fehler beim Curtain Bangs schneiden",
      blocks: [
        {
          table: {
            head: ["Fehler", "Was passiert", "So vermeiden Sie ihn"],
            rows: [
              ["Pony straff ziehen und dann schneiden", "Nach dem Loslassen springt er kürzer hoch als gewünscht", "Ohne Zug nach unten kämmen, die Finger stützen nur leicht"],
              ["Schneiden, während die Kundin den Kopf neigt oder aufs Handy schaut", "Sitzt sie wieder gerade, ist der Pony ungleich", "Nur bei geradem Kopf und Blick nach vorn schneiden und vergleichen"],
              ["Zu weit zu den Schläfen hin Haar nehmen", "Der Pony bedeckt das ganze Gesicht, wirkt schwer und ist kaum zu korrigieren", "Die Ecken des Dreiecks enden an den Stirnecken, über den äußeren Brauen"],
            ],
          },
        },
        { p: "Der dritte Fehler ist am schwersten zu korrigieren. Deshalb nehmen Sie beim Abteilen immer zuerst weniger Haar." },
      ],
    },
    {
      id: "an-die-kundin-anpassen",
      title: "Den Pony an die Kundin anpassen: dicht oder fransig, Brille, Wirbel",
      blocks: [
        { p: "Die zehn Schritte bleiben gleich, aber ein paar kleine Entscheidungen hängen davon ab, wer im Stuhl sitzt." },
        {
          ul: [
            "**Sie möchte einen dichten Pony.** Setzen Sie die Spitze des Dreiecks etwas weiter nach hinten, um mehr Haar zu nehmen.",
            "**Sie möchte einen leichten, fransigen Pony.** Nehmen Sie ein flacheres Dreieck mit weniger Haar. Reicht es nicht, ergänzen Sie eine dünne Lage von hinten.",
            "**Sie trägt eine Brille.** Der Pony sollte etwas über dem Rahmen enden, damit die Brille ihn nicht nach oben schiebt.",
            "**Sie hat einen Wirbel am Stirnansatz.** Sagen Sie es ihr vorher und lassen Sie den Pony auf der Wirbelseite länger.",
            "**Sie bindet ihr Haar oft zusammen.** Nehmen Sie für die Gesichtsumrahmung nur dünne Partien. Nehmen Sie zu viel, hängt beim Zusammenbinden an den Seiten eine ganze Bahn kurzer Haare herunter.",
          ],
        },
        { note: "Geschnittenes Haar lässt sich nicht wieder ansetzen, nicht genommenes Haar können Sie jederzeit dazunehmen. Schwanken Sie zwischen zwei Mengen, wählen Sie die kleinere.", kind: "tip", title: "Zuerst weniger nehmen" },
      ],
    },
    {
      id: "stylen-und-beratung",
      title: "Curtain Bangs stylen und was Sie der Kundin mitgeben",
      blocks: [
        { p: "Curtain Bangs bekommen ihre Form erst durch richtiges Föhnen, deshalb ist der Rat genauso wichtig wie der Schnitt. Zu Hause föhnt die Kundin genau wie in Schritt 7: den Pony zuerst, solange er noch nass ist, Föhndüse nach unten, nach links und dann nach rechts bürsten, danach die beiden Hälften mit der Rundbürste zur Seite drehen. Lassen Sie die Kundin den Föhn halten und es gleich im Stuhl einmal selbst versuchen. Für den Rest des Kopfes lesen Sie [Föhnen mit Rundbürste](lesson:say-tao-kieu)." },
        {
          ul: [
            "Je länger Curtain Bangs werden, desto leichter lebt es sich mit ihnen. Möchte sie den Pony herauswachsen lassen, geht das; er verschmilzt mit dem Haar ums Gesicht.",
            "Planen Sie nach einigen Wochen einen Termin zum Ponynachschneiden ein.",
          ],
        },
      ],
    },
    {
      id: "sicherheit-und-hygiene",
      title: "Sicherheit an den Augen und Hygiene der Werkzeuge",
      blocks: [
        {
          ul: [
            "Die Kundin hält die Augen geschlossen, sobald die Schere in der Nähe ihres Gesichts ist. Geschlossene Augen halten auch geschnittene Haare fern.",
            "Die Scherenspitzen zeigen zur Seite, nach unten oder nach außen, nie auf die Augen. Beim Point Cut liegen Ihre Finger zwischen Schere und Gesicht.",
            "Pinseln Sie geschnittene Haare mit einem weichen Pinsel aus dem Gesicht, bevor sie die Augen öffnet.",
            "Nackenpapier ist nur für den einmaligen Gebrauch. Kämme, Scheren und Clips werden nach jeder Kundin gereinigt und desinfiziert, wie im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu) beschrieben.",
          ],
        },
        { note: "Hygienevorschriften und die Regeln für die Berufsausübung unterscheiden sich von Land zu Land. Erkundigen Sie sich, was dort gilt, wo Sie arbeiten, etwa beim örtlichen Gesundheitsamt.", kind: "warn", title: "Regeln sind unterschiedlich" },
      ],
    },
    {
      id: "ponynachschneiden-buchen",
      title: "Den Pony notieren und Ponynachschneiden online buchbar machen",
      blocks: [
        { p: "Der Pony bringt Kundinnen zwischen zwei Haarschnitten am häufigsten zurück in den Salon. Notieren Sie in VaraaAi in den Notizen der [Kundenkartei](lesson:khach-hang), wie lang der Pony ist und auf welcher Seite der Wirbel sitzt. Sie können auch [eine kurze Leistung anlegen](lesson:dich-vu), etwa „Pony nachschneiden“, damit Kundinnen ihren [Termin](lesson:lich-hen) ein paar Wochen später selbst buchen, ohne vorher schreiben zu müssen." },
      ],
    },
  ],
  howTo: {
    title: "Curtain Bangs mit Mittelscheitel schneiden: die Schritte",
    id: "curtain-bangs-schritte",
    after: "form-und-zwei-schnitte",
    lead: "Zehn Schritte in der Reihenfolge des Videos, geschnitten an einer Kundin mit langem Haar.",
    supplies: [
      "Haarschneideschere, Stielkamm und Clips, gereinigt und desinfiziert",
      "Nackenpapier zum einmaligen Gebrauch und Umhang",
      "Sprühflasche, um den Pony leicht anzufeuchten",
      "Föhn und kleine Rundbürste",
      "Weicher Pinsel für Haare im Gesicht",
    ],
    steps: [
      {
        name: "Vorbereiten",
        text: "Waschen Sie sich die Hände. Kämme, Scheren und Clips sind seit der letzten Kundin gereinigt und desinfiziert. Legen Sie der Kundin ein frisches Nackenpapier um den Hals und schließen Sie dann den Umhang.",
        image: { src: img("quan-giay-co-truoc-khi-cat-mai"), alt: "Eine Friseurin legt einer Frau vor dem Schnitt ein weißes Nackenpapier um den Hals und schließt darüber einen schwarzen Umhang" },
      },
      {
        name: "Am trockenen Haar beraten und Wirbel suchen",
        text: "Legen Sie das Haar mit den Fingern auf die Stirn, damit die Kundin sieht, wo der Pony enden wird. Bei Curtain Bangs liegt der kürzeste Punkt meist an den Brauen oder knapp darunter. Fragen Sie, ob sie jeden Morgen föhnen kann, ob sie eine Brille trägt und ob sie ihr Haar oft zusammenbindet. Heben Sie dann das Haar an, um einen Wirbel am Stirnansatz zu finden, und sagen Sie es ihr vor dem Schnitt, falls einer da ist.",
        image: { src: img("chi-cho-mai-dung-tren-tran-khach"), alt: "Eine Friseurin neben der Kundin legt das trockene vordere Haar mit beiden Händen auf ihre Stirn, um zu zeigen, wo der Pony enden wird", caption: "Die Länge am trockenen Haar direkt im Gesicht der Kundin zeigen." },
      },
      {
        name: "Das Dreieck abteilen",
        text: "Feuchten Sie das Haar leicht an und kämmen Sie es glatt. Setzen Sie die Spitze des Stielkamms an der Stirnecke an, knapp über dem äußeren Ende der Augenbraue, und ziehen Sie eine Diagonale bis zur Spitze des Dreiecks oben auf dem Kopf, dann genauso auf der anderen Seite. Kämmen Sie das Haar im Dreieck gerade nach unten übers Gesicht, den Rest nach hinten, und stecken Sie ihn fest. Von vorn gesehen müssen beide Seiten des Dreiecks gleich sein. Nehmen Sie zuerst weniger Haar; dazunehmen können Sie immer.",
        image: { src: img("chia-tam-giac-toc-mai-bang-luoc-duoi-nhon"), alt: "Das feuchte Haar der dreieckigen Partie ist gerade nach unten übers Gesicht der Kundin gekämmt, die Friseurin hält einen schwarzen Kamm, das Seitenhaar ist nach hinten gesteckt" },
      },
      {
        name: "Den ersten Schnitt bewusst lang setzen",
        text: "Bitten Sie die Kundin, die Augen zu schließen und den Kopf gerade zu halten. Kämmen Sie den Pony ohne Zug gerade in die Gesichtsmitte nach unten. Stützen Sie das Haar mit Zeige- und Mittelfinger leicht auf Höhe der Nasenspitze und schneiden Sie knapp darunter waagerecht, die Klingen parallel zu den Fingern, die Spitzen zur Seite. Das ist nur eine vorläufige Länge, denn das Haar ist feucht und springt beim Trocknen hoch.",
        image: { src: img("duong-cat-mai-dau-tien-ngang-dau-mui"), alt: "Eine Kundin mit geschlossenen Augen, der feuchte Pony gerade in die Gesichtsmitte gekämmt, die Friseurin stützt ihn mit zwei Fingern und hält die Schere waagerecht auf Nasenhöhe", caption: "Der erste Schnitt endet an der Nasenspitze, die Schere waagerecht, die Spitzen zur Seite." },
      },
      {
        name: "Die beiden Hälften diagonal schneiden",
        text: "Scheiteln Sie den Pony genau in der Mitte. Kämmen Sie eine Hälfte neben dem Gesicht nach unten und legen Sie zwei Finger diagonal von der Stirnmitte hinunter zum Wangenknochen. Schneiden Sie an der Außenkante Ihrer Finger entlang, die Klingen parallel zu ihnen, tief unten und weg von den Augen der Kundin. Die andere Hälfte schneiden Sie im genau gleichen Winkel und vergleichen sie mit der ersten.",
        image: { src: img("cat-cheo-nua-mai-bay-tu-giua-tran-ra-go-ma"), alt: "Eine Kundin mit geschlossenen Augen, eine Hälfte des feuchten Ponys neben dem Gesicht nach unten gekämmt, die Friseurin legt die Finger diagonal von der Stirn zum Wangenknochen und schneidet darunter", caption: "Die Finger auf der Diagonale, die Schere folgt ihnen tief unten, weg von den Augen." },
      },
      {
        name: "Die gesichtsumrahmenden Partien schneiden",
        text: "Lösen Sie die seitlichen Clips. Nehmen Sie vor dem Ohr eine dünne Partie und kämmen Sie sie nach vorn übers Gesicht. Legen Sie die Finger auf eine Diagonale, die die Ponylinie wie vereinbart bis zum Kinn oder Schlüsselbein fortsetzt, und schneiden Sie unter den Fingern, die Scherenspitzen nach unten, weg vom Gesicht. Die andere Seite genauso. Nehmen Sie nur dünne Partien, damit das lange Haar dahinter seine Fülle behält.",
        image: { src: img("tia-toc-om-quanh-mat-noi-tiep-mai-bay"), alt: "Eine Frau mit geschlossenen Augen, die Friseurin hinter ihr hält eine nasse Partie neben dem Gesicht diagonal auf Kinnhöhe und setzt die Schere unter den Fingern an" },
      },
      {
        name: "Zuerst den Pony föhnen",
        text: "Der Pony trocknet am schnellsten, deshalb wird er zuerst geföhnt. Richten Sie die Föhndüse entlang des Haares nach unten. Bürsten Sie den Pony nach links und föhnen Sie, dann nach rechts, ein paarmal hintereinander, damit der Ansatz flach liegt, auch über einem Wirbel. Heben Sie danach mit einer kleinen Rundbürste den Ansatz leicht an und drehen Sie die beiden Hälften zur Seite, vom Gesicht weg.",
        image: { src: img("say-mai-bay-bang-luoc-tron-nho"), alt: "Eine Friseurin föhnt den Pony einer Kundin mit einer kleinen Rundbürste und einem schwarzen Föhn, der nach unten zeigt, die Kundin entspannt mit geschlossenen Augen" },
      },
      {
        name: "Die Länge am trockenen Haar verfeinern",
        text: "Erst jetzt sehen Sie, wo der Pony wirklich liegt. Bitten Sie die Kundin, die Augen zu schließen, kürzen Sie jeweils ein paar Millimeter und lassen Sie los, um wieder hinzusehen. Mit Point Cut machen Sie die Spitzen weicher: Scherenspitzen nach oben, kleine Schnitte in die Spitzen, Ihre Finger zwischen Schere und Gesicht. Schneiden Sie nicht zu tief ein, sonst wird der Pony zerrupft und dünn.",
      },
      {
        name: "Die Symmetrie prüfen",
        text: "Die Kundin sitzt aufrecht, den Kopf gerade, und schaut geradeaus in den Spiegel. Halten Sie beide Seiten des Ponys und vergleichen Sie sie am selben Punkt an den Wangenknochen; kürzen Sie die längere Seite. Treten Sie einen Schritt zurück, um das ganze Gesicht zu sehen, und fragen Sie die Kundin, ob die Länge stimmt.",
      },
      {
        name: "Abschließen und notieren",
        text: "Pinseln Sie die geschnittenen Haare mit einem weichen Pinsel behutsam aus dem Gesicht, bevor sie die Augen öffnet. Zeigen Sie ihr, wie sie den Pony föhnt, und lassen Sie sie es einmal selbst versuchen. Notieren Sie in der Kundenkartei, wie lang der Pony ist und auf welcher Seite der Wirbel sitzt, und buchen Sie einen Termin zum Ponynachschneiden in einigen Wochen. Ist sie gegangen, reinigen und desinfizieren Sie Kämme, Scheren und Clips.",
      },
    ],
  },
  faq: [
    {
      q: "Schneidet man Curtain Bangs nass oder trocken?",
      a: "Beides. Der erste Schnitt und die Diagonalen entstehen am leicht feuchten Haar und bleiben bewusst lang, auf Höhe der Nasenspitze. Erst nach dem Föhnen wird der Pony schrittweise auf die vereinbarte Länge gebracht, jeweils ein paar Millimeter, weil Sie erst dann sehen, wo er wirklich liegt.",
    },
    {
      q: "Wie teilt man das Haar für Curtain Bangs ab?",
      a: "Mit einem Dreieck: die beiden unteren Ecken an den Stirnecken, knapp über den äußeren Brauen, die Spitze oben auf dem Kopf. Beide Seiten müssen gleich sein. Für einen dichteren Pony setzen Sie die Spitze weiter nach hinten, für einen fransigen nehmen Sie ein flacheres Dreieck, und immer zuerst weniger Haar.",
    },
    {
      q: "Wie lang sollten Curtain Bangs sein?",
      a: "Der kürzeste Punkt in der Mitte liegt meist an den Brauen oder knapp darunter, danach wird der Pony bis zu den Wangenknochen länger. Trägt die Kundin eine Brille, sollte der Pony etwas über dem Rahmen enden, damit die Brille ihn nicht hochschiebt. Die Länge wird am trockenen Haar vereinbart, indem Sie es auf ihre Stirn legen.",
    },
    {
      q: "Warum sind meine Curtain Bangs auf beiden Seiten ungleich?",
      a: "Meist, weil geschnitten oder verglichen wurde, während die Kundin den Kopf neigte oder nach unten schaute. Lassen Sie sie aufrecht sitzen und geradeaus in den Spiegel schauen, halten Sie beide Seiten des Ponys und vergleichen Sie sie am selben Punkt an den Wangenknochen. Kürzen Sie die längere Seite.",
    },
    {
      q: "Wie stylt man Curtain Bangs, damit sie sich schön zur Seite legen?",
      a: "Föhnen Sie den Pony zuerst, solange das Haar noch nass ist, mit der Föhndüse nach unten. Bürsten Sie ihn ein paarmal nach links und nach rechts, damit der Ansatz flach liegt, heben Sie dann den Ansatz mit einer kleinen Rundbürste leicht an und drehen Sie die beiden Hälften zur Seite, vom Gesicht weg.",
    },
    {
      q: "Müssen Curtain Bangs beim Herauswachsen nachgeschnitten werden?",
      a: "Nicht unbedingt. Je länger Curtain Bangs werden, desto mehr verschmelzen sie mit dem Haar ums Gesicht, die Kundin kann sie also wachsen lassen. Wer die ursprüngliche Länge behalten möchte, bucht nach einigen Wochen einen Termin zum Nachschneiden.",
    },
  ],
  related: ["cat-mai-hieu-dung", "cat-nu-tang", "say-tao-kieu", "toc-tu-van-chia-vung"],
};

export default article;
