import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-vs-uon-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernlifting-oder-wimpernverlaengerung",
  lesson: "noi-mi-vs-uon-mi",
  category: "tips",
  title: "Wimpernlifting oder Wimpernverlängerung: Kosten, Haltbarkeit und Tragegefühl im Vergleich",
  metaTitle: "Wimpernlifting oder Wimpernverlängerung? Der Vergleich",
  metaDescription:
    "Wimpernlifting oder Wimpernverlängerung: Behandlungsdauer, Preise bei Moja Beauty, wie lange beides hält, wie es sich anfühlt, die Pflege und wie Sie wählen.",
  keyword: "Wimpernlifting oder Wimpernverlängerung",
  keywords: ["Wimpernlifting oder Extensions was ist besser", "Wimpernlifting wie lange hält es", "Wimpernverlängerung Haltbarkeit", "Wimpernlifting Kosten", "Wimpernlifting bei kurzen Wimpern", "Wimpernlifting nach Wimpernverlängerung"],
  excerpt: "Ein Wimpernlifting biegt Ihre eigenen Wimpern, eine Wimpernverlängerung setzt neue Wimpern für Fülle und Länge an. Beides im Vergleich: Dauer, Preis, Haltbarkeit, Gefühl und Pflege.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-lam-mi-cho-khach-nam-tren-giuong-studio"),
    alt: "Eine Wimpernstylistin mit schwarzen Handschuhen hält zwei Pinzetten und arbeitet an den Wimpern einer Kundin, die mit geschlossenen Augen auf einer cremefarbenen Liege in einem Studio mit Marmor liegt",
  },
  takeaways: [
    "Ein **Wimpernlifting** biegt Ihre eigenen Naturwimpern und fügt nichts hinzu; eine **Wimpernverlängerung** setzt neue Wimpern auf die Naturwimpern, für Fülle und Länge.",
    "Bei Moja Beauty kostet ein Wimpernlifting 30 € und dauert etwa 60 Minuten; eine Classic-Verlängerung kostet 39 €, dauert etwa 90 Minuten und muss regelmäßig aufgefüllt werden.",
    "Ein Wimpernlifting hält etwa 6–8 Wochen; Extensions fallen nach und nach mit den Naturwimpern aus, das Auffüllen steht nach 2–3 Wochen an.",
    "Für einen natürlichen, pflegeleichten Look wählen Sie das Lifting, für deutlich vollere und längere Wimpern die Verlängerung.",
    "Ein Wimpernlifting braucht Naturwimpern mit einer gewissen Länge; sehr kurze Wimpern lassen sich kaum schön biegen.",
  ],
  intro: [
    "Wimpernlifting oder Wimpernverlängerung: Diese Frage stellen sich viele vor dem ersten Wimperntermin. Beides lässt die Wimpern schöner aussehen, doch die Unterschiede sind größer, als man denkt. Das eine biegt Ihre eigenen Naturwimpern, das andere setzt neue an. Daraus ergeben sich Unterschiede bei Preis, Haltbarkeit, Tragegefühl und Pflegeaufwand.",
    "Dieser Artikel folgt der Lektion „Lash extensions or a lash lift: cost, how long they last and how they feel“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Die Preise sind die von Moja Beauty, inklusive Mehrwertsteuer. Danach wissen Sie, welche Variante zu Ihren Naturwimpern und Ihrem Alltag passt.",
  ],
  sections: [
    {
      id: "grundunterschied",
      title: "Wie sich Wimpernlifting und Wimpernverlängerung unterscheiden",
      blocks: [
        { p: "Beim **Wimpernlifting** kommt keine einzige Wimper dazu. Die Wimpernstylistin kämmt Ihre Naturwimpern nach oben auf ein Silikonpad, das am Lid haftet, trägt eine Lotion auf, die die Wimpern formbar macht, und danach eine zweite, die die neue Form fixiert. Das Ergebnis sind Ihre eigenen Wimpern, nach oben geschwungen und länger wirkend, weil die Spitzen nicht mehr nach unten zeigen." },
        { img: { src: img("dan-khuon-silicone-sat-chan-mi-khi-uon-mi"), alt: "Ein schwarz behandschuhter Finger setzt ein zartrosa Silikonpad dicht am Wimpernkranz des geschlossenen Auges einer Kundin auf, unter dem Auge liegt ein weißes Pad", caption: "Wimpernlifting: Die Naturwimpern werden am Wimpernkranz auf ein Silikonpad gekämmt." } },
        { p: "Bei der **Wimpernverlängerung** wird mit einem professionellen Kleber auf jede Naturwimper eine neue Wimper gesetzt, mit etwas Abstand zum Lid. Bei Classic trägt jede Naturwimper eine Extension. Der Wimpernkranz wird deutlich voller und länger als Ihre Naturwimpern." },
        { img: { src: img("khay-dung-cu-noi-mi-vi-mi-keo-va-nhip"), alt: "Ein Marmortablett mit Goldrand mit nach Länge sortierten Wimpernstreifen, einer Kleberflasche, einem Jadestein, zwei Pinzetten und einem Wimpernbürstchen", caption: "Wimpernverlängerung: Auf jede Naturwimper kommt eine Extension." } },
      ],
    },
    {
      id: "kosten-und-haltbarkeit",
      title: "Kosten, Behandlungsdauer und wie lange beides hält",
      blocks: [
        {
          table: {
            head: ["", "Wimpernlifting", "Classic-Verlängerung"],
            rows: [
              ["Preis bei Moja Beauty", "30 €", "39 €"],
              ["Behandlungsdauer", "Etwa 60 Minuten", "Etwa 90 Minuten"],
              ["Hält", "Etwa 6–8 Wochen", "Auffüllen nach 2–3 Wochen"],
              ["Nächster Termin", "Neues Lifting, wenn neue Wimpern nachgewachsen sind", "Regelmäßiges Auffüllen"],
            ],
          },
        },
        { p: "Beim Preis für einen einzelnen Termin liegen beide nicht weit auseinander. Der Unterschied liegt darin, wie oft Sie wiederkommen. Ein Wimpernlifting hält etwa sechs bis acht Wochen, ungefähr so lange wie der Zyklus einer Wimper: Sind neue Wimpern gerade nachgewachsen, folgt ein neues Lifting. Extensions fallen nach und nach mit den Naturwimpern aus, deshalb brauchen Sie nach zwei bis drei Wochen einen Auffülltermin, damit der Wimpernkranz nicht licht und ungleichmäßig wirkt." },
        { note: "Die Preise in der Tabelle sind die von Moja Beauty in Helsinki, inklusive Mehrwertsteuer. Jedes Studio hat eine eigene Preisliste; den Preis für das Auffüllen sehen Sie auf der Buchungsseite des Studios, das Sie wählen.", kind: "info", title: "Zu den Preisen" },
      ],
    },
    {
      id: "tragegefuehl-und-pflege",
      title: "Wie es sich am Auge anfühlt und welche Pflege es braucht",
      blocks: [
        { p: "Nach einem Lifting sind es weiterhin Ihre eigenen Wimpern. Die Lektion beschreibt das Gefühl so, als wäre nichts gemacht worden. Es gibt keine zusätzlichen Wimpern und keinen Kleber, im Alltag müssen Sie kaum an Ihre Wimpern denken." },
        { img: { src: img("khach-voi-mi-that-sau-khi-uon-cong-tu-nhien"), alt: "Eine blonde Frau blickt direkt in die Kamera, ihre Naturwimpern sind nach dem Lifting natürlich nach oben geschwungen, ohne Augen-Make-up", caption: "Nach dem Lifting: Naturwimpern mit Schwung, so leicht, als wäre nichts gemacht." } },
        { p: "Extensions machen die Wimpern deutlich voller und länger, verlangen dafür aber mehr Pflege: nicht an den Augen reiben, keine öligen Produkte rund um die Augen, die Wimpern richtig waschen und bürsten. Schwierig ist nichts davon, es muss nur zur Gewohnheit werden. Der Artikel [Wimpernverlängerung zu Hause waschen](lesson:rua-mi-noi-tai-nha) zeigt es Schritt für Schritt." },
        { img: { src: img("khach-voi-bo-mi-noi-classic-day-va-dai-hon"), alt: "Eine blonde Frau mit leicht gesenktem Blick trägt ein schwarzes Classic-Set, länger und voller als Naturwimpern, jede Wimper einzeln", caption: "Classic-Verlängerung: deutlich voller und länger als die Naturwimpern." } },
        {
          table: {
            head: ["Erster Tag und danach", "Wimpernlifting", "Wimpernverlängerung"],
            rows: [
              ["Wimpern trocken halten", "Erste 24 Stunden, damit die Lotion nachwirkt", "Erste 24 Stunden, damit der Kleber aushärtet"],
              ["Dampf, Sauna", "In den ersten 24 Stunden meiden", "In den ersten 24 Stunden meiden"],
              ["Reiben, ziehen, zupfen", "Nein", "Nein"],
              ["Öliger Make-up-Entferner am Auge", "Wimpernstylistin fragen", "Dauerhaft meiden, Öl löst den Kleber"],
            ],
          },
        },
      ],
    },
    {
      id: "was-ist-besser",
      title: "Wimpernlifting oder Extensions: was ist besser für Sie",
      blocks: [
        { p: "Die kurze Antwort der Lektion: Für einen natürlichen, unkomplizierten Look wählen Sie das Wimpernlifting, für deutlich vollere und längere Wimpern die Verlängerung. Ein paar weitere Punkte helfen bei der Entscheidung:" },
        {
          ul: [
            "Naturwimpern mit ordentlicher Länge, die gerade wachsen oder nach unten zeigen: Ein Lifting sieht meist sehr gut aus, weil schon das Anheben der Spitzen die Augen öffnet.",
            "Sehr kurze Naturwimpern: lassen sich kaum schön biegen. Eine Verlängerung kann mehr erreichen.",
            "Lichte Naturwimpern und der Wunsch nach einem vollen Wimpernkranz: Ein Lifting fügt keine Wimpern hinzu, die Verlängerung passt besser.",
            "Sie möchten nicht alle zwei bis drei Wochen zum Auffüllen: Ein Lifting ist leichter im Terminkalender unterzubringen.",
            "Sie tragen Extensions und möchten zum Lifting wechseln: Die Extensions müssen zuerst im Studio entfernt werden.",
          ],
        },
        { img: { src: img("mi-that-da-uon-cong-duoc-go-khoi-khuon"), alt: "Eine Wimpernstylistin mit schwarzen Handschuhen löst mit einem kleinen Stäbchen die geschwungenen Naturwimpern vom Silikonpad am geschlossenen Auge einer Kundin" } },
        { p: "Entscheiden Sie sich für die Verlängerung, geht es als Nächstes um die Art: Classic, Hybrid, Volumen oder Mega. Der Artikel [Wimpernverlängerung Arten im Vergleich](lesson:4-kieu-noi-mi) zeigt alle vier am selben Gesicht. Die Seite der Wimpernstylistin beim Lifting, etwa Silikonpads und Einwirkzeiten, beschreibt der Fachartikel [was ein Wimpernlifting ist](lesson:lash-lift-hieu-dung)." },
      ],
    },
    {
      id: "sicherheit",
      title: "Sicherheit: was für beides gilt",
      blocks: [
        { p: "Wimpernlifting und Wimpernverlängerung arbeiten beide mit Chemie nahe am Auge: den Lifting-Lotionen, der Wimpernfarbe, falls Sie zum Lifting färben lassen, und dem Wimpernkleber. Deshalb:" },
        {
          ul: [
            "Sagen Sie der Wimpernstylistin Bescheid, wenn Ihre Augen gerötet sind, jucken oder tränen, wenn Sie vor Kurzem eine Augenoperation hatten oder schon einmal auf Wimpernkleber, Lifting-Lotion oder Wimpernfarbe reagiert haben. Dann wird die Behandlung nicht gemacht, und das ist die richtige Entscheidung.",
            "Lassen Sie zum Lifting die Wimpern färben, verlangen viele Hersteller vorher einen Hauttest, meist 48 Stunden vor dem Termin.",
            "Ihre Augen bleiben die ganze Zeit geschlossen. Brennt oder sticht etwas, sagen Sie es sofort, damit die Wimpernstylistin unterbrechen kann.",
          ],
        },
        { img: { src: img("bo-dung-cu-uon-mi-khuon-silicone-va-thuoc"), alt: "Ein weißes Steintablett mit Goldrand mit rosa Silikonpads für das Wimpernlifting in mehreren Größen, Lotion-Sachets, kleinen Fläschchen, Wimpernkämmen und Wattepads" } },
        { note: "Jedes gesundheitliche Problem am Auge, etwa eine Rötung, die nicht abklingt, eine Schwellung oder verschwommenes Sehen nach der Behandlung, gehört in ärztliche Hände. Der Artikel über [Allergien auf Gellack, Wimpernkleber und Haarfarbe](lesson:di-ung-hoa-chat) nennt die Anzeichen, auf die Sie achten sollten.", kind: "warn", title: "Wann zum Arzt" },
        { p: "Noch unentschlossen? Lassen Sie sich bei Moja Beauty beraten und [buchen Sie bei Moja Beauty](/b/moja-beauty) über VaraaAi: Behandlung wählen, Uhrzeit wählen, fertig." },
      ],
    },
  ],
  faq: [
    {
      q: "Wie lange hält ein Wimpernlifting?",
      a: "Ein Wimpernlifting hält meist etwa sechs bis acht Wochen. Sind neue Wimpern gerade nachgewachsen, folgt ein neues Lifting; lassen Sie es nicht früher wiederholen, als der Hersteller des Produkts empfiehlt.",
    },
    {
      q: "Wie lange hält eine Wimpernverlängerung?",
      a: "Extensions fallen nach und nach mit Ihren Naturwimpern aus, nach zwei bis drei Wochen wirkt der Wimpernkranz lichter. Dann ist ein Auffülltermin fällig, bei dem die Lücken geschlossen werden, statt ganz von vorn zu beginnen.",
    },
    {
      q: "Ist ein Wimpernlifting günstiger als eine Wimpernverlängerung?",
      a: "Bei Moja Beauty kostet ein Wimpernlifting 30 € und eine Classic-Verlängerung 39 €, jeweils inklusive Mehrwertsteuer. Über den Preis eines Termins hinaus zählt, wie oft Sie wiederkommen: Extensions werden nach zwei bis drei Wochen aufgefüllt, ein Lifting nach sechs bis acht Wochen erneuert.",
    },
    {
      q: "Fühlt sich ein Wimpernlifting schwer an?",
      a: "Nein. Nach einem Lifting sind es weiterhin Ihre eigenen Wimpern, ohne zusätzliche Wimpern und ohne Kleber, es fühlt sich an, als wäre nichts gemacht worden.",
    },
    {
      q: "Ist ein Wimpernlifting bei kurzen Wimpern möglich?",
      a: "Sehr kurze Wimpern lassen sich kaum schön biegen. Am besten passt ein Lifting zu Naturwimpern mit ordentlicher Länge, die gerade wachsen oder nach unten zeigen; bei kurzen oder lichten Wimpern erreicht eine Verlängerung meist mehr.",
    },
    {
      q: "Kann ich ein Wimpernlifting machen lassen, während ich Extensions trage?",
      a: "Die Extensions müssen vor dem Lifting im Studio entfernt werden. Ziehen Sie sie nicht selbst ab, denn dabei gehen leicht Naturwimpern mit.",
    },
  ],
  related: ["4-kieu-noi-mi", "cham-soc-sau-lam-mi", "do-cong-theo-mat", "lash-lift-hieu-dung"],
};

export default article;
