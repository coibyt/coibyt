import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "hauttypen-gesicht-hautzustand",
  lesson: "spa-soi-da-hieu-dung",
  category: "spa",
  title: "Hauttypen im Gesicht und Hautzustand: fettige, trockene, Misch- und sensible Haut erklärt",
  metaTitle: "Hauttypen im Gesicht: fettig, trocken, Mischhaut, sensibel",
  metaDescription:
    "Hauttypen und Hautzustand: warum fettige Haut feuchtigkeitsarm sein kann, worauf eine Hautanalyse achtet, was der Anamnesebogen fragt und wann zum Arzt.",
  keyword: "Hauttypen",
  keywords: [
    "Hauttyp bestimmen",
    "Hauttyp und Hautzustand Unterschied",
    "trockene oder feuchtigkeitsarme Haut",
    "fettige Haut feuchtigkeitsarm",
    "was ist Mischhaut",
    "Anamnesebogen Kosmetik",
    "Waxing bei Isotretinoin",
  ],
  excerpt: "Die fünf Hauttypen, die fünf häufigsten Hautzustände und warum man beides nie verwechseln darf, dazu die Fragen, die eine Kosmetikerin vor jeder Behandlung stellt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-spa-chuan-bi-soi-da-cho-khach"),
    alt: "Eine Kosmetikerin in cremefarbener Tunika steht neben einer Kundin auf der Behandlungsliege, daneben eine runde Lupenleuchte, in einem Raum aus Travertin mit Bogenfenstern",
  },
  takeaways: [
    "Der **Hauttyp** ist ziemlich beständig: normal, trocken, fettig, Mischhaut, sensibel. Der **Hautzustand** ändert sich mit Jahreszeit, Produkten, Alter und Schlaf.",
    "Fehlt der Haut Fett, ist sie trocken. Fehlt ihr Feuchtigkeit, ist das ein Zustand, den jeder Hauttyp haben kann, **auch fettige Haut**.",
    "Lesen Sie die Haut mit Augen, Händen und Fragen: gereinigte Haut, gutes Licht, Lupenleuchte und ein Anamnesebogen, der nach Allergien, Medikamenten und Pflegeprodukten fragt.",
    "Nimmt die Kundin Isotretinoin oder hat sie es vor weniger als etwa sechs Monaten abgesetzt: kein Waxing. Haut unter Retinoiden oder Säuren: kein kräftiges Peeling.",
    "Eine Kosmetikerin **stellt keine Diagnosen**. Bereitet Ihnen etwas Sorgen, lassen Sie die Stelle aus, beschreiben Sie, was Sie sehen, und empfehlen Sie einen Arztbesuch.",
  ],
  intro: [
    "Hauttypen im Gesicht werden meist in fünf Gruppen eingeteilt: normal, trocken, fettig, Mischhaut und sensibel. Diese fünf Namen zu kennen ist aber nur die halbe Arbeit. Die andere Hälfte ist der Hautzustand, der sich mit der Jahreszeit und mit jeder neuen Creme verschiebt und der erklärt, warum sich fettige Haut trotzdem gespannt und gereizt anfühlen kann, weil ihr Feuchtigkeit fehlt. Wer Typ und Zustand verwechselt, wählt die falschen Produkte und die falsche Behandlung.",
    "Dieser Artikel folgt der Lektion „Skin analysis and consultation: understand it to choose the right treatment“, der ersten Lektion des Spa-Kurses der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie Hauttyp und Hautzustand auseinanderhalten, wissen, worauf Sie schauen und was Sie fragen, bevor Sie die Haut einer Kundin berühren, und erkennen, wann Sie aufhören müssen. Die Hautanalyse Schritt für Schritt an der Kundin beschreibt der Praxisartikel [Hautanalyse in der Kosmetik](lesson:spa-soi-da).",
  ],
  sections: [
    {
      id: "warum-haut-lesen",
      title: "Warum jede Behandlung mit dem Lesen der Haut beginnt",
      blocks: [
        { p: "Wer die Haut richtig liest, wählt die passenden Produkte und die passende Methode. Wer sie falsch liest, schickt die Kundin trotz teurer Produkte gerötet, brennend oder mit neuen Unreinheiten nach Hause, und sie kommt nicht wieder." },
        { p: "Ein Fall, der ständig vorkommt: Eine Kundin kommt herein und sagt, ihre Haut sei sehr fettig. Die Kosmetikerin greift zu einem kräftigen Reiniger, zu einem gründlichen Peeling und zu einer fettabsorbierenden Tonerdemaske. Am nächsten Tag schreibt die Kundin: Die Haut spannt, brennt, schuppt sich und glänzt trotzdem. Diese Haut war fettig und gleichzeitig feuchtigkeitsarm. Nimmt man ihr das ganze Fett, wird sie nur noch trockener und gespannter." },
        { note: "Der Fehler lag darin, nur zuzuhören, ohne hinzusehen, zu tasten oder nachzufragen. Was eine Kundin über ihre eigene Haut sagt, ist eine wertvolle Information, aber noch kein Befund.", kind: "tip", title: "Zuhören, dann selbst prüfen" },
      ],
    },
    {
      id: "fuenf-hauttypen",
      title: "Die fünf Hauttypen: normal, trocken, fettig, Mischhaut, sensibel",
      blocks: [
        { p: "Der Hauttyp ist die Grundbeschaffenheit der Haut. Er bleibt ziemlich stabil und ist überwiegend erblich bedingt. Jeder Typ hat ein paar Merkmale, die man sehen und fühlen kann." },
        {
          table: {
            head: ["Hauttyp", "Woran Sie ihn erkennen"],
            rows: [
              ["Normal", "Glatt, feine Poren, kaum Glanz, spannt nicht"],
              ["Trocken", "Wenig Fett, fühlt sich leicht rau an, spannt nach der Reinigung, manchmal feine Schüppchen"],
              ["Fettig", "Glänzt überall, größere Poren, neigt zu Mitessern"],
              ["Mischhaut", "Glanz in der T-Zone (Stirn, Nase, Kinn), Wangen normal oder trocken"],
              ["Sensibel", "Rötet sich, brennt oder juckt schnell, wenn Produkte oder Wetter wechseln"],
            ],
          },
        },
        { img: { src: img("da-hon-hop-bong-dau-vung-chu-t"), alt: "Nahaufnahme einer Frau mit weißem Haarband und geschlossenen Augen, Stirn, Nase und Kinn glänzen leicht, die Wangen wirken matt", caption: "Mischhaut: Glanz in der T-Zone, Wangen ohne Glanz." } },
        { img: { src: img("da-kho-li-khong-bong-dau"), alt: "Nahaufnahme einer Frau mit weißem Haarband und geschlossenen Augen, die Wangen sind matt und etwas fahl, ohne jede glänzende Stelle", caption: "Trockene Haut: matte Oberfläche ohne Glanz, spannt schnell nach der Reinigung." } },
      ],
    },
    {
      id: "hautzustand",
      title: "Hautzustand: Feuchtigkeitsmangel, Rötungen, verstopfte Poren, Pigmentflecken, Hautalterung",
      blocks: [
        { p: "Der Hautzustand beschreibt, was gerade auf der Haut los ist. Er ändert sich mit der Jahreszeit, dem Wetter, den Produkten der Kundin, ihrem Alter und ihrem Schlaf. Haut, die heute feuchtigkeitsarm ist, kann im nächsten Monat wieder in Ordnung sein." },
        {
          table: {
            head: ["Zustand", "Was Sie sehen"],
            rows: [
              ["Feuchtigkeitsmangel", "Spannende, fahle Haut mit sehr feinen Linien, die trotzdem fettig sein kann"],
              ["Rötungen", "Gerötete Haut, kleine Äderchen deutlich sichtbar"],
              ["Verstopfte Poren", "Mitesser, winzige Knötchen unter der Haut"],
              ["Pigmentflecken", "Braune Flecken, Sommersprossen, dunkle Stellen"],
              ["Zeichen der Hautalterung", "Falten, Haut mit weniger Spannkraft"],
            ],
          },
        },
        { note: "Fehlendes Fett bedeutet trockene Haut, und das ist ein Hauttyp. Fehlende Feuchtigkeit ist ein Zustand, den jeder Hauttyp haben kann, auch fettige Haut. Glanz beweist also nicht, dass die Haut genug Feuchtigkeit hat.", kind: "info", title: "Trockene oder feuchtigkeitsarme Haut" },
        { img: { src: img("da-nhay-cam-do-o-hai-ma"), alt: "Nahaufnahme einer Frau mit weißem Haarband und geschlossenen Augen, eine sanfte Rötung zieht sich über beide Wangen und die Nasenflügel", caption: "Rötung auf den Wangen: Die Haut ist gerade empfindlich, also muss jede Bewegung sanft sein." } },
        { img: { src: img("da-bit-tac-mun-dau-den-o-mui"), alt: "Nahaufnahme einer Frau mit weißem Haarband und geschlossenen Augen, auf der Nase und zu beiden Seiten verteilen sich kleine dunkle Mitesser", caption: "Mitesser auf Nase und Kinn: verstopfte Poren." } },
      ],
    },
    {
      id: "haut-lesen",
      title: "Hauttyp bestimmen: mit Augen, Händen und Fragen",
      blocks: [
        { p: "Bei der Hautanalyse betrachten Sie gereinigte, ungeschminkte Haut bei gutem Licht und unter der Lupenleuchte. Die Augen der Kundin werden mit Wattepads abgedeckt, weil die Leuchte sehr hell ist. Sie prüfen, ob die Oberfläche glatt oder rau ist, wo die Poren größer sind und welche Bereiche glänzen. Dann tasten Sie ganz leicht: Ist die Haut weich, gespannt oder rau? Jede Stelle, die sich bei der ersten Berührung rötet, ist in diesem Moment empfindlich." },
        { note: "Arbeiten Sie immer in derselben Reihenfolge: Stirn, T-Zone, Wangen, Kieferlinie und Kinn, Hals. So wird nichts übersehen, und beim nächsten Termin lassen sich die Notizen leicht vergleichen.", kind: "tip", title: "Eine feste Reihenfolge" },
        { h3: "Was der Anamnesebogen fragt" },
        { p: "Hinsehen allein reicht nicht. Der Anamnesebogen schützt Sie vor den größten Risiken, und auch Stammkundinnen fragen Sie erneut, weil sich seit dem letzten Besuch etwas geändert haben kann." },
        { img: { src: img("phieu-tu-van-da-truoc-lieu-trinh"), alt: "Eine Kundin im weißen Bademantel sitzt in einem Sessel und spricht mit einer Kosmetikerin, die ein Klemmbrett mit Anamnesebogen und einen Stift hält" } },
        {
          ul: [
            "Allergien und frühere Reaktionen auf Kosmetik.",
            "Welche Medikamente sie einnimmt.",
            "Was sie zu Hause auf die Haut aufträgt, vor allem Retinoide oder Peeling-Säuren.",
            "Ob sie das Aknemedikament Isotretinoin einnimmt.",
            "Behandlungen in letzter Zeit: chemisches Peeling, Laser, Waxing.",
            "Wie viel Zeit sie in der Sonne verbringt.",
          ],
        },
        { h3: "Warum diese Fragen zählen" },
        {
          table: {
            head: ["Die Kundin sagt", "Was das bedeutet", "Was die Kosmetikerin tut"],
            rows: [
              ["Verwendet Retinoide oder Säuren", "Haut ist dünner und reaktiver als sonst", "Verzichtet auf kräftiges Peeling, das schnell aufschürft und brennt"],
              ["Nimmt Isotretinoin oder hat es vor weniger als etwa sechs Monaten abgesetzt", "Haut wird sehr leicht verletzt", "Kein Waxing; erklärt den Grund und notiert ihn"],
              ["Ist schwanger", "Mehr Vorsicht bei Produkten nötig", "Fragt genauer nach und wählt Produkte nach Herstellerangabe"],
            ],
          },
        },
        { p: "Auch die Medikamenteninformation des britischen [NHS](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/) rät, während der Behandlung mit Isotretinoin auf Waxing zu verzichten. Bei Medikamenten, Wirkstoffprodukten und Schwangerschaft gilt allgemein: Richten Sie sich nach den Angaben des Produktherstellers und nach dem Rat der verschreibenden Ärztin oder des Arztes. Nicht raten und keine eigenen Schlüsse ziehen." },
      ],
    },
    {
      id: "keine-diagnose",
      title: "Keine Diagnose stellen: wann Sie nicht behandeln und was Sie sagen",
      blocks: [
        { p: "Das ist der wichtigste Grundsatz für alle, die mit Haut arbeiten. Sie pflegen die Haut, Sie untersuchen sie nicht wie eine Ärztin. Sehen Sie eines der folgenden Zeichen, behandeln Sie diese Stelle nicht:" },
        {
          ul: [
            "Sonnenbrand oder verletzte Haut.",
            "Ein Fieberbläschen an der Lippe.",
            "Eine Stelle, die geschwollen, gerötet, schmerzhaft ist oder Eiter zeigt.",
            "Ein auffälliges Muttermal, das Farbe oder Form verändert.",
          ],
        },
        { img: { src: img("mun-rop-o-moi-khong-lam-tren-vung-do"), alt: "Nahaufnahme der unteren Gesichtshälfte einer Frau mit einer kleinen Gruppe von Bläschen am Mundwinkel der Oberlippe auf leicht geröteter Haut", caption: "Bläschen an der Lippe: Diese Stelle bleibt unbehandelt, und die Kundin wird gebeten, sie ärztlich ansehen zu lassen." } },
        { p: "Nennen Sie keine Krankheit. Beschreiben Sie, was Sie sehen, und empfehlen Sie einen Arztbesuch. Das klingt zum Beispiel so: „Ich sehe, dass diese Stelle geschwollen und gerötet ist, deshalb behandle ich sie heute nicht. Bitte lassen Sie das von einer Ärztin oder einem Arzt ansehen.“ Der Satz „Sie haben eine Entzündung“ wäre eine Diagnose, und die gehört nicht zur Arbeit der Kosmetikerin." },
        { note: "Die Warnzeichen und wie Sie eine Behandlung höflich ablehnen, beschreibt die Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) ausführlich. Was eine Kosmetikerin tun darf, ist von Land zu Land unterschiedlich geregelt; informieren Sie sich, was dort gilt, wo Sie arbeiten. Die Lektion ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Wann die Kundin zum Arzt gehört" },
      ],
    },
    {
      id: "ergebnis-heimpflege",
      title: "Ehrlich über Ergebnisse sprechen und ein einfacher Pflegeplan für zu Hause",
      blocks: [
        { p: "Erst wenn Sie die Haut gelesen und der Kundin zugehört haben, wählen Sie die Behandlung. Sagen Sie dann ehrlich, was sie leisten kann. Eine Gesichtsbehandlung hinterlässt saubere, weiche und frischere Haut. Pigmentflecken, Falten oder hartnäckige Akne verschwinden aber nicht nach einer einzigen Sitzung. Wer zu viel verspricht, enttäuscht die Kundin; wer ehrlich bleibt, gewinnt ihr Vertrauen. Notieren Sie ihr Ziel, damit Sie beim nächsten Mal vergleichen können." },
        { p: "Das Ergebnis aus dem Studio hält nur, wenn die Kundin ihre Haut zu Hause richtig pflegt. Der Plan, den Sie ihr mitgeben, hat wenige Schritte, die sie dafür regelmäßig macht:" },
        {
          ol: [
            "Eine milde Reinigung.",
            "Eine Feuchtigkeitspflege, die zu ihrem Hauttyp passt.",
            "Jeden Morgen Sonnenschutz.",
          ],
        },
        { img: { src: img("ke-hoach-cham-soc-da-tai-nha-ba-san-pham"), alt: "Eine Kosmetikerin zeigt einer Kundin im weißen Bademantel drei Hautpflegeprodukte ohne Etikett auf einem kleinen Steintablett", caption: "Drei Schritte reichen für den Anfang. Verkaufen Sie der Kundin keine zehn Produkte." } },
        { p: "Vereinbaren Sie dann den nächsten Termin, damit Sie gemeinsam sehen, wie sich die Haut verändert hat. Was während der Behandlung selbst passiert, erklärt der Artikel über [die klassische Gesichtsbehandlung](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "kundendaten",
      title: "Kundendaten vertraulich behandeln",
      blocks: [
        { p: "Was eine Kundin über Allergien, Medikamente und ihre Gesundheit erzählt, ist privat. Schreiben Sie es nur mit ihrer Zustimmung auf und behandeln Sie es streng vertraulich. In VaraaAi können Sie Hauttyp, Hautzustand und die Antworten aus dem Anamnesebogen als interne Notiz im Kundenprofil Ihrer [Kundenliste](lesson:khach-hang) speichern. Diese Notizen sieht nur das Studio. Beim nächsten Besuch weiß dann jede Kollegin, die die Kundin behandelt, sofort, wie die Haut ist, was verwendet wurde und wie sie reagiert hat, noch bevor die Kundin zu ihrem [Termin](lesson:lich-hen) kommt." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Hauttypen gibt es im Gesicht?",
      a: "Üblicherweise fünf: normal, trocken, fettig, Mischhaut und sensibel. Der Hauttyp ist die Grundbeschaffenheit der Haut, ziemlich stabil und überwiegend erblich bedingt. Daneben gibt es Hautzustände wie Feuchtigkeitsmangel oder verstopfte Poren, die sich mit der Zeit ändern.",
    },
    {
      q: "Was ist der Unterschied zwischen Hauttyp und Hautzustand?",
      a: "Ein Hauttyp wie fettig oder trocken bleibt ziemlich beständig. Ein Hautzustand ändert sich mit Jahreszeit, Wetter, Pflegeprodukten, Alter und Schlaf: Feuchtigkeitsmangel, Rötungen, verstopfte Poren, Pigmentflecken und Zeichen der Hautalterung. Eine Haut hat einen Typ, kann aber mehrere Zustände gleichzeitig zeigen.",
    },
    {
      q: "Kann fettige Haut feuchtigkeitsarm sein?",
      a: "Ja. Fehlendes Fett bedeutet trockene Haut, fehlende Feuchtigkeit ist dagegen ein Zustand, den jeder Hauttyp haben kann. Fettige, feuchtigkeitsarme Haut spannt oft, wirkt fahl und zeigt sehr feine Linien, obwohl sie glänzt. Wer sie kräftig reinigt, um alles Fett zu entfernen, macht sie nur trockener und gespannter.",
    },
    {
      q: "Was ist Mischhaut?",
      a: "Mischhaut glänzt in der T-Zone, also an Stirn, Nase und Kinn, während die Wangen normal oder trocken sind. Bei der Hautanalyse ist das der Typ, bei dem jeder Bereich des Gesichts für sich betrachtet werden muss.",
    },
    {
      q: "Darf man sich während der Einnahme von Isotretinoin waxen lassen?",
      a: "Nein. Isotretinoin macht die Haut sehr verletzlich, deshalb gibt es während der Einnahme und etwa sechs Monate nach dem Absetzen kein Waxing. Sagen Sie Ihrer Kosmetikerin, welche Medikamente Sie nehmen, und fragen Sie im Zweifel die Ärztin oder den Arzt, die das Mittel verschrieben haben.",
    },
    {
      q: "Darf eine Kosmetikerin Hautprobleme diagnostizieren?",
      a: "Nein. Eine Kosmetikerin stellt keine Diagnosen. Sieht sie Sonnenbrand, verletzte Haut, ein Fieberbläschen, eine geschwollene, gerötete, schmerzhafte oder eitrige Stelle oder ein auffälliges Muttermal, das Farbe oder Form verändert, lässt sie diese Stelle aus, beschreibt, was sie sieht, und empfiehlt einen Arztbesuch.",
    },
  ],
  related: ["spa-soi-da", "spa-facial-hieu-dung", "khi-nao-khong-lam", "di-ung-hoa-chat"],
};

export default article;
