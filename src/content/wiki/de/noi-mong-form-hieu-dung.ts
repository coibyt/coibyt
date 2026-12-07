import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "nagelschablonen-gelnaegel-papier-metall",
  lesson: "noi-mong-form-hieu-dung",
  category: "nail",
  title: "Nagelschablonen für Gelnägel: Papier oder Metall, wie sie sitzen müssen und warum Verlängerungen brechen",
  metaTitle: "Nagelschablonen für Gelnägel: Papier, Metall, Sitz, Fehler",
  metaDescription:
    "Nagelschablonen für Gelnägel erklärt: Papier- oder Metallschablone, warum sie eng und gerade sitzen muss, die richtige Länge, der Aufbau, Bruch und Auffüllen.",
  keyword: "Nagelschablonen für Gelnägel",
  keywords: ["Papierschablone oder Metallschablone", "Gelnägel brechen ab", "Nägel biegen sich nach oben", "Nagelverlängerung wie lang", "sind Gelnägel stabil"],
  excerpt: "Bei der Schablonenmodellage entsteht die Verlängerung aus Aufbaugel auf einer vorübergehenden Form. Wie die Schablone die Nagelform bestimmt und welche Fehler Verlängerungen brechen lassen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("bo-mong-noi-form-dang-hanh-nhan-hoan-thien"),
    alt: "Die Hände einer Kundin liegen übereinander auf einem Kissen, zehn mandelförmige Verlängerungen in glänzendem Milchrosa",
  },
  takeaways: [
    "Eine Schablone ist nur eine **vorübergehende Form** unter der freien Nagelkante. Das Gel folgt der Schablone: Wie sie sitzt, so wird der Nagel.",
    "Die Schablone muss **eng unter der freien Nagelkante anliegen** und die Linie des Naturnagels fortsetzen. Bleibt ein Spalt, läuft Gel darunter, und die Verlängerung wird schwach und löst sich.",
    "Eine nach unten, nach oben oder zur Seite geneigte Schablone baut den Fehler in die ganze Struktur ein. Feilen kann das danach kaum noch retten.",
    "Je länger die Verlängerung, desto mehr Kraft wirkt auf die Stresszone. Für die erste Modellage eine **mittlere Länge** wählen.",
    "Verlängerungen, die nach wenigen Tagen quer durchbrechen, haben meist **keinen Apex**. Aufgefüllt wird üblicherweise alle 3–4 Wochen.",
  ],
  intro: [
    "Wie Sie Nagelschablonen für Gelnägel auswählen und anlegen, entscheidet darüber, ob eine Modellage aus demselben Gel bis zum Auffüllen hält oder nach ein paar Tagen bricht. Bei der Verlängerung mit Schablone wird der Nagel mit Aufbaugel über den Naturnagel hinaus verlängert, aufgebaut auf einer Form, die unter der freien Nagelkante sitzt. Gut gemacht wirkt das elegant. Falsch gemacht bricht der Nagel, löst sich oder biegt sich wie eine Skischanze nach oben, und viele dieser Fehler beginnen bei der Schablone selbst.",
    "Dieser Artikel folgt der Lektion „Extensions on forms: understand them so long nails don't break“ aus dem Nagelkurs der VaraaAi Academy. Danach wissen Sie, wie Sie eine Schablone auswählen, wie Sie sie prüfen, bevor das Gel daraufkommt, wie Sie eine Kundin zur Länge beraten und wie Sie an einer gebrochenen Verlängerung ablesen, warum sie gebrochen ist.",
  ],
  sections: [
    {
      id: "papier-und-metallschablonen",
      title: "Was Nagelschablonen sind: Papier- und Metallschablonen",
      blocks: [
        { p: "Eine Schablone ist eine vorübergehende Form. Die Nageldesignerin baut das Gel darauf auf, härtet es aus und nimmt die Schablone danach ab, sodass der lange Nagel von selbst trägt. Gebräuchlich sind zwei Arten: Papierschablonen und Metallschablonen." },
        { img: { src: img("form-giay-va-form-kim-loai-noi-mong"), alt: "Material für Verlängerungen auf einem cremefarbenen Handtuch: ein Stapel gelber Papierschablonen, drei Metallschablonen, Schere, Feile, Pinsel, ein Tiegel rosa Gel und eine Lampe", caption: "Gelbe Papierschablonen und Metallschablonen nebeneinander, dazu das Material für einen Verlängerungstermin." } },
        {
          table: {
            head: ["Vergleich", "Papierschablonen", "Metallschablonen"],
            rows: [
              ["Verwendung", "Selbstklebend, einmal benutzt und weggeworfen", "Nach Reinigung und Desinfektion wie jedes andere Instrument wiederverwendet"],
              ["Eigenschaften", "Weich, leicht an jeden Nagel anzupassen, für jede Kundin neu", "Formstabil, hält eine gerade Linie sehr gut"],
              ["Worauf achten", "Die Rundung nachschneiden, wenn sie nicht an die Nagelkante passt", "Die richtige Größe wählen und nach jeder Kundin aufbereiten"],
            ],
          },
        },
        { p: "Keine der beiden ist eindeutig besser. Entscheidend ist, dass die Schablone eng unter der freien Nagelkante der Kundin sitzt, die vor Ihnen sitzt. Das Gel auf der Schablone ist Aufbaugel; wenn Sie damit noch wenig Erfahrung haben, lesen Sie zuerst [Was ist BIAB](lesson:builder-gel-hieu-dung)." },
      ],
    },
    {
      id: "eng-und-gerade",
      title: "Warum die Schablone eng anliegen und gerade sitzen muss",
      blocks: [
        { p: "Die Schablone soll die Linie des Naturnagels fortsetzen. Von der Seite gesehen verläuft sie gerade aus der freien Nagelkante heraus, als wäre der Naturnagel einfach länger gewachsen. Von oben und von der Spitze gesehen liegt sie in einer Linie mit dem Finger und neigt sich weder nach links noch nach rechts. Das Gel folgt nur der Schablone." },
        { img: { src: img("form-noi-mong-khit-duoi-dau-mong"), alt: "Ein Finger von der Seite mit einer dünnen Metallschablone, die eng unter die freie Nagelkante geschoben ist und gerade nach vorn verläuft", caption: "Richtig angelegt: eng unter der freien Nagelkante, als Fortsetzung der Linie des Naturnagels." } },
        { h3: "Ein Spalt zwischen Nagelkante und Schablone" },
        { p: "Das passiert Einsteigerinnen oft: Die Schablone wird in Eile angelegt, und zwischen freier Nagelkante und Schablone bleibt ein kleiner Spalt. Gel läuft hinein und sammelt sich unter der Nagelkante. Nach dem Abnehmen der Schablone sitzt unter dem Nagel ein Gelwulst, den die Kundin spürt und in dem sich Schmutz fängt. Die Verlängerung ist nicht mit dem Naturnagel verbunden, also schwach, und sie löst sich leicht. Schieben Sie die Schablone heran, bis sie eng anliegt, und schneiden Sie ihre Rundung bei Bedarf für jede Kundin passend zu." },
        { h3: "Eine geneigte oder schiefe Schablone" },
        {
          table: {
            head: ["Schablone liegt", "So sieht die Verlängerung aus"],
            rows: [
              ["Nach unten geneigt", "Der Nagel krümmt sich nach unten wie eine Kralle"],
              ["Nach oben geneigt", "Der Nagel biegt sich nach oben wie eine Skischanze"],
              ["Zur Seite gedreht", "Der Nagel steht schief, die Seitenwälle laufen nicht parallel"],
            ],
          },
        },
        { img: { src: img("loi-form-chuc-xuong-ho-duoi-dau-mong"), alt: "Ein Finger von der Seite, eine Metallschablone ist von der Nagellinie aus nach unten geneigt, unter der freien Nagelkante klafft ein Spalt", caption: "Das Bild zeigt einen Fehler: Die Schablone ist nach unten geneigt und liegt nicht eng an. Gel darauf ergibt einen Krallennagel." } },
        { img: { src: img("loi-mong-noi-cup-xuong-nhu-cai-moc"), alt: "Eine milchrosa Verlängerung von der Seite, deren Spitze sich stark nach unten krümmt wie ein Haken", caption: "Das Bild zeigt einen Fehler: ein nach unten gekrümmter Nagel, weil die Schablone beim Aufbauen nach unten geneigt war." } },
        { img: { src: img("loi-mong-noi-bi-xien-lech-mot-ben"), alt: "Die Hand einer Kundin mit einer milchrosa Verlängerung, die zur Seite abknickt und nicht in einer Linie mit dem Finger liegt", caption: "Das Bild zeigt einen Fehler: ein schiefer Nagel, weil die Schablone zur Seite gedreht war." } },
        { note: "Feilen kann diese Fehler im Nachhinein kaum retten, weil der Fehler in der ganzen Struktur des Nagels steckt. Bevor das Gel daraufkommt, sehen Sie sich den Finger aus drei Richtungen an: von der Seite, von oben und von der Spitze. Das dauert ein paar Sekunden.", kind: "tip", title: "Die Schablone aus drei Richtungen prüfen" },
      ],
    },
    {
      id: "laenge-der-verlaengerung",
      title: "Wie lang darf eine Nagelverlängerung sein, und welche Nägel man nicht verlängert",
      blocks: [
        { p: "Stellen Sie sich die Verlängerung als Hebel vor. Je länger sie ist, desto mehr Kraft wirkt auf die Stresszone, jedes Mal, wenn die Spitze irgendwo anstößt. Die Stresszone ist die Stelle, an der der Naturnagel das Nagelbett verlässt." },
        {
          ul: [
            "Die Länge muss zum Naturnagel passen. Ist der Naturnagel kurz und dünn, machen Sie die Verlängerung nicht zu lang.",
            "Fragen Sie die Kundin, was sie beruflich und im Alltag tut. Wer den ganzen Tag tippt oder mit den Händen arbeitet, hat mit einer mittleren Länge deutlich länger Freude.",
            "Für die erste Modellage wählen Sie eine mittlere Länge.",
          ],
        },
        { p: "Wer bei der Länge ehrlich berät, gewinnt das Vertrauen der Kundin." },
        { p: "Nicht jeder Nagel sollte verlängert werden. Ein abgekauter Nagel fast ohne freie Nagelkante bietet der Schablone kaum Auflage, und die Verlängerung muss nahezu alles allein tragen. Ein Nagel mit Problemen, etwa wenn er sich vom Nagelbett löst, verfärbt ist oder die Haut ringsum gerötet und geschwollen ist, wird nicht behandelt; raten Sie der Kundin zum Arztbesuch. Diese Anzeichen beschreibt die Lektion [Wann Sie nicht behandeln](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "aufbau-verlaengerung",
      title: "Der Aufbau einer stabilen Gel-Verlängerung",
      blocks: [
        { p: "Der Aufbau ist derselbe wie bei Aufbaugel auf dem Naturnagel: dünn an der Nagelhaut, dünn an der Spitze, am dicksten am Apex über der Stresszone. Von der Spitze gesehen ist die C-Kurve auf beiden Seiten gleichmäßig, von oben gesehen laufen die Seitenwälle gerade und parallel. Bei einer Verlängerung zählt der Apex noch mehr, denn er muss den ganzen langen Teil davor tragen." },
        { img: { src: img("cau-truc-mong-noi-co-diem-apex"), alt: "Eine milchrosa Verlängerung von der Seite, deren Oberfläche sich sanft wölbt, mit dem höchsten Punkt etwa in der Mitte und einer feinen Spitze", caption: "Von der Seite: Der höchste Punkt liegt über der Stresszone, die Spitze läuft dünn aus." } },
        {
          ul: [
            "**Die Spitze** soll dünn und fein sein, aber nicht papierdünn. In der Branche vergleicht man sie oft mit der Dicke einer Bankkarte. Zu dick wirkt der Nagel plump und schwer, zu dünn splittert die Spitze leicht.",
            "**Der Übergang von Verlängerung zu Naturnagel** muss nahtlos sein, ohne fühlbare Stufe.",
          ],
        },
        { h3: "Verlängerungen, die nach wenigen Tagen quer brechen" },
        { p: "Der häufigste Bruch verläuft quer durch die Stresszone. Von der Seite betrachtet ist der Nagel flach und gleichmäßig dünn wie eine Glasscheibe, ohne Apex. Gel war genug da, nur nicht an der richtigen Stelle: Es war genau dort dünn, wo es am dicksten sein müsste. Die Lösung ist nicht, den ganzen Nagel dick aufzubauen, sondern das Gel dorthin zu setzen, wo es hingehört." },
        { img: { src: img("loi-mong-noi-phang-gay-o-vung-chiu-luc"), alt: "Eine lange, flache, gleichmäßig dünne Verlängerung von der Seite, mit einem Riss quer an der Stelle, wo der Nagel die Fingerkuppe verlässt", caption: "Das Bild zeigt einen Fehler: ein flacher Nagel ohne Apex, quer über der Stresszone gerissen." } },
      ],
    },
    {
      id: "gel-auf-der-haut",
      title: "Gel auf der Haut und weitere Sicherheitsregeln",
      blocks: [
        { p: "Bei Verlängerungen hat das Gel einen Weg mehr zur Haut: Neben der Nagelhaut und den seitlichen Ecken kann es über den Rand der Schablone auf die Fingerkuppe laufen. Nicht ausgehärtetes Gel auf der Haut ist der Weg zur Allergie, und wo Gel die Haut berührt, löst es sich sehr schnell." },
        { img: { src: img("loi-gel-tran-len-da-quanh-mong"), alt: "Nahaufnahme eines Nagels mit klarem rosa Gel, das am Nagelansatz auf die Haut übergelaufen ist und seitlich am Finger herabläuft", caption: "Das Bild zeigt einen Fehler: Gel ist rund um den Nagel auf die Haut gelaufen. Es muss vor dem Aushärten entfernt werden." } },
        {
          ul: [
            "Lassen Sie immer einen haarfeinen Abstand zwischen Gel und Haut. Kommt doch etwas auf die Haut, entfernen Sie es vor dem Aushärten.",
            "Schalten Sie beim Feilen die Staubabsaugung ein.",
            "Härten Sie die volle Zeit aus, die der Hersteller angibt. Nicht vollständig ausgehärtetes Gel ist schwach und löst eher Allergien aus.",
          ],
        },
        { note: "Nicht ausgehärtetes Gel berührt nie die Haut, weder die der Kundin noch Ihre eigene. Aushärtezeiten und Anwendung richten sich immer nach der Anleitung des Herstellers. Seit dem 1. September 2025 ist TPO in Nagelprodukten in der EU verboten; prüfen Sie Ihre Gele. Die Vorschriften für Nagelprodukte unterscheiden sich von Land zu Land.", kind: "warn", title: "Sicherheitsregeln" },
        { p: "Anzeichen einer Allergie und wie Sie vorbeugen, finden Sie in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "verlaengerung-auffuellen",
      title: "Wie oft eine Gel-Verlängerung aufgefüllt werden muss",
      blocks: [
        { p: "Während der Nagel herauswächst, wandert der Apex langsam Richtung Spitze, der Nagel wird kopflastig und bricht leicht. Üblicherweise kommt die Kundin deshalb alle 3–4 Wochen zum Auffüllen. Wird pünktlich aufgefüllt, halten Verlängerungen lange und bleiben sicher. Wartet sie zu lange, bricht der Nagel leicht und nimmt manchmal einen Teil des Naturnagels darunter mit." },
        { p: "Hier endet die Theorie. Wie die Schablone zugeschnitten und angelegt und die Verlängerung von Hand aufgebaut wird, zeigt der Praxisartikel [Nagelverlängerung mit Schablone](lesson:noi-mong-form)." },
      ],
    },
    {
      id: "leistungen-trennen",
      title: "Neumodellage und Auffüllen als getrennte Leistungen führen",
      blocks: [
        { p: "Eine Neumodellage und das Auffüllen dauern unterschiedlich lange. In VaraaAi [legen Sie zwei Leistungen an](lesson:dich-vu), eine Neumodellage und ein Auffüllen, jede mit eigener Dauer, damit der Kalender nicht zu eng wird. Beide Preise gehören in die [Preisliste](lesson:bang-gia) Ihres Studios, und Kundinnen, die regelmäßig zum Auffüllen kommen, passen gut zu einer [Treuekarte](lesson:the-khach-quen)." },
      ],
    },
  ],
  faq: [
    {
      q: "Wofür braucht man Nagelschablonen?",
      a: "Nagelschablonen sind vorübergehende Formen, die unter die freie Nagelkante gelegt werden, um den Nagel über den Naturnagel hinaus zu verlängern. Darauf wird Aufbaugel aufgebaut und ausgehärtet, danach wird die Schablone abgenommen und der lange Nagel trägt von selbst.",
    },
    {
      q: "Sind Papierschablonen oder Metallschablonen besser?",
      a: "Keine ist eindeutig besser. Papierschablonen sind weich, leicht an jeden Nagel anzupassen und werden nach einmaligem Gebrauch weggeworfen. Metallschablonen sind formstabil, halten eine gerade Linie gut und werden nach Reinigung und Desinfektion wiederverwendet. Entscheidend ist, dass die Schablone eng unter der freien Nagelkante der Kundin sitzt.",
    },
    {
      q: "Warum biegen sich meine Verlängerungen nach oben oder nach unten?",
      a: "Weil die Schablone beim Aufbauen geneigt war. Eine nach oben geneigte Schablone ergibt einen Nagel wie eine Skischanze, eine nach unten geneigte einen Krallennagel. Das Gel folgt der Schablone, der Fehler steckt also in der ganzen Struktur und lässt sich danach kaum wegfeilen.",
    },
    {
      q: "Warum brechen Gelnägel immer in der Mitte ab?",
      a: "Meist fehlt der Apex: Das Gel ist flach und gleichmäßig dünn, also genau an der Stresszone dünn, wo es am dicksten sein müsste. Eine Länge, die für den Naturnagel zu groß ist, belastet diese Stelle zusätzlich. Die Lösung ist, das Gel richtig zu platzieren, nicht den ganzen Nagel dick zu machen.",
    },
    {
      q: "Kann man abgekaute Nägel verlängern?",
      a: "Das ist schwierig. Hat der Naturnagel fast keine freie Nagelkante, findet die Schablone kaum Auflage, und die Verlängerung muss nahezu alles tragen. Löst sich der Nagel vom Nagelbett, ist er verfärbt oder die Haut ringsum gerötet und geschwollen, wird nicht behandelt, und die Kundin sollte ärztlichen Rat einholen.",
    },
    {
      q: "Wie oft muss eine Gel-Verlängerung aufgefüllt werden?",
      a: "Üblich sind 3–4 Wochen. Mit dem Wachstum wandert der Apex Richtung Spitze, der Nagel wird kopflastig und bricht leicht. Wartet man zu lange, kann eine gebrochene Verlängerung einen Teil des Naturnagels mitnehmen.",
    },
  ],
  related: ["noi-mong-form", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;
