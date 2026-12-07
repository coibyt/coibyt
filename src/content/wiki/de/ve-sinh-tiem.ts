import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "reinigungsplan-kosmetikstudio-checkliste",
  lesson: "ve-sinh-tiem",
  category: "safety",
  title: "Reinigungsplan für das Kosmetikstudio: tägliche Reinigung, Checklisten für Öffnen und Schließen und der Eigenkontrollplan",
  metaTitle: "Reinigungsplan Kosmetikstudio: Checkliste und Ablauf",
  metaDescription:
    "Reinigungsplan für das Kosmetikstudio am Beispiel Helsinki: Eigenkontrollplan, erst reinigen, dann desinfizieren, Handtücher, Lüftung, Abfall, Checklisten.",
  keyword: "Reinigungsplan Kosmetikstudio",
  keywords: [
    "Reinigungsplan Nagelstudio",
    "Hygieneplan Kosmetikstudio",
    "Checkliste Reinigung Salon",
    "Handtücher waschen wie viel Grad",
    "Lüftung Nagelstudio",
    "erst reinigen dann desinfizieren",
  ],
  excerpt: "Ein sauberes Studio entsteht aus kleinen täglichen Aufgaben, die in einem Plan stehen: was gereinigt wird, wann, womit und von wem. Mit Beispielen aus dem Leitfaden der Stadt Helsinki.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-tiem-lam-dep-trong-salon-sach-buoi-sang"),
    alt: "Eine blonde Studioinhaberin in cremefarbenem Oberteil hält einen Ordner und steht in einem hellen Studio mit einer Reihe weißer Maniküretische aus Stein",
  },
  takeaways: [
    "Schreiben Sie einen **Reinigungsplan**: was gereinigt wird, wie oft, mit welchen Geräten und Mitteln und von wem.",
    "**Erst reinigen, dann desinfizieren**, denn Schmutz macht Desinfektionsmittel wirkungslos. Was Blut abbekommen hat, wird immer desinfiziert.",
    "Putztücher werden nach jedem Gebrauch bei mindestens 60 °C gewaschen, besser bei 90 °C. Saubere und benutzte Handtücher werden getrennt aufbewahrt.",
    "In Helsinki müssen die meisten Beauty-Betriebe die Eröffnung mindestens 30 Tage vorher melden und einen Eigenkontrollplan haben. In Deutschland, Österreich und der Schweiz gelten eigene Regeln.",
    "Machen Sie aus dem Plan zwei kurze Listen, eine zum Öffnen und eine zum Schließen; wer die Arbeit erledigt, hakt ab und unterschreibt, die Leitung sieht die Listen jede Woche durch.",
  ],
  intro: [
    "Ein Reinigungsplan für das Kosmetikstudio betrifft den Teil der Hygiene, den Kunden spüren, bevor sie überhaupt Platz nehmen. Echte Sauberkeit ist aber kein angenehmer Duft und kein schmeichelndes Licht. Sie besteht aus kleinen Aufgaben, die jeden Tag regelmäßig erledigt werden und als Plan aufgeschrieben sind, damit alle im Studio wissen, was ihr Teil ist.",
    "Dieser Artikel folgt der Lektion „Daily salon cleaning and the in-house control plan“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Als Beispiel dient der Hygieneleitfaden der Stadt Helsinki (Finnland, Fassung 5/2025), der am Ende als Quelle genannt ist. In anderen Ländern und Städten gelten andere Vorschriften, die Denkweise ist aber sehr ähnlich. Danach können Sie einen Reinigungsplan und zwei Checklisten für Ihr eigenes Studio aufstellen.",
  ],
  sections: [
    {
      id: "beispiel-helsinki",
      title: "Das Beispiel Helsinki: Meldung 30 Tage vorher und ein Eigenkontrollplan",
      blocks: [
        { p: "In Helsinki müssen die meisten Beauty-Betriebe der Stadt mindestens 30 Tage vor Aufnahme des Betriebs Bescheid geben. Barbiere und Friseursalons müssen das nur, wenn sie auch Hautbehandlungen anbieten. Die Regel gilt auch für Arbeit von zu Hause aus und für Selbstständige ohne eigenes Studio. Wesentliche Änderungen, ein Betreiberwechsel und die Schließung werden ebenfalls gemeldet. Danach kontrolliert die Stadt regelmäßig und erhebt dafür eine Gebühr." },
        { p: "Wichtiger als die Meldung selbst ist der **Eigenkontrollplan** (finnisch omavalvontasuunnitelma). Eigenkontrolle bedeutet, dass der Betreiber die Gesundheitsrisiken im eigenen Studio erkennt und zeigen kann, was er dagegen getan hat. Die Betriebe müssen einen solchen Plan haben und ihn befolgen; die Stadt empfiehlt, ihn schriftlich festzuhalten. Friseursalons müssen die Eigenkontrolle auch dann durchführen, wenn sie nicht meldepflichtig sind." },
        { p: "Wer in Deutschland, Österreich oder der Schweiz arbeitet, kennt ein ähnliches Dokument oft unter dem Namen Hygieneplan. Ob und in welcher Form er bei Ihnen vorgeschrieben ist und ob Sie die Eröffnung melden müssen, erfahren Sie bei der zuständigen Behörde, in Deutschland beim örtlichen Gesundheitsamt und in den Hygienevorschriften Ihres Bundeslandes." },
        { img: { src: img("viet-ke-hoach-tu-kiem-soat-cua-tiem"), alt: "Eine Studioinhaberin in cremefarbenem Blazer sitzt am Schreibtisch und schreibt in einen aufgeschlagenen Ordner, daneben steht ein Laptop" } },
        { h3: "Was in den Eigenkontrollplan gehört" },
        {
          table: {
            head: ["Teil", "Inhalt"],
            rows: [
              ["Beschreibung des Studios", "Leistungen, Öffnungszeiten, Personenzahl, Wasserstellen, Toiletten, Geräte"],
              ["Instrumente", "Wie Instrumente gereinigt, desinfiziert und sterilisiert werden"],
              ["Risiken", "Empfindliche Kundschaft, Insekten und Nagetiere, nötige Reparaturen, Epidemien"],
              ["Vorbeugung", "Einarbeitung des Personals, Reinigungsplan, Wartung der Lüftung, Sterilisationsindikatoren"],
            ],
          },
        },
        { p: "Der Plan wird aktualisiert, wenn sich im Studio etwas ändert. Instrumente, Hände und Zwischenfälle müssen nicht ausführlich beschrieben werden: Es genügt anzugeben, nach welchem Ablauf das Studio arbeitet und wer verantwortlich ist. Diese drei Abläufe haben eigene Lektionen: [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu), [Händehygiene, Handschuhe und Schutzkleidung](lesson:rua-tay-gang-tay) und [Erste Hilfe bei Zwischenfällen](lesson:xu-ly-su-co). In diesem Artikel geht es um den Raum selbst: Flächen, Böden, Handtücher, Wasser, Luft und Abfall." },
      ],
    },
    {
      id: "erst-reinigen-dann-desinfizieren",
      title: "Erst reinigen, dann desinfizieren: ein Reinigungsplan fürs Nagelstudio",
      blocks: [
        { p: "Der erste Grundsatz der Reinigung ist die Reihenfolge. Erst reinigen, danach desinfizieren, denn Schmutz macht Desinfektionsmittel wirkungslos. Wer Desinfektionsmittel direkt auf einen Tisch sprüht, auf dem noch Nagelstaub und Cremereste liegen, verschwendet nur das Mittel." },
        {
          table: {
            head: ["Fläche", "Was sie braucht"],
            rows: [
              ["Berührt die behandelte Haut nicht", "Reinigen genügt"],
              ["Berührt die Haut der Kundin", "Reinigen, dann desinfizieren"],
              ["Hat Blut abbekommen, ob mit Hautkontakt oder nicht", "Immer desinfizieren"],
            ],
          },
        },
        { img: { src: img("lau-sach-mat-ban-lam-mong-bang-khan-am"), alt: "Eine Kosmetikerin in cremefarbenem Oberteil und schwarzen Handschuhen wischt einen weißen Steintisch mit einem gefalteten feuchten Tuch ab und lässt mit der anderen Hand ein Tuch in einen Edelstahleimer fallen", caption: "Erster Schritt: den sichtbaren Schmutz entfernen." } },
        { img: { src: img("khu-khuan-goi-ke-tay-sau-khi-lau-sach"), alt: "Eine behandschuhte Hand sprüht aus einer weißen Sprühflasche Desinfektionsmittel auf ein frisch abgewischtes cremefarbenes Lederarmpolster", caption: "Zweiter Schritt: die Flächen desinfizieren, die die Haut der Kundin berühren, etwa das Armpolster." } },
        { h3: "Ein Rhythmus, wie man ihn in gut geführten Studios oft sieht" },
        {
          table: {
            head: ["Wann", "Was gereinigt wird"],
            rows: [
              ["Nach jeder Kundin", "Tisch, Armpolster, Stuhl, Lampe und alles, was Ihre Hände berührt haben"],
              ["Am Ende jedes Tages", "Boden wischen, Abfalleimer leeren, Türklinken, Wasserhähne und Empfangstresen abwischen, Instrumentenbecken spülen"],
              ["Jede Woche", "Schränke, Regale, Tischbeine, Schubladen, Glastüren"],
            ],
          },
        },
        { note: "Dieser Rhythmus ist bewährte Praxis, keine Vorschrift. Wie oft Sie reinigen, entscheiden Sie selbst; schreiben Sie es in den Reinigungsplan, zusammen mit Geräten, Mitteln und dem Namen der Person, die es erledigt. Der Reinigungsplan gehört in den Eigenkontrollplan.", kind: "info", title: "Die Häufigkeit legen Sie fest" },
        { h3: "Auch die Putzutensilien müssen sauber sein" },
        {
          ul: [
            "Putztücher werden nach jedem Gebrauch bei mindestens 60 °C gewaschen, besser bei 90 °C. Oder Sie verwenden Einwegtücher.",
            "Wischmopp und Besen bleiben nicht auf dem Boden stehen und werden nie in der Toilette aufbewahrt. Sie bekommen einen eigenen Schrank mit Tür.",
            "Die Toilette hat eigene Putzutensilien, die sich leicht unterscheiden lassen, zum Beispiel durch die Farbe.",
          ],
        },
        { img: { src: img("tu-rieng-cat-dung-cu-lau-don-khan-theo-mau"), alt: "Ein cremefarbener Schrank mit geöffneten Türen, innen hängen Wischmopp und Besen an Haken, auf einem Regalbrett liegen Tücher in mehreren Farben neben Sprühflaschen" } },
      ],
    },
    {
      id: "handtuecher-textilien",
      title: "Handtücher und Textilien: sauber und benutzt nie nebeneinander",
      blocks: [
        { p: "Handtücher und Textilien, die bei der Arbeit benutzt werden, wäscht und trocknet man in der Maschine. Die Waschmaschine darf nicht in der Toilette stehen. Saubere und benutzte Wäsche werden getrennt aufbewahrt: saubere Handtücher in einem geschlossenen Schrank, benutzte in einem Behälter mit Deckel." },
        { img: { src: img("khan-sach-trong-tu-khan-ban-trong-thung-co-nap"), alt: "Ein cremefarbener Schrank mit einer offenen Tür zeigt ordentliche Stapel weißer Handtücher, in einigem Abstand steht ein Wäschebehälter mit Deckel für benutzte Handtücher" } },
        { note: "Ein Stapel sauberer Handtücher auf einem offenen Regal direkt neben dem Korb mit der Schmutzwäsche. Handtücher, die so offen liegen, kann man nicht mehr als sauber betrachten, wenn sie bei der Kundin ankommen.", kind: "warn", title: "Ein häufiger Fehler" },
      ],
    },
    {
      id: "wasser-luft-abfall",
      title: "Wasserstellen, Lüftung, Pflanzen und Abfall",
      blocks: [
        { h3: "Eine Wasserstelle am Arbeitsplatz" },
        { p: "Jeder Arbeitsplatz braucht eine eigene Wasserstelle direkt daneben oder ganz in der Nähe, zum Waschen von Händen und Instrumenten, erreichbar ohne geschlossene Tür dazwischen. Hat das Studio nur eine, sollte sie zwei Becken haben. Nach dem Spülen von Instrumenten wird das Becken gereinigt und desinfiziert, bevor es wieder für Kundinnen benutzt wird. Die Toilette hat ein eigenes Handwaschbecken mit Flüssigseife und Papiertüchern." },
        { img: { src: img("bon-rua-tay-ngay-canh-ban-lam-mong"), alt: "Ein weißer Maniküretisch aus Stein mit Armpolster, direkt daneben ein Handwaschbecken mit Messingarmatur, Seife und Papiertüchern" } },
        { h3: "Lüftung im Nagelstudio" },
        { p: "Nach dem Helsinkier Leitfaden muss die Lüftung mindestens 6 Liter Luft pro Sekunde und Person liefern. Ein Studio mit mehr als zwei Kundinnen gleichzeitig oder mit stark riechenden Chemikalien sollte eine mechanische Zu- und Abluftanlage haben. Ein Arbeitsplatz für Acrylnägel braucht eine Absaugung direkt an der Quelle. Notieren Sie im Plan, wann die Filter gewechselt und die Luftauslässe gereinigt werden, und die Telefonnummer der Hausverwaltung. Warum saubere Luft für die Menschen, die dort arbeiten, so wichtig ist, erklärt [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
        { img: { src: img("mieng-gio-thong-gio-tren-tran-tiem-nail"), alt: "Eine cremefarbene Studiodecke mit einem runden weißen Lüftungsauslass, darunter eine Reihe Maniküretische aus Stein und am Ende des Raums ein Kronleuchter" } },
        { h3: "Zimmerpflanzen" },
        { p: "Das überrascht viele Studioinhaberinnen: Der Leitfaden rät davon ab, Topfpflanzen im Studio zu halten. In der Erde leben viele Mikroorganismen, und der Luftstrom kann sie im Raum verteilen." },
        { img: { src: img("chau-cay-trong-tiem-lam-dep-khong-nen-de"), alt: "Eine große Topfpflanze direkt neben einem Maniküresessel, trockene Blätter und Erde liegen auf dem Steinboden, während eine Nageldesignerin die Nägel einer Kundin bearbeitet", caption: "So nicht: eine Pflanze in Erde direkt neben dem Behandlungsplatz." } },
        { h3: "Abfall und spitze Gegenstände" },
        {
          ul: [
            "Abfalleimer sind unbeschädigt, haben einen Deckel und werden so oft geleert, dass der Deckel immer schließt. So entsteht kein Geruch, und Insekten oder Nagetiere werden nicht angelockt.",
            "Nadeln, Klingen und andere spitze Gegenstände kommen in einen industriell gefertigten Abwurfbehälter und dann zu einer zugelassenen Sammelstelle. In Helsinki sind das die Sortti-Stationen; fragen Sie vor Ort, wo Sie solche Behälter abgeben.",
            "Sehen Sie Spuren von Insekten oder Nagetieren, handeln Sie sofort und warten Sie nicht ab.",
          ],
        },
      ],
    },
    {
      id: "checkliste-oeffnen-schliessen",
      title: "Die Reinigungs-Checkliste für Öffnen und Schließen",
      blocks: [
        { p: "Ein Plan in der Schublade hilft niemandem. Am einfachsten bleibt er lebendig, wenn Sie ihn auf zwei sehr kurze Listen eindampfen. Die beiden Listen unten sind bewährte Praxis; passen Sie sie an Ihr Studio an." },
        {
          table: {
            head: ["Morgens beim Öffnen", "Abends beim Schließen"],
            rows: [
              ["Lüftung einschalten", "Tische abwischen"],
              ["Warmes und kaltes Wasser prüfen", "Boden wischen"],
              ["Genug Seife und Papiertücher", "Handtücher waschen"],
              ["Sterilgutbeutel im Haltbarkeitsdatum", "Abfalleimer leeren"],
              ["Abfalleimer geleert", "Instrumentenbecken spülen"],
              ["", "Ungewöhnliches notieren"],
            ],
          },
        },
        { img: { src: img("danh-sach-kiem-tra-ve-sinh-luc-mo-cua"), alt: "Eine Kosmetikerin in cremefarbenem Oberteil steht am Empfangstresen, hält ein Klemmbrett und hakt mit einem Stift Punkte auf einer Checkliste ab" } },
        { p: "Wer die Arbeit erledigt, hakt ab und unterschreibt. Am Ende der Woche sieht die Leitung die Listen durch und erkennt, welche Aufgaben gern vergessen werden." },
        { note: "In VaraaAi erinnern Sie das ganze Team über die Hinweise im [Team-Bereich](lesson:tien-ich-nhom) an die Listen zum Öffnen und Schließen, und über dessen Schulungsteil lesen neue Mitarbeitende den Eigenkontrollplan gleich am ersten Tag.", kind: "tip", title: "Das Team mit VaraaAi erinnern" },
      ],
    },
    {
      id: "kontrolle-und-vorschriften",
      title: "Wenn die Kontrolle kommt, und die Vorschriften an Ihrem Standort",
      blocks: [
        { p: "Eine Kontrolle schaut nicht nur auf einen sauberen Tisch. Gefragt werden kann auch, welche Risiken das Studio erkannt hat und was es dagegen unternommen hat. Die beste Antwort ist ein klar geschriebener Plan und ein Studio, das genau so arbeitet, wie es im Plan steht." },
        { p: "Hygiene im Studio ist also kein großer Frühjahrsputz. Sie besteht aus kleinen Aufgaben an jedem Tag, bei denen alle ihren Teil kennen." },
        { note: "Die Vorschriften unterscheiden sich nach Land und Ort. Die Anforderungen in diesem Artikel sind Beispiele aus dem Leitfaden der Stadt Helsinki in Finnland. Fragen Sie bei der Gesundheitsbehörde an Ihrem Standort nach, in Deutschland beim Gesundheitsamt, welche Anforderungen genau für Ihr Studio gelten.", kind: "warn", title: "Fragen Sie Ihre örtliche Behörde" },
      ],
    },
  ],
  faq: [
    {
      q: "Muss ein Nageltisch nach dem Reinigen auch desinfiziert werden?",
      a: "Das hängt von der Fläche ab. Eine Fläche, die die behandelte Haut nicht berührt, wird nur gereinigt. Flächen, die die Haut der Kundin berühren, etwa Tischplatte und Armpolster, werden gereinigt und danach desinfiziert. Was Blut abbekommen hat, wird immer desinfiziert. Die Reinigung kommt immer zuerst, weil Schmutz Desinfektionsmittel wirkungslos macht.",
    },
    {
      q: "Bei wie viel Grad wäscht man Handtücher und Putztücher im Studio?",
      a: "Nach dem Leitfaden der Stadt Helsinki werden Putztücher nach jedem Gebrauch bei mindestens 60 °C gewaschen, besser bei 90 °C, oder man verwendet Einwegtücher. Handtücher und Textilien werden in der Maschine gewaschen und getrocknet, saubere liegen in einem geschlossenen Schrank, benutzte in einem Behälter mit Deckel.",
    },
    {
      q: "Was ist ein Eigenkontrollplan für ein Studio?",
      a: "Ein Plan, in dem der Betreiber die Gesundheitsrisiken im Studio und ihre Vorbeugung aufschreibt und den er dann jeden Tag befolgt. In Helsinki müssen Beauty-Betriebe einen solchen Plan haben, und die Stadt empfiehlt die Schriftform. Er enthält eine Beschreibung des Studios, die Aufbereitung der Instrumente, die Risiken und ihre Vorbeugung.",
    },
    {
      q: "Muss man die Eröffnung eines Nagelstudios bei einer Behörde melden?",
      a: "Das hängt vom Land und vom Ort ab. In Helsinki müssen die meisten Beauty-Betriebe die Stadt mindestens 30 Tage vor dem Start informieren, auch bei Arbeit von zu Hause aus. Für Deutschland, Österreich und die Schweiz gilt das nicht automatisch: Fragen Sie vor der Eröffnung bei der zuständigen Behörde nach, in Deutschland beim örtlichen Gesundheitsamt.",
    },
    {
      q: "Darf man im Nagelstudio oder Spa Pflanzen aufstellen?",
      a: "Der Leitfaden der Stadt Helsinki rät von Topfpflanzen im Studio ab, weil in der Erde viele Mikroorganismen leben und der Luftstrom sie im Raum verteilen kann.",
    },
    {
      q: "Was gehört auf eine tägliche Reinigungs-Checkliste im Studio?",
      a: "Beim Öffnen: Lüftung einschalten, warmes und kaltes Wasser prüfen, Seife und Papiertücher kontrollieren, Haltbarkeit der Sterilgutbeutel prüfen und nachsehen, ob die Abfalleimer geleert sind. Beim Schließen: Tische abwischen, Boden wischen, Handtücher waschen, Abfalleimer leeren, Instrumentenbecken spülen und Ungewöhnliches notieren. Wer es erledigt, hakt ab und unterschreibt, die Leitung prüft wöchentlich.",
    },
  ],
  related: ["ve-sinh-dung-cu", "rua-tay-gang-tay", "xu-ly-su-co", "di-ung-hoa-chat"],
};

export default article;
