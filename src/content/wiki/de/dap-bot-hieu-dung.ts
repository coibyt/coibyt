import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-sind-acrylnaegel",
  lesson: "dap-bot-hieu-dung",
  category: "nail",
  title: "Was sind Acrylnägel? Wie Acryl aushärtet, das Verhältnis von Liquid zu Pulver und sicheres Arbeiten",
  metaTitle: "Was sind Acrylnägel? Mischverhältnis, Primer und MMA",
  metaDescription:
    "Was Acrylnägel sind, wie Acryl ohne Lampe aushärtet, zu nasse und zu trockene Perlen, Primer, warum Acryl sich löst, Dämpfe und Staub, MMA, Auffüllen, Ablösen.",
  keyword: "Was sind Acrylnägel",
  keywords: ["Acryl Liquid Pulver Verhältnis", "Acrylperle zu nass", "Acrylnägel lösen sich", "MMA in Acrylnägeln", "Acrylnägel ohne UV-Lampe", "Acrylnägel auffüllen wie oft", "Acrylnägel entfernen"],
  excerpt: "Acrylnägel entstehen aus Liquid und Pulver, die ohne Lampe an der Luft aushärten. Das Mischverhältnis, der Aufbau, Primer, MMA und wie Dämpfe und Staub nicht im Studio bleiben.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-dap-bot-acrylic-cho-khach-tai-salon"),
    alt: "Eine Nageldesignerin mit dunklem, tief gebundenem Dutt und schwarzen Handschuhen modelliert Acryl für eine blonde Kundin an einem Steintisch mit eingebauter Staubabsaugung",
  },
  takeaways: [
    "Acryl besteht aus **Liquid und Pulver**. Sobald beides zusammenkommt, beginnt die Reaktion sofort an der Luft, ohne Lampe, und die Perle härtet innerhalb weniger Minuten aus.",
    "Am wichtigsten ist das **Mischverhältnis von Liquid zu Pulver**: Eine gute Perle ist feucht glänzend und rund, behält ihre Form und sackt nur leicht ab.",
    "Primer kommt hauchdünn und nur auf die Nagelplatte. Liquid, Primer und nicht ausgehärtetes Acryl **berühren nie die Haut**.",
    "Das Liquid riecht stark und ist entzündlich: Absaugung am Arbeitsplatz, Deckel drauf, keine offene Flamme, keine Reste in den Ausguss.",
    "Hat sich Acryl gelöst, wird der abgehobene Teil **vor dem Auffüllen weggefeilt**, nie überbaut. Aufgefüllt wird meist alle 2–3 Wochen.",
  ],
  intro: [
    "Was sind Acrylnägel? Es sind Nagelverlängerungen aus Acryl, einer Technik, die es schon sehr lange gibt, die sehr stabil ist und die viele Kundinnen bis heute wählen. Acryl verzeiht aber kein nachlässiges Arbeiten. Falsches Mischverhältnis, falscher Aufbau oder Produkt auf der Haut, und die Nägel lösen sich, brechen, manchmal entwickelt die Kundin eine Allergie.",
    "Dieser Artikel folgt der Lektion „Acrylic: understand it for lasting, safe nails“ aus dem Nagelkurs der VaraaAi Academy. Danach verstehen Sie, wie Acryl aushärtet, erkennen an einer Perle, ob sie zu nass oder zu trocken ist, wissen, warum Acryl sich löst, und richten Ihren Arbeitsplatz so ein, dass Dämpfe und Staub nicht im Studio bleiben.",
  ],
  sections: [
    {
      id: "wie-acryl-aushaertet",
      title: "Wie Acryl ohne Lampe aushärtet",
      blocks: [
        { p: "Das System hat zwei Teile: die Flüssigkeit, in der Branche einfach Liquid genannt, und das Pulver. Berührt ein mit Liquid getränkter Pinsel das Pulver, vermischen sich beide, und die Reaktion beginnt sofort, an der offenen Luft. Innerhalb weniger Minuten wird aus der weichen Perle eine feste Masse." },
        { p: "Das ist der größte Unterschied zum Gel. Gel härtet erst unter der Lampe aus, Acryl wartet auf niemanden. Für das Setzen und Andrücken der Perle bleibt sehr wenig Zeit, die Hand muss also ruhig und entschlossen arbeiten. Deshalb übt jede, die Acryl lernt, zuerst an Übungsnägeln, bevor sie an Kundinnen arbeitet." },
      ],
    },
    {
      id: "mischverhaeltnis",
      title: "Das Mischverhältnis von Liquid zu Pulver: richtig, zu nass, zu trocken",
      blocks: [
        { p: "Eine richtige Perle ist feucht glänzend und rund. Auf den Nagel gesetzt, behält sie ihre Form und sackt dann langsam ein wenig ab, ohne zu verlaufen. Jede Marke hat ihr eigenes Verhältnis, also lesen Sie die Herstelleranleitung und trainieren Sie die Hand, bis es sitzt." },
        { img: { src: img("hat-bot-acrylic-tron-bong-tren-dau-co"), alt: "Die Spitze eines Acrylpinsels berührt einen Tiegel mit rosa Pulver, auf dem Pinsel sitzt eine runde, glatte, feucht glänzende Perle", caption: "Die richtige Perle: rund und feucht glänzend, weder tropfend noch trocken und krümelig." } },
        {
          table: {
            head: ["Perle", "Anzeichen", "Ergebnis"],
            rows: [
              ["Richtiges Verhältnis", "Feucht glänzend, rund; behält die Form und sackt nur leicht ab", "Glatte, feucht glänzende Oberfläche ohne Poren nach dem Andrücken"],
              ["Zu nass (viel Liquid, wenig Pulver)", "Verläuft, flutet Seitenwälle und Nagelhautbereich", "Härtet langsam und ist danach schwach. Nicht reagiertes Liquid kann sich auf der Haut sammeln, ein Weg zur Allergie"],
              ["Zu trocken (wenig Liquid, viel Pulver)", "Körnige Oberfläche mit winzigen Poren, krümelige Kante", "Haftet schlecht und löst sich leicht. Die poröse Oberfläche nimmt Schmutz und Verfärbungen an"],
            ],
          },
        },
        { img: { src: img("loi-hat-bot-qua-uot-chay-tran-len-da"), alt: "Nahaufnahme eines Nagels mit einer viel zu nassen rosa Acrylschicht, das Produkt läuft am Nagelansatz auf die Haut und seitlich am Finger herab", caption: "Das Bild zeigt einen Fehler: Eine zu nasse Perle ist rund um den Nagel auf die Haut gelaufen." } },
        { img: { src: img("loi-hat-bot-qua-kho-mat-bot-san-co-lo"), alt: "Nahaufnahme eines rosa Acrylnagels mit rauer Oberfläche voller winziger Poren und einer krümeligen Kante", caption: "Das Bild zeigt einen Fehler: Eine zu trockene Perle ergibt eine körnige, löchrige Oberfläche und eine bröselige Kante." } },
        { note: "Ob Ihr Verhältnis stimmt, sehen Sie an der Oberfläche, die Sie gerade angedrückt haben: glatt, feucht glänzend und ohne Poren heißt, es passt.", kind: "tip", title: "So prüfen Sie sich selbst" },
      ],
    },
    {
      id: "aufbau-und-primer",
      title: "Der Aufbau eines Acrylnagels und wozu Primer dient",
      blocks: [
        { p: "Im Aufbau gleicht Acryl dem [Aufbaugel](lesson:builder-gel-hieu-dung): dünn direkt an der Nagelhaut, dünn an der Spitze und am dicksten am Apex über der Stresszone, wo der Nagel das Nagelbett verlässt, leicht nach hinten versetzt. Von der Spitze gesehen ist die C-Kurve auf beiden Seiten gleichmäßig, die Seitenwälle gerade und sauber. Bei Verlängerungen zählt das noch mehr, denn je länger der Nagel, desto größer die Kraft, die ihn jeden Tag biegt." },
        { img: { src: img("cau-truc-mong-bot-diem-apex-nhin-tu-canh-ben"), alt: "Eine rosa Acrylverlängerung von der Seite, dünn an der Nagelhaut, in der Mitte am höchsten und zur Spitze fein auslaufend" } },
        { p: "Ob Acryl gut haftet, entscheidet sich bei der Vorarbeit: trocken arbeiten ohne Handbad, die Nagelhaut zurückschieben und das dünne Häutchen entfernen, das noch auf der Nagelplatte haftet, leicht mattieren, bis der Glanz weg ist, dann Staub und Fett entfernen. Erst danach kommt der Primer." },
        { img: { src: img("thoa-primer-mong-chi-tren-mat-mong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen tupft mit dem kleinen Pinsel aus dem Flaschendeckel eine dünne Schicht Primer auf einen Naturnagel, mit deutlichem Abstand zur Haut", caption: "Primer bleibt auf der Nagelplatte, mit Abstand zur Haut an der Nagelhaut und in den Ecken." } },
        { note: "Es gibt säurehaltige und säurefreie Primer. In beiden Fällen gilt: hauchdünn, nur auf die Nagelplatte, nie auf die Haut, denn Primer kann sie verätzen. Welchen Sie verwenden, wie Sie ihn auftragen und wie lange er trocknet, richtet sich nach der Anleitung der Acrylmarke, mit der Sie arbeiten.", kind: "warn", title: "Primer gehört nicht auf die Haut" },
      ],
    },
    {
      id: "acryl-loest-sich",
      title: "Warum sich Acrylnägel am Nagelansatz lösen",
      blocks: [
        { p: "Die Kundin kommt nach einer Woche wieder, und das Acryl hat sich an der Nagelhaut abgehoben. Meist ist es einer dieser sechs Gründe:" },
        {
          ul: [
            "Der Nagel wurde nicht gründlich vorbereitet.",
            "Zu wenig Primer oder zu viel.",
            "Acryl auf der Haut oder in den Ecken.",
            "Eine zu dicke Kante an der Nagelhaut.",
            "Eine zu trockene Perle.",
            "Kein Apex, sodass sich der Nagel jeden Tag biegt.",
          ],
        },
        { img: { src: img("mong-bot-bi-ho-o-chan-mong"), alt: "Nahaufnahme eines rosa Acrylnagels, der sich am Nagelansatz löst, die Acrylkante ist angehoben und darunter zeigt sich ein heller, sichelförmiger Spalt", caption: "Acryl, das sich am Nagelansatz löst: Die Kante hat sich gehoben, darunter ist ein Spalt entstanden." } },
        { note: "Sehen Sie eine Ablösung, bauen Sie nicht darüber. Unter dem abgehobenen Teil können Wasser und Schmutz eingeschlossen sein, und neues Acryl versiegelt sie. Feilen Sie den gelösten Teil zuerst weg und füllen Sie dann auf.", kind: "warn", title: "Ablösungen nie überbauen" },
      ],
    },
    {
      id: "daempfe-staub-liquid",
      title: "Acryl-Dämpfe, Feilstaub und ein sicherer Arbeitsplatz",
      blocks: [
        { p: "Das Liquid riecht sehr stark, verdunstet schnell und ist entzündlich. Die [Hygieneanleitung der Stadt Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) in Finnland sagt es deutlich: Wo Acrylnägel gemacht werden, braucht der Arbeitsplatz eine ausreichend wirksame örtliche Absaugung, und auch Feilstaub muss an der Entstehungsstelle abgesaugt werden, damit er sich nicht im Studio verteilt. Das ist ein Beispiel aus Finnland; die Vorschriften unterscheiden sich von Land zu Land und von Stadt zu Stadt. Was in Ihrem Bundesland oder Kanton gilt, erfahren Sie beim zuständigen Gesundheitsamt. Der Grundsatz bleibt derselbe: Dämpfe und Staub dort absaugen, wo sie entstehen, und beim Feilen eine Maske tragen." },
        { img: { src: img("dua-mong-bot-tren-mieng-hut-bui-tai-ban"), alt: "Eine Nageldesignerin mit Maske und schwarzen Handschuhen feilt die Nägel einer Kundin direkt über einer runden, in den Steintisch eingelassenen Absaugöffnung", caption: "Feilen direkt über der Absaugung: Der Staub wird nach unten gezogen, statt zur Nageldesignerin und zur Kundin aufzusteigen." } },
        { p: "Ein paar kleine Gewohnheiten im Umgang mit dem Liquid lohnen sich jeden Tag:" },
        {
          ul: [
            "Nur wenig umfüllen, genug für eine Kundin, in ein kleines Dappenglas mit Deckel. Abdecken, sobald Sie es nicht benutzen.",
            "Die große Flasche direkt nach dem Umfüllen schließen.",
            "Von Flammen und Wärmequellen fernhalten.",
            "Liquidreste kommen nie in den Ausguss. Entsorgen Sie sie so, wie es das Sicherheitsdatenblatt des Produkts und die Abfallvorschriften an Ihrem Arbeitsort vorgeben.",
            "Mit Liquid getränkte Tücher kommen in einen Abfalleimer mit Deckel.",
          ],
        },
        { img: { src: img("day-nap-chai-liquid-va-chen-nho-co-nap"), alt: "Eine Hand im schwarzen Handschuh schraubt den Deckel auf eine kleine Glasflasche, daneben ein abgedecktes Glasschälchen und ein gelber Abfalleimer mit Deckel" } },
        { p: "Zur Allergie genügt hier ein Satz: Liquid und noch nicht ausgehärtetes Acryl berühren nie die Haut der Kundin und nie Ihre eigene. Alles Weitere steht in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "mma-liquid",
      title: "Was ist MMA im Acryl-Liquid, und warum Sie es meiden",
      blocks: [
        { p: "Manche Liquids werden mit MMA hergestellt. In den USA ließ die Lebensmittel- und Arzneimittelbehörde FDA schon in den 1970er-Jahren Liquids aus reinem MMA vom Markt nehmen, nachdem es viele Fälle geschädigter Nägel und Haut gegeben hatte ([Informationen der FDA](https://www.fda.gov/cosmetics/cosmetic-products/nail-care-products)). In Deutschland rät das Bundesinstitut für Risikobewertung (BfR) den Herstellern, MMA in Pulver-Liquid-Systemen nicht zu verwenden ([BfR-Stellungnahme 014/2012](https://www.bfr.bund.de/cm/349/liquid-agents-for-nail-modelling-with-high-methyl-methacrylate-contents-present-a-health-risk.pdf)). Liquids für Profis enthalten meist andere Monomere, etwa EMA." },
        { note: "Kaufen Sie nur klar gekennzeichnete Produkte mit Sicherheitsdatenblatt, bei einem Lieferanten, dem Sie vertrauen. Auffällig billig, kein klares Etikett, kein Sicherheitsdatenblatt: nicht kaufen.", kind: "warn", title: "Das Liquid auswählen" },
      ],
    },
    {
      id: "auffuellen-und-entfernen",
      title: "Wie oft Acrylnägel aufgefüllt werden und wie man sie entfernt",
      blocks: [
        { p: "Während der Nagel herauswächst, wandert das Acryl langsam Richtung Spitze und nimmt den Apex mit. Der Nagel wird kopflastig, bricht und löst sich leichter. Üblicherweise kommt die Kundin deshalb alle 2–3 Wochen zum Auffüllen. Seien Sie ehrlich zu ihr: Acryl ist sehr stabil, aber der Naturnagel darunter braucht trotzdem eine schonende Behandlung. Nicht knibbeln und die Nägel nicht als Werkzeug zum Aufhebeln oder Öffnen benutzen." },
        { p: "Acryl löst sich in Aceton, braucht dafür aber deutlich länger als Gel. Zuerst wird der Großteil des Acryls abgefeilt, dann in Aceton eingeweicht, und nur die aufgeweichten Teile werden sanft abgeschoben. Nie hebeln, nie abbrechen. Die Schritte sind dieselben wie beim [Gel richtig entfernen](lesson:thao-gel), nur mit mehr Geduld." },
        { img: { src: img("u-acetone-bang-giay-bac-de-thao-bot"), alt: "Die Hand einer Kundin auf einem Kissen, fünf Fingerspitzen in Alufolie gewickelt, daneben steht eine kleine Sanduhr", caption: "Das Einweichen in Aceton braucht Zeit, bei Acryl länger als bei Gel." } },
        { p: "Ist das klar, geht es mit dem Praxisartikel weiter: [Acrylnägel modellieren, Schritt für Schritt](lesson:dap-bot-acrylic), wo Sie das Aufnehmen der Perle und den Aufbau mit drei Perlen auf der Schablone üben." },
      ],
    },
    {
      id: "acryl-bestand",
      title: "Liquid und Pulver im Lagerbestand im Blick behalten",
      blocks: [
        { p: "Liquid und Pulver müssen aus einer verlässlichen Quelle kommen, und mitten in der Arbeit ohne Vorrat dazustehen und in Eile etwas ohne Etikett zu kaufen, sollten Sie vermeiden. In VaraaAi können Sie diese Produkte in Ihren [Lagerbestand](lesson:kho-hang) aufnehmen, damit Sie wissen, wann Sie nachbestellen müssen. Bekannte Allergien einer Kundin gehören in ihre [Kundenkartei](lesson:khach-hang), damit auch die Kollegin, die sie beim nächsten Mal betreut, davon weiß, bevor sie das Liquid öffnet." },
      ],
    },
  ],
  faq: [
    {
      q: "Brauchen Acrylnägel eine UV- oder LED-Lampe?",
      a: "Nein. Berührt ein mit Liquid getränkter Pinsel das Pulver, beginnt die Reaktion sofort an der Luft, und die Perle härtet innerhalb weniger Minuten ohne Lampe aus. Weil Acryl nicht wartet, muss die Nageldesignerin jede Perle zügig setzen und andrücken.",
    },
    {
      q: "Was ist das richtige Verhältnis von Liquid zu Pulver bei Acryl?",
      a: "Eine richtige Perle ist feucht glänzend und rund. Auf dem Nagel behält sie ihre Form, sackt dann leicht ab, ohne zu verlaufen, und nach dem Andrücken ist die Oberfläche glatt, feucht glänzend und ohne Poren. Jede Marke hat ihr eigenes Verhältnis, also lesen Sie die Anleitung und üben Sie zuerst an Übungsnägeln.",
    },
    {
      q: "Warum lösen sich Acrylnägel am Nagelansatz?",
      a: "Meist wegen hastiger Vorarbeit, zu wenig oder zu viel Primer, Acryl auf der Haut, einer zu dicken Kante an der Nagelhaut, einer zu trockenen Perle oder eines fehlenden Apex. Eine Ablösung wird nie überbaut: Der gelöste Teil wird zuerst weggefeilt, dann wird aufgefüllt.",
    },
    {
      q: "Was ist MMA bei Acrylnägeln?",
      a: "MMA ist ein Stoff, der zur Herstellung von Acryl-Liquid verwendet wurde. Die US-Behörde FDA ließ Liquids aus reinem MMA nach vielen Fällen geschädigter Nägel und Haut vom Markt nehmen, und das deutsche BfR rät Herstellern, MMA in Pulver-Liquid-Systemen nicht zu verwenden. Profi-Liquids enthalten meist andere Monomere wie EMA.",
    },
    {
      q: "Wie oft müssen Acrylnägel aufgefüllt werden?",
      a: "Üblich sind 2–3 Wochen. Mit dem Wachstum wandern Acryl und Apex Richtung Spitze, der Nagel wird kopflastig und bricht oder löst sich leichter. Pünktliches Auffüllen bringt den Aufbau wieder an die richtige Stelle.",
    },
    {
      q: "Kann man Acrylnägel mit Aceton entfernen?",
      a: "Ja. Acryl löst sich in Aceton, braucht aber deutlich länger als Gel. Die Nageldesignerin feilt den Großteil ab, weicht die Nägel in Aceton ein und schiebt nur das aufgeweichte Produkt sanft ab. Acryl wird nie vom Nagel gehebelt oder abgebrochen.",
    },
  ],
  related: ["dap-bot-acrylic", "fill-mong-hieu-dung", "noi-mong-form-hieu-dung", "di-ung-hoa-chat"],
};

export default article;
