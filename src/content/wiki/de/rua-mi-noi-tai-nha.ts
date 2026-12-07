import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-mi-noi-tai-nha/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-waschen-anleitung",
  lesson: "rua-mi-noi-tai-nha",
  category: "tips",
  title: "Wimpernverlängerung waschen: in 3 Schritten zu Hause reinigen, ohne Wimpern zu verlieren",
  metaTitle: "Wimpernverlängerung waschen: 3 sanfte Schritte für zu Hause",
  metaDescription:
    "Wimpernverlängerung waschen: kein öliger Entferner, ölfreies Wimpernshampoo aufschäumen, etwa 15 Sekunden je Auge sanft bürsten, kühl spülen, kühl föhnen.",
  keyword: "Wimpernverlängerung waschen",
  keywords: ["Wimpernverlängerung reinigen zu Hause", "muss man Wimpernverlängerung waschen", "Wimpernshampoo für Extensions", "Wimpernverlängerung Abschminköl", "Wimpernverlängerung trocknen", "wie oft Wimpernverlängerung waschen"],
  excerpt: "Eine Wimpernverlängerung will jeden Tag gewaschen werden, doch falsch gewaschen fällt sie schnell aus. Drei Schritte für zu Hause und warum ölige Entferner tabu sind.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chai-lai-mi-noi-sau-khi-rua-trong-phong-tam"),
    alt: "Eine blonde Frau in einem cremefarbenen Seidenmorgenmantel steht in einem Marmorbad vor dem Spiegel und bürstet ihre Extensions mit einem kleinen Wimpernbürstchen",
  },
  takeaways: [
    "Eine Wimpernverlängerung wird **jeden Tag gewaschen**: Staub, Hautfett und Make-up sammeln sich am Ansatz, verschmutzen die Wimpern und schwächen langsam den Kleber.",
    "**Meiden Sie ölhaltige Make-up-Entferner und Cremes** rund um die Augen: Öl macht den Kleber weich, und die Extensions gehen viel früher ab.",
    "Nehmen Sie ein **ölfreies Wimpernshampoo** und eine weiche Bürste, bürsten Sie in Wuchsrichtung, etwa **15 Sekunden pro Auge**.",
    "Nicht schrubben, nicht ziehen. Kühl abspülen, mit einem Tuch abtupfen und mit dem Föhn auf kalter Stufe aus Abstand trocknen.",
    "Sind die Wimpern trocken, bürsten Sie sie wieder in Form.",
  ],
  intro: [
    "Eine Wimpernverlängerung zu waschen ist nicht schwer, aber etwas ganz anderes als das Gesicht zu waschen. Extensions brauchen jeden Tag eine Wäsche, damit der Wimpernansatz sauber bleibt; wer falsch wäscht, kräftig schrubbt oder einen öligen Entferner nimmt, verliert sie schnell. Die ganze Routine besteht aus drei Schritten und dauert nur wenige Minuten.",
    "Dieser Artikel folgt der Lektion „How to wash lash extensions at home“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach können Sie Ihre Extensions zu Hause waschen, ohne sie zu verlieren, und wissen, warum ölhaltige Entferner nicht in Frage kommen.",
  ],
  sections: [
    {
      id: "warum-waschen",
      title: "Muss man eine Wimpernverlängerung waschen?",
      blocks: [
        { p: "Ja, und zwar jeden Tag. Am Wimpernansatz sammeln sich Staub, Hautfett und Make-up, genau dort, wo die Klebestelle sitzt. Bleibt das dort, fühlt sich der Wimpernkranz unangenehm an, und der Kleber wird langsam schwächer. Saubere Wimpern stehen außerdem locker und gleichmäßig, schmutzige verkleben zu Büscheln." },
        { p: "Viele fürchten, dass Wasser die Extensions ausfallen lässt, und waschen sie deshalb nicht. Sauberes Wasser ist aber nicht das Problem, außer in den ersten 24 Stunden nach dem Termin, solange sich der Kleber noch setzt. Was Extensions ausfallen lässt, sind Öl und Reiben." },
      ],
    },
    {
      id: "keine-oeligen-entferner",
      title: "Warum ölige Make-up-Entferner und Wimpernverlängerung nicht zusammenpassen",
      blocks: [
        { p: "Öl macht Wimpernkleber weich. Verwenden Sie Reinigungsöl, eine ölhaltige Reinigungsmilch oder eine reichhaltige Augencreme rund um die Augen, wird der Kleber am Ansatz jedes Mal etwas schwächer, und die Extensions gehen viel früher ab, als sie sollten. Aus demselben Grund entfernt die Wimpernstylistin im Studio Extensions mit einem professionellen Remover, statt Öl am Auge zu verwenden." },
        {
          table: {
            head: ["Produkt am Auge", "Mit Extensions"],
            rows: [
              ["Reinigungsöl, Reinigungsbalsam", "Meiden"],
              ["Augencreme, ölhaltige Pflege", "Meiden"],
              ["Ölfreies Wimpernshampoo", "Täglich verwenden"],
              ["Sauberes, kühles Wasser", "Zum Abspülen"],
            ],
          },
        },
        { note: "Lesen Sie das Etikett, bevor Sie ein Produkt am Auge verwenden. Sind Sie unsicher, ob etwas Öl enthält, bringen Sie es zum nächsten Auffüllen mit und fragen Sie Ihre Wimpernstylistin.", kind: "tip", title: "Im Zweifel" },
      ],
    },
    {
      id: "nach-dem-waschen",
      title: "Nach dem Waschen: trocknen und bürsten",
      blocks: [
        { p: "Beim Trocknen wird am meisten gehetzt. Reiben Sie nicht mit dem Handtuch über die Augen: Reiben verdreht die Extensions und zieht an ihnen. Es genügt, die Haut rund um die Augen mit einem Tuch abzutupfen; den Rest erledigt ein kühler Luftstrom." },
        { img: { src: img("lam-kho-mi-bang-luong-gio-mat-de-xa-mat"), alt: "Eine schwarz behandschuhte Hand hält einen kleinen cremefarbenen Ventilator, der sanft Luft auf die Wimpern einer Kundin mit geschlossenen Augen bläst, mit deutlichem Abstand zum Gesicht", caption: "Im Studio trocknet die Wimpernstylistin die Wimpern mit einem kleinen Ventilator. Zu Hause erfüllt ein Föhn auf kalter Stufe mit Abstand denselben Zweck." } },
        { p: "Sind die Wimpern trocken, bürsten Sie sie mit einem sauberen Wimpernbürstchen vom Ansatz zur Spitze. Die Extensions trennen sich, zeigen in die richtige Richtung, und der Wimpernkranz sieht aus, als kämen Sie gerade aus dem Studio." },
        { img: { src: img("hang-mi-noi-sach-va-deu-sau-khi-chai"), alt: "Nahaufnahme des geschlossenen Auges einer Kundin mit einer sauberen, lockeren und gleichmäßigen Reihe schwarzer Extensions auf einem weißen Pad", caption: "Saubere, trockene und gut gebürstete Wimpern bleiben locker statt verklebt." } },
      ],
    },
    {
      id: "haeufige-fehler",
      title: "Häufige Fehler beim Waschen der Wimpernverlängerung",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "Besser so"],
            rows: [
              ["Reinigungsöl verwenden", "Kleber wird weich, Wimpern fallen früh aus", "Ölfreies Wimpernshampoo"],
              ["Mit den Fingern schrubben", "Wimpern verdrehen sich und gehen ab", "Weiche Bürste, in Wuchsrichtung"],
              ["Mit dem Handtuch reiben", "Wimpern verdrehen sich, es wird gezogen", "Mit einem Tuch abtupfen"],
              ["Heiße Luft, Föhn nah am Gesicht", "Hitze direkt am Auge", "Kalte Stufe, mit Abstand"],
              ["Danach nicht bürsten", "Wimpern trocknen verklebt und schief", "Vom Ansatz zur Spitze bürsten"],
              ["Aus Angst nicht waschen", "Schmutziger Wimpernkranz, schwächerer Kleber", "Täglich sanft waschen"],
            ],
          },
        },
        { p: "Richtiges Waschen verhindert nicht jeden Wimpernverlust: Naturwimpern fallen in ihrem Zyklus täglich zu einigen aus, und die Extensions gehen mit. Warum das so ist, erklärt der Artikel [warum 2–5 ausgefallene Wimpern am Tag normal sind](lesson:chu-ky-rung-mi)." },
      ],
    },
    {
      id: "was-sie-brauchen",
      title: "Was Sie brauchen und wann aufgefüllt wird",
      blocks: [
        { p: "Sie brauchen nur drei Dinge: eine Flasche ölfreies Wimpernshampoo, eine weiche Reinigungsbürste für Wimpern und ein sauberes Wimpernbürstchen." },
        { img: { src: img("chai-mi-bang-choi-sach-tu-chan-ra-ngon"), alt: "Eine schwarz behandschuhte Hand bürstet mit einem schwarzen Wimpernbürstchen die Wimpern einer Kundin, die mit geschlossenen Augen liegt, unter dem Auge ein weißes Pad" } },
        { p: "Richtig gewaschen bleibt das Set bis zum Auffüllen schön, meist zwei bis drei Wochen. Was am ersten Tag gilt, steht in der [Pflege nach Wimpernverlängerung oder Wimpernlifting](lesson:cham-soc-sau-lam-mi); warum Öl und Ziehen Ihren Naturwimpern schaden, lesen Sie in [ist eine Wimpernverlängerung schädlich](lesson:noi-mi-co-hai-mi-that)." },
        { p: "Sie brauchen ein Wimpernshampoo oder eine Reinigungsbürste? Fragen Sie beim nächsten Besuch bei Moja Beauty danach. Auffülltermine buchen Sie bei VaraaAi auf [der Seite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  howTo: {
    title: "Wimpernverlängerung waschen: die 3 Schritte",
    id: "schritte-wimpernverlaengerung-waschen",
    after: "keine-oeligen-entferner",
    lead: "Waschen Sie täglich, ab dem zweiten Tag nach dem Termin. Das Bürsten dauert nur etwa fünfzehn Sekunden pro Auge.",
    supplies: [
      "Ölfreies Wimpernshampoo",
      "Weiche Reinigungsbürste für Wimpern",
      "Kühles Wasser",
      "Papiertücher",
      "Föhn mit kalter Stufe",
      "Sauberes Wimpernbürstchen",
    ],
    steps: [
      {
        name: "Wimpern anfeuchten und aufschäumen",
        text: "Feuchten Sie die Wimpern leicht mit Wasser an und nehmen Sie etwas ölfreies Wimpernshampoo. Der weiche Schaum dringt bis zum Wimpernansatz und löst Staub, Hautfett und Make-up, ohne dass Sie schrubben müssen.",
        image: { src: img("co-mem-phu-bot-rua-mi-chai-nhe-chan-mi"), alt: "Eine mit weißem Schaum bedeckte weiche Bürste wird von einer schwarz behandschuhten Hand sanft am Wimpernkranz des geschlossenen Auges einer Kundin entlanggeführt" },
      },
      {
        name: "Sanft mit der weichen Bürste bürsten",
        text: "Bürsten Sie mit der weichen Bürste sanft in Wuchsrichtung, vom Ansatz zur Spitze. Nicht schrubben und nicht ziehen; etwa fünfzehn Sekunden pro Auge reichen. Halten Sie die Augen die ganze Zeit geschlossen, damit kein Schaum hineinkommt.",
      },
      {
        name: "Abspülen, abtupfen, kalt trocknen",
        text: "Spülen Sie den Schaum mit kühlem Wasser ab und tupfen Sie die Haut rund um die Augen mit einem Tuch trocken, ohne zu reiben. Trocknen Sie mit dem Föhn auf kalter Stufe und mit deutlichem Abstand zum Gesicht, bis die Wimpern ganz trocken sind. Danach bürsten Sie sie wieder in Form.",
        image: { src: img("xa-mi-bang-nuoc-sach-va-tham-bang-khan-giay"), alt: "Eine kleine weiße Spritzflasche spült einen feinen Wasserstrahl über die Wimpern einer Kundin mit geschlossenen Augen, die andere Hand hält ein Tuch unter das Auge" },
      },
    ],
  },
  faq: [
    {
      q: "Muss man eine Wimpernverlängerung jeden Tag waschen?",
      a: "Ja. Staub, Hautfett und Make-up sammeln sich jeden Tag am Wimpernansatz, genau an der Klebestelle. Sanftes Waschen mit ölfreiem Schaum hält den Wimpernkranz sauber und lässt die Extensions länger halten.",
    },
    {
      q: "Darf ich mit Wimpernverlängerung Reinigungsöl benutzen?",
      a: "Besser nicht. Öl macht den Wimpernkleber weich, sodass die Extensions viel früher abgehen. Verwenden Sie rund um die Augen ölfreie Produkte.",
    },
    {
      q: "Wie lange dauert es, eine Wimpernverlängerung zu waschen?",
      a: "Das Bürsten selbst dauert nur etwa fünfzehn Sekunden pro Auge. Mit Anfeuchten, Abspülen und kaltem Trocknen ist die ganze Routine in wenigen Minuten erledigt.",
    },
    {
      q: "Ab wann darf ich die Wimpernverlängerung nach dem Termin waschen?",
      a: "Halten Sie die Wimpern in den ersten 24 Stunden trocken, damit sich der Kleber setzen kann. Ab dem nächsten Tag waschen Sie sie täglich in drei Schritten.",
    },
    {
      q: "Darf ich die Wimpernverlängerung föhnen?",
      a: "Ja, auf kalter Stufe und mit deutlichem Abstand zum Gesicht. Tupfen Sie die Haut rund um die Augen vorher mit einem Tuch trocken, statt mit dem Handtuch darüberzureiben.",
    },
    {
      q: "Wo bekomme ich Wimpernshampoo?",
      a: "Am einfachsten fragen Sie im Studio, in dem Ihre Extensions gemacht wurden. Bei Moja Beauty können Sie bei Ihrem Besuch nach Wimpernshampoo und einer Reinigungsbürste fragen.",
    },
  ],
  related: ["cham-soc-sau-lam-mi", "noi-mi-co-hai-mi-that", "chu-ky-rung-mi", "mi-classic"],
};

export default article;
