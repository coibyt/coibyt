import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-sau-lam-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-pflege-wimpernlifting",
  lesson: "cham-soc-sau-lam-mi",
  category: "tips",
  title: "Wimpernverlängerung Pflege und Pflege nach dem Wimpernlifting: 3 Regeln für die ersten Tage",
  metaTitle: "Wimpernverlängerung Pflege: 3 Regeln, auch fürs Lifting",
  metaDescription:
    "Pflege nach Wimpernverlängerung und Wimpernlifting: nicht reiben, 24 Stunden trocken und ohne Sauna, Auffüllen nach 2–3 Wochen, Lifting nach 6–8 Wochen.",
  keyword: "Wimpernverlängerung Pflege",
  keywords: ["Wimpernlifting Pflege", "Wimpernverlängerung 24 Stunden kein Wasser", "Wimpernverlängerung Sauna", "Wimpernverlängerung Augen reiben", "mit Wimpernverlängerung schlafen", "was nach Wimpernverlängerung vermeiden"],
  excerpt: "Nicht reiben, in den ersten 24 Stunden kein Wasser und pünktlich wiederkommen: drei Regeln, mit denen Extensions und Wimpernlifting schön bleiben, dazu die passenden Alltagsgewohnheiten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-soi-guong-ngam-mi-moi-lam-xong"),
    alt: "Eine blonde Kundin in einem cremefarbenen Sessel betrachtet lächelnd ihre Wimpern in einem Handspiegel mit Goldrand, hinter ihr lächelt die Wimpernstylistin",
  },
  takeaways: [
    "**Reiben Sie nicht an den Augen und zupfen Sie nicht an den Wimpern**: Reiben verdreht die Extensions, lockert sie und nimmt Naturwimpern mit.",
    "**Halten Sie die Wimpern in den ersten 24 Stunden trocken**, ohne Dampf und ohne Sauna: Wimpernkleber und Lifting-Lotion brauchen Zeit.",
    "Extensions werden **nach 2–3 Wochen aufgefüllt**; ein Wimpernlifting wird **nach 6–8 Wochen** erneuert, wenn neue Wimpern nachgewachsen sind.",
    "Jeden Tag: keine öligen Produkte rund um die Augen, die Wimpern sanft waschen und bürsten.",
    "Schlafen Sie auf dem Rücken oder leicht seitlich, nicht mit dem Gesicht im Kissen.",
  ],
  intro: [
    "Die Pflege einer Wimpernverlängerung, und ebenso die Pflege nach einem Wimpernlifting, zählt in den ersten Tagen am meisten. Dann setzen sich Kleber und Lifting-Lotion noch, und ein einziges Reiben an den Augen oder ein zu früher Saunagang kann den ganzen Termin zunichtemachen, für den Sie still gelegen haben. Die Lektion fasst es in drei Regeln: nicht reiben, 24 Stunden trocken halten, pünktlich wiederkommen.",
    "Dieser Artikel folgt der Lektion „Lash after-care after extensions or a lift“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach wissen Sie, was Sie am ersten Tag meiden, welche Gewohnheiten Ihre Wimpern im Alltag schön halten und wann Sie wieder ins Studio sollten.",
  ],
  sections: [
    {
      id: "nicht-reiben",
      title: "Regel 1: nicht an den Augen reiben, nicht an den Wimpern ziehen oder zupfen",
      blocks: [
        { p: "Das Reiben der Augen ist die am schwersten abzulegende Gewohnheit und schadet den Wimpern am meisten. Beim Reiben werden die Extensions verschoben, verdrehen sich ineinander und lösen sich. Weil jede Extension auf einer Naturwimper sitzt, nimmt eine, die abgeht, meist die Naturwimper darunter mit." },
        { img: { src: img("thoi-quen-sai-keo-bung-mi-noi-truoc-guong"), alt: "Beispiel für eine schlechte Gewohnheit: Eine blonde Frau runzelt vor dem Spiegel die Stirn und zieht mit den Fingern an den Extensions am äußeren Augenwinkel", caption: "Eine schlechte Gewohnheit: an Extensions ziehen, wenn sie stören." } },
        { p: "Ziehen oder Zupfen ist noch schlimmer. Steht eine Wimper ab oder hakt, entfernen Sie sie nicht selbst. Wer eine Extension abzieht, zieht auch die Naturwimper aus dem Follikel, und wiederholt getan, wachsen die Wimpern lichter und schwächer nach. Lassen Sie sie bis zum Auffüllen, oder gehen Sie früher ins Studio, wenn sie stört." },
        { note: "Verwenden Sie an Extensions keine Wimpernzange und meiden Sie wasserfeste Mascara. Beides knickt die Extensions oder zieht beim Abschminken an ihnen.", kind: "tip", title: "Zwei Kleinigkeiten, die oft vergessen werden" },
      ],
    },
    {
      id: "erste-24-stunden",
      title: "Regel 2: 24 Stunden kein Wasser, kein Dampf, keine Sauna",
      blocks: [
        { p: "Wimpernkleber und Lifting-Lotion brauchen beide Zeit, um sich zu setzen. In den ersten 24 Stunden stören Wasser, Hitze und Dampf diesen Vorgang, und das Ergebnis hält nicht: Extensions fallen früh aus, ein Lifting verliert seinen Schwung. Der erste Tag ist deshalb ein Tag mit trockenen Wimpern." },
        {
          table: {
            head: ["In den ersten 24 Stunden", "Stattdessen"],
            rows: [
              ["Gesicht waschen", "Sanft waschen, kein Wasser an die Augenpartie"],
              ["Dampfbad, Sauna", "Auf den nächsten Tag verschieben"],
              ["Schwimmen", "Auf den nächsten Tag verschieben"],
              ["Mascara", "Am ersten Tag keine Mascara"],
            ],
          },
        },
        { p: "Die genaue Zeit kann je nach Kleber und Lifting-Produkt des Studios etwas abweichen. Sagt Ihnen Ihre Wimpernstylistin etwas anderes, folgen Sie ihrem Rat, denn sie weiß, welches Produkt auf Ihren Wimpern ist." },
        { img: { src: img("go-mieng-lot-nhe-nhang-khi-mat-van-nham"), alt: "Ein schwarz behandschuhter Finger hebt sanft das weiße Pad unter dem geschlossenen Auge einer Kundin ab, darunter zeigt sich ein frisch fertiges, volles schwarzes Set" } },
      ],
    },
    {
      id: "puenktlich-wiederkommen",
      title: "Regel 3: pünktlich wiederkommen",
      blocks: [
        { p: "Naturwimpern fallen in ihrem natürlichen Zyklus jeden Tag aus, und die Extensions gehen mit. Nach zwei bis drei Wochen wirkt das Set licht und ungleichmäßig, und die verbliebenen Extensions sind mit den Naturwimpern herausgewachsen. Dann ist es Zeit zum Auffüllen." },
        { img: { src: img("bo-mi-noi-sau-ba-tuan-mi-thua-va-moc-dai"), alt: "Nahaufnahme des geschlossenen Auges einer Kundin mit einem etwa drei Wochen alten Set, einige Extensions sind herausgewachsen und der Wimpernkranz wird licht", caption: "Ein Set nach etwa drei Wochen: lichter, mit einigen herausgewachsenen Extensions." } },
        { p: "Beim Wimpernlifting ist es anders. Der Schwung hält etwa sechs bis acht Wochen, und ein neues Lifting folgt, wenn neue Wimpern gerade nachgewachsen sind. Lassen Sie nicht früher liften: Zu häufig aufgetragene Lifting-Lotion kann die Wimpern trocken und brüchig machen." },
        {
          table: {
            head: ["Behandlung", "Wiederholen nach"],
            rows: [
              ["Wimpernverlängerung", "Auffüllen nach 2–3 Wochen"],
              ["Wimpernlifting", "Neues Lifting nach 6–8 Wochen"],
            ],
          },
        },
        { p: "Am einfachsten buchen Sie den nächsten Termin, bevor Sie das Studio verlassen. Warum pünktliches Auffüllen weniger Arbeit macht als ein Neuanfang, erklärt der Artikel [Wimpern auffüllen: wie oft](lesson:dam-mi-mong-dung-hen)." },
      ],
    },
    {
      id: "alltag",
      title: "Gewohnheiten im Alltag, die Extensions schön halten",
      blocks: [
        { p: "Nach den ersten 24 Stunden müssen Extensions sauber gehalten werden, nicht vom Wasser fern. Gewohnheiten, die sich lohnen:" },
        {
          ul: [
            "Waschen Sie die Wimpern sanft mit einem ölfreien Wimpernschaum und bürsten Sie sie danach in Form. Die Schritte zeigt [Wimpernverlängerung zu Hause waschen](lesson:rua-mi-noi-tai-nha).",
            "Meiden Sie ölhaltige Make-up-Entferner, Cremes und Öle rund um die Augen, denn Öl macht den Kleber weich.",
            "Bürsten Sie die Wimpern jeden Tag mit einem sauberen Wimpernbürstchen vom Ansatz zur Spitze.",
            "Schlafen Sie auf dem Rücken oder leicht seitlich. Mit dem Gesicht im Kissen werden die Wimpern gedrückt, geknickt und fallen auf einer Seite stärker aus.",
          ],
        },
        { img: { src: img("ngu-nam-ngua-tren-goi-lua-giu-mi-noi"), alt: "Eine blonde Frau schläft auf dem Rücken auf einem champagnerfarbenen Seidenkissen, die Hände auf der Brust, ihre Extensions liegen frei und werden nicht gedrückt", caption: "In Rückenlage werden die Extensions nicht geknickt." } },
        { p: "Nach einem Wimpernlifting ist die Pflege noch einfacher: Ist der erste Tag vorbei, machen Sie weiter wie gewohnt und denken nur daran, nicht an den Augen zu reiben oder an den Wimpern zu ziehen." },
        { img: { src: img("tho-chai-mi-sau-khi-uon-mi-xong"), alt: "Eine Wimpernstylistin mit schwarzen Handschuhen bürstet sanft die frisch gelifteten Naturwimpern einer Kundin, die mit geschlossenen Augen liegt" } },
      ],
    },
    {
      id: "frueher-ins-studio",
      title: "Wann Sie früher ins Studio sollten",
      blocks: [
        { p: "Manchmal müssen Sie nicht bis zum Auffüllen warten:" },
        {
          ul: [
            "Einige Extensions stehen ab, verdrehen sich oder kratzen.",
            "An einer Stelle fallen ungewöhnlich viele Wimpern aus.",
            "Sie möchten die Extensions loswerden: Lassen Sie sie von der Wimpernstylistin mit einem professionellen Remover entfernen und ziehen Sie sie nicht selbst ab.",
          ],
        },
        { note: "Gerötete, juckende, geschwollene oder tränende Augen nach einer Wimpernbehandlung können auf eine Reizung oder allergische Reaktion hinweisen. Sagen Sie dem Studio Bescheid und gehen Sie zum Arzt.", kind: "warn", title: "Anzeichen für einen Arztbesuch" },
        { img: { src: img("tho-mi-hoi-tham-khach-quay-lai-tiem"), alt: "Eine Wimpernstylistin mit Dutt beugt sich zu einer lächelnden blonden Kundin im cremefarbenen Sessel hinunter und sieht sich ihre Augen an" } },
        { p: "Warum richtig gesetzte Extensions Ihren Naturwimpern nicht schaden, lesen Sie in [ist eine Wimpernverlängerung schädlich](lesson:noi-mi-co-hai-mi-that). Fragen zur Wimpernpflege beantwortet Moja Beauty gern; Auffülltermine buchen Sie bei VaraaAi auf [der Seite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Wie lange darf eine Wimpernverlängerung nicht nass werden?",
      a: "Halten Sie die Wimpern in den ersten 24 Stunden trocken: Waschen Sie das Gesicht sanft und halten Sie Wasser von der Augenpartie fern. Danach waschen Sie das Gesicht wie gewohnt und reinigen die Wimpern mit einem ölfreien Wimpernschaum.",
    },
    {
      q: "Darf man mit Wimpernverlängerung in die Sauna?",
      a: "Nicht in den ersten 24 Stunden, weil Hitze und Dampf verhindern, dass sich der Kleber setzt. Nach dem ersten Tag können Sie wie gewohnt in die Sauna gehen; denken Sie nur daran, nicht an den Augen zu reiben.",
    },
    {
      q: "Was sollte man nach einem Wimpernlifting vermeiden?",
      a: "In den ersten 24 Stunden die Wimpern nicht nass machen, Dampf und Sauna meiden und nicht an den Augen reiben. Die Lifting-Lotion braucht Zeit, um sich zu setzen; werden die Wimpern zu früh nass, lässt der Schwung schneller nach.",
    },
    {
      q: "Was passiert, wenn ich mit Wimpernverlängerung an den Augen reibe?",
      a: "Reiben verdreht die Extensions, lockert sie und kann Naturwimpern mitnehmen. Sehen Sie eine verdrehte oder abstehende Extension, ziehen Sie nicht daran; bürsten Sie sie sanft in Form oder lassen Sie sie beim Auffüllen von der Wimpernstylistin richten.",
    },
    {
      q: "Wie oft muss man Wimpern auffüllen oder neu liften lassen?",
      a: "Eine Wimpernverlängerung wird nach zwei bis drei Wochen aufgefüllt. Ein Wimpernlifting wird nach sechs bis acht Wochen erneuert, wenn neue Wimpern nachgewachsen sind.",
    },
    {
      q: "Wie schläft man mit Wimpernverlängerung?",
      a: "Auf dem Rücken oder leicht seitlich. Mit dem Gesicht im Kissen werden die Extensions gedrückt und geknickt, sodass Sie auf einer Seite meist mehr davon verlieren.",
    },
  ],
  related: ["rua-mi-noi-tai-nha", "dam-mi-mong-dung-hen", "noi-mi-vs-uon-mi", "mi-dam-thao-hieu-dung"],
};

export default article;
