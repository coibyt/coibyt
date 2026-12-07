import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "spa-pedikuere-was-ist-das-fussbad-hygiene",
  lesson: "spa-tay-chan-hieu-dung",
  category: "spa",
  title: "Was ist eine Spa-Pediküre und Spa-Maniküre? Fußbad, Peeling, Fersen, Paraffin und Hygiene der Fußwanne",
  metaTitle: "Spa-Pediküre: Fußbad, Fersen, Paraffin und Hygiene",
  metaDescription:
    "Was zu Spa-Pediküre und Spa-Maniküre gehört: Fußbad, Peeling, Fersen, Massage und Paraffin, dazu Hygiene der Fußwanne, wann nicht behandelt wird und Diabetes.",
  keyword: "Spa-Pediküre",
  keywords: [
    "was ist eine Spa-Maniküre",
    "Paraffinbad Hände und Füße",
    "Fußbad Pediküre wie lange",
    "Hornhaut an den Fersen entfernen",
    "Pediküre bei Diabetes",
    "Fußwanne Hygiene Pediküre",
    "Peeling für Hände und Füße",
  ],
  excerpt: "Eine Spa-Behandlung für Hände und Füße heißt Fußbad, Peeling, Nagelhautpflege, glattere Fersen, Massage und Paraffin, ohne Lack. Die Kundin kommt zum Entspannen; die Kosmetikerin sorgt dafür, dass ihre Füße sicher sind.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-ngam-chan-trong-buoi-cham-soc-tay-chan-tai-spa"),
    alt: "Eine Kundin im weißen Bademantel sitzt in einem Sessel und badet beide Füße in einer Porzellanwanne mit Einlage, daneben sitzt eine Kosmetikerin mit schwarzen Handschuhen auf einem niedrigen Hocker und plaudert mit ihr",
  },
  takeaways: [
    "Eine Spa-Behandlung für Hände und Füße bedeutet Fußbad, Peeling, Nagelhautpflege, Glätten der Fersen, Massage und eine Maske oder Paraffin. **Kein Nageldesign, kein Gellack.**",
    "Eine Einlage ersetzt nicht die Reinigung: Nach jeder Kundin Einlage entfernen, die Wanne mit Seife und Bürste schrubben, abspülen und dann mit voller Einwirkzeit desinfizieren.",
    "Sehen Sie sich Füße, Hände und die Zehenzwischenräume vor dem Fußbad genau an. Wirkt etwas auffällig, lassen Sie diese Stelle aus und empfehlen einen Arztbesuch.",
    "Kundinnen mit **Diabetes** oder schlechter Durchblutung: nur lauwarmes Wasser, kurzes Bad, keine Klingen, nichts schneiden, kein heißes Paraffin.",
    "Hornhaut an den Fersen soll nur glatt werden, nicht verschwinden. Paraffin kommt in eine eigene Schale; Hände oder Füße einer Kundin kommen nie in ein gemeinsames Paraffingerät.",
  ],
  intro: [
    "Eine Spa-Pediküre ist keine Nagelbehandlung. Es gibt kein Nageldesign und keinen Gellack. Zu einer Sitzung gehören Fußbad, Peeling, Nagelhautpflege, das Glätten der Fersen und eine Massage, danach eine Maske oder Paraffin; eine Spa-Maniküre macht dasselbe für die Hände. Die Kundin kommt, um zu entspannen. Gleichzeitig verbreiten sich an den Füßen Pilze und Infektionen am leichtesten, wenn die Hygiene nachlässt; der Teil, den die Kundin nie sieht, ist deshalb der wichtigste.",
    "Dieser Artikel folgt der Lektion „Spa hand and foot treatments: understand them to stay clean and safe“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Es ist die Theoriehälfte des Themas. Danach verstehen Sie, warum die Fußwanne nach jeder Kundin geschrubbt wird, wann Sie nicht behandeln, wie weit Sie an den Fersen gehen und wie Sie Paraffin hygienisch verwenden. Den Ablauf am Behandlungsplatz beschreibt der Artikel [Kosmetische Fußpflege im Spa: Ablauf](lesson:spa-tay-chan).",
  ],
  sections: [
    {
      id: "spa-oder-nagelbehandlung",
      title: "Was eine Spa-Behandlung für Hände und Füße ist und was sie von der Nagelbehandlung unterscheidet",
      blocks: [
        { p: "Eine Nagelbehandlung endet mit schön lackierten Nägeln. Eine Spa-Behandlung für Hände und Füße endet mit sauberen, weichen Händen und Füßen und einer Kundin, die sich ausgeruht hat. Das Tempo ist deshalb ganz anders: langsam, warm und ruhig. Warme Tücher, warmes Wasser, leise Musik und wenig Gespräch, wenn die Kundin ihre Ruhe möchte." },
        {
          table: {
            head: ["Teil", "Wozu er dient"],
            rows: [
              ["Fußbad", "Reinigt und weicht die Haut auf"],
              ["Peeling", "Entfernt trockene Haut mit einem feinen Peeling"],
              ["Nagelhautpflege", "Sauber, ordentlich und gepflegt, ohne Lack"],
              ["Glätten der Fersen", "Glattere Fersen, die ihre schützende Hornhaut behalten"],
              ["Massage", "Hilft der Kundin, sich zu entspannen"],
              ["Maske oder Paraffin", "Ein Extra je nach Behandlung; warmes Paraffin macht die Haut weich und hält Feuchtigkeit"],
            ],
          },
        },
        { p: "Langsam arbeiten heißt nie, einen Hygieneschritt auszulassen. Möchte die Kundin geschnittene Nagelhaut, gekürzte Nägel und Lack, ist das eine andere Leistung: siehe [Maniküre Anleitung mit Pediküre](lesson:cham-soc-mong-co-ban)." },
      ],
    },
    {
      id: "fusswanne-hygiene",
      title: "Hygiene der Fußwanne bei der Pediküre: Eine Einlage ersetzt keine Reinigung",
      blocks: [
        { p: "Ein Fall, der ständig vorkommt: Im Studio ist viel los, die Fußwanne wird nur geleert, ausgespült und für die nächste Kundin gefüllt. Sie sieht sauber aus. Doch Haut- und Seifenreste haften an den Wänden der Wanne und in den Leitungen eines Whirlpool-Fußbads, wo Bakterien und Pilze gut gedeihen. Ein kleiner Kratzer am Fuß der nächsten Kundin genügt." },
        { p: "Die Lektion nimmt ihr Beispiel aus der [Hygieneanleitung der Stadt Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) in Finnland: Fußwannen werden mit Einlagen verwendet, und Pediküre-Instrumente werden immer sterilisiert, zum Beispiel im Autoklaven, und getrennt von anderen Instrumenten aufbewahrt." },
        { img: { src: img("lot-tui-moi-vao-bon-ngam-chan"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen kniet und legt eine neue durchsichtige Einlage in eine weiße Porzellan-Fußwanne, die auf einem Handtuch steht", caption: "Eine neue Einlage für jede Kundin." } },
        { p: "Die Einlage ist nur die erste Schutzschicht. Nach jeder Kundin wird die Wanne trotzdem in dieser Reihenfolge behandelt:" },
        {
          ol: [
            "Einlage entfernen.",
            "Wanne mit Seife und Bürste reinigen.",
            "Abspülen.",
            "Desinfizieren und die volle Einwirkzeit laut Etikett abwarten.",
          ],
        },
        { img: { src: img("co-rua-bon-ngam-chan-sau-moi-khach"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen kniet neben einer Fußwanne ohne Einlage und schrubbt sie innen mit einer Bürste, daneben eine weiße Sprühflasche", caption: "Erst mit Seife und Bürste schrubben, dann desinfizieren." } },
        { p: "Die Reinigung muss zuerst kommen, weil Schmutz die Wirkung von Desinfektionsmitteln schwächt. Ein Whirlpool-Fußbad mit Leitungen braucht die zusätzlichen Schritte des Herstellers und am Ende des Tages eine gründlichere Reinigung. Wie Metallinstrumente sterilisiert werden, beschreibt die Lektion [Instrumente nach jeder Kundin](lesson:ve-sinh-dung-cu)." },
        { note: "Die Hygieneregeln hier nehmen die Anleitung der Stadt Helsinki als Beispiel aus Finnland. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Ort zu Ort verschieden" },
      ],
    },
    {
      id: "vor-dem-fussbad",
      title: "Füße und Hände vor dem Fußbad genau ansehen",
      blocks: [
        { p: "Bevor die Füße der Kundin das Wasser berühren, sehen Sie sich Füße und Hände genau an, auch zwischen den Zehen. Diese Zeichen sind ein Grund, die Stelle auszulassen, manchmal den Termin zu verschieben, und der Kundin einen Arztbesuch zu empfehlen:" },
        {
          ul: [
            "Weiße, schuppende, rissige oder juckende Haut zwischen den Zehen.",
            "Verdickte, verfärbte oder bröckelnde Nägel.",
            "Warzen.",
            "Offene Wunden; gerötete, heiße, schmerzhafte Schwellungen.",
          ],
        },
        { img: { src: img("kiem-tra-ke-ngon-chan-truoc-khi-ngam"), alt: "Eine Hand im schwarzen Handschuh spreizt sanft zwei Zehen einer Kundin, deren Fuß auf einem weißen Handtuch liegt, um die Haut dazwischen anzusehen", caption: "Die Haut zwischen den Zehen wird bei der Kontrolle leicht übersehen." } },
        { p: "Eine Kosmetikerin stellt keine Diagnosen; sie sagt nur, was sie sieht. Es gibt noch einen Grund, nicht zu behandeln: Instrumente und Wanne, die mit dieser Haut in Kontakt waren, könnten das Problem an eine andere Kundin weitergeben. Wie Sie es der Kundin sagen, steht in der Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "diabetes",
      title: "Pediküre bei Diabetes oder schlechter Durchblutung: viel mehr Vorsicht",
      blocks: [
        { p: "Bei Kundinnen mit Diabetes oder schlechter Durchblutung in den Füßen kann das Gefühl in den Füßen vermindert sein. Sie merken womöglich nicht, dass das Wasser zu heiß ist oder die Haut aufgeschürft wurde. Und ein kleiner Schnitt kann sehr lange brauchen, um zu heilen. Deshalb ändert sich die Methode:" },
        {
          ul: [
            "Das Wasser ist nur lauwarm, und Sie testen es zuerst selbst.",
            "Ein kurzes Bad.",
            "Keine Klingen, nichts schneiden.",
            "Kein heißes Paraffin.",
            "Eine sehr sanfte Massage.",
          ],
        },
        { note: "Ein Fuß mit Geschwür oder Wunde: nicht behandeln und der Kundin raten, zur Ärztin, zum Arzt oder zu einer Podologin zu gehen. Zur Fußpflege bei Diabetes verweist die Lektion auf die [Hinweise von Diabetes UK](https://www.diabetes.org.uk/about-diabetes/complications/feet/taking-care-of-your-feet).", kind: "warn", title: "Wann Sie nicht behandeln" },
      ],
    },
    {
      id: "fussbad-peeling-nagelhaut",
      title: "Wie lange das Fußbad dauert, wie gepeelt wird und wie weit die Nagelhautpflege geht",
      blocks: [
        {
          table: {
            head: ["Schritt", "Wie", "Grenze"],
            rows: [
              ["Fußbad", "Warm, nicht heiß, zuerst am eigenen Handgelenk getestet. Meist etwa fünf bis zehn Minuten, wie die Behandlung es vorsieht", "Zu lange gebadet, weicht die Haut auf und wird leicht zu stark abgefeilt"],
              ["Salze, Öle", "Produkte für die Füße", "In der Dosierung des Herstellers"],
              ["Peeling", "Ein feines Peeling wie Zucker oder feines Salz, in sanften Kreisen. An den Fersen gründlicher, an den Händen viel leichter, weil die Haut dort dünner ist", "Nie über Kratzer, Risse oder gereizte Haut"],
              ["Nagelhaut", "Nagelhautentferner auftragen, dann sanft zurückschieben", "Die lebende Haut um den Nagel ist eine Schutzbarriere: nie hineinschneiden"],
            ],
          },
        },
        { img: { src: img("thu-nuoc-ngam-chan-bang-co-tay"), alt: "Eine Kosmetikerin kniet neben einer Fußwanne mit Einlage und taucht die Innenseite ihres Handgelenks ins Wasser, um die Wärme zu prüfen, die Füße der Kundin warten daneben auf einem Handtuch", caption: "Prüfen Sie das Wasser mit dem eigenen Handgelenk, bevor die Kundin die Füße hineinstellt." } },
        { p: "Lose, trockene Hautstückchen um den Nagel werden nur geschnitten, wenn Sie dafür ausgebildet sind, und nur mit sterilisierter Hautzange. Bei einer Spa-Behandlung für Hände und Füße werden die Nägel nur gereinigt, in Form gebracht und gepflegt, nicht lackiert." },
        { img: { src: img("tay-da-chet-mu-ban-tay-nhe-nhang"), alt: "Eine Kosmetikerin massiert sanft ein Peeling in den Handrücken einer liegenden Kundin ein, die Hand ruht auf einem ordentlich gefalteten cremefarbenen Handtuch", caption: "Die Haut der Hände ist viel dünner als die der Füße, also ist die Hand viel leichter." } },
      ],
    },
    {
      id: "hornhaut-fersen",
      title: "Hornhaut an den Fersen entfernen? Glätten, nicht ganz abtragen",
      blocks: [
        { p: "Bei Hornhaut an den Fersen ist das Ziel der Behandlung glatt, nicht weg. Hornhaut schützt den Fuß, und wer sie ganz abträgt, nimmt ihm diesen Schutz." },
        {
          ul: [
            "Mit einer Fußfeile leicht und gleichmäßig arbeiten.",
            "Hornhauthobel und Skalpelle: nicht verwenden, wenn die Vorschriften Ihres Arbeitsorts und Ihre Ausbildung es nicht erlauben. Vielerorts ist das Aufgabe einer Podologin oder eines Podologen.",
            "Tiefe, blutende oder schmerzende Risse: der Kundin einen Arztbesuch empfehlen.",
          ],
        },
      ],
    },
    {
      id: "massage-maske-paraffin",
      title: "Hand- und Fußmassage und Paraffinbad: entspannend, aber trotzdem sauber",
      blocks: [
        { p: "Die Massage ist der Teil der Behandlung, an den sich die Kundin am meisten erinnert. Arbeiten Sie mit mittlerem Druck und fragen Sie nach. Lange Streichungen laufen von den Zehen und Fingern zum Handgelenk und Knöchel und die Wade hinauf, Richtung Herz. Nie auf Krampfadern drücken. Druck auf die Fußsohle zur Entspannung ist in Ordnung, versprechen Sie aber nicht, dass er etwas heilt." },
        { h3: "Paraffin hygienisch verwenden" },
        { p: "Masken und Paraffin sind Extras, je nach Behandlung. Warmes Paraffin macht die Haut weich und hält Feuchtigkeit. Die Temperatur richtet sich nach dem Hersteller, Sie testen es immer zuerst am eigenen Handgelenk, und es kommt nur auf unverletzte Haut." },
        {
          ul: [
            "Hände oder Füße einer Kundin nie direkt in ein gemeinsames Paraffingerät tauchen.",
            "Paraffin in eine eigene Schale nehmen und mit dem Pinsel auftragen oder Einzelportionen für eine Kundin verwenden.",
            "Benutztes Paraffin wird entsorgt und nie zurück ins Gerät gegossen.",
          ],
        },
        { img: { src: img("quet-paraffin-len-tay-bang-co-tu-bat-rieng"), alt: "Eine Kosmetikerin trägt auf einem Steintisch mit dem Pinsel Paraffin auf die Hand einer Kundin auf, daneben eine kleine Porzellanschale mit separat abgefülltem Paraffin und dahinter das Gerät", caption: "Paraffin in eine eigene Schale gefüllt und mit dem Pinsel aufgetragen; die Hand der Kundin kommt nie ins Gerät." } },
        { p: "Der Grund ist einfach: Warmes Paraffin ist nicht heiß genug, um Bakterien abzutöten. Ein Gerät, in das jede Hand getaucht wird, gibt Bakterien von einer Kundin an die nächste weiter." },
        { h3: "Hinweise und Notizen" },
        { p: "Schließen Sie mit einer Feuchtigkeitspflege ab und raten Sie der Kundin, Hände und Füße jeden Tag einzucremen. Fersen mit vielen Rissen oder eingewachsene Zehennägel sieht sich besser eine Podologin oder ein Podologe an. In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang), wie die Haut aussah, was Sie gemacht haben und welchen Druck sie mag. Kommt sie wieder, zeigt ein Blick in die Notizen, ob ihre Fersen besser geworden sind." },
      ],
    },
  ],
  faq: [
    {
      q: "Was gehört zu einer Spa-Pediküre oder Spa-Maniküre?",
      a: "Zu einer Sitzung gehören Fußbad, Peeling, Nagelhautpflege, das Glätten der Fersen und eine Massage, je nach Behandlung dazu eine Maske oder Paraffin. Anders als bei einer Nagelbehandlung gibt es kein Nageldesign und keinen Gellack; die Nägel werden nur gereinigt, in Form gebracht und gepflegt.",
    },
    {
      q: "Wie lange dauert das Fußbad bei der Pediküre?",
      a: "Meist etwa fünf bis zehn Minuten, wie die Behandlung des Studios es vorsieht, in warmem, nicht heißem Wasser. Wer zu lange badet, weicht die Haut auf, und sie wird im nächsten Schritt sehr leicht zu stark abgefeilt.",
    },
    {
      q: "Sollte Hornhaut an den Fersen mit einer Klinge entfernt werden?",
      a: "An den Fersen ist das Ziel glatt, nicht weg, denn Hornhaut schützt den Fuß. Bei einer Spa-Behandlung werden die Fersen leicht mit einer Fußfeile bearbeitet. Hornhauthobel sind nur für Personen, die dafür ausgebildet sind und sie an ihrem Arbeitsort verwenden dürfen. Tiefe, blutende oder schmerzende Risse sollten ärztlich angesehen werden.",
    },
    {
      q: "Dürfen Menschen mit Diabetes eine Spa-Pediküre bekommen?",
      a: "Nur mit großer Vorsicht, denn das Gefühl in den Füßen kann vermindert sein und kleine Schnitte heilen langsam. Das Wasser ist lauwarm und vorher getestet, das Bad kurz, es gibt keine Klingen, nichts wird geschnitten, kein heißes Paraffin, und die Massage ist sehr sanft. Bei einem Geschwür oder einer Wunde am Fuß wird nicht behandelt, und die Kundin sollte zur Ärztin, zum Arzt oder zu einer Podologin gehen.",
    },
    {
      q: "Was bewirkt ein Paraffinbad für Hände und Füße?",
      a: "Warmes Paraffin macht die Haut weich und hält Feuchtigkeit. Es kommt nur auf unverletzte Haut, mit der Temperatur, die der Hersteller angibt, nachdem die Kosmetikerin es am eigenen Handgelenk getestet hat. Das Paraffin wird in eine eigene Schale gefüllt und mit dem Pinsel aufgetragen, oder es werden Einzelportionen verwendet, und danach wird es entsorgt.",
    },
    {
      q: "Muss eine Fußwanne mit Einlage trotzdem nach jeder Kundin gereinigt werden?",
      a: "Ja. Eine Einlage ersetzt nicht die Reinigung. Nach jeder Kundin wird die Einlage entfernt, die Wanne mit Seife und Bürste geschrubbt, abgespült und mit der vollen Einwirkzeit laut Etikett desinfiziert. Die Reinigung kommt zuerst, weil Schmutz die Wirkung von Desinfektionsmitteln schwächt.",
    },
  ],
  related: ["spa-tay-chan", "cham-soc-mong-co-ban-hieu-dung", "ve-sinh-dung-cu", "khi-nao-khong-lam"],
};

export default article;
